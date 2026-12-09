// Music, Sports, Tools & Tech props: instruments, balls, cameras, gears, energy, icons.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, poly, piece, oval, box, layer, ribbon, svg } from '../kit.mjs';

export const files = {
  'el-guitar-acoustic': () => svg(180, 320, [
    oval(90, 226, 62, 68, C.woodPale, { f: 'p0' }),
    oval(90, 166, 44, 44, C.woodPale, { f: 'p0' }),
    oval(90, 214, 20, 20, C.woodDeep, { f: 's1' }),
    box(80, 44, 20, 114, C.woodDeep, { f: 'p1', r: 4 }),
    box(72, 18, 36, 30, C.wood, { f: 's2', r: 6 }),
  ]),
  'el-drum-kit': () => svg(280, 220, [
    oval(140, 146, 56, 56, C.red, { f: 'p0' }),
    oval(140, 146, 40, 40, C.cream, { f: 's1' }),
    box(46, 84, 52, 42, C.teal, { f: 'p1', r: 8 }),
    box(182, 84, 52, 42, C.teal, { f: 'p1', r: 8 }),
    oval(54, 48, 38, 10, C.amber, { f: 's2' }),
    oval(226, 48, 38, 10, C.amber, { f: 's2' }),
  ]),
  'el-microphone': () => svg(120, 220, [
    box(54, 104, 12, 98, C.inkSoft, { f: 'p0', r: 4 }),
    oval(60, 198, 34, 10, C.ink, { f: 'p1' }),
    oval(60, 56, 28, 36, C.stonePale, { f: 'p2' }),
  ]),
  'el-headphones': () => svg(180, 180, [
    piece(ribbon([[34, 114], [36, 44], [90, 22], [144, 44], [146, 114]], 14), C.slateDeep, { f: 'p0' }),
    box(18, 92, 28, 56, C.coral, { f: 'p1', r: 12 }),
    box(134, 92, 28, 56, C.coral, { f: 'p1', r: 12 }),
  ]),
  'el-music-notes': () => svg(160, 140, [
    oval(42, 104, 18, 14, C.coral, { f: 'p0' }),
    oval(104, 92, 18, 14, C.amber, { f: 'p0' }),
    box(54, 34, 10, 70, C.coral, { f: 'p0', r: 3 }),
    box(116, 22, 10, 70, C.amber, { f: 'p0', r: 3 }),
    box(54, 22, 72, 16, C.coral, { f: 'p1', r: 4 }),
  ]),
  'el-piano-keys': () => svg(280, 160, [
    box(16, 24, 248, 112, C.white, { f: 'p0', r: 10 }),
    ...[46, 94, 164, 212].map((x) => box(x, 24, 22, 68, C.ink, { f: 's1', r: 4 })),
  ]),
  'el-soccer-ball': () => svg(140, 140, [
    oval(70, 70, 54, 54, C.white, { f: 'p0' }),
    oval(70, 70, 18, 18, C.ink, { f: 's1' }),
    oval(36, 48, 12, 12, C.ink, { f: 's1' }),
    oval(104, 48, 12, 12, C.ink, { f: 's1' }),
  ]),
  'el-basketball': () => svg(140, 140, [
    oval(70, 70, 54, 54, C.coral, { f: 'p0' }),
    box(16, 66, 108, 8, C.ink, { f: 't', r: 2 }),
    box(66, 16, 8, 108, C.ink, { f: 't', r: 2 }),
  ]),
  'el-camera-retro': () => svg(220, 160, [
    box(24, 40, 172, 100, C.slateDeep, { f: 'p0', r: 16 }),
    box(74, 22, 72, 24, C.stonePale, { f: 'p1', r: 8 }),
    oval(110, 90, 34, 34, C.stonePale, { f: 's1' }),
    oval(110, 90, 20, 20, C.sky, { f: 's2' }),
  ]),
  'el-clapperboard': () => svg(220, 180, [
    box(24, 56, 172, 106, C.ink, { f: 'p0', r: 10 }),
    box(24, 24, 172, 32, C.white, { f: 'p1', r: 6, rot: -8, at: [110, 40] }),
  ]),
  'el-gear-gold': () => svg(160, 160, [
    oval(80, 80, 56, 56, C.amber, { f: 'p0' }),
    oval(80, 80, 24, 24, C.cream, { f: 's1' }),
  ]),
  'el-solar-panel': () => svg(240, 180, [
    box(112, 106, 16, 64, C.inkSoft, { f: 'p0', r: 4 }),
    piece(poly([[28, 96], [64, 28], [212, 28], [176, 96]]), C.slateDeep, { f: 'p1' }),
  ]),
  'el-wind-turbine': () => svg(200, 340, [
    box(92, 126, 16, 204, C.white, { f: 'p0', r: 6 }),
    box(92, 32, 16, 98, C.stonePale, { f: 'p1', r: 6 }),
    box(22, 118, 92, 14, C.stonePale, { f: 'p1', r: 6, rot: 28, at: [68, 125] }),
    box(94, 118, 92, 14, C.stonePale, { f: 'p1', r: 6, rot: -28, at: [140, 125] }),
  ]),
  'el-compass-nav': () => svg(160, 160, [
    oval(80, 80, 62, 62, C.amber, { f: 'p0' }),
    oval(80, 80, 46, 46, C.white, { f: 's1' }),
    piece(poly([[80, 42], [94, 80], [80, 118], [66, 80]]), C.red, { f: 's2' }),
  ]),
  'el-violin': () => svg(150, 280, [
    oval(75, 196, 48, 52, C.wood, { f: 'p0' }),
    oval(75, 146, 36, 36, C.wood, { f: 'p0' }),
    box(68, 42, 14, 100, C.woodDeep, { f: 'p1', r: 4 }),
  ]),
  'el-trumpet': () => svg(240, 130, [
    box(24, 58, 132, 16, C.amber, { f: 'p0', r: 6 }),
    piece(poly([[150, 56], [216, 22], [216, 108], [150, 74]]), C.gold, { f: 'p1' }),
  ]),
  'el-vinyl-record': () => svg(160, 160, [
    oval(80, 80, 64, 64, C.ink, { f: 'p0' }),
    oval(80, 80, 24, 24, C.coral, { f: 's1' }),
    oval(80, 80, 7, 7, C.cream, { f: 's2' }),
  ]),
  'el-speaker': () => svg(160, 220, [
    box(26, 20, 108, 180, C.slateDeep, { f: 'p0', r: 14 }),
    oval(80, 72, 24, 24, C.ink, { f: 's1' }),
    oval(80, 146, 36, 36, C.ink, { f: 's1' }),
  ]),
  'el-megaphone': () => svg(200, 160, [
    piece(poly([[34, 66], [158, 22], [158, 134], [34, 92]]), C.coral, { f: 'p0' }),
    box(46, 92, 18, 48, C.inkSoft, { f: 'p1', r: 6 }),
  ]),
  'el-film-reel': () => svg(160, 160, [
    oval(80, 80, 62, 62, C.slateDeep, { f: 'p0' }),
    oval(80, 44, 14, 14, C.cream, { f: 's1' }),
    oval(116, 80, 14, 14, C.cream, { f: 's1' }),
    oval(80, 116, 14, 14, C.cream, { f: 's1' }),
    oval(44, 80, 14, 14, C.cream, { f: 's1' }),
  ]),
  'el-skateboard': () => svg(240, 100, [
    box(20, 36, 200, 24, C.teal, { f: 'p0', r: 12 }),
    oval(64, 72, 16, 16, C.coral, { f: 's1' }),
    oval(176, 72, 16, 16, C.coral, { f: 's1' }),
  ]),
  'el-surfboard': () => svg(120, 280, [
    oval(60, 140, 38, 126, C.amber, { f: 'p0' }),
    box(54, 16, 12, 248, C.coral, { f: 's1', r: 6 }),
  ]),
  'el-medal-gold': () => svg(140, 180, [
    piece(poly([[44, 18], [96, 18], [82, 84], [58, 84]]), C.red, { f: 'p0' }),
    oval(70, 116, 44, 44, C.amber, { f: 'p1' }),
  ]),
  'el-battery-full': () => svg(140, 200, [
    box(48, 22, 44, 18, C.stone, { f: 'p0', r: 4 }),
    box(28, 38, 84, 144, C.slateDeep, { f: 'p1', r: 12 }),
    box(38, 54, 64, 114, C.leaf, { f: 's1', r: 8 }),
  ]),
  'el-wrench': () => svg(180, 180, [
    box(78, 46, 24, 114, C.stone, { f: 'p0', r: 8, rot: 45, at: [90, 103] }),
    oval(126, 54, 28, 28, C.stonePale, { f: 'p1' }),
  ]),
  'el-hammer': () => svg(180, 180, [
    box(82, 48, 18, 120, C.wood, { f: 'p0', r: 6 }),
    box(44, 26, 94, 34, C.slateDeep, { f: 'p1', r: 8 }),
  ]),
  'el-stopwatch': () => svg(150, 170, [
    box(64, 14, 22, 18, C.stone, { f: 'p0', r: 4 }),
    oval(75, 96, 56, 56, C.coral, { f: 'p1' }),
    oval(75, 96, 40, 40, C.white, { f: 's1' }),
  ]),
  'el-checkmark': () => svg(120, 120, [
    oval(60, 60, 48, 48, C.leaf, { f: 'p0' }),
    piece(ribbon([[36, 62], [54, 82], [86, 42]], 14), C.white, { f: 's1' }),
  ]),
  'el-gear-teal': () => svg(160, 160, [
    oval(80, 80, 56, 56, C.teal, { f: 'p0' }),
    oval(80, 80, 24, 24, C.cream, { f: 's1' }),
  ]),
  'el-gear-coral': () => svg(160, 160, [
    oval(80, 80, 56, 56, C.coral, { f: 'p0' }),
    oval(80, 80, 24, 24, C.cream, { f: 's1' }),
  ]),
  'el-anchor': () => svg(160, 180, [
    box(74, 28, 12, 122, C.slateDeep, { f: 'p0', r: 4 }),
    box(44, 54, 72, 12, C.slateDeep, { f: 'p0', r: 4 }),
    piece(ribbon([[34, 118], [80, 156], [126, 118]], 14), C.slateDeep, { f: 'p1' }),
  ]),
  'el-treasure-map': () => svg(220, 160, [
    box(22, 22, 176, 116, C.sand, { f: 'p0', r: 10 }),
    piece(ribbon([[54, 108], [108, 66], [164, 92]], 8), C.red, { f: 't' }),
  ]),
  'el-binoculars': () => svg(180, 140, [
    box(28, 28, 52, 86, C.slateDeep, { f: 'p0', r: 14 }),
    box(100, 28, 52, 86, C.slateDeep, { f: 'p0', r: 14 }),
    box(66, 54, 48, 24, C.inkSoft, { f: 's1', r: 6 }),
  ]),
  'el-radio-retro': () => svg(220, 160, [
    box(24, 46, 172, 98, C.coral, { f: 'p0', r: 16 }),
    box(42, 66, 92, 58, C.cream, { f: 's1', r: 8 }),
    oval(162, 94, 18, 18, C.amber, { f: 's2' }),
  ]),
  'el-tv-antenna': () => svg(220, 180, [
    box(26, 54, 168, 110, C.tealDeep, { f: 'p0', r: 16 }),
    box(42, 70, 118, 78, C.sky, { f: 's1', r: 10 }),
  ]),
  'el-smartphone': () => svg(120, 190, [
    box(22, 16, 76, 158, C.inkSoft, { f: 'p0', r: 16 }),
    box(30, 30, 60, 124, C.sky, { f: 's1', r: 8 }),
  ]),
  'el-cloud-upload': () => svg(200, 140, [
    oval(100, 74, 72, 42, C.sky, { f: 'p0' }),
    piece(poly([[100, 44], [124, 76], [76, 76]]), C.white, { f: 's1' }),
  ]),
  'el-shield-check': () => svg(140, 170, [
    piece(poly([[22, 22], [118, 22], [112, 108], [70, 152], [28, 108]]), C.teal, { f: 'p0' }),
    oval(70, 76, 20, 20, C.goldPale, { f: 's1' }),
  ]),
  'el-target-board': () => svg(160, 160, [
    oval(80, 80, 64, 64, C.red, { f: 'p0' }),
    oval(80, 80, 42, 42, C.white, { f: 's1' }),
    oval(80, 80, 20, 20, C.red, { f: 's2' }),
  ]),
  'el-dice': () => svg(120, 120, [
    box(16, 16, 88, 88, C.white, { f: 'p0', r: 16 }),
    oval(42, 42, 9, 9, C.ink, { f: 't' }),
    oval(78, 78, 9, 9, C.ink, { f: 't' }),
    oval(60, 60, 9, 9, C.ink, { f: 't' }),
  ]),
  'el-chess-king': () => svg(120, 190, [
    box(30, 154, 60, 22, C.woodDeep, { f: 'p0', r: 8 }),
    piece(poly([[44, 154], [52, 62], [68, 62], [76, 154]]), C.wood, { f: 'p1' }),
    oval(60, 48, 20, 20, C.amber, { f: 's1' }),
  ]),
  'el-kite-diamond': () => svg(150, 200, [
    piece(poly([[75, 18], [128, 76], [75, 148], [22, 76]]), C.coral, { f: 'p0' }),
    oval(75, 76, 16, 16, C.goldPale, { f: 's1' }),
  ]),
  'el-pinwheel': () => svg(140, 200, [
    box(66, 78, 8, 112, C.wood, { f: 'p0', r: 4 }),
    oval(70, 68, 42, 42, C.amber, { f: 'p1' }),
    oval(70, 68, 16, 16, C.red, { f: 's1' }),
  ]),
};
