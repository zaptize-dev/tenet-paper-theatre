// Nature & Animals props: butterflies, birds, woodland critters, sea life, safari, fantasy creatures.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, ellipsePath, piece, oval, box, flat, flatStrip, layer, ribbon, svg } from '../kit.mjs';

function butterfly(w1, w2) {
  return svg(180, 140, [
    piece(blob([[88, 66], [30, 22], [18, 62], [68, 80]], 0.6), w1, { f: 'p0' }),
    piece(blob([[92, 66], [150, 22], [162, 62], [112, 80]], 0.6), w1, { f: 'p0' }),
    piece(blob([[88, 78], [38, 86], [48, 122], [84, 96]], 0.6), w2, { f: 'p1' }),
    piece(blob([[92, 78], [142, 86], [132, 122], [96, 96]], 0.6), w2, { f: 'p1' }),
    box(84, 42, 12, 66, C.ink, { f: 's1', r: 6 }),
  ]);
}

function bird(bodyC, wingC, beakC = C.amber) {
  return svg(160, 130, [
    piece(poly([[28, 72], [6, 54], [24, 90]]), wingC, { f: 'p0' }),
    oval(76, 74, 46, 34, bodyC, { f: 'p1' }),
    oval(108, 48, 26, 24, bodyC, { f: 'p2' }),
    oval(68, 76, 26, 16, wingC, { f: 's1', rot: -12, at: [68, 76] }),
    piece(poly([[130, 44], [152, 50], [130, 58]]), beakC, { f: 's2' }),
    oval(114, 42, 5, 5, C.ink, { f: 't' }),
  ]);
}

function owl(c1, c2) {
  return svg(180, 220, [
    oval(90, 124, 62, 76, c1, { f: 'p0' }),
    oval(90, 140, 40, 48, c2, { f: 's1' }),
    oval(68, 84, 20, 20, C.white, { f: 's2' }),
    oval(112, 84, 20, 20, C.white, { f: 's2' }),
    oval(68, 84, 9, 9, C.ink, { f: 't' }),
    oval(112, 84, 9, 9, C.ink, { f: 't' }),
    piece(poly([[82, 98], [98, 98], [90, 114]]), C.amber, { f: 's2' }),
  ]);
}

function fox() {
  return svg(240, 200, [
    piece(blob([[48, 152], [14, 110], [42, 84], [82, 130]], 0.55), C.coral, { f: 'p0' }),
    oval(118, 136, 56, 42, C.coral, { f: 'p1' }),
    piece(poly([[132, 48], [144, 14], [166, 46]]), C.coral, { f: 'p2' }),
    piece(poly([[176, 46], [198, 14], [208, 48]]), C.coral, { f: 'p2' }),
    oval(170, 68, 42, 34, C.coral, { f: 'p2' }),
    oval(170, 82, 28, 18, C.white, { f: 's1' }),
    oval(156, 62, 5, 5, C.ink, { f: 't' }),
    oval(184, 62, 5, 5, C.ink, { f: 't' }),
  ]);
}

function rabbit(c) {
  return svg(180, 220, [
    oval(72, 46, 14, 42, c, { f: 'p0', rot: -10, at: [72, 46] }),
    oval(108, 46, 14, 42, c, { f: 'p0', rot: 10, at: [108, 46] }),
    oval(90, 152, 44, 48, c, { f: 'p1' }),
    oval(90, 96, 36, 34, c, { f: 'p2' }),
    oval(78, 90, 5, 5, C.ink, { f: 't' }),
    oval(102, 90, 5, 5, C.ink, { f: 't' }),
    oval(90, 102, 6, 4, C.blush, { f: 't' }),
  ]);
}

function bear(c) {
  return svg(220, 240, [
    oval(70, 44, 18, 18, c, { f: 'p0' }),
    oval(150, 44, 18, 18, c, { f: 'p0' }),
    oval(110, 160, 66, 68, c, { f: 'p1' }),
    oval(110, 84, 52, 46, c, { f: 'p2' }),
    oval(110, 98, 22, 16, C.cream, { f: 's1' }),
    oval(94, 76, 5, 5, C.ink, { f: 't' }),
    oval(126, 76, 5, 5, C.ink, { f: 't' }),
  ]);
}

