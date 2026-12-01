import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AppState,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Canvas, Picture, createPicture, useFont } from '@shopify/react-native-skia';
import { PressStart2P_400Regular, useFonts } from '@expo-google-fonts/press-start-2p';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useKeepAwake } from 'expo-keep-awake';
import { useSharedValue } from 'react-native-reanimated';

import { isRustNativeAvailable } from '../modules/plomero-rust';
import { soundManager } from './audio/soundManager';
import { ArcadeTouchControls } from './controls/ArcadeTouchControls';
import {
  createRealmSession,
  destroyRealmSession,
  stepRealmSession,
  teleportRealmSession,
  type RealmSession,
} from './game/realmBridge';
import { drawRealmWorld } from './game/realmRenderer';
import {
  LOGICAL_HEIGHT,
  REALM_METAS,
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

export const GameView: React.FC = () => {
  useKeepAwake();
  const { width, height } = useWindowDimensions();
  const [fontsLoaded] = useFonts({ PressStart2P_400Regular });
  const skiaPixelFont = useFont(PressStart2P_400Regular, 16);
  const rustNative = isRustNativeAvailable();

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

  const inputRef = useRef<InputState>({
    left: false,
    right: false,
    up: false,
    down: false,
    jump: false,
    run: false,
    fire: false,
    spin: false,
  });

  const sessionRef = useRef<RealmSession>(createRealmSession(0));
  const framePicture = useSharedValue(createPicture(() => {}));

  useEffect(() => {
    void ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => {});
    void soundManager.init();
    return () => {
      destroyRealmSession(sessionRef.current);
      soundManager.setPaused(true);
    };
  }, []);

  useEffect(() => {
    void (async () => {
      const [loadedProg, loadedSet] = await Promise.all([loadProgress(), loadSettings()]);
      progressRef.current = loadedProg;
      settingsRef.current = loadedSet;
      soundManager.setPreferences(loadedSet.soundEnabled, loadedSet.musicEnabled);
      haptics.setEnabled(loadedSet.hapticsEnabled);
      setProgress(loadedProg);
      setSettings(loadedSet);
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
      if (ev.type === 'sfx') {
        soundManager.playSfx(ev.id);
      } else if (ev.type === 'bgm') {
        soundManager.playBgm(ev.track);
      } else if (ev.type === 'haptic') {
        haptics.trigger(ev.kind);
      } else if (ev.type === 'realm_cleared') {
        const updated = recordRealmClear(
          progressRef.current,
          ev.realmIndex,
          ev.score,
          ev.orbs,
          ev.relics,
          ev.exploredPct,
          ev.timeFrames
        );
        progressRef.current = updated;
        setProgress(updated);
        void saveProgress(updated);
      }
    }
  }, []);

  const launchRealm = useCallback((idx: number) => {
    const safeIdx = ((idx % REALM_METAS.length) + REALM_METAS.length) % REALM_METAS.length;
    destroyRealmSession(sessionRef.current);
    sessionRef.current = createRealmSession(safeIdx);
    realmIndexRef.current = safeIdx;
    setRealmIndex(safeIdx);
    inTitleRef.current = false;
    pausedRef.current = false;
    mapOpenRef.current = false;
    setInTitle(false);
    setModalMode('none');
    setMapOpen(false);
    soundManager.setPaused(false);
    soundManager.playBgm(REALM_METAS[safeIdx].bgmDay);
  }, []);

  const launchRealmRef = useRef(launchRealm);
  launchRealmRef.current = launchRealm;

  useEffect(() => {
    let rafId = 0;
    let lastMs = performance.now();
    let accumulator = 0;

    const tick = (nowMs: number) => {
      const elapsed = Math.min(0.05, Math.max(0, (nowMs - lastMs) / 1000));
      lastMs = nowMs;

      const scale = Math.max(0.1, height / LOGICAL_HEIGHT);
      const viewW = width / scale;
      const sess = sessionRef.current;

      if (!pausedRef.current && !mapOpenRef.current) {
        accumulator += elapsed;
        let steps = 0;
        while (accumulator >= FIXED_DT && steps < 3) {
          accumulator -= FIXED_DT;
          steps += 1;
          if (inTitleRef.current) {
            const f = sess.world.frame;
            stepRealmSession(
              sess,
              {
                left: false,
                right: true,
                up: false,
                down: false,
                jump: f % 70 < 18,
                run: f % 140 < 40,
                fire: false,
                spin: false,
              },
              viewW,
              LOGICAL_HEIGHT
            );
          } else {
            const evs = stepRealmSession(sess, inputRef.current, viewW, LOGICAL_HEIGHT);
            if (evs.length > 0) handleEvents(evs);
            if (sess.world.requestNext) {
              sess.world.requestNext = false;
              launchRealmRef.current((realmIndexRef.current + 1) % REALM_METAS.length);
              break;
            }
          }
        }
      }

      framePicture.value = createPicture(
        (canvas) => {
          canvas.save();
          canvas.scale(scale, scale);
          drawRealmWorld(canvas, sess.world, viewW, LOGICAL_HEIGHT, skiaPixelFont, {
            hud: !inTitleRef.current,
            showCompass: settingsRef.current.showCompass,
          });
          canvas.restore();
        },
        { width, height }
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [width, height, framePicture, skiaPixelFont, handleEvents]);

  const handleOpenPause = useCallback(() => {
    haptics.trigger('light');
    pausedRef.current = true;
    soundManager.setPaused(true);
    setModalMode('pause');
  }, []);

  const handleOpenMap = useCallback(() => {
    haptics.trigger('light');
    pausedRef.current = true;
    mapOpenRef.current = true;
    setModalMode('none');
    setMapOpen(true);
  }, []);

  const handleCloseMap = useCallback(() => {
    pausedRef.current = false;
    mapOpenRef.current = false;
    soundManager.setPaused(false);
    setMapOpen(false);
  }, []);

  const handleTeleport = useCallback((shrineIdx: number) => {
    if (teleportRealmSession(sessionRef.current, shrineIdx)) {
      soundManager.playSfx('portal');
      haptics.trigger('success');
      pausedRef.current = false;
      mapOpenRef.current = false;
      soundManager.setPaused(false);
      setMapOpen(false);
    }
  }, []);

  const handleResume = useCallback(() => {
    haptics.trigger('light');
    pausedRef.current = false;
    soundManager.setPaused(false);
    setModalMode('none');
  }, []);

  const handleQuitToTitle = useCallback(() => {
    haptics.trigger('light');
    destroyRealmSession(sessionRef.current);
    sessionRef.current = createRealmSession(realmIndexRef.current);
    inTitleRef.current = true;
    pausedRef.current = false;
    mapOpenRef.current = false;
    setInTitle(true);
    setModalMode('none');
    setMapOpen(false);
    soundManager.playBgm(null);
  }, []);

  const handleUpdateSettings = useCallback((patch: Partial<GameSettings>) => {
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
          <Pressable style={styles.pauseBtn} onPress={handleOpenPause}>
            <Text style={styles.iconBtnTxt}>⏸</Text>
          </Pressable>
          <Pressable style={styles.mapBtn} onPress={handleOpenMap}>
            <Text style={styles.iconBtnTxt}>🗺 MAPA</Text>
          </Pressable>
        </>
      )}

      <ArcadeTouchControls
        inputRef={inputRef}
        controlScale={settings.controlScale}
        visible={!inTitle && modalMode === 'none' && !mapOpen}
        labels={{ a: 'SALTAR', b: 'DASH', x: meta.toolX, y: meta.toolY }}
      />

      <TitleScreen
        visible={inTitle && modalMode === 'none'}
        progress={progress}
        rustNative={rustNative}
        onStartRealm={(idx) => launchRealm(idx)}
        onOpenSettings={() => {
          pausedRef.current = true;
          setModalMode('settings');
        }}
      />

      <WorldMapModal
        visible={mapOpen}
        world={sessionRef.current.world}
        onTeleport={handleTeleport}
        onClose={handleCloseMap}
      />

      <PauseModal
        visible={modalMode !== 'none'}
        mode={modalMode === 'settings' ? 'settings' : 'pause'}
        realmIndex={realmIndex}
        settings={settings}
        onResume={handleResume}
        onRestart={() => launchRealm(realmIndex)}
        onOpenMap={handleOpenMap}
        onSelectRealm={(idx) => launchRealm(idx)}
        onUpdateSettings={handleUpdateSettings}
        onQuitToTitle={handleQuitToTitle}
      />

      {!fontsLoaded && null}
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
    width: 32,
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
    paddingHorizontal: 8,
    height: 24,
    borderRadius: 7,
    backgroundColor: 'rgba(12, 74, 110, 0.88)',
    borderWidth: 1,
    borderColor: '#38bdf8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnTxt: { color: '#f8fafc', fontSize: 10, fontWeight: '900' },
});
