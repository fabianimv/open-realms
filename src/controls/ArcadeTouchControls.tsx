import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type GestureResponderEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { haptics } from '../haptics/haptics';
import type { InputState } from '../game/types';

interface Props {
  inputRef: React.MutableRefObject<InputState>;
  controlScale: number;
  visible: boolean;
  labels: { a: string; b: string; x: string; y: string; build?: string };
}

interface VisualPressed {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  run: boolean;
  jump: boolean;
  fire: boolean;
  spin: boolean;
  build: boolean;
}

const EMPTY_VISUAL: VisualPressed = {
  left: false,
  right: false,
  up: false,
  down: false,
  run: false,
  jump: false,
  fire: false,
  spin: false,
  build: false,
};

export const ArcadeTouchControls: React.FC<Props> = ({
  inputRef,
  controlScale,
  visible,
  labels,
}) => {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [pressed, setPressed] = useState<VisualPressed>(EMPTY_VISUAL);
  const prevVisualRef = useRef<VisualPressed>(EMPTY_VISUAL);
  const kbStateRef = useRef<InputState>({
    left: false,
    right: false,
    up: false,
    down: false,
    jump: false,
    run: false,
    fire: false,
    spin: false,
    build: false,
  });

  const leftMargin = Math.max(insets.left - 16, 12);
  const rightMargin = Math.max(insets.right - 14, 12);
  const bottomMargin = Math.max(insets.bottom - 10, 6);

  // Cruceta grande: más fácil de acertar arriba/abajo (enredaderas, cadenas)
  const dpadSize = Math.round(150 * controlScale);
  const dpadCenterX = leftMargin + dpadSize * 0.5;
  const dpadCenterY = height - bottomMargin - dpadSize * 0.5;

  const btnRadius = Math.round(29 * controlScale);
  const jumpCenterX = width - rightMargin - btnRadius - 2;
  const jumpCenterY = height - bottomMargin - btnRadius - 26 * controlScale;

  const runCenterX = jumpCenterX - 60 * controlScale;
  const runCenterY = height - bottomMargin - btnRadius - 2;

  const auxRadius = Math.round(23 * controlScale);
  // Y (semilla, enredadera, eco…): bien separado arriba a la izquierda de B,
  // para no pulsarlo sin querer al hacer B + ▲ (Super Taladro) o el dash
  const spinCenterX = runCenterX - 60 * controlScale;
  const spinCenterY = runCenterY - 88 * controlScale;

  const fireCenterX = jumpCenterX - 22 * controlScale;
  const fireCenterY = jumpCenterY - 66 * controlScale;

  // Botón 🧱 construir: a la izquierda de B, con aire entre ambos
  const buildCenterX = runCenterX - 74 * controlScale;
  const buildCenterY = runCenterY + 4 * controlScale;

  const syncMergedInput = useCallback(
    (touchState: VisualPressed) => {
      const kb = kbStateRef.current;
      const merged: InputState = {
        left: touchState.left || kb.left,
        right: touchState.right || kb.right,
        up: touchState.up || kb.up,
        down: touchState.down || kb.down,
        run: touchState.run || kb.run,
        jump: touchState.jump || kb.jump,
        fire: touchState.fire || kb.fire,
        spin: touchState.spin || kb.spin,
        build: touchState.build || kb.build,
      };
      inputRef.current = merged;

      const prev = prevVisualRef.current;
      if (
        prev.left !== touchState.left ||
        prev.right !== touchState.right ||
        prev.up !== touchState.up ||
        prev.down !== touchState.down ||
        prev.run !== touchState.run ||
        prev.jump !== touchState.jump ||
        prev.fire !== touchState.fire ||
        prev.spin !== touchState.spin ||
        prev.build !== touchState.build
      ) {
        if (
          (!prev.left && touchState.left) ||
          (!prev.right && touchState.right) ||
          (!prev.up && touchState.up) ||
          (!prev.down && touchState.down)
        ) {
          haptics.triggerDpadArrow();
        } else if (
          (!prev.jump && touchState.jump) ||
          (!prev.run && touchState.run) ||
          (!prev.fire && touchState.fire) ||
          (!prev.spin && touchState.spin) ||
          (!prev.build && touchState.build)
        ) {
          haptics.triggerActionButton();
        }
        prevVisualRef.current = touchState;
        setPressed(touchState);
      }
    },
    [inputRef]
  );

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const kb = kbStateRef.current;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') kb.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') kb.right = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') kb.up = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') kb.down = true;
      if (e.code === 'Space' || e.code === 'KeyK') kb.jump = true;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyZ' || e.code === 'KeyJ') kb.run = true;
      if (e.code === 'KeyX') kb.fire = true;
      if (e.code === 'KeyC' || e.code === 'KeyE') kb.spin = true;
      if (e.code === 'KeyV' || e.code === 'KeyQ') kb.build = true;
      syncMergedInput(prevVisualRef.current);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const kb = kbStateRef.current;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') kb.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') kb.right = false;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') kb.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') kb.down = false;
      if (e.code === 'Space' || e.code === 'KeyK') kb.jump = false;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyZ' || e.code === 'KeyJ') kb.run = false;
      if (e.code === 'KeyX') kb.fire = false;
      if (e.code === 'KeyC' || e.code === 'KeyE') kb.spin = false;
      if (e.code === 'KeyV' || e.code === 'KeyQ') kb.build = false;
      syncMergedInput(prevVisualRef.current);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [syncMergedInput]);

  useEffect(() => {
    if (!visible) {
      inputRef.current = { ...EMPTY_VISUAL };
      prevVisualRef.current = EMPTY_VISUAL;
      setPressed(EMPTY_VISUAL);
    }
  }, [visible, inputRef]);

  const evaluateTouches = useCallback(
    (e: GestureResponderEvent) => {
      const touches = e.nativeEvent.touches;
      const next: VisualPressed = { ...EMPTY_VISUAL };
      const dpadHalo = dpadSize * 0.92;
      const actionHalo = btnRadius * 1.34;
      const auxHalo = auxRadius * 1.38;

      for (let i = 0; i < touches.length; i++) {
        const tx = touches[i].pageX;
        const ty = touches[i].pageY;

        if (tx < width * 0.45) {
          const dx = tx - dpadCenterX;
          const dy = ty - dpadCenterY;
          const dist = Math.hypot(dx, dy);
          if (dist <= dpadHalo && dist > 12 * controlScale) {
            // Ángulo respecto de la horizontal (0° = lados, 90° = arriba/abajo).
            // Las direcciones puras tienen sectores anchos y las diagonales uno
            // estrecho; además hay histéresis: si ya vas sólo hacia arriba, el
            // dedo puede desviarse bastante sin que se cuele izquierda/derecha.
            const a = (Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI;
            const prev = prevVisualRef.current;
            const wasVertical = (prev.up || prev.down) && !prev.left && !prev.right;
            const wasHorizontal = (prev.left || prev.right) && !prev.up && !prev.down;
            const horizTo = wasHorizontal ? 50 : wasVertical ? 22 : 30;
            const vertFrom = wasVertical ? 36 : wasHorizontal ? 66 : 58;
            if (a < vertFrom) {
              if (dx < 0) next.left = true;
              else next.right = true;
            }
            if (a > horizTo) {
              if (dy < 0) next.up = true;
              else next.down = true;
            }
          }
          continue;
        }

        // Cada dedo pulsa un solo botón: el más cercano (relativo a su tamaño).
        // Sólo A + B se pueden pulsar juntos con un dedo entre ambos (correr y
        // saltar a la vez); X, Y y 🧱 nunca se cuelan al pulsar otro botón.
        const jumpD = Math.hypot(tx - jumpCenterX, ty - jumpCenterY) / actionHalo;
        const runD = Math.hypot(tx - runCenterX, ty - runCenterY) / actionHalo;
        const cands: Array<[keyof VisualPressed, number]> = [
          ['jump', jumpD],
          ['run', runD],
          ['fire', Math.hypot(tx - fireCenterX, ty - fireCenterY) / auxHalo],
          ['spin', Math.hypot(tx - spinCenterX, ty - spinCenterY) / auxHalo],
          ['build', Math.hypot(tx - buildCenterX, ty - buildCenterY) / auxHalo],
        ];
        let best: keyof VisualPressed | null = null;
        let bestD = 1;
        for (const [k, d] of cands) {
          if (d <= bestD) {
            best = k;
            bestD = d;
          }
        }
        if (best) next[best] = true;
        if ((best === 'jump' || best === 'run') && jumpD <= 1 && runD <= 1) {
          next.jump = true;
          next.run = true;
        }
      }

      syncMergedInput(next);
    },
    [
      auxRadius,
      btnRadius,
      buildCenterX,
      buildCenterY,
      controlScale,
      dpadCenterX,
      dpadCenterY,
      dpadSize,
      fireCenterX,
      fireCenterY,
      jumpCenterX,
      jumpCenterY,
      runCenterX,
      runCenterY,
      spinCenterX,
      spinCenterY,
      syncMergedInput,
      width,
    ]
  );

  if (!visible) return null;

  const armThick = Math.round(50 * controlScale);
  const armLen = Math.round((dpadSize - armThick) / 2 - 5);

  return (
    <View
      style={StyleSheet.absoluteFill}
      onTouchStart={evaluateTouches}
      onTouchMove={evaluateTouches}
      onTouchEnd={evaluateTouches}
      onTouchCancel={evaluateTouches}
    >
      <View
        pointerEvents="none"
        style={[
          styles.dpadBasePlate,
          {
            width: dpadSize,
            height: dpadSize,
            borderRadius: dpadSize * 0.5,
            left: dpadCenterX - dpadSize * 0.5,
            top: dpadCenterY - dpadSize * 0.5,
          },
        ]}
      >
        <View
          style={[
            styles.dpadCrossUp,
            pressed.up && styles.dpadSegmentActive,
            { width: armThick, height: armLen, left: (dpadSize - armThick) / 2, top: 6 },
          ]}
        >
          <Text style={[styles.dpadArrowSmall, pressed.up && styles.dpadArrowActive]}>▲</Text>
        </View>

        <View
          style={[
            styles.dpadCrossHoriz,
            { width: dpadSize - 12, height: armThick, top: (dpadSize - armThick) / 2, left: 6 },
          ]}
        >
          <View style={[styles.dpadSegmentLeft, pressed.left && styles.dpadSegmentActive]}>
            <Text style={[styles.dpadArrow, pressed.left && styles.dpadArrowActive]}>◀</Text>
          </View>
          <View style={styles.dpadPivot}>
            <View style={styles.dpadPivotDimple} />
          </View>
          <View style={[styles.dpadSegmentRight, pressed.right && styles.dpadSegmentActive]}>
            <Text style={[styles.dpadArrow, pressed.right && styles.dpadArrowActive]}>▶</Text>
          </View>
        </View>

        <View
          style={[
            styles.dpadCrossDown,
            pressed.down && styles.dpadSegmentActive,
            { width: armThick, height: armLen, left: (dpadSize - armThick) / 2, bottom: 6 },
          ]}
        >
          <Text style={[styles.dpadArrowSmall, pressed.down && styles.dpadArrowActive]}>▼</Text>
        </View>
      </View>

      <View
        pointerEvents="none"
        style={[
          styles.buildBtn,
          pressed.build && styles.btnDepressed,
          {
            width: auxRadius * 2,
            height: auxRadius * 2,
            borderRadius: auxRadius * 0.45,
            left: buildCenterX - auxRadius,
            top: buildCenterY - auxRadius,
          },
        ]}
      >
        <Text style={styles.auxBtnText}>🧱</Text>
        <Text style={styles.btnSubLabel}>{labels.build ?? 'BLOQUE'}</Text>
      </View>

      <View
        pointerEvents="none"
        style={[
          styles.spinBtn,
          pressed.spin && styles.btnDepressed,
          {
            width: auxRadius * 2,
            height: auxRadius * 2,
            borderRadius: auxRadius,
            left: spinCenterX - auxRadius,
            top: spinCenterY - auxRadius,
          },
        ]}
      >
        <Text style={styles.auxBtnText}>Y</Text>
        <Text style={styles.btnSubLabel}>{labels.y}</Text>
      </View>

      <View
        pointerEvents="none"
        style={[
          styles.fireBtn,
          pressed.fire && styles.btnDepressed,
          {
            width: auxRadius * 2,
            height: auxRadius * 2,
            borderRadius: auxRadius,
            left: fireCenterX - auxRadius,
            top: fireCenterY - auxRadius,
          },
        ]}
      >
        <Text style={styles.auxBtnText}>X</Text>
        <Text style={styles.btnSubLabel}>{labels.x}</Text>
      </View>

      <View
        pointerEvents="none"
        style={[
          styles.runBtn,
          pressed.run && styles.runBtnActive,
          {
            width: btnRadius * 2,
            height: btnRadius * 2,
            borderRadius: btnRadius,
            left: runCenterX - btnRadius,
            top: runCenterY - btnRadius,
          },
        ]}
      >
        <Text style={styles.btnLetterDark}>B</Text>
        <Text style={styles.btnSubDark}>{labels.b}</Text>
      </View>

      <View
        pointerEvents="none"
        style={[
          styles.jumpBtn,
          pressed.jump && styles.jumpBtnActive,
          {
            width: btnRadius * 2 + 4,
            height: btnRadius * 2 + 4,
            borderRadius: btnRadius + 2,
            left: jumpCenterX - btnRadius - 2,
            top: jumpCenterY - btnRadius - 2,
          },
        ]}
      >
        <Text style={styles.btnLetterLight}>A</Text>
        <Text style={styles.btnSubLight}>{labels.a}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dpadBasePlate: {
    position: 'absolute',
    backgroundColor: 'rgba(9, 13, 22, 0.34)',
    borderWidth: 1.5,
    borderColor: 'rgba(148, 163, 184, 0.28)',
  },
  dpadCrossHoriz: {
    position: 'absolute',
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 41, 59, 0.78)',
    borderRadius: 9,
    borderWidth: 2,
    borderColor: 'rgba(148, 163, 184, 0.65)',
    overflow: 'hidden',
  },
  dpadSegmentLeft: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  dpadSegmentRight: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  dpadPivot: { width: 30, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(15, 23, 42, 0.65)' },
  dpadPivotDimple: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#475569' },
  dpadCrossUp: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.78)',
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: 'rgba(148, 163, 184, 0.65)',
  },
  dpadCrossDown: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.78)',
    borderBottomLeftRadius: 9,
    borderBottomRightRadius: 9,
    borderWidth: 2,
    borderTopWidth: 0,
    borderColor: 'rgba(148, 163, 184, 0.65)',
  },
  dpadSegmentActive: { backgroundColor: '#2563eb' },
  dpadArrow: { color: '#e2e8f0', fontSize: 20, fontWeight: '900' },
  dpadArrowSmall: { color: '#e2e8f0', fontSize: 18, fontWeight: '900' },
  dpadArrowActive: { color: '#ffffff' },
  spinBtn: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    backgroundColor: 'rgba(6, 182, 212, 0.86)',
    borderColor: '#a5f3fc',
  },
  buildBtn: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    backgroundColor: 'rgba(180, 83, 9, 0.88)',
    borderColor: '#fdba74',
  },
  fireBtn: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    backgroundColor: 'rgba(37, 99, 235, 0.86)',
    borderColor: '#fde047',
  },
  auxBtnText: { color: '#ffffff', fontSize: 12, fontWeight: '900', lineHeight: 14 },
  btnDepressed: { transform: [{ scale: 0.91 }], backgroundColor: '#38bdf8' },
  runBtn: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(250, 204, 21, 0.84)',
    borderWidth: 2.5,
    borderColor: '#fef08a',
  },
  runBtnActive: { transform: [{ scale: 0.91 }], backgroundColor: '#fde047' },
  jumpBtn: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(225, 29, 46, 0.86)',
    borderWidth: 2.5,
    borderColor: '#fda4af',
  },
  jumpBtnActive: { transform: [{ scale: 0.91 }], backgroundColor: '#fb7185' },
  btnLetterDark: { color: '#422006', fontSize: 16, fontWeight: '900', lineHeight: 18 },
  btnSubDark: { color: '#713f12', fontSize: 6.5, fontWeight: '800' },
  btnLetterLight: { color: '#ffffff', fontSize: 16, fontWeight: '900', lineHeight: 18 },
  btnSubLight: { color: '#ffe4e6', fontSize: 6.5, fontWeight: '800' },
  btnSubLabel: { color: '#f8fafc', fontSize: 6.5, fontWeight: '800' },
});