function frog() {
  return svg(180, 150, [
    oval(64, 44, 18, 18, C.leaf, { f: 'p0' }),
    oval(116, 44, 18, 18, C.leaf, { f: 'p0' }),
    oval(90, 92, 62, 44, C.leaf, { f: 'p1' }),
    oval(90, 104, 42, 24, C.sage, { f: 's1' }),
    oval(64, 44, 7, 7, C.ink, { f: 't' }),
    oval(116, 44, 7, 7, C.ink, { f: 't' }),
  ]);
}

function turtle() {
  return svg(220, 140, [
    oval(104, 74, 68, 46, C.mossDeep, { f: 'p0' }),
    oval(104, 86, 64, 16, C.amber, { f: 's1' }),
    oval(180, 78, 26, 20, C.leaf, { f: 'p1' }),
    oval(188, 72, 4, 4, C.ink, { f: 't' }),
    box(52, 98, 24, 28, C.leaf, { f: 'p2', r: 8 }),
    box(134, 98, 24, 28, C.leaf, { f: 'p2', r: 8 }),
  ]);
}

function whale(c) {
  return svg(340, 190, [
    piece(blob([[48, 118], [94, 44], [230, 44], [288, 108], [260, 152], [94, 152]], 0.55), c, { f: 'p0' }),
    piece(poly([[282, 108], [326, 70], [316, 110], [328, 146]]), c, { f: 'p1' }),
    oval(106, 100, 7, 7, C.ink, { f: 't' }),
    oval(166, 134, 62, 18, C.white, { f: 's1' }),
  ]);
}

function dragon(c1, c2) {
  return svg(280, 240, [
    piece(poly([[86, 98], [24, 42], [46, 116]]), c2, { f: 'p0' }),
    oval(126, 152, 68, 56, c1, { f: 'p1' }),
    oval(196, 86, 46, 36, c1, { f: 'p2' }),
    oval(208, 76, 6, 6, C.amber, { f: 't' }),
    piece(blob([[64, 166], [24, 188], [52, 198]], 0.4), c1, { f: 'p0' }),
  ]);
}

function unicorn() {
  return svg(240, 230, [
    oval(114, 146, 64, 46, C.white, { f: 'p0' }),
    box(66, 166, 18, 52, C.white, { f: 'p0', r: 6 }),
    box(144, 166, 18, 52, C.white, { f: 'p0', r: 6 }),
    oval(172, 74, 38, 30, C.white, { f: 'p1' }),
    piece(poly([[176, 46], [202, 10], [192, 52]]), C.amber, { f: 's1' }),
    oval(142, 84, 18, 34, C.blush, { f: 's2' }),
  ]);
}

