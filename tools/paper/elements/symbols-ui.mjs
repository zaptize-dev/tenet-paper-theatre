// Symbols, Badges, Geometric Shapes, Arrows & Educational Callouts in multiple colourways.
import { C, poly, piece, oval, box, svg } from '../kit.mjs';

const starBadge = (c) => svg(120, 120, [
  oval(60, 60, 48, 48, c, { f: 'p0' }),
  oval(60, 60, 32, 32, C.white, { f: 's1', op: 0.35 }),
]);

const heart = (c) => svg(120, 110, [
  oval(42, 42, 26, 26, c, { f: 'p0' }),
  oval(78, 42, 26, 26, c, { f: 'p0' }),
  piece(poly([[18, 52], [102, 52], [60, 102]]), c, { f: 'p0' }),
]);

const arrowRight = (c) => svg(160, 100, [
  box(16, 36, 92, 28, c, { f: 'p0', r: 8 }),
  piece(poly([[96, 14], [146, 50], [96, 86]]), c, { f: 'p1' }),
]);

const arrowUp = (c) => svg(100, 160, [
  box(36, 52, 28, 92, c, { f: 'p0', r: 8 }),
  piece(poly([[14, 64], [50, 14], [86, 64]]), c, { f: 'p1' }),
]);

const shieldTag = (c) => svg(120, 140, [
  piece(poly([[20, 20], [100, 20], [100, 96], [60, 126], [20, 96]]), c, { f: 'p0' }),
]);

const crystal = (c) => svg(110, 160, [
  piece(poly([[55, 14], [94, 58], [76, 144], [34, 144], [16, 58]]), c, { f: 'p0' }),
  piece(poly([[55, 14], [94, 58], [55, 76]]), C.white, { f: 't', op: 0.35 }),
]);

const sparkle = (c) => svg(100, 100, [
  piece(poly([[50, 6], [62, 38], [94, 50], [62, 62], [50, 94], [38, 62], [6, 50], [38, 38]]), c, { f: 't' }),
]);

const ribbonTag = (c) => svg(220, 90, [
  piece(poly([[14, 20], [206, 20], [186, 45], [206, 70], [14, 70], [34, 45]]), c, { f: 'p0' }),
]);

const pill = (c) => svg(180, 80, [box(14, 14, 152, 52, c, { f: 'p0', r: 26 })]);

const diamond = (c) => svg(120, 120, [
  piece(poly([[60, 12], [108, 60], [60, 108], [12, 60]]), c, { f: 'p0' }),
]);

const colors = [
  ['red', C.red], ['coral', C.coral], ['amber', C.amber], ['gold', C.goldPale],
  ['teal', C.teal], ['sky', C.sky], ['leaf', C.leaf], ['plum', C.plum],
  ['blush', C.blush], ['slate', C.slate], ['white', C.white],
];

const out = {};
for (const [n, c] of colors) {
  out[`el-badge-${n}`] = () => starBadge(c);
  out[`el-heart-${n}`] = () => heart(c);
  out[`el-arrow-r-${n}`] = () => arrowRight(c);
  out[`el-arrow-u-${n}`] = () => arrowUp(c);
  out[`el-tag-${n}`] = () => shieldTag(c);
  out[`el-crystal-${n}`] = () => crystal(c);
  out[`el-sparkle-${n}`] = () => sparkle(c);
  out[`el-ribbon-${n}`] = () => ribbonTag(c);
  out[`el-pill-${n}`] = () => pill(c);
  out[`el-diamond-${n}`] = () => diamond(c);
}

export const files = out;
