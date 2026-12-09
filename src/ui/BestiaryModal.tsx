import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlendMode, Canvas, Picture, Skia, createPicture } from '@shopify/react-native-skia';
import { BEASTS, GUARDIANS, beastSprite, speciesSeen, totalKills } from '../game/bestiary';
import { getRenderAssets } from '../game/render/assets';
import { REALM_METAS, type SaveProgress } from '../game/types';
import { tr, trf } from '../i18n';

interface Props {
  visible: boolean;
  progress: SaveProgress;
  onClose: () => void;
}

/** Pestaña: un reino (0..12) o los guardianes (-1) */
type Tab = number;
const GUARDIAN_TAB = -1;

let silhouette: ReturnType<typeof Skia.Paint> | null = null;
function silhouettePaint() {
  if (!silhouette) {
    silhouette = Skia.Paint();
    silhouette.setColorFilter(Skia.ColorFilter.MakeBlend(Skia.Color('#334155'), BlendMode.SrcIn));
  }
  return silhouette;
}

/** Miniatura de un sprite del atlas (silueta si la especie no se ha visto) */
const Thumb: React.FC<{ sprite: string; size: number; hidden: boolean }> = React.memo(({ sprite, size, hidden }) => {
  const picture = useMemo(() => {
    const a = getRenderAssets();
    const f = a.frames.get(sprite);
    return createPicture((c) => {
      if (!f) return;
      // Llena el cuadro (hasta 3x); el atlas se muestrea sin suavizado
      const k = Math.min(3, (size - 4) / f.w, (size - 4) / f.h);
      const dw = f.w * k;
      const dh = f.h * k;
      c.drawImageRectOptions(
        a.atlas,
        f.src,
        Skia.XYWHRect((size - dw) / 2, (size - dh) / 2, dw, dh),
        a.sampling.filter,
        a.sampling.mipmap,
        hidden ? silhouettePaint() : a.spritePaint
      );
    });
  }, [sprite, size, hidden]);
  return (
    <Canvas style={{ width: size, height: size }}>
      <Picture picture={picture} />
    </Canvas>
  );
});

export const BestiaryModal: React.FC<Props> = ({ visible, progress, onClose }) => {
  const [tab, setTab] = useState<Tab>(0);
  if (!visible) return null;
  const book = progress.bestiary ?? {};
  const seen = speciesSeen(progress);
  const kills = totalKills(progress);
  const beasts = BEASTS.filter((b) => b.realms[0] === tab);
  const realmSeen = (i: number) => BEASTS.filter((b) => b.realms[0] === i && book[b.kind]).length;
  const realmTotal = (i: number) => BEASTS.filter((b) => b.realms[0] === i).length;
  const bossesDown = GUARDIANS.filter((g) => progress.realms[g.realm]?.cleared).length;
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{trf('📖 BESTIARY {0}/{1}', seen, BEASTS.length)}</Text>
            <Text style={styles.sub}>
              {trf('Species are discovered when you see them on screen • {0} enemies defeated • Guardians {1}/{2}', kills.toLocaleString(), bossesDown, GUARDIANS.length)}
            </Text>
          </View>
          <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
            <Text style={styles.closeTxt}>✕</Text>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
          {REALM_METAS.map((m, i) => {
            const done = realmSeen(i) === realmTotal(i) && realmTotal(i) > 0;
            return (
              <Pressable key={m.id} onPress={() => setTab(i)} style={[styles.tab, { borderColor: m.accent }, tab === i && { backgroundColor: m.accent }]}>
                <Text style={[styles.tabTxt, tab === i && styles.tabTxtOn]}>
                  {m.code} {done ? '✓' : `${realmSeen(i)}/${realmTotal(i)}`}
                </Text>
              </Pressable>
            );
          })}
          <Pressable onPress={() => setTab(GUARDIAN_TAB)} style={[styles.tab, styles.tabBoss, tab === GUARDIAN_TAB && styles.tabBossOn]}>
            <Text style={[styles.tabTxt, tab === GUARDIAN_TAB && styles.tabTxtOn]}>
              {trf('👑 GUARDIANS {0}/{1}', bossesDown, GUARDIANS.length)}
            </Text>
          </Pressable>
        </ScrollView>
        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          {tab === GUARDIAN_TAB
            ? GUARDIANS.map((g) => {
                const rec = progress.realms[g.realm];
                const down = rec?.cleared === true;
                return (
                  <View key={g.kind} style={[styles.item, down ? styles.itemBoss : styles.itemOff]}>
                    <Thumb sprite={g.sprite} size={60} hidden={!down} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.itemTitle, !down && styles.dim]}>{down ? tr(g.name) : '???'}</Text>
                      <Text style={styles.realmTag}>
                        {REALM_METAS[g.realm]?.code} {tr(REALM_METAS[g.realm]?.name ?? '')}
                      </Text>
                      <Text style={styles.itemDesc}>{tr(down ? g.tip : "Beat this realm's guardian to meet it.")}</Text>
                      {down && (
                        <Text style={styles.count}>
                          {tr('👑 Beaten')}
                          {rec?.fury ? `  ${tr('🔥 Rematch won')}` : ''}
                        </Text>
                      )}
                    </View>
                  </View>
                );
              })
            : beasts.map((b) => {
                const e = book[b.kind];
                const known = !!e;
                const also = b.realms.slice(1).map((r) => REALM_METAS[r]?.code).filter(Boolean);
                return (
                  <View key={b.kind} style={[styles.item, known ? styles.itemOn : styles.itemOff]}>
                    <Thumb sprite={beastSprite(b.kind)} size={48} hidden={!known} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.itemTitle, !known && styles.dim]}>{known ? tr(b.name) : '???'}</Text>
                      <Text style={styles.itemDesc}>{tr(known ? b.tip : "You haven't seen it yet. Explore this realm.")}</Text>
                      {known && (
                        <Text style={styles.count}>
                          {b.invincible ? tr('🛡 INVINCIBLE') : trf('⚔ {0} defeated', e.kills.toLocaleString())}
                          {e.golden > 0 ? `  ${trf('👑 {0} golden', e.golden)}` : ''}
                        </Text>
                      )}
                      {also.length > 0 && <Text style={styles.realmTag}>{trf('Also in {0}', also.join(', '))}</Text>}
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
    maxWidth: 820,
    maxHeight: '94%',
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#4ade80',
    padding: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 8 },
  title: { color: '#86efac', fontSize: 15, fontWeight: '900' },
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
  tabs: { gap: 5, paddingBottom: 8 },
  tab: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1, backgroundColor: '#0b1222' },
  tabBoss: { borderColor: '#facc15' },
  tabBossOn: { backgroundColor: '#a16207' },
  tabTxt: { color: '#cbd5e1', fontSize: 10, fontWeight: '800' },
  tabTxtOn: { color: '#ffffff' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  item: {
    width: '49.2%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  itemOn: { backgroundColor: 'rgba(20, 83, 45, 0.5)', borderColor: '#4ade80' },
  itemBoss: { backgroundColor: 'rgba(113, 63, 18, 0.55)', borderColor: '#facc15' },
  itemOff: { backgroundColor: '#0b1222', borderColor: '#1e293b' },
  itemTitle: { color: '#f0fdf4', fontSize: 12, fontWeight: '900' },
  dim: { color: '#64748b' },
  itemDesc: { color: '#94a3b8', fontSize: 10, marginTop: 1 },
  count: { color: '#fde68a', fontSize: 10, fontWeight: '800', marginTop: 2 },
  realmTag: { color: '#64748b', fontSize: 9, marginTop: 1 },
});