export const files = {
  'el-butterfly-blue': () => butterfly(C.sky, C.tealPale),
  'el-butterfly-monarch': () => butterfly(C.coral, C.amber),
  'el-butterfly-pink': () => butterfly(C.blush, C.mauve),
  'el-butterfly-gold': () => butterfly(C.amber, C.goldPale),
  'el-bee': () => svg(130, 120, [
    oval(54, 34, 18, 26, C.white, { f: 'p0', op: 0.85, rot: -20, at: [54, 34] }),
    oval(76, 34, 18, 26, C.white, { f: 'p0', op: 0.85, rot: 20, at: [76, 34] }),
    oval(65, 68, 36, 26, C.amber, { f: 'p1' }),
    box(52, 46, 10, 44, C.ink, { f: 's1', r: 4 }),
    box(72, 46, 10, 44, C.ink, { f: 's1', r: 4 }),
  ]),
  'el-ladybug': () => svg(120, 120, [
    oval(60, 66, 40, 42, C.red, { f: 'p0' }),
    oval(60, 32, 22, 16, C.ink, { f: 'p1' }),
    oval(44, 62, 8, 8, C.ink, { f: 't' }),
    oval(76, 62, 8, 8, C.ink, { f: 't' }),
    oval(60, 84, 8, 8, C.ink, { f: 't' }),
  ]),
  'el-dragonfly': () => svg(180, 120, [
    oval(60, 42, 38, 12, C.sky, { f: 'p0', rot: -15, at: [60, 42] }),
    oval(120, 42, 38, 12, C.sky, { f: 'p0', rot: 15, at: [120, 42] }),
    box(84, 24, 12, 82, C.teal, { f: 'p1', r: 6 }),
  ]),
  'el-bird-blue': () => bird(C.sky, C.slate),
  'el-bird-red': () => bird(C.red, C.redDeep),
  'el-bird-yellow': () => bird(C.amber, C.mustard),
  'el-bird-teal': () => bird(C.tealPale, C.teal),
  'el-parrot': () => bird(C.coral, C.leaf, C.amber),
  'el-owl-brown': () => owl(C.wood, C.sand),
  'el-owl-snow': () => owl(C.white, C.stonePale),
  'el-owl-plum': () => owl(C.plum, C.mauve),
  'el-fox': fox,
  'el-rabbit-white': () => rabbit(C.white),
  'el-rabbit-brown': () => rabbit(C.woodPale),
  'el-bear-brown': () => bear(C.wood),
  'el-bear-polar': () => bear(C.white),
  'el-panda': () => svg(220, 240, [
    oval(70, 44, 18, 18, C.ink, { f: 'p0' }),
    oval(150, 44, 18, 18, C.ink, { f: 'p0' }),
    oval(110, 160, 66, 68, C.white, { f: 'p1' }),
    oval(110, 84, 52, 46, C.white, { f: 'p2' }),
    oval(90, 78, 14, 16, C.ink, { f: 's1' }),
    oval(130, 78, 14, 16, C.ink, { f: 's1' }),
  ]),
  'el-frog': frog,
  'el-turtle': turtle,
  'el-whale-blue': () => whale(C.slate),
  'el-whale-teal': () => whale(C.teal),
  'el-dolphin': () => whale(C.sky),
  'el-crab': () => svg(180, 130, [
    oval(90, 78, 48, 34, C.red, { f: 'p0' }),
    oval(36, 46, 18, 16, C.coral, { f: 'p1' }),
    oval(144, 46, 18, 16, C.coral, { f: 'p1' }),
    oval(76, 56, 6, 6, C.ink, { f: 't' }),
    oval(104, 56, 6, 6, C.ink, { f: 't' }),
  ]),
  'el-penguin': () => svg(160, 210, [
    oval(80, 118, 52, 74, C.ink, { f: 'p0' }),
    oval(80, 128, 34, 56, C.white, { f: 's1' }),
    piece(poly([[72, 82], [88, 82], [80, 96]]), C.amber, { f: 's2' }),
  ]),
  'el-deer': () => svg(220, 260, [
    oval(106, 152, 54, 36, C.woodPale, { f: 'p0' }),
    box(70, 174, 14, 72, C.wood, { f: 'p0', r: 4 }),
    box(130, 174, 14, 72, C.wood, { f: 'p0', r: 4 }),
    oval(154, 86, 28, 24, C.woodPale, { f: 'p1' }),
    piece(ribbon([[148, 62], [136, 24]], 8), C.woodDeep, { f: 's1' }),
    piece(ribbon([[164, 62], [178, 24]], 8), C.woodDeep, { f: 's1' }),
  ]),
  'el-squirrel': () => svg(180, 180, [
    piece(blob([[48, 152], [16, 92], [38, 36], [78, 58], [66, 136]], 0.65), C.coral, { f: 'p0' }),
    oval(114, 126, 40, 38, C.woodPale, { f: 'p1' }),
    oval(134, 76, 26, 24, C.woodPale, { f: 'p2' }),
  ]),
  'el-hedgehog': () => svg(190, 130, [
    oval(84, 78, 62, 42, C.woodDeep, { f: 'p0' }),
    oval(134, 86, 36, 26, C.sand, { f: 'p1' }),
    oval(162, 86, 6, 6, C.ink, { f: 't' }),
  ]),
  'el-lion': () => svg(240, 240, [
    oval(156, 86, 56, 56, C.woodDeep, { f: 'p0' }),
    oval(96, 152, 62, 42, C.amber, { f: 'p1' }),
    oval(156, 86, 38, 36, C.amber, { f: 'p2' }),
  ]),
  'el-elephant': () => svg(280, 230, [
    oval(124, 134, 76, 64, C.stone, { f: 'p0' }),
    oval(188, 98, 46, 44, C.stone, { f: 'p1' }),
    oval(164, 96, 32, 42, C.stonePale, { f: 'p2' }),
    piece(ribbon([[224, 108], [246, 146], [230, 174]], 18), C.stone, { f: 's1' }),
  ]),
  'el-giraffe': () => svg(220, 320, [
    oval(96, 224, 52, 34, C.amber, { f: 'p0' }),
    box(122, 74, 24, 146, C.amber, { f: 'p1', r: 10 }),
    oval(142, 64, 28, 20, C.amber, { f: 'p2' }),
    oval(96, 224, 14, 14, C.wood, { f: 's1' }),
  ]),
  'el-sheep': () => svg(200, 170, [
    oval(100, 96, 66, 48, C.white, { f: 'p0' }),
    oval(154, 86, 28, 24, C.inkSoft, { f: 'p1' }),
    box(66, 130, 14, 30, C.inkSoft, { f: 'p2', r: 4 }),
    box(124, 130, 14, 30, C.inkSoft, { f: 'p2', r: 4 }),
  ]),
  'el-cow': () => svg(240, 190, [
    oval(116, 118, 68, 46, C.white, { f: 'p0' }),
    oval(104, 112, 24, 20, C.ink, { f: 's1' }),
    oval(176, 86, 30, 26, C.white, { f: 'p1' }),
    oval(184, 100, 20, 14, C.blush, { f: 's2' }),
  ]),
  'el-pig': () => svg(200, 160, [
    oval(100, 96, 62, 46, C.blush, { f: 'p0' }),
    oval(156, 94, 18, 16, C.coral, { f: 's1' }),
  ]),
  'el-dog-golden': () => svg(220, 200, [
    oval(106, 132, 54, 38, C.amber, { f: 'p0' }),
    oval(156, 82, 34, 30, C.amber, { f: 'p1' }),
    oval(142, 86, 14, 26, C.wood, { f: 's1' }),
  ]),
  'el-cat-ginger': () => svg(180, 190, [
    oval(90, 132, 42, 46, C.coral, { f: 'p0' }),
    oval(90, 74, 34, 30, C.coral, { f: 'p1' }),
    piece(poly([[62, 56], [70, 26], [84, 52]]), C.coral, { f: 'p1' }),
    piece(poly([[96, 52], [110, 26], [118, 56]]), C.coral, { f: 'p1' }),
  ]),
  'el-dragon-green': () => dragon(C.moss, C.amber),
  'el-dragon-red': () => dragon(C.red, C.gold),
  'el-unicorn': unicorn,
  'el-fish-gold': () => svg(150, 100, [
    oval(82, 50, 42, 28, C.amber, { f: 'p0' }),
    piece(poly([[44, 50], [16, 26], [16, 74]]), C.coral, { f: 'p1' }),
    oval(104, 44, 5, 5, C.ink, { f: 't' }),
  ]),
  'el-snail': () => svg(160, 120, [
    oval(90, 96, 62, 16, C.sage, { f: 'p0' }),
    oval(74, 64, 38, 38, C.coral, { f: 'p1' }),
    oval(74, 64, 20, 20, C.amber, { f: 's1' }),
  ]),
};
