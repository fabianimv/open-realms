import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { REALM_TILE, type RealmWorld } from '../game/types';

interface Props {
  visible: boolean;
  world: RealmWorld;
  onTeleport: (shrineIndex: number) => void;
  onClose: () => void;
}

export const WorldMapModal: React.FC<Props> = ({ visible, world, onTeleport, onClose }) => {
  if (!visible) return null;

  const mapW = 300;
  const mapH = Math.round((world.rows / world.cols) * mapW);
  const pxPctX = ((world.player.x + world.player.w * 0.5) / (world.cols * REALM_TILE)) * mapW;
  const pxPctY = ((world.player.y + world.player.h * 0.5) / (world.rows * REALM_TILE)) * mapH;

  const fragsGot =
    world.fragments.filter((f) => f.taken).length + world.beacons.filter((b) => b.lit).length;

  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>MAPA DE {world.name}</Text>
            <Text style={styles.sub}>
              Objetivo: {fragsGot}/{world.fragmentsNeeded} • Reliquias: {world.relicsCollected}/{world.relicsTotal} •{' '}
              {world.engineBackend === 'rust' ? '🦀 Rust Nativo' : '⚡ Expo Go'}
            </Text>
          </View>
          <Pressable style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeTxt}>✕</Text>
          </Pressable>
        </View>

        <View style={styles.body}>
          {/* Mapa visual con santuarios interactivos */}
          <View style={[styles.mapBox, { width: mapW, height: mapH }]}>
            {world.shrines.map((s) => {
              const sx = (s.x / (world.cols * REALM_TILE)) * mapW;
              const sy = (s.y / (world.rows * REALM_TILE)) * mapH;
              return (
                <Pressable
                  key={s.id}
                  disabled={!s.active}
                  onPress={() => onTeleport(s.id)}
                  style={[
                    styles.shrineDot,
                    s.active ? styles.shrineActive : styles.shrineLocked,
                    { left: sx - 8, top: sy - 8 },
                  ]}
                >
                  <Text style={styles.shrineNum}>{s.id + 1}</Text>
                </Pressable>
              );
            })}

            {world.fragments
              .filter((f) => !f.taken)
              .map((f) => (
                <View
                  key={f.id}
                  style={[
                    styles.fragDot,
                    {
                      left: (f.x / (world.cols * REALM_TILE)) * mapW - 4,
                      top: (f.y / (world.rows * REALM_TILE)) * mapH - 4,
                    },
                  ]}
                />
              ))}

            {world.beacons
              .filter((b) => !b.lit)
              .map((b) => (
                <View
                  key={b.id}
                  style={[
                    styles.fragDot,
                    {
                      backgroundColor: b.color === 1 ? '#3b82f6' : b.color === 2 ? '#f97316' : '#22c55e',
                      left: (b.x / (world.cols * REALM_TILE)) * mapW - 4,
                      top: (b.y / (world.rows * REALM_TILE)) * mapH - 4,
                    },
                  ]}
                />
              ))}

            <View style={[styles.playerDot, { left: pxPctX - 5, top: pxPctY - 5 }]} />
          </View>

          {/* Lista rápida de santuarios para viajar con 1 toque */}
          <ScrollView style={styles.shrineList} showsVerticalScrollIndicator={false}>
            <Text style={styles.listHeader}>VIAJE RÁPIDO A SANTUARIOS</Text>
            {world.shrines.map((s) => (
              <Pressable
                key={s.id}
                disabled={!s.active}
                onPress={() => onTeleport(s.id)}
                style={[styles.shrineRow, s.active ? styles.shrineRowActive : styles.shrineRowDisabled]}
              >
                <Text style={styles.shrineRowTitle}>
                  {s.active ? '✦ ' : '🔒 '}
                  {s.id + 1}. {s.name}
                </Text>
                <Text style={styles.shrineRowAction}>{s.active ? 'IR ▶' : 'SIN ACTIVAR'}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(2, 6, 23, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '94%',
    maxWidth: 680,
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#38bdf8',
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: { color: '#f8fafc', fontSize: 16, fontWeight: '900' },
  sub: { color: '#94a3b8', fontSize: 11, marginTop: 2 },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeTxt: { color: '#f8fafc', fontSize: 15, fontWeight: '900' },
  body: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  mapBox: {
    backgroundColor: '#020617',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#334155',
    position: 'relative',
    overflow: 'hidden',
  },
  shrineDot: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shrineActive: { backgroundColor: '#eab308', borderWidth: 1.5, borderColor: '#fef9c3' },
  shrineLocked: { backgroundColor: '#334155', borderWidth: 1, borderColor: '#64748b' },
  shrineNum: { color: '#020617', fontSize: 9, fontWeight: '900' },
  fragDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#f472b6',
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  playerDot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4ade80',
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },
  shrineList: { flex: 1, maxHeight: 180 },
  listHeader: { color: '#38bdf8', fontSize: 10, fontWeight: '900', marginBottom: 6, letterSpacing: 1 },
  shrineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 5,
  },
  shrineRowActive: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#eab308' },
  shrineRowDisabled: { backgroundColor: '#090f1d', opacity: 0.55 },
  shrineRowTitle: { color: '#f8fafc', fontSize: 11, fontWeight: '800' },
  shrineRowAction: { color: '#fde047', fontSize: 10, fontWeight: '900' },
});
