// School, Science & Education elements: lab gear, books, boards, geometry, ideas.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, rrect, ellipsePath, piece, oval, box, flat, flatStrip, layer, ribbon, svg } from '../kit.mjs';

function chalkboard(frameC, boardC) {
  return svg(560, 320, [
    box(16, 16, 528, 288, frameC, { f: 'p0', r: 12 }),
    box(36, 36, 488, 248, boardC, { f: 'p1', r: 6 }),
    layer('t', [
      flatStrip('M 84 106 L 146 106 M 84 146 L 194 146 M 84 186 L 166 186', C.cream, 6, { op: 0.7 }),
      flat(ellipsePath(390, 156, 56, 56), C.goldPale, { op: 0.35 }),
    ]),
  ]);
}

function flask(liquidC, round = false) {
  return svg(160, 210, [
    box(64, 18, 32, 54, C.sky, { f: 'p0', r: 6 }),
    box(54, 14, 52, 14, C.white, { f: 's1', r: 6 }),
    round
      ? oval(80, 136, 58, 58, C.sky, { f: 'p1' })
      : piece(poly([[64, 70], [96, 70], [142, 186], [18, 186]]), C.sky, { f: 'p1' }),
    round
      ? oval(80, 146, 46, 42, liquidC, { f: 's1' })
      : piece(poly([[44, 124], [116, 124], [134, 180], [26, 180]]), liquidC, { f: 's1' }),
    oval(70, 148, 8, 8, C.white, { f: 't', op: 0.7 }),
  ]);
}

function microscope() {
  return svg(220, 280, [
    box(40, 232, 140, 28, C.slateDeep, { f: 'p0', r: 10 }),
    piece(ribbon([[138, 232], [174, 146], [124, 62]], 22), C.slate, { f: 'p1' }),
    box(92, 36, 36, 108, C.white, { f: 'p2', r: 8, rot: 20, at: [110, 90] }),
    box(48, 178, 86, 14, C.inkSoft, { f: 's1', r: 4 }),
  ]);
}

function telescope() {
  return svg(260, 280, [
    piece(ribbon([[130, 120], [60, 266]], 12), C.woodDeep, { f: 'p0' }),
    piece(ribbon([[130, 120], [130, 266]], 12), C.wood, { f: 'p0' }),
    piece(ribbon([[130, 120], [200, 266]], 12), C.woodDeep, { f: 'p0' }),
    piece(poly([[38, 126], [220, 54], [234, 98], [52, 152]]), C.amber, { f: 'p1' }),
    oval(226, 76, 16, 24, C.sky, { f: 's1', rot: -20, at: [226, 76] }),
  ]);
}

function openBook(coverC) {
  return svg(280, 180, [
    box(16, 46, 248, 114, coverC, { f: 'p0', r: 10 }),
    piece(blob([[28, 40], [138, 48], [138, 148], [28, 140]], 0.2), C.white, { f: 'p1' }),
    piece(blob([[142, 48], [252, 40], [252, 140], [142, 148]], 0.2), C.cream, { f: 'p1' }),
    layer('t', [flatStrip('M 48 74 L 116 78 M 48 98 L 116 102 M 162 78 L 230 74 M 162 102 L 230 98', C.stoneDeep, 5)]),
  ]);
}

function bookStack() {
  return svg(220, 180, [
    box(24, 122, 172, 42, C.teal, { f: 'p0', r: 8 }),
    box(34, 80, 152, 42, C.coral, { f: 'p1', r: 8 }),
    box(44, 38, 136, 42, C.amber, { f: 'p2', r: 8 }),
  ]);
}

function backpack(c) {
  return svg(200, 230, [
    box(32, 34, 136, 176, c, { f: 'p0', r: 34 }),
    box(48, 116, 104, 72, C.goldPale, { f: 'p1', r: 16 }),
    box(74, 14, 52, 26, c, { f: 's1', r: 10 }),
    box(46, 104, 108, 14, C.woodDeep, { f: 's2', r: 4 }),
  ]);
}

function atomModel(c1, c2) {
  return svg(240, 240, [
    oval(120, 120, 96, 36, c1, { f: 'p0', op: 0.35, rot: 30, at: [120, 120] }),
    oval(120, 120, 96, 36, c2, { f: 'p0', op: 0.35, rot: -30, at: [120, 120] }),
    oval(120, 120, 96, 36, C.amber, { f: 'p0', op: 0.35, rot: 90, at: [120, 120] }),
    oval(120, 120, 24, 24, C.coral, { f: 'p1' }),
    oval(52, 82, 10, 10, c1, { f: 's1' }),
    oval(188, 158, 10, 10, c2, { f: 's1' }),
  ]);
}

