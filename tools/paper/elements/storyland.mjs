// Storyland & Toyland Extras: crowns, chests, masks, shields, instruments, clouds, ships, wagons in rich variants.
import { C, blob, poly, piece, oval, box, ribbon, svg } from '../kit.mjs';

const hotBalloon = (c1, c2) => svg(220, 300, [
  oval(110, 96, 78, 86, c1, { f: 'p0' }),
  oval(110, 96, 36, 84, c2, { f: 'p1' }),
  box(88, 224, 44, 44, C.wood, { f: 'p2', r: 8 }),
]);

const sailboat = (hullC, sailC) => svg(260, 260, [
  piece(poly([[24, 194], [236, 194], [198, 242], [62, 242]]), hullC, { f: 'p0' }),
  piece(poly([[126, 20], [126, 182], [44, 182]]), sailC, { f: 'p1' }),
  piece(poly([[136, 42], [216, 182], [136, 182]]), C.cream, { f: 'p2' }),
]);

const kite = (c1, c2) => svg(180, 240, [
  piece(poly([[90, 20], [154, 86], [90, 174], [26, 86]]), c1, { f: 'p0' }),
  piece(poly([[90, 20], [154, 86], [90, 86]]), c2, { f: 's1' }),
  piece(ribbon([[90, 174], [74, 206], [104, 232]], 6), C.woodDeep, { f: 't' }),
]);

const flag = (c) => svg(140, 200, [
  box(26, 18, 12, 172, C.woodDeep, { f: 'p0', r: 4 }),
  piece(poly([[38, 24], [128, 48], [38, 76]]), c, { f: 'p1' }),
]);

const tentCanopy = (c1, c2) => svg(320, 240, [
  piece(poly([[24, 224], [160, 26], [296, 224]]), c1, { f: 'p0' }),
  piece(poly([[96, 224], [160, 26], [224, 224]]), c2, { f: 'p1' }),
]);

const chest = (c) => svg(200, 150, [
  box(24, 62, 152, 74, c, { f: 'p0', r: 10 }),
  box(20, 40, 160, 32, C.woodDeep, { f: 'p1', r: 10 }),
  box(88, 54, 24, 28, C.amber, { f: 's1', r: 4 }),
]);

const magicOrb = (c) => svg(140, 140, [
  oval(70, 70, 56, 56, c, { f: 'p0', op: 0.4 }),
  oval(70, 70, 36, 36, c, { f: 'p1' }),
  oval(56, 56, 12, 12, C.white, { f: 't', op: 0.75 }),
]);

const potionBottle = (c) => svg(120, 160, [
  box(46, 20, 28, 36, C.sky, { f: 'p0', r: 6 }),
  oval(60, 102, 42, 44, C.sky, { f: 'p1' }),
  oval(60, 110, 32, 32, c, { f: 's1' }),
]);

const crystalCluster = (c) => svg(160, 180, [
  piece(poly([[34, 166], [20, 90], [56, 44], [74, 166]]), c, { f: 'p0' }),
  piece(poly([[62, 166], [76, 20], [108, 44], [100, 166]]), c, { f: 'p1' }),
  piece(poly([[96, 166], [116, 74], [142, 94], [128, 166]]), c, { f: 'p2' }),
]);

const colors = [
  ['red', C.red], ['coral', C.coral], ['amber', C.amber], ['teal', C.teal],
  ['slate', C.slate], ['plum', C.plum], ['leaf', C.leaf], ['blush', C.blush],
  ['gold', C.goldPale], ['mauve', C.mauve],
];

const out = {};
for (const [n, c] of colors) {
  out[`el-story-balloon-${n}`] = () => hotBalloon(c, C.cream);
  out[`el-boat-${n}`] = () => sailboat(C.wood, c);
  out[`el-kite-${n}`] = () => kite(c, C.goldPale);
  out[`el-flag-${n}`] = () => flag(c);
  out[`el-canopy-${n}`] = () => tentCanopy(c, C.cream);
  out[`el-chest-${n}`] = () => chest(c);
  out[`el-orb-${n}`] = () => magicOrb(c);
  out[`el-potion-${n}`] = () => potionBottle(c);
  out[`el-crystals-${n}`] = () => crystalCluster(c);
}

export const files = out;
