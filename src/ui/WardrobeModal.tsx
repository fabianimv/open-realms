import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Canvas, Picture, Skia, createPicture } from '@shopify/react-native-skia';
import { OUTFITS, outfitUnlocked, unlockedOutfits } from '../game/outfits';
import { getRenderAssets, outfitImage } from '../game/render/assets';
import { REALM_METAS, type SaveProgress } from '../game/types';
import { tr, trf } from '../i18n';

interface Props {
  visible: boolean;
  progress: SaveProgress;
  /** Traje puesto ahora */
  current: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}

let dimPaint: ReturnType<typeof Skia.Paint> | null = null;
function lockedPaint() {
  if (!dimPaint) {
    dimPaint = Skia.Paint();
    dimPaint.setAlphaf(0.3);
  }
  return dimPaint;
}

/** Rumbo de pie con un traje (se ve apagado si aún no lo ganas) */
const OutfitThumb: React.FC<{ id: string; size: number; locked: boolean }> = React.memo(({ id, size, locked }) => {
  const picture = useMemo(() => {
    const a = getRenderAssets();
    const img = outfitImage(id);
    return createPicture((c) => {
      const k = Math.floor(Math.min(size / img.w, size / img.h));
      const dw = img.w * k;
      const dh = img.h * k;
      c.drawImageRectOptions(
        img.image,
        Skia.XYWHRect(0, 0, img.w, img.h),
        Skia.XYWHRect((size - dw) / 2, (size - dh) / 2, dw, dh),
        a.sampling.filter,
        a.sampling.mipmap,
        locked ? lockedPaint() : a.spritePaint
      );
    });
  }, [id, size, locked]);
  return (
    <Canvas style={{ width: size, height: size }}>
      <Picture picture={picture} />
    </Canvas>
  );
});

export const WardrobeModal: React.FC<Props> = ({ visible, progress, current, onSelect, onClose }) => {
  if (!visible) return null;
  const owned = unlockedOutfits(progress).length;
  const worn = OUTFITS.find((o) => o.id === current) ?? OUTFITS[0];
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <View style={styles.header}>
          <OutfitThumb id={worn.id} size={56} locked={false} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{trf('👕 WARDROBE {0}/{1}', owned, OUTFITS.length)}</Text>
            <Text style={styles.sub}>
              {tr('Wearing:')} <Text style={styles.worn}>{tr(worn.name)}</Text> • {tr("You earn an outfit by beating each realm's guardian, plus 4 special ones")}
            </Text>
          </View>
          <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
            <Text style={styles.closeTxt}>✕</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.grid}>
          {OUTFITS.map((o) => {
            const open = outfitUnlocked(o, progress);
            const on = o.id === worn.id;
            const meta = o.realm >= 0 ? REALM_METAS[o.realm] : null;
            return (
              <Pressable
                key={o.id}
                disabled={!open}
                onPress={() => onSelect(o.id)}
                style={[styles.item, on ? styles.itemOn : open ? styles.itemOpen : styles.itemOff, meta && open && !on && { borderColor: meta.accent }]}
              >
                <OutfitThumb id={o.id} size={48} locked={!open} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.itemTitle, !open && styles.dim]} numberOfLines={1}>
                    {open ? '' : '🔒 '}
                    {tr(o.name)}
                  </Text>
                  <Text style={styles.itemDesc} numberOfLines={2}>
                    {tr(on ? '✓ Worn' : open ? 'Tap to wear it' : o.how)}
                  </Text>
                  <Text style={styles.realmTag}>{meta ? `${meta.code} ${tr(meta.name)}` : tr(o.id === 'clasico' ? 'STARTER' : 'SPECIAL')}</Text>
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
    maxWidth: 820,
    maxHeight: '94%',
    backgroundColor: '#0f172a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#f472b6',
    padding: 12,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  title: { color: '#f9a8d4', fontSize: 15, fontWeight: '900' },
  sub: { color: '#94a3b8', fontSize: 10, marginTop: 2 },
  worn: { color: '#fbcfe8', fontWeight: '900' },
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
    width: '32.6%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
  },
  itemOn: { backgroundColor: 'rgba(131, 24, 67, 0.55)', borderColor: '#f472b6', borderWidth: 2 },
  itemOpen: { backgroundColor: '#111c33', borderColor: '#334155' },
  itemOff: { backgroundColor: '#0b1222', borderColor: '#1e293b' },
  itemTitle: { color: '#fdf2f8', fontSize: 12, fontWeight: '900' },
  dim: { color: '#64748b' },
  itemDesc: { color: '#94a3b8', fontSize: 10, marginTop: 1 },
  realmTag: { color: '#64748b', fontSize: 9, marginTop: 1 },
});
