// Flora & Garden Pack: flowers, bouquets, hedges, trees, fruits, potted plants in rich colourways.
import { C, blob, poly, piece, oval, box, layer, ribbon, svg } from '../kit.mjs';

const flower = (pC, cC, sC = C.moss) => svg(120, 180, [
  box(56, 76, 8, 94, sC, { f: 'p0', r: 4 }),
  oval(38, 128, 18, 9, C.leaf, { f: 's1', rot: 25, at: [38, 128] }),
  ...[0, 60, 120, 180, 240, 300].map((a) => {
    const rad = (a * Math.PI) / 180;
    return oval(60 + Math.cos(rad) * 22, 56 + Math.sin(rad) * 22, 15, 13, pC, { f: 'p1' });
  }),
  oval(60, 56, 13, 13, cC, { f: 's2' }),
]);

const tulip = (c) => svg(110, 170, [
  box(51, 78, 8, 84, C.moss, { f: 'p0', r: 4 }),
  oval(36, 122, 16, 8, C.leaf, { f: 's1', rot: 35, at: [36, 122] }),
  piece(blob([[28, 36], [40, 76], [70, 76], [82, 36], [68, 22], [55, 42], [42, 22]], 0.35), c, { f: 'p1' }),
]);

const rose = (c) => svg(120, 180, [
  box(56, 80, 8, 90, C.mossDeep, { f: 'p0', r: 4 }),
  oval(60, 58, 26, 24, c, { f: 'p1' }),
  oval(54, 54, 16, 14, C.coral, { f: 's1', op: 0.5 }),
]);

const hedge = (c1, c2, W = 320, H = 150) => svg(W, H, [
  box(16, 44, W - 32, H - 54, c2, { f: 'p0', r: 42 }),
  box(26, 34, W - 52, H - 56, c1, { f: 'p1', r: 38 }),
]);

const fruitTree = (leafC, fruitC) => svg(360, 460, [
  box(160, 240, 40, 210, C.wood, { f: 'p0', r: 8 }),
  oval(180, 168, 132, 114, leafC, { f: 'p1' }),
  oval(116, 136, 14, 14, fruitC, { f: 's1' }),
  oval(196, 114, 14, 14, fruitC, { f: 's1' }),
  oval(244, 174, 14, 14, fruitC, { f: 's1' }),
  oval(146, 206, 14, 14, fruitC, { f: 's1' }),
]);

const pot = (potC, flC) => svg(160, 220, [
  piece(poly([[42, 132], [118, 132], [104, 208], [56, 208]]), potC, { f: 'p0' }),
  box(34, 118, 92, 18, potC, { f: 'p1', r: 6 }),
  oval(80, 86, 46, 36, C.moss, { f: 'p2' }),
  oval(58, 74, 12, 12, flC, { f: 's1' }),
  oval(84, 62, 12, 12, flC, { f: 's1' }),
  oval(104, 82, 12, 12, flC, { f: 's1' }),
]);

const colors = [
  ['red', C.red], ['coral', C.coral], ['amber', C.amber], ['gold', C.goldPale],
  ['pink', C.blush], ['plum', C.plum], ['mauve', C.mauve], ['blue', C.sky],
  ['teal', C.tealPale], ['white', C.white],
];

