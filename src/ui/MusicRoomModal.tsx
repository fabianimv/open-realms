// ============================================================================
// Sala de Música: escucha cualquier tema del juego desde la portada.
// ============================================================================

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { BgmTrackId } from '../game/types';

interface Props {
  visible: boolean;
  playing: BgmTrackId | null;
  onPlay: (track: BgmTrackId) => void;
  onClose: () => void;
}

const TRACKS: Array<{ id: BgmTrackId; name: string; desc: string; icon: string }> = [
  { id: 'title', name: 'Open Realms', desc: 'Main theme from the title screen', icon: '👑' },
  { id: 'roots_day', name: 'Root Meadow', desc: 'R-1 by day: cheerful and countryside', icon: '🌳' },
  { id: 'roots_night', name: 'Firefly Night', desc: 'R-1 by night: calm and starry', icon: '🌙' },
  { id: 'caves', name: 'Crystal Caves', desc: 'Underground, with an echo', icon: '💎' },
  { id: 'ink', name: 'Ink Calypso', desc: 'R-2: harbors and pirate ships', icon: '🏴‍☠️' },
  { id: 'magnet', name: 'Magnetic Factory', desc: 'R-3: docks and industry', icon: '🧲' },
  { id: 'abyss', name: 'The Abyssal Trench', desc: 'R-3 in the deepest part of the sea', icon: '🌊' },
  { id: 'sky', name: 'Sky Peaks', desc: 'R-4: adventure among the clouds', icon: '☁️' },
  { id: 'storm', name: 'Thunderstorm', desc: 'R-4 under the lightning', icon: '⚡' },
  { id: 'clock', name: 'Music Box', desc: 'R-5: the Eternal Clockworks', icon: '⏰' },
  { id: 'symphony', name: 'Celestial Symphony', desc: 'R-6: a march to the beat of the blocks', icon: '🎼' },
  { id: 'aurora', name: 'Aurora Waltz', desc: 'R-7: crystal and snowflakes under the aurora', icon: '❄️' },
  { id: 'forge', name: 'Magma Anvil', desc: 'R-8: the gallop of the Magma Forge', icon: '🌋' },
  { id: 'mirror', name: 'Quicksilver Reflections', desc: 'R-9: the melody plays backwards, like in a mirror', icon: '🪞' },
  { id: 'bubble', name: 'Bubbles in the Sun', desc: 'R-10: the melody bounces and pops like the lagoon\'s bubbles', icon: '🫧' },
  { id: 'lantern', name: 'Lanterns in the Fog', desc: 'R-11: long notes that light up and fade among the trees', icon: '🏮' },
  { id: 'garden', name: 'Tea in the Garden', desc: 'R-12: octave jumps that shrink and grow, just like you', icon: '🌻' },
  { id: 'observatory', name: 'Upside-Down Orbits', desc: 'R-13: a melody that rises and then falls upside down, like gravity', icon: '🔭' },
  { id: 'workshop', name: 'Fold by Fold', desc: 'R-14: short notes like scissor snips and a bass that hops like a paper frog', icon: '✂️' },
  { id: 'dunes', name: 'Sand Caravan', desc: 'R-15: a melody that sways to the camels\' stride, with caravan bells', icon: '🐪' },
  { id: 'dreams', name: 'Starry Lullaby', desc: 'R-16: a music-box lullaby that rocks slowly, like a cradle under the moon', icon: '🌙' },
  { id: 'fireworks', name: 'Powder Night', desc: 'R-17: a melody that shoots up like a rocket and bursts into colorful arpeggios', icon: '🎆' },
  { id: 'railway', name: 'Steam of the Peaks', desc: 'R-18: a railway march with a bass that clatters like wheels on the rails', icon: '🚂' },
  { id: 'tides', name: 'Moon Tide', desc: 'R-19: a harbor shanty that sways in threes like waves against the pier', icon: '🌊' },
  { id: 'seasons', name: 'Wheel of the Year', desc: 'R-20: four bars for each season, from a bouncy spring to a still, bell-like winter', icon: '🍂' },
  { id: 'power', name: 'Prism Rush', desc: 'Invincible with the Prism Star!', icon: '🌈' },
  { id: 'boss', name: 'Guardian', desc: 'The battle against the bosses', icon: '🔥' },
];

export const MusicRoomModal: React.FC<Props> = ({ visible, playing, onPlay, onClose }) => {
  if (!visible) return null;
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>🎵 MUSIC ROOM</Text>
            <Text style={styles.sub}>Tap a track to listen • original 4-channel chiptune</Text>
          </View>
          <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
            <Text style={styles.closeTxt}>✕</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          {TRACKS.map((tr) => {
            const on = playing === tr.id;
            return (
              <Pressable key={tr.id} style={({ pressed }) => [styles.item, on ? styles.itemOn : styles.itemOff, pressed && styles.pressed]} onPress={() => onPlay(tr.id)}>
                <Text style={styles.icon}>{tr.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.itemTitle, on && styles.playing]}>
                    {on ? '▶ ' : ''}
                    {tr.name}
                  </Text>
                  <Text style={styles.itemDesc}>{tr.desc}</Text>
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
