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
  { id: 'title', name: 'Reinos Abiertos', desc: 'Tema principal de la portada', icon: '👑' },
  { id: 'roots_day', name: 'Pradera de Raíces', desc: 'R-1 de día: alegre y campestre', icon: '🌳' },
  { id: 'roots_night', name: 'Noche de Luciérnagas', desc: 'R-1 de noche: tranquila y estrellada', icon: '🌙' },
  { id: 'caves', name: 'Cuevas de Cristal', desc: 'Bajo tierra, con eco', icon: '💎' },
  { id: 'ink', name: 'Calipso de Tinta', desc: 'R-2: puertos y barcos piratas', icon: '🏴‍☠️' },
  { id: 'magnet', name: 'Fábrica Magnética', desc: 'R-3: muelles e industria', icon: '🧲' },
  { id: 'abyss', name: 'La Fosa Abisal', desc: 'R-3 en lo más hondo del mar', icon: '🌊' },
  { id: 'sky', name: 'Cumbres del Cielo', desc: 'R-4: aventura entre las nubes', icon: '☁️' },
  { id: 'storm', name: 'Tormenta', desc: 'R-4 bajo los rayos', icon: '⚡' },
  { id: 'clock', name: 'Caja de Música', desc: 'R-5: la Relojería Eterna', icon: '⏰' },
  { id: 'symphony', name: 'Sinfonía Celeste', desc: 'R-6: marcha al compás de los bloques', icon: '🎼' },
  { id: 'aurora', name: 'Vals de la Aurora', desc: 'R-7: cristal y copos bajo la aurora', icon: '❄️' },
  { id: 'forge', name: 'Yunque de Magma', desc: 'R-8: el galope de la Forja de Magma', icon: '🌋' },
  { id: 'mirror', name: 'Reflejos de Azogue', desc: 'R-9: la melodía vuelve al revés, como en un espejo', icon: '🪞' },
  { id: 'bubble', name: 'Pompas al Sol', desc: 'R-10: la melodía salta y revienta como las pompas de la laguna', icon: '🫧' },
  { id: 'lantern', name: 'Faroles en la Niebla', desc: 'R-11: notas largas que se encienden y se apagan entre los árboles', icon: '🏮' },
  { id: 'garden', name: 'Té en el Jardín', desc: 'R-12: saltos de octava que se encogen y se agrandan, como tú', icon: '🌻' },
  { id: 'observatory', name: 'Órbitas al Revés', desc: 'R-13: una melodía que sube y luego cae al revés, como la gravedad', icon: '🔭' },
  { id: 'workshop', name: 'Pliegue a Pliegue', desc: 'R-14: notas cortas como tijeretazos y un bajo que salta como una rana de papel', icon: '✂️' },
  { id: 'dunes', name: 'Caravana de Arena', desc: 'R-15: una melodía que se mece al paso de los camellos, con cascabeles de caravana', icon: '🐪' },
  { id: 'dreams', name: 'Canción de Cuna Estelar', desc: 'R-16: una nana de caja de música que se mece despacio, como una cuna bajo la luna', icon: '🌙' },
  { id: 'fireworks', name: 'Noche de Pólvora', desc: 'R-17: una melodía que sube como un cohete y estalla en arpegios de colores', icon: '🎆' },
  { id: 'railway', name: 'Vapor de las Cumbres', desc: 'R-18: una marcha de ferrocarril con un bajo que traquetea como las ruedas sobre los rieles', icon: '🚂' },
  { id: 'power', name: 'Carrera Prisma', desc: '¡Invencible con la Estrella Prisma!', icon: '🌈' },
  { id: 'boss', name: 'Guardián', desc: 'La batalla contra los jefes', icon: '🔥' },
];

export const MusicRoomModal: React.FC<Props> = ({ visible, playing, onPlay, onClose }) => {
  if (!visible) return null;
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>🎵 SALA DE MÚSICA</Text>
            <Text style={styles.sub}>Toca un tema para escucharlo • chiptune original de 4 canales</Text>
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
