// ============================================================================
// Secuenciador chiptune estilo tracker (4 canales tipo consola de 8 bits):
//   pulso 1 (melodía), pulso 2 (armonía/arpegios), triángulo (bajo), ruido (batería).
// Notación por pasos (semicorcheas): "C5", "F#4", "Bb3"; "." sostiene; "-" silencio.
// Batería: K bombo, S caja, H hi-hat, O hi-hat abierto, T tom.
// ============================================================================

export const SAMPLE_RATE = 22050;

export interface Instrument {
  duty: 0.125 | 0.25 | 0.5 | 'tri';
  gain: number;
  attack: number; // segundos
  decay: number; // segundos hasta el nivel de sostén
  sustain: number; // 0..1
  release: number; // segundos
  vibrato?: number; // semitonos
  vibratoRate?: number; // Hz
  slide?: number; // semitonos al inicio de la nota (portamento corto)
  echo?: number; // mezcla de eco (0..1)
}

export interface Track {
  inst: Instrument;
  steps: string[]; // un token por paso
}

export interface Song {
  bpm: number;
  stepsPerBeat: number;
  lead: Track;
  harmony?: Track;
  bass: Track;
  drums?: { steps: string[]; gain: number };
  loopFrom?: number; // paso donde reinicia el bucle (no se usa al renderizar)
}

const NOTE_INDEX: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function noteToMidi(tok: string): number | null {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(tok);
  if (!m) return null;
  let n = NOTE_INDEX[m[1]];
  if (m[2] === '#') n += 1;
  if (m[2] === 'b') n -= 1;
  return (parseInt(m[3], 10) + 1) * 12 + n;
}

function midiFreq(m: number): number {
  return 440 * Math.pow(2, (m - 69) / 12);
}

/** Convierte "C5 . E5 - | G5 ..." en tokens (las barras | son decorativas). */
export function seq(src: string): string[] {
  return src
    .split(/\s+/)
    .filter((t) => t.length > 0 && t !== '|');
}

/** Repite una secuencia n veces. */
export function rep(steps: string[], n: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < n; i++) out.push(...steps);
  return out;
}

interface NoteEvent {
  midi: number;
  start: number; // segundos
  dur: number; // segundos
}

function parseTrack(steps: string[], stepSec: number): NoteEvent[] {
  const evs: NoteEvent[] = [];
  let cur: NoteEvent | null = null;
  for (let i = 0; i < steps.length; i++) {
    const tok = steps[i];
    if (tok === '.') {
      if (cur) cur.dur += stepSec;
      continue;
    }
    if (cur) {
      evs.push(cur);
      cur = null;
    }
    if (tok === '-') continue;
    const midi = noteToMidi(tok);
    if (midi != null) cur = { midi, start: i * stepSec, dur: stepSec };
  }
  if (cur) evs.push(cur);
  return evs;
}

function renderVoice(out: Float32Array, track: Track, stepSec: number): void {
  const inst = track.inst;
  const evs = parseTrack(track.steps, stepSec);
  const total = out.length;
  const echoBuf = inst.echo ? new Float32Array(total) : null;
  for (const ev of evs) {
    const i0 = Math.floor(ev.start * SAMPLE_RATE);
    const holdN = Math.floor(ev.dur * SAMPLE_RATE);
    const relN = Math.floor(inst.release * SAMPLE_RATE);
    const i1 = Math.min(total, i0 + holdN + relN);
    const atkN = Math.max(1, Math.floor(inst.attack * SAMPLE_RATE));
    const decN = Math.max(1, Math.floor(inst.decay * SAMPLE_RATE));
    const base = midiFreq(ev.midi);
    const vibD = inst.vibrato ?? 0;
    const vibR = ((inst.vibratoRate ?? 5.5) * Math.PI * 2) / SAMPLE_RATE;
    const slideN = inst.slide ? Math.floor(0.04 * SAMPLE_RATE) : 0;
    let phase = 0;
    for (let i = i0; i < i1; i++) {
      const k = i - i0;
      // Envolvente ADSR
      let env: number;
      if (k < atkN) env = k / atkN;
      else if (k < atkN + decN) env = 1 - (1 - inst.sustain) * ((k - atkN) / decN);
      else env = inst.sustain;
      if (k >= holdN) env *= Math.max(0, 1 - (k - holdN) / Math.max(1, relN));
      if (env <= 0.0005) continue;
      // Frecuencia con vibrato retardado y portamento inicial
      let f = base;
      if (vibD > 0 && k > SAMPLE_RATE * 0.12) f *= 1 + Math.sin(k * vibR) * vibD * 0.0578;
      if (slideN > 0 && k < slideN) f *= Math.pow(2, (-(inst.slide ?? 0) * (1 - k / slideN)) / 12);
      phase += f / SAMPLE_RATE;
      phase -= Math.floor(phase);
      let s: number;
      if (inst.duty === 'tri') {
        const raw = phase < 0.5 ? phase * 4 - 1 : 3 - phase * 4;
        s = Math.round(raw * 8) / 8;
      } else {
        s = phase < inst.duty ? 1 : -1;
      }
      const v = s * env * inst.gain;
      out[i] += v;
      if (echoBuf) echoBuf[i] += v;
    }
  }
  if (echoBuf && inst.echo) {
    const d = Math.floor(stepSec * 3 * SAMPLE_RATE);
    for (let i = d; i < total; i++) out[i] += echoBuf[i - d] * inst.echo;
  }
}

