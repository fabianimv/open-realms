import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { REALM_METAS, type GameSettings } from '../game/types';

const CONTROL_SCALES: Array<[number, string]> = [
  [1.0, 'NORMAL'],
  [1.15, 'GRANDES'],
  [1.3, 'ENORMES'],
];

function closestScale(v: number): number {
  let best = 0;
  CONTROL_SCALES.forEach(([s], i) => {
    if (Math.abs(s - v) < Math.abs(CONTROL_SCALES[best][0] - v)) best = i;
  });
  return best;
}

function nextControlScale(v: number): number {
  return CONTROL_SCALES[(closestScale(v) + 1) % CONTROL_SCALES.length][0];
}

function controlScaleLabel(v: number): string {
  return CONTROL_SCALES[closestScale(v)][1];
}

interface Props {
  visible: boolean;
  mode: 'pause' | 'settings';
  realmIndex: number;
  settings: GameSettings;
  onResume: () => void;
  onRestart: () => void;
  onOpenMap: () => void;
  onSelectRealm: (idx: number) => void;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onQuitToTitle: () => void;
}

export const PauseModal: React.FC<Props> = ({
  visible,
  mode,
  realmIndex,
  settings,
  onResume,
  onRestart,
  onOpenMap,
  onSelectRealm,
  onUpdateSettings,
  onQuitToTitle,
}) => {
  if (!visible) return null;

  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <Text style={styles.title}>{mode === 'pause' ? 'PAUSA' : 'AJUSTES'}</Text>

        {mode === 'pause' ? (
          <>
            <View style={styles.btnGrid}>
              <Pressable style={[styles.btn, styles.btnPrimary]} onPress={onResume}>
                <Text style={styles.btnTxt}>▶ CONTINUAR</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnMap]} onPress={onOpenMap}>
                <Text style={styles.btnTxt}>🗺 MAPA Y SANTUARIOS</Text>
              </Pressable>
              <Pressable
                style={styles.btn}
                onPress={() =>
                  Alert.alert('Reiniciar reino', 'Empiezas este reino desde cero y se borra su partida guardada.', [
                    { text: 'Cancelar', style: 'cancel' },
                    { text: 'Reiniciar', style: 'destructive', onPress: onRestart },
                  ])
                }
              >
                <Text style={styles.btnTxt}>↺ REINICIAR REINO</Text>
              </Pressable>
              <Pressable style={styles.btn} onPress={onQuitToTitle}>
                <Text style={styles.btnTxt}>🏠 GUARDAR Y SALIR</Text>
              </Pressable>
            </View>

            <Text style={styles.help}>
              A saltar/nadar/planear • B dash • X herramienta • Y secundaria (mantén: volver al santuario) • ▲ hablar y
              comprar • ▼ en el aire: pisotón sísmico (rompe grietas) • 🧱 construir: bajo tus pies en el aire o en el
              agua, delante en el suelo (puentes y escalones)
            </Text>

            <Text style={styles.sectionLabel}>CAMBIAR DE REINO AL INSTANTE</Text>
            <View style={styles.realmRow}>
              {REALM_METAS.map((m, idx) => (
                <Pressable
                  key={m.id}
                  onPress={() => onSelectRealm(idx)}
                  style={[styles.realmChip, idx === realmIndex && { borderColor: m.accent, backgroundColor: '#1e293b' }]}
                >
                  <Text style={styles.realmChipTxt}>{m.code} {m.name}</Text>
                </Pressable>
              ))}
            </View>
          </>
        ) : null}

        <Text style={styles.sectionLabel}>PREFERENCIAS</Text>
        <View style={styles.settingsGrid}>
          <Pressable
            style={[styles.toggle, settings.soundEnabled && styles.toggleOn]}
            onPress={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
          >
            <Text style={styles.toggleTxt}>🔊 SFX: {settings.soundEnabled ? 'ON' : 'OFF'}</Text>
          </Pressable>
          <Pressable
            style={[styles.toggle, settings.musicEnabled && styles.toggleOn]}
            onPress={() => onUpdateSettings({ musicEnabled: !settings.musicEnabled })}
          >
            <Text style={styles.toggleTxt}>🎵 Música: {settings.musicEnabled ? 'ON' : 'OFF'}</Text>
          </Pressable>
          <Pressable
            style={[styles.toggle, settings.hapticsEnabled && styles.toggleOn]}
            onPress={() => onUpdateSettings({ hapticsEnabled: !settings.hapticsEnabled })}
          >
            <Text style={styles.toggleTxt}>📳 Vibración: {settings.hapticsEnabled ? 'ON' : 'OFF'}</Text>
          </Pressable>
          <Pressable
            style={[styles.toggle, settings.showCompass && styles.toggleOn]}
            onPress={() => onUpdateSettings({ showCompass: !settings.showCompass })}
          >
            <Text style={styles.toggleTxt}>🧭 Brújula: {settings.showCompass ? 'ON' : 'OFF'}</Text>
          </Pressable>
          <Pressable
            style={[styles.toggle, settings.controlScale > 1.01 && styles.toggleOn]}
            onPress={() => onUpdateSettings({ controlScale: nextControlScale(settings.controlScale) })}
          >
            <Text style={styles.toggleTxt}>🎮 Controles: {controlScaleLabel(settings.controlScale)}</Text>
          </Pressable>
        </View>

        {mode === 'settings' ? (
          <Pressable style={[styles.btn, styles.btnPrimary, { marginTop: 12 }]} onPress={onResume}>
            <Text style={styles.btnTxt}>✓ LISTO</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  help: { color: '#94a3b8', fontSize: 9.5, lineHeight: 13, marginTop: 8, textAlign: 'center' },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(2, 6, 23, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '90%',
    maxWidth: 520,
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#475569',
    padding: 16,
  },
  title: { color: '#f8fafc', fontSize: 18, fontWeight: '900', textAlign: 'center', marginBottom: 12 },
  btnGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  btn: {
    flexGrow: 1,
    minWidth: '46%',
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#475569',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnPrimary: { backgroundColor: '#16a34a', borderColor: '#4ade80' },
  btnMap: { backgroundColor: '#0284c7', borderColor: '#38bdf8' },
  btnTxt: { color: '#ffffff', fontSize: 12, fontWeight: '900' },
  sectionLabel: { color: '#94a3b8', fontSize: 10, fontWeight: '900', marginTop: 6, marginBottom: 6, letterSpacing: 1 },
  realmRow: { flexDirection: 'row', gap: 6, marginBottom: 8 },
  realmChip: {
    flex: 1,
    backgroundColor: '#090f1d',
    borderWidth: 1.5,
    borderColor: '#334155',
    borderRadius: 8,
    padding: 6,
    alignItems: 'center',
  },
  realmChipTxt: { color: '#e2e8f0', fontSize: 9.5, fontWeight: '800', textAlign: 'center' },
  settingsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  toggle: {
    flexGrow: 1,
    minWidth: '46%',
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  toggleOn: { borderColor: '#38bdf8', backgroundColor: '#0c4a6e' },
  toggleTxt: { color: '#f8fafc', fontSize: 11, fontWeight: '800' },
});
