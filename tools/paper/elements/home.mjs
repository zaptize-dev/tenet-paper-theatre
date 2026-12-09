// Home & Cozy Interior elements: furniture, kitchen, study, plants, windows, decor.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, rrect, ellipsePath, piece, oval, box, flat, flatStrip, layer, ribbon, svg } from '../kit.mjs';

function sofa(c, cushionC) {
  return svg(460, 230, [
    box(34, 52, 392, 118, c, { f: 'p0', r: 24 }),
    box(20, 108, 420, 74, c, { f: 'p1', r: 20 }),
    box(76, 86, 146, 56, cushionC, { f: 's1', r: 16 }),
    box(238, 86, 146, 56, cushionC, { f: 's1', r: 16 }),
    box(46, 180, 22, 34, C.woodDeep, { f: 's2', r: 4 }),
    box(392, 180, 22, 34, C.woodDeep, { f: 's2', r: 4 }),
  ]);
}

function bookshelf(woodC) {
  const books = [];
  const cols = [C.red, C.teal, C.amber, C.plum, C.moss, C.slate];
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 6; i++) {
      books.push(flat(rrect(44 + i * 36, 48 + row * 108, 28, 78 - (i % 3) * 8, 4), cols[(row + i) % cols.length]));
    }
  }
  return svg(300, 420, [
    box(22, 20, 256, 384, woodC, { f: 'p0', r: 10 }),
    box(36, 36, 228, 94, C.woodDeep, { f: 's1', r: 4 }),
    box(36, 144, 228, 94, C.woodDeep, { f: 's1', r: 4 }),
    box(36, 252, 228, 94, C.woodDeep, { f: 's1', r: 4 }),
    layer('p1', books),
  ]);
}

function pottedPlant(potC, leafC) {
  return svg(200, 280, [
    piece(poly([[56, 182], [144, 182], [130, 266], [70, 266]]), potC, { f: 'p0' }),
    box(48, 166, 104, 22, potC, { f: 'p1', r: 8 }),
    oval(66, 118, 28, 52, leafC, { f: 'p2', rot: -26, at: [66, 118] }),
    oval(134, 118, 28, 52, leafC, { f: 'p2', rot: 26, at: [134, 118] }),
    oval(100, 92, 26, 62, C.moss, { f: 'p3' }),
  ]);
}

function diningTable(woodC) {
  return svg(460, 220, [
    box(64, 72, 24, 138, woodC, { f: 'p0', r: 6 }),
    box(372, 72, 24, 138, woodC, { f: 'p0', r: 6 }),
    box(24, 42, 412, 34, C.woodPale, { f: 'p1', r: 10 }),
  ]);
}

function chair(c) {
  return svg(160, 220, [
    box(36, 24, 88, 96, c, { f: 'p0', r: 10 }),
    box(28, 114, 104, 24, C.woodPale, { f: 'p1', r: 8 }),
    box(38, 138, 16, 72, C.woodDeep, { f: 's1', r: 4 }),
    box(106, 138, 16, 72, C.woodDeep, { f: 's1', r: 4 }),
  ]);
}

function bed(blanketC, pillowC) {
  return svg(460, 250, [
    box(26, 48, 32, 188, C.woodDeep, { f: 'p0', r: 10 }),
    box(402, 92, 32, 144, C.woodDeep, { f: 'p0', r: 10 }),
    box(52, 122, 356, 70, C.white, { f: 'p1', r: 12 }),
    box(66, 94, 92, 38, pillowC, { f: 's1', r: 14 }),
    box(150, 122, 258, 76, blanketC, { f: 'p2', r: 14 }),
  ]);
}

function kitchenStove() {
  return svg(240, 260, [
    box(24, 36, 192, 214, C.white, { f: 'p0', r: 12 }),
    box(18, 26, 204, 22, C.inkSoft, { f: 'p1', r: 6 }),
    box(48, 108, 144, 112, C.slateDeep, { f: 's1', r: 10 }),
    box(76, 92, 88, 12, C.stonePale, { f: 's2', r: 4 }),
    oval(64, 68, 10, 10, C.coral, { f: 's2' }),
    oval(104, 68, 10, 10, C.coral, { f: 's2' }),
    oval(176, 68, 10, 10, C.coral, { f: 's2' }),
  ]);
}