function renderDrums(out: Float32Array, steps: string[], stepSec: number, gain: number): void {
  let lfsr = 0x7fff;
  const noise = () => {
    const bit = (lfsr ^ (lfsr >> 1)) & 1;
    lfsr = (lfsr >> 1) | (bit << 14);
    return (lfsr & 1) * 2 - 1;
  };
  for (let s = 0; s < steps.length; s++) {
    const tok = steps[s];
    if (tok === '.' || tok === '-') continue;
    const i0 = Math.floor(s * stepSec * SAMPLE_RATE);
    const len = tok === 'K' ? 0.16 : tok === 'S' ? 0.14 : tok === 'O' ? 0.18 : tok === 'T' ? 0.14 : 0.04;
    const n = Math.min(out.length - i0, Math.floor(len * SAMPLE_RATE));
    let phase = 0;
    let held = 0;
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const env = Math.pow(1 - t, tok === 'K' ? 2.2 : tok === 'H' ? 3 : 1.6);
      let v = 0;
      if (tok === 'K' || tok === 'T') {
        const f = tok === 'K' ? 140 * Math.pow(0.32, t) + 40 : 260 * Math.pow(0.5, t) + 90;
        phase += f / SAMPLE_RATE;
        phase -= Math.floor(phase);
        v = (phase < 0.5 ? phase * 4 - 1 : 3 - phase * 4) * 0.9;
        if (k < 120 && tok === 'K') v += noise() * 0.25 * (1 - k / 120);
      } else {
        // Ruido "muestreado" a menor tasa para el timbre metálico típico
        const period = tok === 'S' ? 3 : 1;
        if (k % period === 0) held = noise();
        v = held * (tok === 'S' ? 0.75 : 0.42);
      }
      out[i0 + k] += v * env * gain;
    }
  }
}

/** Renderiza la canción completa en PCM flotante (mono). */
export function renderSong(song: Song): Float32Array {
  const stepSec = 60 / song.bpm / song.stepsPerBeat;
  const len = Math.max(song.lead.steps.length, song.bass.steps.length, song.harmony?.steps.length ?? 0, song.drums?.steps.length ?? 0);
  const total = Math.ceil(len * stepSec * SAMPLE_RATE);
  const out = new Float32Array(total);
  renderVoice(out, song.lead, stepSec);
  if (song.harmony) renderVoice(out, song.harmony, stepSec);
  renderVoice(out, song.bass, stepSec);
  if (song.drums) renderDrums(out, song.drums.steps, stepSec, song.drums.gain);
  // Limitador suave para que nunca sature
  for (let i = 0; i < total; i++) {
    const x = out[i];
    out[i] = x / (1 + Math.abs(x) * 0.6);
  }
  // Fundido mínimo en el borde del bucle para evitar "clics"
  const fade = Math.min(400, total >> 3);
  for (let i = 0; i < fade; i++) {
    out[i] *= i / fade;
    out[total - 1 - i] *= i / fade;
  }
  return out;
}

export function encodeWav(samples: Float32Array, sampleRate = SAMPLE_RATE): Uint8Array {
  const n = samples.length;
  const buffer = new ArrayBuffer(44 + n * 2);
  const view = new DataView(buffer);
  const str = (o: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i));
  };
  str(0, 'RIFF');
  view.setUint32(4, 36 + n * 2, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  str(36, 'data');
  view.setUint32(40, n * 2, true);
  let o = 44;
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(o, Math.round(v * 32000), true);
    o += 2;
  }
  return new Uint8Array(buffer);
}
