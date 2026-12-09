// Weather, Mountains, Landscapes & Seasons elements: peaks, hills, rivers, aurora, petals, water cycle.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, piece, oval, box, layer, ribbon, svg } from '../kit.mjs';

function mountainRange(c1, c2, snowy = true) {
  return svg(1200, 420, [
    piece(poly([[0, 420], [180, 120], [420, 420]]), c2, { f: 'p0' }),
    piece(poly([[300, 420], [600, 54], [920, 420]]), c1, { f: 'p1' }),
    piece(poly([[760, 420], [1000, 140], [1200, 420]]), c2, { f: 'p0' }),
    ...(snowy ? [
      piece(poly([[600, 54], [692, 164], [634, 148], [600, 174], [556, 148], [508, 164]]), C.snow, { f: 's1' }),
      piece(poly([[180, 120], [234, 194], [180, 180], [126, 194]]), C.snow, { f: 's1' }),
    ] : []),
  ]);
}

function hills(c1, c2) {
  return svg(1200, 300, [
    piece(blob([[0, 300], [0, 160], [280, 68], [620, 146], [960, 74], [1200, 150], [1200, 300]], 0.7), c2, { f: 'p0' }),
    piece(blob([[0, 300], [0, 210], [340, 134], [760, 174], [1080, 114], [1200, 190], [1200, 300]], 0.7), c1, { f: 'p1' }),
  ]);
}

function volcano(erupting = false) {
  return svg(480, 380, [
    piece(poly([[30, 368], [180, 112], [300, 112], [450, 368]]), C.woodDeep, { f: 'p0' }),
    ...(erupting ? [
      oval(240, 68, 74, 42, C.smoke, { f: 'p1', op: 0.7 }),
      piece(blob([[200, 112], [220, 46], [240, 22], [260, 46], [280, 112]], 0.45), C.coral, { f: 's1' }),
    ] : []),
  ]);
}

export const files = {
  'el-mountains-snow': () => mountainRange(C.slate, C.slateDeep, true),
  'el-mountains-green': () => mountainRange(C.moss, C.mossDeep, false),
  'el-mountains-sunset': () => mountainRange(C.plum, C.plumDeep, true),
  'el-hills-spring': () => hills(C.leaf, C.moss),
  'el-hills-autumn': () => hills(C.amber, C.coral),
  'el-hills-desert': () => hills(C.sand, C.woodPale),
  'el-volcano-calm': () => volcano(false),
  'el-volcano-erupting': () => volcano(true),
  'el-river-bend': () => svg(900, 220, [
    piece(blob([[20, 210], [240, 120], [560, 140], [880, 40], [880, 96], [560, 196], [260, 180], [90, 210]], 0.65), C.sky, { f: 'p0' }),
  ]),
  'el-lake-calm': () => svg(900, 180, [
    oval(450, 100, 420, 64, C.tealPale, { f: 'p0' }),
    oval(450, 100, 310, 40, C.sky, { f: 's1', op: 0.5 }),
  ]),
  'el-desert-dunes': () => hills(C.amber, C.sand),
  'el-canyon-mesa': () => svg(480, 320, [
    piece(poly([[28, 308], [96, 86], [384, 86], [452, 308]]), C.coral, { f: 'p0' }),
    box(92, 76, 296, 26, C.redDeep, { f: 'p1', r: 6 }),
  ]),
  'el-aurora-curtain': () => svg(900, 260, [
    piece(blob([[20, 180], [220, 40], [460, 120], [700, 36], [880, 140], [880, 220], [680, 120], [440, 200], [220, 120], [20, 240]], 0.65), C.tealPale, { f: 't', op: 0.55 }),
  ]),
  'el-autumn-leaves': () => svg(260, 200, [
    oval(54, 62, 22, 12, C.coral, { f: 't', rot: -25, at: [54, 62] }),
    oval(146, 48, 22, 12, C.amber, { f: 't', rot: 20, at: [146, 48] }),
    oval(198, 124, 22, 12, C.red, { f: 't', rot: -15, at: [198, 124] }),
    oval(84, 148, 22, 12, C.mustard, { f: 't', rot: 35, at: [84, 148] }),
  ]),
  'el-cherry-petals': () => svg(260, 200, [
    oval(54, 62, 16, 10, C.blush, { f: 't', rot: -25, at: [54, 62] }),
    oval(146, 48, 16, 10, C.snow, { f: 't', rot: 20, at: [146, 48] }),
    oval(198, 124, 16, 10, C.blush, { f: 't', rot: -15, at: [198, 124] }),
  ]),
  'el-sunbeams': () => svg(480, 420, [
    piece(poly([[200, 0], [280, 0], [460, 420], [20, 420]]), C.goldPale, { f: 't', op: 0.25 }),
  ]),
  'el-fog-bank': () => svg(640, 140, [
    oval(160, 82, 140, 36, C.white, { f: 't', op: 0.45 }),
    oval(360, 68, 180, 42, C.white, { f: 't', op: 0.5 }),
    oval(500, 88, 120, 32, C.white, { f: 't', op: 0.45 }),
  ]),
  'el-water-cycle-arrow': () => svg(180, 200, [
    piece(ribbon([[90, 176], [90, 54]], 18), C.sky, { f: 'p0' }),
    piece(poly([[56, 66], [90, 22], [124, 66]]), C.sky, { f: 'p1' }),
  ]),
  'el-tornado': () => svg(220, 340, [
    oval(110, 48, 96, 22, C.smoke, { f: 'p0' }),
    oval(110, 106, 72, 18, C.grey, { f: 'p1' }),
    oval(110, 164, 52, 15, C.smoke, { f: 'p0' }),
    oval(110, 222, 34, 12, C.grey, { f: 'p1' }),
    oval(110, 282, 18, 10, C.smoke, { f: 'p0' }),
  ]),
  'el-winter-snowman': () => svg(180, 260, [
    oval(90, 194, 56, 50, C.white, { f: 'p0' }),
    oval(90, 124, 42, 38, C.white, { f: 'p1' }),
    oval(90, 68, 30, 28, C.white, { f: 'p2' }),
    box(64, 38, 52, 12, C.ink, { f: 's1', r: 4 }),
    box(72, 12, 36, 28, C.ink, { f: 's1', r: 4 }),
    piece(poly([[90, 68], [122, 74], [90, 80]]), C.coral, { f: 's2' }),
  ]),
};