function fridge(c) {
  return svg(200, 380, [
    box(26, 20, 148, 344, c, { f: 'p0', r: 18 }),
    box(26, 136, 148, 8, C.stoneDeep, { f: 's1', r: 2 }),
    box(144, 66, 12, 48, C.stonePale, { f: 's2', r: 4 }),
    box(144, 174, 12, 88, C.stonePale, { f: 's2', r: 4 }),
  ]);
}

function teapot(c) {
  return svg(180, 150, [
    oval(90, 92, 48, 42, c, { f: 'p0' }),
    box(62, 40, 56, 16, c, { f: 'p1', r: 8 }),
    oval(90, 32, 12, 10, C.gold, { f: 's1' }),
    piece(ribbon([[36, 86], [14, 70], [18, 52]], 12), c, { f: 's1' }),
    piece(ribbon([[134, 72], [158, 88], [134, 112]], 10), c, { f: 's1' }),
  ]);
}

function teacup(c) {
  return svg(130, 110, [
    oval(65, 86, 52, 12, C.white, { f: 'p0' }),
    box(32, 34, 66, 50, c, { f: 'p1', r: 18 }),
    oval(102, 58, 14, 14, c, { f: 's1' }),
  ]);
}

function studyLamp(c) {
  return svg(160, 220, [
    oval(80, 198, 44, 12, C.woodDeep, { f: 'p0' }),
    piece(ribbon([[80, 194], [52, 124], [86, 68]], 10), C.inkSoft, { f: 'p1' }),
    piece(poly([[56, 72], [104, 34], [136, 72]]), c, { f: 'p2' }),
    oval(98, 80, 18, 12, C.goldPale, { f: 't', op: 0.7 }),
  ]);
}

function rug(c1, c2) {
  return svg(520, 140, [
    oval(260, 70, 240, 54, c1, { f: 'p0' }),
    oval(260, 70, 182, 38, c2, { f: 's1' }),
  ]);
}

function wallClock() {
  return svg(160, 160, [
    oval(80, 80, 64, 64, C.woodDeep, { f: 'p0' }),
    oval(80, 80, 52, 52, C.white, { f: 'p1' }),
    layer('t', [flatStrip('M 80 80 L 80 46 M 80 80 L 108 80', C.ink, 5)]),
  ]);
}

function grandfatherClock() {
  return svg(180, 480, [
    box(44, 90, 92, 376, C.woodDeep, { f: 'p0', r: 10 }),
    oval(90, 92, 46, 46, C.wood, { f: 'p1' }),
    oval(90, 92, 34, 34, C.white, { f: 's1' }),
    box(64, 162, 52, 160, C.night, { f: 's1', r: 8 }),
    oval(90, 276, 16, 16, C.gold, { f: 's2' }),
  ]);
}

function framedArt(frameC, artC) {
  return svg(220, 180, [
    box(20, 20, 180, 140, frameC, { f: 'p0', r: 8 }),
    box(36, 36, 148, 108, C.white, { f: 's1', r: 4 }),
    piece(poly([[36, 144], [92, 74], [142, 114], [184, 84], [184, 144]]), artC, { f: 's2' }),
    oval(146, 64, 14, 14, C.amber, { f: 't' }),
  ]);
}

function desk(c) {
  return svg(400, 220, [
    box(34, 72, 92, 138, c, { f: 'p0', r: 8 }),
    box(342, 72, 24, 138, C.woodDeep, { f: 'p0', r: 6 }),
    box(20, 44, 360, 32, C.woodPale, { f: 'p1', r: 8 }),
    box(48, 92, 64, 34, C.woodPale, { f: 's1', r: 4 }),
    box(48, 140, 64, 34, C.woodPale, { f: 's1', r: 4 }),
  ]);
}

function windowScene(skyC) {
  return svg(260, 300, [
    box(26, 20, 208, 260, C.wood, { f: 'p0', r: 10 }),
    box(42, 36, 176, 228, skyC, { f: 's1', r: 6 }),
    box(124, 36, 12, 228, C.wood, { f: 's2', r: 2 }),
    box(42, 144, 176, 12, C.wood, { f: 's2', r: 2 }),
    box(14, 272, 232, 20, C.woodPale, { f: 'p1', r: 6 }),
  ]);
}

function wallPanel(c) {
  return svg(1200, 720, [box(0, 0, 1200, 720, c, { f: 'p0', r: 0 })]);
}

