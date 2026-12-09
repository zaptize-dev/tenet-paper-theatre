// Magic Castle & Fairy-Tale elements: enchanted rose, mirrors, library, ballroom, crowns, swords, portals.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, ellipsePath, piece, oval, box, flatStrip, layer, ribbon, svg } from '../kit.mjs';

function enchantedRose() {
  return svg(180, 260, [
    oval(90, 232, 64, 18, C.woodDeep, { f: 'p0' }),
    piece(blob([[40, 224], [40, 86], [62, 34], [90, 22], [118, 34], [140, 86], [140, 224]], 0.35), C.sky, { f: 'p1', op: 0.42 }),
    piece(ribbon([[90, 220], [84, 156], [90, 102]], 9), C.moss, { f: 's1' }),
    oval(90, 92, 26, 24, C.red, { f: 's2' }),
    oval(82, 86, 14, 14, C.coral, { f: 't' }),
    oval(114, 214, 12, 7, C.red, { f: 't' }),
  ]);
}

function magicMirror(frameC) {
  return svg(220, 340, [
    oval(110, 170, 92, 148, frameC, { f: 'p0' }),
    oval(110, 170, 68, 122, C.sky, { f: 's1' }),
    oval(92, 126, 20, 44, C.white, { f: 't', op: 0.45, rot: -15, at: [92, 126] }),
  ]);
}

function stainedGlass(c1, c2) {
  return svg(260, 440, [
    piece(blob([[24, 426], [24, 140], [66, 52], [130, 18], [194, 52], [236, 140], [236, 426]], 0.25), C.stoneDeep, { f: 'p0' }),
    piece(blob([[44, 408], [44, 150], [80, 70], [130, 38], [180, 70], [216, 150], [216, 408]], 0.25), c1, { f: 's1' }),
    oval(130, 146, 48, 48, c2, { f: 's2' }),
    box(124, 38, 12, 370, C.inkSoft, { f: 't', r: 2 }),
  ]);
}

function grandStaircase() {
  return svg(640, 420, [
    ...[0, 1, 2, 3, 4, 5].map((i) =>
      box(40 + i * 32, 360 - i * 54, 560 - i * 64, 56, i % 2 ? C.stonePale : C.stone, { f: 'p0', r: 4 }),
    ),
    box(240, 90, 160, 330, C.red, { f: 's1', r: 4 }),
  ]);
}

function bookcaseTower() {
  return svg(260, 540, [
    box(20, 16, 220, 508, C.woodDeep, { f: 'p0', r: 10 }),
    ...[40, 154, 268, 382].map((y) => box(36, y, 188, 96, C.wood, { f: 's1', r: 4 })),
    ...[56, 170, 284, 398].flatMap((y, r) =>
      [48, 84, 120, 156, 188].map((x, c) =>
        box(x, y, 26, 76, [C.red, C.teal, C.amber, C.plum, C.gold][(r + c) % 5], { f: 's2', r: 4 }),
      ),
    ),
  ]);
}

function crystalBall() {
  return svg(180, 200, [
    box(46, 150, 88, 34, C.woodDeep, { f: 'p0', r: 10 }),
    oval(90, 94, 62, 62, C.mauve, { f: 'p1' }),
    oval(70, 74, 18, 14, C.white, { f: 't', op: 0.7 }),
  ]);
}

function treasureChest() {
  return svg(240, 180, [
    box(28, 76, 184, 90, C.wood, { f: 'p0', r: 12 }),
    piece(blob([[28, 80], [42, 32], [120, 24], [198, 32], [212, 80]], 0.35), C.woodDeep, { f: 'p1' }),
    box(104, 66, 32, 36, C.gold, { f: 's1', r: 6 }),
  ]);
}

function crown(c) {
  return svg(180, 130, [
    piece(poly([[22, 110], [16, 34], [58, 72], [90, 20], [122, 72], [164, 34], [158, 110]]), c, { f: 'p0' }),
    oval(90, 68, 10, 10, C.red, { f: 's1' }),
  ]);
}