function dnaHelix() {
  return svg(180, 340, [
    piece(ribbon([[50, 24], [130, 100], [50, 176], [130, 252], [50, 320]], 14), C.teal, { f: 'p0' }),
    piece(ribbon([[130, 24], [50, 100], [130, 176], [50, 252], [130, 320]], 14), C.coral, { f: 'p1' }),
    ...[60, 140, 214, 290].map((y) => box(54, y, 72, 10, C.amber, { f: 's1', r: 4 })),
  ]);
}

function globe() {
  return svg(200, 250, [
    oval(100, 104, 72, 72, C.sky, { f: 'p0' }),
    piece(blob([[64, 76], [108, 60], [128, 96], [86, 124]], 0.5), C.leaf, { f: 's1' }),
    piece(blob([[112, 114], [150, 118], [136, 152], [104, 142]], 0.5), C.moss, { f: 's1' }),
    box(92, 174, 16, 48, C.woodDeep, { f: 'p1', r: 4 }),
    oval(100, 224, 48, 14, C.wood, { f: 'p2' }),
  ]);
}

function lightbulb() {
  return svg(160, 220, [
    oval(80, 82, 54, 58, C.goldPale, { f: 'p0' }),
    box(58, 134, 44, 42, C.amber, { f: 'p1', r: 10 }),
    box(60, 174, 40, 28, C.stone, { f: 's1', r: 8 }),
  ]);
}

function laptop(c) {
  return svg(280, 200, [
    box(46, 26, 188, 118, c, { f: 'p0', r: 12 }),
    box(58, 38, 164, 94, C.sky, { f: 's1', r: 6 }),
    piece(poly([[44, 144], [236, 144], [266, 178], [14, 178]]), C.stonePale, { f: 'p1' }),
  ]);
}

function magnifyingGlass() {
  return svg(200, 200, [
    box(116, 116, 22, 82, C.woodDeep, { f: 'p0', r: 8, rot: -45, at: [127, 157] }),
    oval(82, 82, 58, 58, C.tealDeep, { f: 'p1' }),
    oval(82, 82, 42, 42, C.sky, { f: 's1' }),
    oval(68, 68, 10, 10, C.white, { f: 't', op: 0.75 }),
  ]);
}

function graduationCap() {
  return svg(220, 150, [
    box(56, 72, 108, 48, C.night, { f: 'p0', r: 10 }),
    piece(poly([[18, 66], [110, 24], [202, 66], [110, 104]]), C.slateDeep, { f: 'p1' }),
    box(166, 66, 10, 56, C.amber, { f: 's1', r: 4 }),
  ]);
}

function abacus() {
  return svg(260, 200, [
    box(22, 24, 216, 152, C.woodDeep, { f: 'p0', r: 10 }),
    box(38, 40, 184, 120, C.cream, { f: 's1', r: 6 }),
    ...[64, 100, 136].map((y, r) => [
      flatStrip(`M 40 ${y} L 220 ${y}`, C.inkSoft, 5),
      oval(66 + r * 20, y, 12, 12, C.red, { f: 's2' }),
      oval(94 + r * 20, y, 12, 12, C.amber, { f: 's2' }),
      oval(166, y, 12, 12, C.teal, { f: 's2' }),
    ]).flat(),
  ]);
}

function paintPalette() {
  return svg(220, 180, [
    oval(110, 92, 88, 66, C.woodPale, { f: 'p0' }),
    oval(64, 74, 16, 14, C.red, { f: 's1' }),
    oval(104, 54, 16, 14, C.amber, { f: 's1' }),
    oval(148, 64, 16, 14, C.teal, { f: 's1' }),
    oval(160, 104, 16, 14, C.plum, { f: 's1' }),
    oval(66, 118, 16, 14, C.white, { f: 's1' }),
  ]);
}

