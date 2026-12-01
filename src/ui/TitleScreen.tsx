import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { REALM_METAS, type SaveProgress } from '../game/types';

interface Props {
  visible: boolean;
  progress: SaveProgress;
  rustNative: boolean;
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

export const TitleScreen: React.FC<Props> = ({
  visible,
  progress,
  rustNative,
  onStartRealm,
  onOpenSettings,
}) => {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.topRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {rustNative ? '🦀 MOTOR RUST NATIVO 60HZ' : '🦀 REINOS ABIERTOS 2.0 • EXPO GO'}
          </Text>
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
        <Text style={styles.kicker}>MUNDO ABIERTO DE EXPLORACIÓN EN RUST</Text>
        <Text style={styles.title}>REINOS ABIERTOS</Text>
        <Text style={styles.subtitle}>
          3 mundos enormes interconectados • Dash (B), Pisotón Sísmico (▼) y Jefes Guardianes
        </Text>
      </View>

      <View style={styles.cardsRow}>
        {REALM_METAS.map((meta, idx) => {
          const rec = progress.realms[idx];
          return (
            <Pressable
              key={meta.id}
              style={[styles.card, { borderColor: meta.accent }]}
              onPress={() => onStartRealm(idx)}
            >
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
                <Text style={styles.metaPill}>🏅 {rec?.bestRelics ?? 0}/3</Text>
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
    backgroundColor: 'rgba(6, 9, 19, 0.72)',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderWidth: 1,
    borderColor: '#38bdf8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: { color: '#7dd3fc', fontSize: 10, fontWeight: '900', letterSpacing: 0.6 },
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
  heroBox: { alignItems: 'center', marginVertical: 4 },
  kicker: { color: '#fde047', fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  title: { color: '#ffffff', fontSize: 34, fontWeight: '900', letterSpacing: 2, marginTop: 2 },
  subtitle: { color: '#cbd5e1', fontSize: 11, fontWeight: '700', marginTop: 2, textAlign: 'center' },
  cardsRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    alignItems: 'stretch',
  },
  card: {
    flex: 1,
    maxWidth: 260,
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    borderRadius: 14,
    borderWidth: 2,
    padding: 11,
    justifyContent: 'space-between',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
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
  cardTitle: { color: '#f8fafc', fontSize: 14, fontWeight: '900', marginBottom: 3 },
  cardTagline: { color: '#94a3b8', fontSize: 10, lineHeight: 13, marginBottom: 8 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaPill: { color: '#e2e8f0', fontSize: 10, fontWeight: '800' },
});