function swordStone() {
  return svg(240, 260, [
    piece(blob([[28, 246], [48, 152], [120, 128], [192, 152], [212, 246]], 0.45), C.stone, { f: 'p0' }),
    box(112, 46, 16, 118, C.stonePale, { f: 'p1', r: 4 }),
    box(84, 52, 72, 14, C.gold, { f: 's1', r: 6 }),
    box(114, 20, 12, 34, C.woodDeep, { f: 's2', r: 4 }),
  ]);
}

function shield(c1, c2) {
  return svg(160, 200, [
    piece(blob([[22, 24], [138, 24], [132, 126], [80, 184], [28, 126]], 0.25), c1, { f: 'p0' }),
    piece(blob([[40, 42], [120, 42], [116, 118], [80, 162], [44, 118]], 0.25), c2, { f: 's1' }),
  ]);
}

function magicWand() {
  return svg(200, 200, [
    piece(ribbon([[30, 174], [140, 62]], 12), C.woodDeep, { f: 'p0' }),
    oval(148, 54, 24, 24, C.goldPale, { f: 'p1' }),
  ]);
}

function spellbook(c) {
  return svg(190, 220, [
    box(28, 22, 134, 176, c, { f: 'p0', r: 14 }),
    box(46, 44, 98, 132, C.goldPale, { f: 's1', r: 8, op: 0.35 }),
    oval(95, 110, 22, 22, C.amber, { f: 's2' }),
  ]);
}

function castleHallBackdrop() {
  return svg(1200, 720, [
    box(0, 0, 1200, 720, C.stoneDeep, { f: 'p0', r: 0 }),
    box(0, 540, 1200, 180, C.stonePale, { f: 'p1', r: 0 }),
    ...[180, 560, 940].map((x) => box(x, 40, 64, 500, C.stone, { f: 'p2', r: 6 })),
  ]);
}

