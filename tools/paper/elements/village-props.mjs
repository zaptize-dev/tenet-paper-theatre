// Village, Fantasy & Props Pack: carts, stalls, barrels, chests, lanterns, doors, windows, banners.
import { C, blob, poly, piece, oval, box, layer, ribbon, svg } from '../kit.mjs';

const door = (c, arch = false) => svg(180, 280, [
  arch
    ? piece(blob([[26, 268], [26, 108], [52, 42], [90, 22], [128, 42], [154, 108], [154, 268]], 0.25), c, { f: 'p0' })
    : box(26, 24, 128, 244, c, { f: 'p0', r: 8 }),
  oval(130, 152, 9, 9, C.gold, { f: 's1' }),
]);

const banner = (c, trimC) => svg(120, 260, [
  box(14, 14, 92, 14, C.woodDeep, { f: 'p0', r: 4 }),
  piece(poly([[24, 28], [96, 28], [96, 226], [60, 192], [24, 226]]), c, { f: 'p1' }),
  oval(60, 104, 20, 20, trimC, { f: 's1' }),
]);

const marketStall = (awningC) => svg(320, 280, [
  box(36, 174, 248, 94, C.wood, { f: 'p0', r: 8 }),
  box(44, 62, 16, 114, C.woodDeep, { f: 'p1', r: 4 }),
  box(260, 62, 16, 114, C.woodDeep, { f: 'p1', r: 4 }),
  piece(poly([[22, 74], [46, 22], [274, 22], [298, 74]]), awningC, { f: 'p2' }),
]);

const cottage = (wallC, roofC) => svg(360, 320, [
  box(52, 136, 256, 172, wallC, { f: 'p0', r: 10 }),
  piece(poly([[26, 144], [180, 30], [334, 144]]), roofC, { f: 'p1' }),
  box(150, 204, 60, 104, C.woodDeep, { f: 's1', r: 8 }),
  box(78, 176, 48, 52, C.goldPale, { f: 's1', r: 8 }),
  box(234, 176, 48, 52, C.goldPale, { f: 's1', r: 8 }),
]);

const tower = (wallC, roofC) => svg(200, 480, [
  box(42, 140, 116, 330, wallC, { f: 'p0', r: 8 }),
  piece(poly([[24, 146], [100, 20], [176, 146]]), roofC, { f: 'p1' }),
  box(82, 206, 36, 56, C.goldPale, { f: 's1', r: 12 }),
]);

const umbrella = (c) => svg(180, 180, [
  box(86, 70, 8, 96, C.woodDeep, { f: 'p0', r: 4 }),
  piece(blob([[20, 84], [44, 34], [90, 22], [136, 34], [160, 84]], 0.45), c, { f: 'p1' }),
]);

const lantern = (c) => svg(130, 180, [
  oval(65, 90, 44, 54, c, { f: 'p0' }),
  box(46, 28, 38, 14, C.inkSoft, { f: 's1', r: 4 }),
  box(46, 138, 38, 14, C.inkSoft, { f: 's1', r: 4 }),
]);

const colors = [
  ['red', C.red], ['coral', C.coral], ['amber', C.amber], ['teal', C.teal],
  ['slate', C.slate], ['plum', C.plum], ['wood', C.wood], ['cream', C.cream],
];

const out = {};
for (const [n, c] of colors) {
  out[`el-door-${n}`] = () => door(c, false);
  out[`el-archdoor-${n}`] = () => door(c, true);
  out[`el-village-banner-${n}`] = () => banner(c, C.goldPale);
  out[`el-stall-${n}`] = () => marketStall(c);
  out[`el-cottage-${n}`] = () => cottage(C.cream, c);
  out[`el-tower-${n}`] = () => tower(C.stonePale, c);
  out[`el-umbrella-${n}`] = () => umbrella(c);
  out[`el-lantern-${n}`] = () => lantern(c);
}

Object.assign(out, {
  'el-wood-cart': () => svg(280, 180, [
    box(36, 62, 184, 72, C.wood, { f: 'p0', r: 10 }),
    oval(80, 144, 28, 28, C.woodDeep, { f: 'p1' }),
    oval(180, 144, 28, 28, C.woodDeep, { f: 'p1' }),
    box(216, 88, 52, 12, C.woodPale, { f: 's1', r: 4 }),
  ]),
  'el-barrel-wood': () => svg(140, 170, [
    oval(70, 86, 52, 68, C.wood, { f: 'p0' }),
    box(22, 54, 96, 12, C.inkSoft, { f: 's1', r: 4 }),
    box(22, 112, 96, 12, C.inkSoft, { f: 's1', r: 4 }),
  ]),
  'el-crate-wood': () => svg(150, 150, [
    box(20, 20, 110, 110, C.woodPale, { f: 'p0', r: 8 }),
    box(32, 32, 86, 86, C.wood, { f: 's1', r: 6 }),
  ]),
  'el-sack-flour': () => svg(140, 160, [
    oval(70, 102, 48, 46, C.sand, { f: 'p0' }),
    box(52, 34, 36, 28, C.sand, { f: 'p1', r: 8 }),
    box(46, 56, 48, 10, C.wood, { f: 's1', r: 4 }),
  ]),
  'el-anvil': () => svg(190, 130, [
    box(44, 84, 102, 34, C.inkSoft, { f: 'p0', r: 8 }),
    piece(poly([[20, 36], [170, 36], [140, 86], [50, 86]]), C.smoke, { f: 'p1' }),
  ]),
  'el-cauldron-iron': () => svg(190, 170, [
    oval(95, 104, 68, 54, C.ink, { f: 'p0' }),
    box(40, 46, 110, 18, C.inkSoft, { f: 'p1', r: 8 }),
  ]),
  'el-bell-gold': () => svg(140, 160, [
    piece(blob([[36, 122], [44, 46], [70, 28], [96, 46], [104, 122]], 0.35), C.amber, { f: 'p0' }),
    oval(70, 130, 14, 14, C.gold, { f: 's1' }),
  ]),
  'el-pagoda': () => svg(320, 440, [
    box(92, 160, 136, 266, C.red, { f: 'p0', r: 6 }),
    piece(poly([[30, 290], [160, 224], [290, 290]]), C.slateDeep, { f: 'p1' }),
    piece(poly([[48, 210], [160, 144], [272, 210]]), C.slateDeep, { f: 'p2' }),
    piece(poly([[68, 130], [160, 56], [252, 130]]), C.slateDeep, { f: 'p3' }),
  ]),
  'el-pyramid': () => svg(440, 300, [
    piece(poly([[24, 286], [220, 26], [416, 286]]), C.sand, { f: 'p0' }),
    piece(poly([[220, 26], [416, 286], [260, 286]]), C.woodPale, { f: 'p1' }),
  ]),
  'el-igloo': () => svg(340, 220, [
    piece(blob([[26, 206], [44, 72], [170, 24], [296, 72], [314, 206]], 0.55), C.white, { f: 'p0' }),
    piece(blob([[126, 206], [134, 128], [170, 114], [206, 128], [214, 206]], 0.35), C.sky, { f: 's1' }),
  ]),
});

export const files = out;