export const files = {
  'el-chalkboard': () => chalkboard(C.wood, C.mossDeep),
  'el-whiteboard': () => chalkboard(C.stone, C.white),
  'el-flask-teal': () => flask(C.tealPale, false),
  'el-flask-coral': () => flask(C.coral, false),
  'el-flask-round-amber': () => flask(C.amber, true),
  'el-flask-round-plum': () => flask(C.mauve, true),
  'el-test-tube-rack': () => svg(220, 200, [
    box(46, 36, 28, 124, C.sky, { f: 'p0', r: 14 }),
    box(96, 36, 28, 124, C.sky, { f: 'p0', r: 14 }),
    box(146, 36, 28, 124, C.sky, { f: 'p0', r: 14 }),
    box(46, 94, 28, 64, C.red, { f: 's1', r: 12 }),
    box(96, 82, 28, 76, C.amber, { f: 's1', r: 12 }),
    box(146, 104, 28, 54, C.leaf, { f: 's1', r: 12 }),
    box(24, 148, 172, 24, C.wood, { f: 'p1', r: 8 }),
  ]),
  'el-microscope': microscope,
  'el-telescope': telescope,
  'el-open-book-red': () => openBook(C.red),
  'el-open-book-teal': () => openBook(C.teal),
  'el-open-book-plum': () => openBook(C.plum),
  'el-book-stack': bookStack,
  'el-backpack-red': () => backpack(C.red),
  'el-backpack-teal': () => backpack(C.teal),
  'el-backpack-amber': () => backpack(C.amber),
  'el-atom-teal': () => atomModel(C.teal, C.coral),
  'el-atom-gold': () => atomModel(C.amber, C.slate),
  'el-dna-helix': dnaHelix,
  'el-globe': globe,
  'el-lightbulb': lightbulb,
  'el-laptop-slate': () => laptop(C.slateDeep),
  'el-laptop-coral': () => laptop(C.coral),
  'el-magnifying-glass': magnifyingGlass,
  'el-grad-cap': graduationCap,
  'el-abacus': abacus,
  'el-paint-palette': paintPalette,
  'el-ruler': () => svg(320, 90, [
    box(16, 20, 288, 50, C.amber, { f: 'p0', r: 6 }),
    ...[40, 80, 120, 160, 200, 240, 280].map((x) => box(x, 20, 6, 20, C.woodDeep, { f: 't', r: 2 })),
  ]),
  'el-pencil': () => svg(280, 80, [
    box(46, 22, 184, 36, C.amber, { f: 'p0', r: 4 }),
    box(16, 22, 34, 36, C.blush, { f: 'p1', r: 8 }),
    piece(poly([[230, 22], [270, 40], [230, 58]]), C.cream, { f: 's1' }),
    piece(poly([[254, 33], [270, 40], [254, 47]]), C.ink, { f: 's2' }),
  ]),
  'el-easel': () => svg(260, 340, [
    piece(ribbon([[130, 30], [50, 326]], 14), C.wood, { f: 'p0' }),
    piece(ribbon([[130, 30], [210, 326]], 14), C.wood, { f: 'p0' }),
    box(48, 66, 164, 140, C.white, { f: 'p1', r: 6 }),
    box(36, 206, 188, 16, C.woodDeep, { f: 's1', r: 4 }),
  ]),
  'el-speech-bubble': () => svg(260, 180, [
    box(20, 20, 220, 114, C.white, { f: 'p0', r: 28 }),
    piece(poly([[64, 130], [44, 168], [102, 130]]), C.white, { f: 'p0' }),
  ]),
  'el-thought-bubble': () => svg(260, 190, [
    oval(130, 74, 96, 54, C.white, { f: 'p0' }),
    oval(64, 140, 16, 14, C.white, { f: 'p1' }),
    oval(36, 166, 10, 9, C.white, { f: 'p2' }),
  ]),
  'el-calculator': () => svg(160, 220, [
    box(24, 18, 112, 184, C.slateDeep, { f: 'p0', r: 16 }),
    box(40, 34, 80, 44, C.sage, { f: 's1', r: 8 }),
    ...[96, 128, 160].flatMap((y) => [42, 72, 102].map((x) => box(x, y, 20, 20, C.cream, { f: 's2', r: 5 }))),
  ]),
  'el-compass-tool': () => svg(140, 200, [
    piece(ribbon([[70, 30], [32, 180]], 12), C.slate, { f: 'p0' }),
    piece(ribbon([[70, 30], [108, 180]], 12), C.slate, { f: 'p0' }),
    oval(70, 34, 16, 16, C.amber, { f: 'p1' }),
  ]),
  'el-world-map': () => svg(360, 220, [
    box(16, 16, 328, 188, C.wood, { f: 'p0', r: 10 }),
    box(30, 30, 300, 160, C.sky, { f: 's1', r: 6 }),
    piece(blob([[56, 66], [116, 54], [126, 108], [76, 144]], 0.4), C.leaf, { f: 's2' }),
    piece(blob([[170, 56], [278, 52], [296, 118], [210, 134]], 0.4), C.moss, { f: 's2' }),
  ]),
  'el-student-desk': () => svg(220, 200, [
    box(26, 72, 168, 22, C.woodPale, { f: 'p0', r: 6 }),
    box(40, 94, 14, 96, C.slateDeep, { f: 'p1', r: 4 }),
    box(166, 94, 14, 96, C.slateDeep, { f: 'p1', r: 4 }),
  ]),
  'el-notebook': () => svg(160, 200, [
    box(28, 20, 110, 160, C.coral, { f: 'p0', r: 12 }),
    box(22, 34, 16, 132, C.inkSoft, { f: 's1', r: 6 }),
    box(56, 56, 58, 34, C.white, { f: 's2', r: 6 }),
  ]),
  'el-trophy-gold': () => svg(180, 220, [
    piece(poly([[44, 34], [136, 34], [114, 128], [66, 128]]), C.amber, { f: 'p0' }),
    box(80, 126, 20, 46, C.gold, { f: 'p1', r: 4 }),
    box(52, 170, 76, 28, C.woodDeep, { f: 'p2', r: 6 }),
  ]),
  'el-tablet': () => svg(200, 160, [
    box(16, 16, 168, 128, C.inkSoft, { f: 'p0', r: 16 }),
    box(30, 28, 140, 104, C.sky, { f: 's1', r: 8 }),
  ]),
  'el-magnet': () => svg(160, 170, [
    piece(ribbon([[44, 146], [44, 62], [80, 32], [116, 62], [116, 146]], 24), C.red, { f: 'p0' }),
    box(32, 124, 24, 26, C.stonePale, { f: 's1', r: 4 }),
    box(104, 124, 24, 26, C.stonePale, { f: 's1', r: 4 }),
  ]),
  'el-hourglass-edu': () => svg(140, 210, [
    box(24, 16, 92, 16, C.woodDeep, { f: 'p0', r: 6 }),
    box(24, 178, 92, 16, C.woodDeep, { f: 'p0', r: 6 }),
    piece(poly([[36, 32], [104, 32], [70, 105], [104, 178], [36, 178], [70, 105]]), C.sky, { f: 'p1' }),
    piece(poly([[46, 174], [94, 174], [70, 130]]), C.amber, { f: 's1' }),
  ]),
  'el-prism': () => svg(180, 160, [
    piece(poly([[90, 22], [156, 138], [24, 138]]), C.sky, { f: 'p0' }),
  ]),
  'el-question-mark': () => svg(110, 150, [
    piece(ribbon([[32, 48], [56, 24], [80, 48], [56, 84], [56, 102]], 18), C.coral, { f: 'p0' }),
    oval(56, 132, 12, 12, C.coral, { f: 'p1' }),
  ]),
  'el-exclamation-mark': () => svg(90, 150, [
    box(34, 18, 22, 82, C.amber, { f: 'p0', r: 10 }),
    oval(45, 128, 13, 13, C.amber, { f: 'p1' }),
  ]),
  'el-star-badge': () => svg(140, 140, [
    oval(70, 70, 56, 56, C.amber, { f: 'p0' }),
    oval(70, 70, 38, 38, C.goldPale, { f: 's1' }),
  ]),
  'el-brain-idea': () => svg(180, 150, [
    oval(66, 76, 44, 46, C.blush, { f: 'p0' }),
    oval(114, 76, 44, 46, C.blush, { f: 'p0' }),
    oval(90, 52, 42, 34, C.coral, { f: 'p1' }),
  ]),
  'el-rocket-diagram': () => svg(140, 240, [
    piece(blob([[70, 16], [104, 84], [100, 186], [40, 186], [36, 84]], 0.35), C.white, { f: 'p0' }),
    piece(poly([[70, 16], [96, 68], [44, 68]]), C.red, { f: 'p1' }),
    oval(70, 106, 18, 18, C.sky, { f: 's1' }),
  ]),
  'el-paper-scroll': () => svg(200, 150, [
    box(34, 28, 132, 94, C.paper, { f: 'p0', r: 8 }),
    box(22, 20, 22, 110, C.sand, { f: 'p1', r: 10 }),
    box(156, 20, 22, 110, C.sand, { f: 'p1', r: 10 }),
  ]),
  'el-inkwell': () => svg(140, 140, [
    box(34, 62, 72, 62, C.night, { f: 'p0', r: 14 }),
    box(48, 42, 44, 24, C.slateDeep, { f: 'p1', r: 6 }),
    piece(ribbon([[74, 52], [96, 22], [116, 12]], 8), C.white, { f: 's1' }),
  ]),
};
