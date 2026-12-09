// ============================================================================
// Sala de Música: escucha cualquier tema del juego desde la portada.
// ============================================================================

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { BgmTrackId } from '../game/types';
import { MUSIC_TRACKS } from '../audio/trackList';
import { tr } from '../i18n';

interface Props {
  visible: boolean;
  playing: BgmTrackId | null;
  onPlay: (track: BgmTrackId) => void;
  onClose: () => void;
}

export const MusicRoomModal: React.FC<Props> = ({ visible, playing, onPlay, onClose }) => {
  if (!visible) return null;
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{tr('🎵 MUSIC ROOM')}</Text>
            <Text style={styles.sub}>{tr('Tap a track to listen • original 4-channel chiptune')}</Text>
          </View>
          <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
            <Text style={styles.closeTxt}>✕</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          {MUSIC_TRACKS.map((track) => {
            const on = playing === track.id;
            return (
              <Pressable key={track.id} style={({ pressed }) => [styles.item, on ? styles.itemOn : styles.itemOff, pressed && styles.pressed]} onPress={() => onPlay(track.id)}>
                <Text style={styles.icon}>{track.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.itemTitle, on && styles.playing]}>
                    {on ? '▶ ' : ''}
                    {tr(track.name)}
                  </Text>
                  <Text style={styles.itemDesc}>{tr(track.desc)}</Text>
                </View>
              </Pressable>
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
    borderColor: '#ec4899',
    padding: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  title: { color: '#f9a8d4', fontSize: 15, fontWeight: '900' },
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
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
  },
  itemOn: { backgroundColor: 'rgba(131, 24, 67, 0.55)', borderColor: '#ec4899' },
  itemOff: { backgroundColor: '#0b1222', borderColor: '#1e293b' },
  pressed: { opacity: 0.75 },
  icon: { fontSize: 16 },
  itemTitle: { color: '#fdf2f8', fontSize: 11, fontWeight: '900' },
  playing: { color: '#f9a8d4' },
  itemDesc: { color: '#94a3b8', fontSize: 9 },
});
