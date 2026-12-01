import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Canvas, Picture, createPicture, useFont } from '@shopify/react-native-skia';
import { PressStart2P_400Regular, useFonts } from '@expo-google-fonts/press-start-2p';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useKeepAwake } from 'expo-keep-awake';
import { useSharedValue } from 'react-native-reanimated';

import { soundManager } from './audio/soundManager';
import { ArcadeTouchControls } from './controls/ArcadeTouchControls';
import { getEngine } from './engine/engine';
import {
  createRealmSession,
  destroyRealmSession,
  stepRealmSession,
  teleportRealmSession,
  type RealmSession,
} from './game/realmBridge';
import { drawRealm } from './game/render/renderer';
import {
  LOGICAL_HEIGHT,
  REALM_METAS,
  type BgmTrackId,
  type GameEvent,
  type GameSettings,
  type InputState,
  type SaveProgress,
} from './game/types';
import { haptics } from './haptics/haptics';
import {
  DEFAULT_PROGRESS,
  DEFAULT_SETTINGS,
  loadProgress,
  loadSettings,
  recordRealmClear,
  saveProgress,
  saveSettings,
} from './storage/saveStorage';
import { PauseModal } from './ui/PauseModal';
import { TitleScreen } from './ui/TitleScreen';
import { WorldMapModal } from './ui/WorldMapModal';

const FIXED_DT = 1 / 60;
const engine = getEngine();

function emptyInput(): InputState {
  return { left: false, right: false, up: false, down: false, jump: false, run: false, fire: false, spin: false, build: false };
}

/** Piloto automático para la demo de la pantalla de título. */
function demoInput(frame: number): InputState {
  const phase = frame % 600;
  return {
    ...emptyInput(),
    right: phase < 420,
    left: phase >= 460 && phase < 560,
    jump: frame % 75 < 16,
    run: frame % 160 < 3,
  };
}