export const files = {
  'el-enchanted-rose': enchantedRose,
  'el-magic-mirror-gold': () => magicMirror(C.gold),
  'el-magic-mirror-plum': () => magicMirror(C.plum),
  'el-stained-glass-gold': () => stainedGlass(C.amber, C.red),
  'el-stained-glass-blue': () => stainedGlass(C.slate, C.goldPale),
  'el-stained-glass-rose': () => stainedGlass(C.plum, C.blush),
  'el-grand-staircase': grandStaircase,
  'el-bookcase-tower': bookcaseTower,
  'el-crystal-ball': crystalBall,
  'el-treasure-chest': treasureChest,
  'el-crown-gold': () => crown(C.amber),
  'el-crown-silver': () => crown(C.stonePale),
  'el-sword-stone': swordStone,
  'el-shield-red': () => shield(C.red, C.amber),
  'el-shield-teal': () => shield(C.teal, C.goldPale),
  'el-magic-wand': magicWand,
  'el-spellbook-plum': () => spellbook(C.plum),
  'el-spellbook-teal': () => spellbook(C.tealDeep),
  'el-castle-hall-bg': castleHallBackdrop,
  'el-golden-key': () => svg(160, 90, [
    oval(42, 45, 24, 24, C.amber, { f: 'p0' }),
    box(62, 39, 78, 12, C.amber, { f: 'p0', r: 4 }),
    box(118, 51, 10, 18, C.gold, { f: 's1', r: 2 }),
  ]),
  'el-rose-bush': () => svg(260, 200, [
    oval(130, 114, 104, 68, C.mossDeep, { f: 'p0' }),
    oval(90, 96, 16, 16, C.red, { f: 's1' }),
    oval(144, 80, 18, 18, C.red, { f: 's1' }),
    oval(174, 116, 16, 16, C.coral, { f: 's1' }),
  ]),
  'el-drawbridge': () => svg(480, 180, [
    box(24, 84, 432, 76, C.wood, { f: 'p0', r: 8 }),
    piece(ribbon([[44, 84], [140, 16]], 10), C.inkSoft, { f: 's1' }),
    piece(ribbon([[436, 84], [340, 16]], 10), C.inkSoft, { f: 's1' }),
  ]),
  'el-stone-archway': () => svg(360, 420, [
    piece(blob([[20, 410], [20, 180], [90, 40], [180, 16], [270, 40], [340, 180], [340, 410], [268, 410], [268, 190], [220, 104], [180, 90], [140, 104], [92, 190], [92, 410]], 0.25), C.stone, { f: 'p0' }),
  ]),
  'el-knight-armor': () => svg(180, 320, [
    box(52, 104, 76, 108, C.stonePale, { f: 'p0', r: 18 }),
    oval(90, 62, 34, 38, C.stone, { f: 'p1' }),
    box(64, 210, 22, 94, C.stone, { f: 'p0', r: 8 }),
    box(94, 210, 22, 94, C.stone, { f: 'p0', r: 8 }),
  ]),
  'el-royal-carpet': () => svg(820, 140, [
    piece(poly([[120, 16], [700, 16], [804, 126], [16, 126]]), C.red, { f: 'p0' }),
    piece(poly([[156, 26], [664, 26], [748, 116], [72, 116]]), C.amber, { f: 's1' }),
  ]),
  'el-banquet-table': () => svg(520, 200, [
    box(24, 52, 472, 94, C.white, { f: 'p0', r: 16 }),
    box(66, 144, 24, 46, C.woodDeep, { f: 'p1', r: 4 }),
    box(430, 144, 24, 46, C.woodDeep, { f: 'p1', r: 4 }),
    oval(260, 48, 46, 20, C.gold, { f: 's1' }),
  ]),
  'el-goblet': () => svg(110, 150, [
    piece(poly([[28, 22], [82, 22], [70, 78], [40, 78]]), C.amber, { f: 'p0' }),
    box(50, 76, 10, 48, C.gold, { f: 'p1', r: 3 }),
    oval(55, 128, 28, 10, C.amber, { f: 'p2' }),
  ]),
  'el-lantern-magic': () => svg(140, 200, [
    box(44, 54, 52, 94, C.goldPale, { f: 'p0', r: 12 }),
    box(36, 40, 68, 18, C.inkSoft, { f: 'p1', r: 6 }),
    box(36, 144, 68, 18, C.inkSoft, { f: 'p1', r: 6 }),
  ]),
  'el-castle-tower-gold': () => svg(220, 520, [
    box(46, 150, 128, 360, C.sand, { f: 'p0', r: 8 }),
    piece(poly([[28, 156], [110, 20], [192, 156]]), C.slateDeep, { f: 'p1' }),
    box(92, 226, 36, 62, C.goldPale, { f: 's1', r: 14 }),
  ]),
  'el-ivy-wall': () => svg(320, 320, [
    box(16, 16, 288, 288, C.stone, { f: 'p0', r: 8 }),
    oval(90, 96, 46, 36, C.moss, { f: 's1' }),
    oval(148, 154, 52, 40, C.leaf, { f: 's1' }),
    oval(216, 218, 46, 36, C.mossDeep, { f: 's1' }),
  ]),
  'el-fairy-dust': () => svg(220, 180, [
    oval(46, 64, 12, 12, C.goldPale, { f: 't' }),
    oval(116, 42, 16, 16, C.amber, { f: 't' }),
    oval(164, 96, 12, 12, C.blush, { f: 't' }),
    oval(82, 126, 14, 14, C.goldPale, { f: 't' }),
  ]),
  'el-carriage-royal': () => svg(360, 240, [
    oval(180, 114, 108, 76, C.goldPale, { f: 'p0' }),
    box(144, 72, 72, 62, C.sky, { f: 's1', r: 12 }),
    oval(104, 192, 34, 34, C.woodDeep, { f: 'p1' }),
    oval(256, 192, 34, 34, C.woodDeep, { f: 'p1' }),
  ]),
  'el-harp-gold': () => svg(180, 240, [
    piece(ribbon([[46, 214], [46, 46], [144, 62], [116, 214]], 16), C.amber, { f: 'p0' }),
    layer('t', [flatStrip('M 70 60 L 70 206 M 94 64 L 94 206 M 118 68 L 118 206', C.goldPale, 4)]),
  ]),
};
