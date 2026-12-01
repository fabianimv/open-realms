import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { REALM_METAS, type SaveProgress } from '../game/types';

interface Props {
  visible: boolean;
  progress: SaveProgress;
  engineKind: 'native' | 'js';
  onStartRealm: (realmIndex: number) => void;
  onOpenSettings: () => void;
}

function formatTime(frames: number | null): string {
  if (frames == null) return '--:--';
  const secs = Math.floor(frames / 60);
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

const FEATURES = ['Aldeas y NPCs', 'Tienda', 'Cofres', 'Secretos', 'Desafíos', 'Jefes', 'Día/noche'];

export const TitleScreen: React.FC<Props> = ({ visible, progress, engineKind, onStartRealm, onOpenSettings }) => {
  if (!visible) return null;
  return (
    <View style={styles.overlay}>
      <View style={styles.topRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{engineKind === 'native' ? '🦀 MOTOR RUST NATIVO' : '🦀 MOTOR RUST (JS) • EXPO GO'}</Text>
        </View>
        <View style={styles.topRight}>
          <Text style={styles.statText}>★ {progress.highScore.toLocaleString()}</Text>
          <Text style={styles.statText}>● {progress.totalOrbs}</Text>
          <Pressable style={styles.gearBtn} onPress={onOpenSettings}>
            <Text style={styles.gearText}>⚙ AJUSTES</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.heroBox}>
        <Text style={styles.kicker}>SUPER PLOMERO BROS</Text>
        <Text style={styles.titleShadow}>REINOS ABIERTOS</Text>
        <Text style={styles.title}>REINOS ABIERTOS</Text>
        <View style={styles.chips}>
          {FEATURES.map((f) => (
            <Text key={f} style={styles.chip}>
              {f}
            </Text>
          ))}
        </View>
      </View>

      <View style={styles.cardsRow}>
        {REALM_METAS.map((meta, idx) => {
          const rec = progress.realms[idx];
          return (
            <Pressable key={meta.id} style={({ pressed }) => [styles.card, { borderColor: meta.accent }, pressed && styles.cardPressed]} onPress={() => onStartRealm(idx)}>
              <View style={styles.cardHeader}>
                <Text style={[styles.cardCode, { backgroundColor: meta.accent }]}>{meta.code}</Text>
                <Text style={styles.cardClear}>{rec?.cleared ? '👑 VENCIDO' : '▶ JUGAR'}</Text>
              </View>
              <Text style={styles.cardTitle}>{meta.name}</Text>
              <Text style={styles.cardTagline} numberOfLines={2}>
                {meta.tagline}
              </Text>
              <View style={styles.cardFooter}>
                <Text style={styles.metaPill}>🗺 {rec?.bestExploredPct ?? 0}%</Text>
                <Text style={styles.metaPill}>🏅 {rec?.bestRelics ?? 0}/5</Text>
                <Text style={styles.metaPill}>✦ {rec?.bestSecrets ?? 0}</Text>
                <Text style={styles.metaPill}>⏱ {formatTime(rec?.bestTimeFrames ?? null)}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(6, 9, 19, 0.55)',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: {
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderWidth: 1,
    borderColor: '#fb923c',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: { color: '#fdba74', fontSize: 10, fontWeight: '900', letterSpacing: 0.6 },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statText: { color: '#fef08a', fontSize: 12, fontWeight: '900' },
  gearBtn: {
    backgroundColor: 'rgba(30, 41, 59, 0.92)',
    borderWidth: 1,
    borderColor: '#64748b',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  gearText: { color: '#f8fafc', fontSize: 11, fontWeight: '800' },
  heroBox: { alignItems: 'center' },
  kicker: { color: '#fde047', fontSize: 12, fontWeight: '900', letterSpacing: 4 },
  titleShadow: {
    position: 'absolute',
    top: 19,
    color: '#7c2d12',
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: 3,
    transform: [{ translateX: 3 }, { translateY: 3 }],
  },
  title: { color: '#ffffff', fontSize: 40, fontWeight: '900', letterSpacing: 3 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 5, marginTop: 4 },
  chip: {
    color: '#e0f2fe',
    fontSize: 9,
    fontWeight: '800',
    backgroundColor: 'rgba(14, 116, 144, 0.55)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
    overflow: 'hidden',
  },
  cardsRow: { flexDirection: 'row', gap: 10, justifyContent: 'center', alignItems: 'stretch' },
  card: {
    flex: 1,
    maxWidth: 270,
    backgroundColor: 'rgba(15, 23, 42, 0.93)',
    borderRadius: 14,
    borderWidth: 2,
    padding: 10,
    justifyContent: 'space-between',
  },
  cardPressed: { transform: [{ scale: 0.97 }], opacity: 0.9 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 },
  cardCode: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: 'hidden',
  },
  cardClear: { color: '#fde047', fontSize: 10, fontWeight: '900' },
  cardTitle: { color: '#f8fafc', fontSize: 14, fontWeight: '900', marginBottom: 2 },
  cardTagline: { color: '#94a3b8', fontSize: 10, lineHeight: 13, marginBottom: 6 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaPill: { color: '#e2e8f0', fontSize: 9.5, fontWeight: '800' },
});