export const GameView: React.FC = () => {
  useKeepAwake();
  const { width, height } = useWindowDimensions();
  useFonts({ PressStart2P_400Regular });
  const pixelFont = useFont(PressStart2P_400Regular, 16);

  const [progress, setProgress] = useState<SaveProgress>(DEFAULT_PROGRESS);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [inTitle, setInTitle] = useState(true);
  const [realmIndex, setRealmIndex] = useState(0);
  const [modalMode, setModalMode] = useState<'none' | 'pause' | 'settings'>('none');
  const [mapOpen, setMapOpen] = useState(false);

  const progressRef = useRef<SaveProgress>(DEFAULT_PROGRESS);
  const settingsRef = useRef<GameSettings>(DEFAULT_SETTINGS);
  const inTitleRef = useRef(true);
  const pausedRef = useRef(false);
  const mapOpenRef = useRef(false);
  const realmIndexRef = useRef(0);
  const musicRef = useRef<BgmTrackId | null>(null);
  const inputRef = useRef<InputState>(emptyInput());
  const sessionRef = useRef<RealmSession>(createRealmSession(0, engine));
  const framePicture = useSharedValue(createPicture(() => {}));

  const playMusic = useCallback((track: BgmTrackId | null) => {
    if (musicRef.current === track) return;
    musicRef.current = track;
    soundManager.playBgm(track);
  }, []);

  useEffect(() => {
    void ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    void soundManager.init().then(() => {
      if (inTitleRef.current) {
        musicRef.current = null;
        playMusic('title');
      }
    });
    return () => {
      destroyRealmSession(sessionRef.current);
      soundManager.setPaused(true);
    };
  }, [playMusic]);

  useEffect(() => {
    void (async () => {
      const [p, s] = await Promise.all([loadProgress(), loadSettings()]);
      progressRef.current = p;
      settingsRef.current = s;
      soundManager.setPreferences(s.soundEnabled, s.musicEnabled);
      haptics.setEnabled(s.hapticsEnabled);
      setProgress(p);
      setSettings(s);
    })();
  }, []);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (next) => {
      if (next !== 'active') {
        soundManager.setPaused(true);
        if (!inTitleRef.current) {
          pausedRef.current = true;
          setModalMode('pause');
        }
      } else if (modalMode === 'none' && !mapOpenRef.current) {
        soundManager.setPaused(false);
      }
    });
    return () => sub.remove();
  }, [modalMode]);

  const handleEvents = useCallback((events: GameEvent[]) => {
    for (const ev of events) {
      if (ev.type === 'sfx') soundManager.playSfx(ev.id);
      else if (ev.type === 'haptic') haptics.trigger(ev.kind);
      else if (ev.type === 'realm_cleared') {
        const updated = recordRealmClear(
          progressRef.current,
          ev.realmIndex,
          ev.score,
          ev.orbs,
          ev.relics,
          ev.exploredPct,
          ev.timeFrames,
          ev.secrets
        );
        progressRef.current = updated;
        setProgress(updated);
        void saveProgress(updated);
      }
    }
  }, []);

  const launchRealm = useCallback(
    (idx: number) => {
      const safe = ((idx % REALM_METAS.length) + REALM_METAS.length) % REALM_METAS.length;
      destroyRealmSession(sessionRef.current);
      sessionRef.current = createRealmSession(safe, engine);
      realmIndexRef.current = safe;
      inputRef.current = emptyInput();
      setRealmIndex(safe);
      inTitleRef.current = false;
      pausedRef.current = false;
      mapOpenRef.current = false;
      setInTitle(false);
      setModalMode('none');
      setMapOpen(false);
      soundManager.setPaused(false);
      soundManager.playSfx('portal');
      playMusic(sessionRef.current.world.music);
    },
    [playMusic]
  );
  const launchRealmRef = useRef(launchRealm);
  launchRealmRef.current = launchRealm;

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      const elapsed = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const scale = Math.max(0.1, height / LOGICAL_HEIGHT);
      const viewW = width / scale;
      const sess = sessionRef.current;

      if (!pausedRef.current && !mapOpenRef.current) {
        acc += elapsed;
        let steps = 0;
        while (acc >= FIXED_DT && steps < 3) {
          acc -= FIXED_DT;
          steps++;
          if (inTitleRef.current) {
            stepRealmSession(sess, demoInput(sess.world.frame), viewW, LOGICAL_HEIGHT);
          } else {
            const evs = stepRealmSession(sess, inputRef.current, viewW, LOGICAL_HEIGHT);
            if (evs.length > 0) handleEvents(evs);
            if (sess.world.music !== musicRef.current && !sess.world.cleared) playMusic(sess.world.music);
            if (sess.world.requestNext) {
              sess.world.requestNext = false;
              launchRealmRef.current((realmIndexRef.current + 1) % REALM_METAS.length);
              break;
            }
          }
        }
        if (acc > FIXED_DT * 3) acc = 0;
      }

      const world = sessionRef.current.world;
      framePicture.value = createPicture(
        (canvas) => {
          canvas.save();
          canvas.scale(scale, scale);
          drawRealm(canvas, world, viewW, LOGICAL_HEIGHT, pixelFont, {
            hud: !inTitleRef.current,
            showCompass: settingsRef.current.showCompass,
          });
          canvas.restore();
        },
        { width, height }
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [width, height, framePicture, pixelFont, handleEvents, playMusic]);

  const openPause = useCallback(() => {
    haptics.trigger('light');
    pausedRef.current = true;
    soundManager.setPaused(true);
    setModalMode('pause');
  }, []);

  const openMap = useCallback(() => {
    haptics.trigger('light');
    soundManager.playSfx('menu_select');
    pausedRef.current = true;
    mapOpenRef.current = true;
    setModalMode('none');
    setMapOpen(true);
  }, []);

  const closeMap = useCallback(() => {
    pausedRef.current = false;
    mapOpenRef.current = false;
    soundManager.setPaused(false);
    setMapOpen(false);
  }, []);

  const teleport = useCallback((idx: number) => {
    if (teleportRealmSession(sessionRef.current, idx)) {
      soundManager.playSfx('portal');
      haptics.trigger('success');
      pausedRef.current = false;
      mapOpenRef.current = false;
      soundManager.setPaused(false);
      setMapOpen(false);
    }
  }, []);

  const resume = useCallback(() => {
    haptics.trigger('light');
    pausedRef.current = false;
    soundManager.setPaused(false);
    setModalMode('none');
  }, []);

  const quitToTitle = useCallback(() => {
    haptics.trigger('light');
    destroyRealmSession(sessionRef.current);
    sessionRef.current = createRealmSession(realmIndexRef.current, engine);
    inTitleRef.current = true;
    pausedRef.current = false;
    mapOpenRef.current = false;
    setInTitle(true);
    setModalMode('none');
    setMapOpen(false);
    soundManager.setPaused(false);
    playMusic('title');
  }, [playMusic]);

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    haptics.trigger('tick');
    const next: GameSettings = { ...settingsRef.current, ...patch };
    settingsRef.current = next;
    soundManager.setPreferences(next.soundEnabled, next.musicEnabled);
    haptics.setEnabled(next.hapticsEnabled);
    setSettings(next);
    void saveSettings(next);
  }, []);

  const meta = REALM_METAS[realmIndex];

  return (
    <View style={styles.container}>
      <Canvas style={styles.canvas}>
        <Picture picture={framePicture} />
      </Canvas>

      {!inTitle && (
        <>
          <Pressable style={styles.pauseBtn} onPress={openPause} hitSlop={6}>
            <Text style={styles.iconTxt}>II</Text>
          </Pressable>
          <Pressable style={styles.mapBtn} onPress={openMap} hitSlop={6}>
            <Text style={styles.iconTxt}>MAPA</Text>
          </Pressable>
        </>
      )}

      <ArcadeTouchControls
        inputRef={inputRef}
        controlScale={settings.controlScale}
        visible={!inTitle && modalMode === 'none' && !mapOpen}
        labels={{ a: 'SALTAR', b: 'DASH', x: meta.toolX, y: meta.toolY, build: 'BLOQUE' }}
      />

      <TitleScreen
        visible={inTitle && modalMode === 'none'}
        progress={progress}
        engineKind={engine.kind}
        onStartRealm={(idx) => launchRealm(idx)}
        onOpenSettings={() => {
          pausedRef.current = true;
          setModalMode('settings');
        }}
      />

      <WorldMapModal visible={mapOpen} world={sessionRef.current.world} onTeleport={teleport} onClose={closeMap} />

      <PauseModal
        visible={modalMode !== 'none'}
        mode={modalMode === 'settings' ? 'settings' : 'pause'}
        realmIndex={realmIndex}
        settings={settings}
        onResume={() => {
          if (inTitleRef.current) {
            pausedRef.current = false;
            setModalMode('none');
          } else resume();
        }}
        onRestart={() => launchRealm(realmIndex)}
        onOpenMap={openMap}
        onSelectRealm={(idx) => launchRealm(idx)}
        onUpdateSettings={updateSettings}
        onQuitToTitle={quitToTitle}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#060913' },
  canvas: { ...StyleSheet.absoluteFill },
  pauseBtn: {
    position: 'absolute',
    top: 8,
    left: 10,
    width: 34,
    height: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderWidth: 1,
    borderColor: '#475569',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapBtn: {
    position: 'absolute',
    top: 40,
    left: 10,
    width: 34,
    height: 24,
    borderRadius: 7,
    backgroundColor: 'rgba(12, 74, 110, 0.9)',
    borderWidth: 1,
    borderColor: '#38bdf8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTxt: { color: '#f8fafc', fontSize: 8, fontWeight: '900' },
});