const out = {};
for (const [n, c] of colors) {
  out[`el-daisy-${n}`] = () => flower(c, n === 'amber' || n === 'gold' ? C.woodDeep : C.amber);
  out[`el-tulip-${n}`] = () => tulip(c);
  out[`el-rose-${n}`] = () => rose(c);
  out[`el-potflower-${n}`] = () => pot(C.woodPale, c);
}
Object.assign(out, {
  'el-hedge-green': () => hedge(C.moss, C.mossDeep),
  'el-hedge-leaf': () => hedge(C.leaf, C.moss),
  'el-hedge-teal': () => hedge(C.teal, C.tealDeep),
  'el-hedge-autumn': () => hedge(C.coral, C.redDeep),
  'el-hedge-long': () => hedge(C.moss, C.mossDeep, 540, 150),
  'el-tree-apple': () => fruitTree(C.moss, C.red),
  'el-tree-lemon': () => fruitTree(C.leaf, C.amber),
  'el-tree-orange': () => fruitTree(C.moss, C.coral),
  'el-tree-peach': () => fruitTree(C.leaf, C.blush),
  'el-tree-plum': () => fruitTree(C.mossDeep, C.plum),
  'el-sunflower': () => flower(C.amber, C.woodDeep),
  'el-sunflower-tall': () => svg(140, 280, [
    box(66, 92, 10, 180, C.moss, { f: 'p0', r: 4 }),
    oval(70, 64, 42, 42, C.amber, { f: 'p1' }),
    oval(70, 64, 22, 22, C.woodDeep, { f: 's1' }),
  ]),
  'el-lavender-clump': () => svg(160, 190, [
    box(52, 86, 8, 94, C.moss, { f: 'p0', r: 4 }),
    box(76, 70, 8, 110, C.moss, { f: 'p0', r: 4 }),
    box(100, 86, 8, 94, C.moss, { f: 'p0', r: 4 }),
    oval(56, 62, 14, 34, C.mauve, { f: 'p1' }),
    oval(80, 48, 14, 38, C.plum, { f: 'p2' }),
    oval(104, 62, 14, 34, C.mauve, { f: 'p1' }),
  ]),
  'el-garden-trellis': () => svg(220, 320, [
    box(36, 20, 14, 290, C.white, { f: 'p0', r: 4 }),
    box(170, 20, 14, 290, C.white, { f: 'p0', r: 4 }),
    ...[60, 120, 180, 240].map((y) => box(36, y, 148, 12, C.white, { f: 'p1', r: 4 })),
    oval(62, 92, 22, 18, C.moss, { f: 's1' }),
    oval(156, 152, 22, 18, C.leaf, { f: 's1' }),
  ]),
  'el-garden-arch-flower': () => svg(360, 380, [
    piece(blob([[24, 370], [24, 160], [92, 34], [180, 16], [268, 34], [336, 160], [336, 370], [286, 370], [286, 170], [236, 82], [180, 66], [124, 82], [74, 170], [74, 370]], 0.35), C.moss, { f: 'p0' }),
    oval(96, 84, 16, 16, C.blush, { f: 's1' }),
    oval(180, 42, 18, 18, C.coral, { f: 's1' }),
    oval(264, 84, 16, 16, C.amber, { f: 's1' }),
  ]),
  'el-topiary-ball': () => svg(160, 260, [
    piece(poly([[50, 188], [110, 188], [98, 248], [62, 248]]), C.stone, { f: 'p0' }),
    box(74, 126, 12, 66, C.woodDeep, { f: 'p1', r: 4 }),
    oval(80, 86, 54, 54, C.moss, { f: 'p2' }),
  ]),
  'el-topiary-cone': () => svg(160, 280, [
    piece(poly([[50, 208], [110, 208], [98, 268], [62, 268]]), C.stone, { f: 'p0' }),
    piece(poly([[80, 26], [128, 208], [32, 208]]), C.moss, { f: 'p1' }),
  ]),
  'el-watering-can': () => svg(200, 160, [
    box(46, 62, 86, 78, C.teal, { f: 'p0', r: 12 }),
    piece(ribbon([[128, 98], [176, 56]], 14), C.teal, { f: 'p1' }),
    oval(178, 54, 12, 16, C.goldPale, { f: 's1' }),
  ]),
  'el-wheelbarrow': () => svg(260, 160, [
    piece(poly([[46, 52], [198, 52], [172, 114], [72, 114]]), C.red, { f: 'p0' }),
    oval(188, 124, 24, 24, C.ink, { f: 'p1' }),
    piece(ribbon([[64, 96], [16, 86]], 12), C.woodDeep, { f: 'p2' }),
  ]),
});

export const files = out;