function floorWood(c1, c2) {
  return svg(1200, 240, [
    box(0, 0, 1200, 240, c1, { f: 'p0', r: 0 }),
    box(0, 54, 1200, 8, c2, { f: 't', op: 0.45 }),
    box(0, 118, 1200, 8, c2, { f: 't', op: 0.45 }),
    box(0, 182, 1200, 8, c2, { f: 't', op: 0.45 }),
  ]);
}

export const files = {
  'el-sofa-coral': () => sofa(C.coral, C.cream),
  'el-sofa-teal': () => sofa(C.teal, C.goldPale),
  'el-sofa-plum': () => sofa(C.plum, C.blush),
  'el-sofa-mustard': () => sofa(C.mustard, C.cream),
  'el-armchair-teal': () => sofa(C.teal, C.cream),
  'el-bookshelf-wood': () => bookshelf(C.wood),
  'el-bookshelf-dark': () => bookshelf(C.woodDeep),
  'el-bookshelf-tall': () => svg(320, 520, [
    box(20, 16, 280, 488, C.woodDeep, { f: 'p0', r: 10 }),
    box(36, 36, 248, 96, C.wood, { f: 's1', r: 4 }),
    box(36, 148, 248, 96, C.wood, { f: 's1', r: 4 }),
    box(36, 260, 248, 96, C.wood, { f: 's1', r: 4 }),
    box(36, 372, 248, 96, C.wood, { f: 's1', r: 4 }),
  ]),
  'el-plant-monstera': () => pottedPlant(C.coral, C.leaf),
  'el-plant-snake': () => pottedPlant(C.cream, C.moss),
  'el-plant-cactus': () => pottedPlant(C.amber, C.mossDeep),
  'el-plant-hanging': () => svg(180, 240, [
    oval(90, 96, 48, 36, C.woodPale, { f: 'p0' }),
    oval(56, 134, 24, 42, C.leaf, { f: 'p1', rot: 25, at: [56, 134] }),
    oval(124, 134, 24, 42, C.moss, { f: 'p1', rot: -25, at: [124, 134] }),
    oval(90, 152, 22, 46, C.leaf, { f: 'p2' }),
  ]),
  'el-dining-table': () => diningTable(C.wood),
  'el-dining-table-white': () => diningTable(C.white),
  'el-chair-wood': () => chair(C.wood),
  'el-chair-red': () => chair(C.red),
  'el-chair-teal': () => chair(C.teal),
  'el-bed-coral': () => bed(C.coral, C.cream),
  'el-bed-teal': () => bed(C.teal, C.goldPale),
  'el-bed-plum': () => bed(C.plum, C.snow),
  'el-kitchen-stove': kitchenStove,
  'el-fridge-cream': () => fridge(C.cream),
  'el-fridge-teal': () => fridge(C.tealPale),
  'el-kitchen-sink': () => svg(280, 240, [
    box(24, 72, 232, 158, C.cream, { f: 'p0', r: 10 }),
    box(16, 56, 248, 22, C.woodPale, { f: 'p1', r: 6 }),
    piece(ribbon([[140, 56], [140, 22], [164, 26]], 10), C.stonePale, { f: 's1' }),
  ]),
  'el-teapot-gold': () => teapot(C.gold),
  'el-teapot-blue': () => teapot(C.slate),
  'el-teapot-rose': () => teapot(C.blush),
  'el-teacup-white': () => teacup(C.white),
  'el-teacup-gold': () => teacup(C.goldPale),
  'el-teacup-teal': () => teacup(C.tealPale),
  'el-study-lamp-amber': () => studyLamp(C.amber),
  'el-study-lamp-teal': () => studyLamp(C.teal),
  'el-study-lamp-red': () => studyLamp(C.red),
  'el-rug-coral': () => rug(C.coral, C.goldPale),
  'el-rug-teal': () => rug(C.teal, C.cream),
  'el-rug-plum': () => rug(C.plum, C.mauve),
  'el-wall-clock': wallClock,
  'el-grandfather-clock': grandfatherClock,
  'el-frame-mountain': () => framedArt(C.wood, C.teal),
  'el-frame-sunset': () => framedArt(C.gold, C.coral),
  'el-desk-wood': () => desk(C.wood),
  'el-desk-teal': () => desk(C.teal),
  'el-window-sunny': () => windowScene(C.sky),
  'el-window-starry': () => windowScene(C.night),
  'el-window-sunset': () => windowScene(C.coral),
  'el-wall-cream': () => wallPanel(C.cream),
  'el-wall-sage': () => wallPanel(C.sage),
  'el-wall-sky': () => wallPanel(C.sky),
  'el-wall-plum': () => wallPanel(C.plumDeep),
  'el-floor-oak': () => floorWood(C.woodPale, C.wood),
  'el-floor-dark': () => floorWood(C.woodDeep, C.inkSoft),
  'el-floor-tile': () => floorWood(C.stonePale, C.stone),
  'el-tv-retro': () => svg(280, 220, [
    box(24, 38, 232, 160, C.wood, { f: 'p0', r: 18 }),
    box(42, 56, 164, 124, C.sky, { f: 's1', r: 14 }),
    oval(228, 86, 12, 12, C.goldPale, { f: 's2' }),
    oval(228, 126, 12, 12, C.coral, { f: 's2' }),
  ]),
  'el-fireplace-modern': () => svg(360, 300, [
    box(34, 46, 292, 244, C.stone, { f: 'p0', r: 10 }),
    box(20, 28, 320, 24, C.woodDeep, { f: 'p1', r: 6 }),
    box(92, 134, 176, 156, C.ink, { f: 's1', r: 12 }),
    piece(blob([[136, 284], [132, 220], [180, 164], [228, 220], [224, 284]], 0.5), C.coral, { f: 's2' }),
    piece(blob([[154, 284], [156, 236], [180, 198], [204, 236], [206, 284]], 0.5), C.amber, { f: 't' }),
  ]),
  'el-cushion-gold': () => svg(120, 110, [box(14, 14, 92, 82, C.amber, { f: 'p0', r: 22 })]),
  'el-cushion-coral': () => svg(120, 110, [box(14, 14, 92, 82, C.coral, { f: 'p0', r: 22 })]),
  'el-stairs-interior': () => svg(360, 340, [
    ...[0, 1, 2, 3, 4].map((i) => box(20 + i * 56, 270 - i * 54, 320 - i * 56, 56, C.woodPale, { f: 'p0', r: 4 })),
    piece(ribbon([[30, 236], [280, 20]], 14), C.woodDeep, { f: 'p1' }),
  ]),
  'el-arched-door': () => svg(200, 340, [
    piece(blob([[26, 330], [26, 120], [56, 48], [100, 26], [144, 48], [174, 120], [174, 330]], 0.25), C.woodDeep, { f: 'p0' }),
    oval(144, 192, 10, 10, C.gold, { f: 's1' }),
  ]),
  'el-curtain-pair-teal': () => svg(320, 340, [
    piece(blob([[16, 16], [104, 16], [76, 180], [92, 326], [16, 326]], 0.35), C.teal, { f: 'p0' }),
    piece(blob([[216, 16], [304, 16], [304, 326], [228, 326], [244, 180]], 0.35), C.teal, { f: 'p0' }),
  ]),
  'el-chandelier-warm': () => svg(280, 220, [
    box(134, 0, 12, 76, C.gold, { f: 'p0', r: 4 }),
    box(46, 98, 188, 16, C.gold, { f: 'p1', r: 8 }),
    ...[56, 140, 224].map((x) => oval(x, 74, 16, 22, C.goldPale, { f: 's1' })),
  ]),
  'el-coat-rack': () => svg(160, 340, [
    box(72, 46, 16, 280, C.woodDeep, { f: 'p0', r: 6 }),
    box(44, 318, 72, 16, C.wood, { f: 'p1', r: 6 }),
    box(46, 62, 68, 12, C.wood, { f: 's1', r: 6 }),
  ]),
  'el-laundry-basket': () => svg(180, 170, [
    piece(poly([[28, 36], [152, 36], [136, 156], [44, 156]]), C.sand, { f: 'p0' }),
    box(20, 24, 140, 18, C.woodPale, { f: 'p1', r: 8 }),
  ]),
  'el-cat-bed': () => svg(190, 110, [
    oval(95, 68, 84, 34, C.coral, { f: 'p0' }),
    oval(95, 64, 58, 22, C.cream, { f: 's1' }),
  ]),
};
