import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ACHIEVEMENTS } from '../game/achievements';
import type { SaveProgress } from '../game/types';
import { tr, trf } from '../i18n';

interface Props {
  visible: boolean;
  progress: SaveProgress;
  onClose: () => void;
}

export const AchievementsModal: React.FC<Props> = ({ visible, progress, onClose }) => {
  if (!visible) return null;
  const have = new Set(progress.achievements);
  const s = progress.stats;
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{trf('🏆 ACHIEVEMENTS {0}/{1}', have.size, ACHIEVEMENTS.length)}</Text>
            <Text style={styles.sub}>
              {trf('Chests {0} • Blocks {1} • Purchases {2} • Quests {3} • Guardians {4} • Challenges {5}', s.chests, s.blocks, s.buys, s.quests, s.bosses, s.rings)}
            </Text>
          </View>
          <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
            <Text style={styles.closeTxt}>✕</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          {ACHIEVEMENTS.map((a) => {
            const ok = have.has(a.id);
            return (
              <View key={a.id} style={[styles.item, ok ? styles.itemOn : styles.itemOff]}>
                <Text style={styles.icon}>{ok ? '🏆' : '🔒'}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.itemTitle, !ok && styles.dim]}>{tr(a.title)}</Text>
                  <Text style={styles.itemDesc}>{tr(a.desc)}</Text>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(2, 6, 23, 0.86)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  card: {
    width: '94%',
    maxWidth: 760,
    maxHeight: '92%',
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#facc15',
    padding: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  title: { color: '#fde047', fontSize: 15, fontWeight: '900' },
  sub: { color: '#94a3b8', fontSize: 10, marginTop: 2 },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeTxt: { color: '#f8fafc', fontSize: 15, fontWeight: '900' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  item: {
    width: '32.4%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  itemOn: { backgroundColor: 'rgba(113, 63, 18, 0.55)', borderColor: '#facc15' },
  itemOff: { backgroundColor: '#0b1222', borderColor: '#1e293b' },
  icon: { fontSize: 16 },
  itemTitle: { color: '#fef3c7', fontSize: 11, fontWeight: '900' },
  dim: { color: '#64748b' },
  itemDesc: { color: '#94a3b8', fontSize: 9 },
});
