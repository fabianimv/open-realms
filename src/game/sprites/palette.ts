// Paleta maestra de 1 carácter -> color para el arte ASCII.
import { hex, type RGBA } from './pixels';

export const PAL: Record<string, RGBA> = {
  k: hex('#141022'), // contorno / ojos
  K: hex('#2a2440'),
  w: hex('#ffffff'),
  W: hex('#dfe6f0'),
  g: hex('#9aa6b8'),
  G: hex('#5b6577'),
  H: hex('#3a4252'),
  r: hex('#e8433f'),
  R: hex('#a3202a'),
  p: hex('#ffb3b8'),
  z: hex('#ff6f91'),
  o: hex('#f7882f'),
  O: hex('#b8511a'),
  y: hex('#ffd84d'),
  Y: hex('#d19a1c'),
  b: hex('#3f7be6'),
  B: hex('#24439c'),
  l: hex('#9fd3ff'),
  c: hex('#5ee0f2'),
  C: hex('#1b8aa6'),
  n: hex('#4cc45a'),
  N: hex('#22783a'),
  m: hex('#a6f08a'),
  u: hex('#9a5b2e'),
  U: hex('#5e3417'),
  s: hex('#ffcc99'),
  S: hex('#d98e5f'),
  v: hex('#a865f0'),
  V: hex('#5b2a9e'),
  q: hex('#f2b8ff'),
  e: hex('#8b5a2b'),
  E: hex('#5b3a1a'),
  t: hex('#e9c48f'),
  T: hex('#b98a52'),
  f: hex('#fff4d6'),
  x: hex('#127a74'),
  i: hex('#3fd9c2'),
  a: hex('#7a8aa3'),
  A: hex('#3c4a63'),
  j: hex('#c27a2c'),
  J: hex('#f2b04a'),
  d: hex('#6b3a14'),
  M: hex('#d23ad6'),
  P: hex('#7a1f86'),
  h: hex('#ffe9b0'),
  Z: hex('#2c1d12'),
};

/**
 * Rumbo con su traje de siempre: gorra de aviador verde azulado, bufanda
 * coral, chaqueta mostaza y pantalón pizarra. Los trajes del Vestuario
 * cambian estas mismas letras (ver game/outfits.ts).
 */
export const PLAYER_PAL: Record<string, RGBA> = {
  ...PAL,
  r: hex('#38b2a4'),
  R: hex('#1d6e72'),
  w: hex('#bff7ef'),
  y: hex('#ff7051'),
  Y: hex('#c4402c'),
  b: hex('#f2b33d'),
  B: hex('#2f4858'),
  u: hex('#5a3820'),
};
