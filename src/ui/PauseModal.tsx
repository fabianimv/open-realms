import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MEDAL_ICON, MEDAL_NAME, medalChecks, realmMedal } from '../game/medals';
import { REALM_METAS, type GameSettings, type RealmView } from '../game/types';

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
  world: RealmView | null;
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
  world,
  settings,
  onResume,
  onRestart,
  onOpenMap,
  onSelectRealm,
  onUpdateSettings,
  onQuitToTitle,
}) => {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  if (!visible) return null;

  // En horizontal (teléfono acostado) el menú se reparte en dos columnas para
  // que todo quepa; si aun así no cabe, se puede desplazar.
  const wide = mode === 'pause' && width >= 600 && width > height;
  const padH = Math.max(insets.left, insets.right, 12);
  const padV = Math.max(insets.top, insets.bottom, 8);
  const cardMaxH = height - padV * 2;
  // Tamaños de letra según el ancho real, para que nada se corte a media palabra
  const cardW = Math.min(width - padH * 2, wide ? 860 : 520);
  // En dos columnas, la derecha (reinos y preferencias) es un poco más ancha
  const inner = cardW - 28 - (wide ? 14 : 0);
  const leftW = wide ? inner * 0.45 : inner;
  const rightW = wide ? inner * 0.55 : inner;
  const btnInner = (leftW - 8) / 2 - 18;
  const btnFont = Math.max(9.5, Math.min(12, btnInner / 13));
  const mapLabel = btnInner < 128 ? '🗺 MAPA' : '🗺 MAPA Y SANTUARIOS';
  const chipsPerRow = wide || rightW < 420 ? 4 : REALM_METAS.length;
  const realmFont = Math.max(7, Math.min(9.5, ((rightW - 6 * (chipsPerRow - 1)) / chipsPerRow - 11) / 8.6));

  const actions = (
    <View style={styles.btnGrid}>
      <Pressable style={[styles.btn, styles.btnPrimary]} onPress={onResume}>
        <Text style={[styles.btnTxt, { fontSize: btnFont }]} numberOfLines={1} adjustsFontSizeToFit>
          ▶ CONTINUAR
        </Text>
      </Pressable>
      <Pressable style={[styles.btn, styles.btnMap]} onPress={onOpenMap}>
        <Text style={[styles.btnTxt, { fontSize: btnFont }]} numberOfLines={1} adjustsFontSizeToFit>
          {mapLabel}
        </Text>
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
        <Text style={[styles.btnTxt, { fontSize: btnFont }]} numberOfLines={1} adjustsFontSizeToFit>
          ↺ REINICIAR REINO
        </Text>
      </Pressable>
      <Pressable style={styles.btn} onPress={onQuitToTitle}>
        <Text style={[styles.btnTxt, { fontSize: btnFont }]} numberOfLines={1} adjustsFontSizeToFit>
          🏠 GUARDAR Y SALIR
        </Text>
      </Pressable>
    </View>
  );

  const medals = world ? (
    <View style={styles.medalBox}>
      <Text style={styles.medalTitle}>
        {MEDAL_ICON[realmMedal(world)]} MEDALLA DEL REINO: {MEDAL_NAME[realmMedal(world)]}
      </Text>
      <View style={styles.medalRow}>
        {medalChecks(world).map((c) => (
          <Text key={c.label} style={[styles.medalItem, c.done && styles.medalDone]}>
            {c.done ? '✓' : '○'} {MEDAL_ICON[c.tier]} {c.label}
          </Text>
        ))}
      </View>
    </View>
  ) : null;

  const help = (
    <Text style={styles.help}>
      A saltar/nadar/planear • B dash (Super Taladro a los lados) • B + ▲ Super Taladro hacia arriba • X herramienta • Y
      secundaria (mantén: volver al santuario) • ▲ hablar y comprar • ▼ en el aire: pisotón sísmico (rompe grietas) • 🧱
      construir: bajo tus pies en el aire o en el agua, delante en el suelo (puentes y escalones)
    </Text>
  );

  const realms = (
    <>
      <Text style={styles.sectionLabel}>CAMBIAR DE REINO AL INSTANTE</Text>
      <View style={styles.realmGrid}>
        {REALM_METAS.map((m, idx) => (
          <Pressable
            key={m.id}
            onPress={() => onSelectRealm(idx)}
            style={[
              styles.realmChip,
              { flexBasis: chipsPerRow === 4 ? '22%' : `${(86 / chipsPerRow).toFixed(1)}%` },
              idx === realmIndex && { borderColor: m.accent, backgroundColor: '#1e293b' },
            ]}
          >
            <Text style={[styles.realmCode, { color: m.accent }]}>{m.code}</Text>
            <Text style={[styles.realmChipTxt, { fontSize: realmFont }]} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.75}>
              {m.name}
            </Text>
          </Pressable>
        ))}
      </View>
    </>
  );

  const prefs = (
    <>
      <Text style={styles.sectionLabel}>PREFERENCIAS</Text>
      <View style={styles.settingsGrid}>
        <Pressable
          style={[styles.toggle, settings.soundEnabled && styles.toggleOn]}
          onPress={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
        >
          <Text style={styles.toggleTxt} numberOfLines={1} adjustsFontSizeToFit>
            🔊 SFX: {settings.soundEnabled ? 'ON' : 'OFF'}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.toggle, settings.musicEnabled && styles.toggleOn]}
          onPress={() => onUpdateSettings({ musicEnabled: !settings.musicEnabled })}
        >
          <Text style={styles.toggleTxt} numberOfLines={1} adjustsFontSizeToFit>
            🎵 Música: {settings.musicEnabled ? 'ON' : 'OFF'}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.toggle, settings.hapticsEnabled && styles.toggleOn]}
          onPress={() => onUpdateSettings({ hapticsEnabled: !settings.hapticsEnabled })}
        >
          <Text style={styles.toggleTxt} numberOfLines={1} adjustsFontSizeToFit>
            📳 Vibración: {settings.hapticsEnabled ? 'ON' : 'OFF'}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.toggle, settings.showCompass && styles.toggleOn]}
          onPress={() => onUpdateSettings({ showCompass: !settings.showCompass })}
        >
          <Text style={styles.toggleTxt} numberOfLines={1} adjustsFontSizeToFit>
            🧭 Brújula: {settings.showCompass ? 'ON' : 'OFF'}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.toggle, styles.toggleWide, settings.controlScale > 1.01 && styles.toggleOn]}
          onPress={() => onUpdateSettings({ controlScale: nextControlScale(settings.controlScale) })}
        >
          <Text style={styles.toggleTxt} numberOfLines={1} adjustsFontSizeToFit>
            🎮 Controles: {controlScaleLabel(settings.controlScale)}
          </Text>
        </Pressable>
      </View>
    </>
  );

  return (
    <View style={[styles.backdrop, { paddingHorizontal: padH, paddingVertical: padV }]}>
      <View style={[styles.card, wide ? styles.cardWide : null, { maxHeight: cardMaxH }]}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator
          bounces={false}
        >
          <Text style={styles.title}>{mode === 'pause' ? 'PAUSA' : 'AJUSTES'}</Text>

          {mode === 'pause' && wide ? (
            <View style={styles.columns}>
              <View style={[styles.column, { flex: 0.9 }]}>
                {actions}
                {medals}
                {help}
              </View>
              <View style={[styles.column, { flex: 1.1 }]}>
                {realms}
                {prefs}
              </View>
            </View>
          ) : (
            <>
              {mode === 'pause' ? (
                <>
                  {actions}
                  {medals}
                  {help}
                  {realms}
                </>
              ) : null}
              {prefs}
            </>
          )}

          {mode === 'settings' ? (
            <Pressable style={[styles.btn, styles.btnPrimary, styles.btnSolo]} onPress={onResume}>
              <Text style={styles.btnTxt}>✓ LISTO</Text>
            </Pressable>
          ) : null}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(2, 6, 23, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#475569',
    overflow: 'hidden',
  },
  cardWide: { maxWidth: 860 },
  scroll: { flexGrow: 0 },
  scrollContent: { padding: 14 },
  columns: { flexDirection: 'row', gap: 14 },
  column: { flex: 1, minWidth: 0 },
  title: { color: '#f8fafc', fontSize: 18, fontWeight: '900', textAlign: 'center', marginBottom: 10 },
  btnGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  btn: {
    flexGrow: 1,
    flexBasis: '46%',
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#475569',
    paddingVertical: 11,
    paddingHorizontal: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnPrimary: { backgroundColor: '#16a34a', borderColor: '#4ade80' },
  btnSolo: { flexGrow: 0, flexBasis: 'auto', marginTop: 12 },
  btnMap: { backgroundColor: '#0284c7', borderColor: '#38bdf8' },
  btnTxt: { color: '#ffffff', fontSize: 12, fontWeight: '900' },
  medalBox: {
    marginTop: 4,
    padding: 8,
    borderRadius: 10,
    backgroundColor: 'rgba(30, 41, 59, 0.85)',
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  medalTitle: { color: '#fde68a', fontSize: 11, fontWeight: '900', letterSpacing: 0.5 },
  medalRow: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 10, rowGap: 3, marginTop: 4 },
  medalItem: { color: '#94a3b8', fontSize: 10, fontWeight: '700' },
  medalDone: { color: '#86efac' },
  help: { color: '#94a3b8', fontSize: 9.5, lineHeight: 13, marginTop: 8, textAlign: 'center' },
  sectionLabel: { color: '#94a3b8', fontSize: 10, fontWeight: '900', marginTop: 8, marginBottom: 6, letterSpacing: 1 },
  realmGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 4 },
  realmChip: {
    flexGrow: 1,
    flexBasis: '22%',
    minHeight: 48,
    backgroundColor: '#090f1d',
    borderWidth: 1.5,
    borderColor: '#334155',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  realmCode: { fontSize: 10, fontWeight: '900', marginBottom: 1 },
  realmChipTxt: { color: '#e2e8f0', fontSize: 9.5, fontWeight: '800', textAlign: 'center' },
  settingsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  toggle: {
    flexGrow: 1,
    flexBasis: '46%',
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingVertical: 9,
    paddingHorizontal: 6,
    borderRadius: 8,
    alignItems: 'center',
  },
  toggleWide: { flexBasis: '100%' },
  toggleOn: { borderColor: '#38bdf8', backgroundColor: '#0c4a6e' },
  toggleTxt: { color: '#f8fafc', fontSize: 11, fontWeight: '800' },
});
