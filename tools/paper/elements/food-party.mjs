// Food, Bakery, Picnic & Party elements: cakes, fruits, treats, balloons, bunting, gifts.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, piece, oval, box, layer, ribbon, svg } from '../kit.mjs';

function cake(frostingC, baseC) {
  return svg(220, 200, [
    box(32, 106, 156, 72, baseC, { f: 'p0', r: 12 }),
    box(26, 84, 168, 36, frostingC, { f: 'p1', r: 14 }),
    box(104, 38, 12, 48, C.red, { f: 's1', r: 4 }),
    oval(110, 26, 10, 14, C.amber, { f: 't' }),
  ]);
}

function cupcake(c1, c2) {
  return svg(140, 160, [
    piece(poly([[30, 86], [110, 86], [96, 144], [44, 144]]), c1, { f: 'p0' }),
    oval(70, 72, 46, 30, c2, { f: 'p1' }),
    oval(70, 36, 12, 12, C.red, { f: 's1' }),
  ]);
}

function fruitApple(c) {
  return svg(140, 150, [
    oval(70, 88, 46, 44, c, { f: 'p0' }),
    box(66, 24, 8, 26, C.woodDeep, { f: 'p1', r: 4 }),
    oval(88, 34, 18, 10, C.leaf, { f: 's1', rot: -25, at: [88, 34] }),
  ]);
}

function iceCream(c1, c2) {
  return svg(140, 220, [
    piece(poly([[36, 106], [104, 106], [70, 206]]), C.sand, { f: 'p0' }),
    oval(70, 88, 36, 32, c1, { f: 'p1' }),
    oval(70, 52, 32, 28, c2, { f: 'p2' }),
  ]);
}

function balloonCluster() {
  return svg(220, 280, [
    layer('t', [ribbon([[110, 266], [72, 120]], 4), ribbon([[110, 266], [114, 96]], 4), ribbon([[110, 266], [156, 130]], 4)]),
    oval(64, 96, 38, 46, C.coral, { f: 'p0' }),
    oval(114, 70, 40, 48, C.amber, { f: 'p1' }),
    oval(158, 106, 36, 44, C.teal, { f: 'p2' }),
  ]);
}

function giftBox(boxC, ribC) {
  return svg(180, 180, [
    box(26, 62, 128, 102, boxC, { f: 'p0', r: 10 }),
    box(18, 44, 144, 28, boxC, { f: 'p1', r: 8 }),
    box(78, 44, 24, 120, ribC, { f: 's1', r: 4 }),
    oval(68, 34, 20, 14, ribC, { f: 's2' }),
    oval(112, 34, 20, 14, ribC, { f: 's2' }),
  ]);
}

function bunting() {
  return svg(640, 120, [
    piece(ribbon([[12, 24], [320, 62], [628, 24]], 6), C.woodDeep, { f: 'p0' }),
    ...[60, 160, 260, 360, 460, 560].map((x, i) =>
      piece(poly([[x - 32, 38], [x + 32, 38], [x, 104]]), [C.red, C.amber, C.teal, C.blush][i % 4], { f: 'p1' }),
    ),
  ]);
}

export const files = {
  'el-cake-strawberry': () => cake(C.blush, C.cream),
  'el-cake-chocolate': () => cake(C.wood, C.woodDeep),
  'el-cake-lemon': () => cake(C.goldPale, C.amber),
  'el-cupcake-pink': () => cupcake(C.tealPale, C.blush),
  'el-cupcake-choco': () => cupcake(C.amber, C.wood),
  'el-apple-red': () => fruitApple(C.red),
  'el-apple-green': () => fruitApple(C.leaf),
  'el-icecream-berry': () => iceCream(C.blush, C.cream),
  'el-icecream-mint': () => iceCream(C.tealPale, C.wood),
  'el-balloons-party': balloonCluster,
  'el-gift-red': () => giftBox(C.red, C.goldPale),
  'el-gift-teal': () => giftBox(C.teal, C.amber),
  'el-gift-plum': () => giftBox(C.plum, C.blush),
  'el-bunting-flags': bunting,
  'el-pizza-slice': () => svg(160, 160, [
    piece(poly([[24, 134], [80, 24], [136, 134]]), C.amber, { f: 'p0' }),
    box(20, 124, 120, 20, C.woodPale, { f: 'p1', r: 10 }),
    oval(78, 86, 12, 12, C.red, { f: 's1' }),
    oval(96, 110, 12, 12, C.red, { f: 's1' }),
  ]),
  'el-donut-pink': () => svg(140, 140, [
    oval(70, 70, 52, 52, C.sand, { f: 'p0' }),
    oval(70, 68, 46, 44, C.blush, { f: 'p1' }),
    oval(70, 70, 16, 16, C.cream, { f: 's1' }),
  ]),
  'el-watermelon': () => svg(200, 130, [
    piece(blob([[20, 44], [180, 44], [156, 108], [100, 122], [44, 108]], 0.45), C.moss, { f: 'p0' }),
    piece(blob([[32, 44], [168, 44], [146, 94], [100, 106], [54, 94]], 0.45), C.red, { f: 'p1' }),
  ]),
  'el-pumpkin': () => svg(180, 160, [
    box(82, 22, 16, 28, C.moss, { f: 'p0', r: 4 }),
    oval(90, 96, 68, 52, C.coral, { f: 'p1' }),
    oval(90, 96, 36, 52, C.amber, { f: 's1', op: 0.45 }),
  ]),
  'el-carrot': () => svg(140, 180, [
    oval(70, 36, 22, 18, C.leaf, { f: 'p0' }),
    piece(poly([[44, 48], [96, 48], [70, 166]]), C.coral, { f: 'p1' }),
  ]),
  'el-croissant': () => svg(180, 120, [
    oval(90, 66, 68, 34, C.amber, { f: 'p0' }),
    oval(90, 62, 40, 26, C.woodPale, { f: 'p1' }),
  ]),
  'el-picnic-basket': () => svg(220, 170, [
    box(32, 74, 156, 82, C.woodPale, { f: 'p0', r: 12 }),
    box(24, 58, 172, 24, C.wood, { f: 'p1', r: 8 }),
    piece(ribbon([[56, 62], [110, 16], [164, 62]], 12), C.woodDeep, { f: 's1' }),
  ]),
  'el-party-hat': () => svg(130, 160, [
    piece(poly([[24, 144], [65, 24], [106, 144]]), C.teal, { f: 'p0' }),
    oval(65, 22, 14, 14, C.amber, { f: 's1' }),
  ]),
  'el-confetti-burst': () => svg(260, 200, [
    box(44, 46, 18, 12, C.red, { f: 't', r: 3, rot: 25, at: [53, 52] }),
    box(116, 28, 18, 12, C.amber, { f: 't', r: 3, rot: -20, at: [125, 34] }),
    box(188, 56, 18, 12, C.teal, { f: 't', r: 3, rot: 40, at: [197, 62] }),
    oval(88, 114, 10, 10, C.blush, { f: 't' }),
    oval(162, 134, 10, 10, C.goldPale, { f: 't' }),
  ]),
  'el-lollipop': () => svg(120, 200, [
    box(56, 94, 8, 96, C.white, { f: 'p0', r: 4 }),
    oval(60, 56, 38, 38, C.coral, { f: 'p1' }),
    oval(60, 56, 20, 20, C.cream, { f: 's1' }),
  ]),
  'el-bread-loaf': () => svg(200, 120, [
    oval(100, 68, 82, 40, C.woodPale, { f: 'p0' }),
    box(30, 68, 140, 36, C.sand, { f: 'p1', r: 14 }),
  ]),
};
