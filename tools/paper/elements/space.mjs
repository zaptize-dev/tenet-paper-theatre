// Space & Sci-Fi elements: planets, moons, rockets, stations, nebulae, constellations.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, rrect, ellipsePath, piece, oval, box, flat, flatStrip, layer, ribbon, svg } from '../kit.mjs';

function planet(c1, c2, R = 96, ringed = false, ringC = C.goldPale) {
  const W = ringed ? R * 3.4 : R * 2.4, H = R * 2.4, cx = W / 2, cy = H / 2;
  return svg(W, H, [
    ...(ringed ? [oval(cx, cy, R * 1.55, R * 0.42, ringC, { f: 'p0', rot: -16, at: [cx, cy], op: 0.78 })] : []),
    oval(cx, cy, R, R, c1, { f: 'p1' }),
    layer('s1', [
      flat(ellipsePath(cx - R * 0.25, cy - R * 0.22, R * 0.56, R * 0.34), c2, { op: 0.6 }),
      flat(ellipsePath(cx + R * 0.3, cy + R * 0.28, R * 0.36, R * 0.22), c2, { op: 0.45 }),
    ]),
  ]);
}

function rocket(c1, c2) {
  return svg(220, 380, [
    piece(poly([[56, 246], [22, 306], [64, 294]]), c2, { f: 'p0' }),
    piece(poly([[164, 246], [198, 306], [156, 294]]), c2, { f: 'p0' }),
    piece(blob([[110, 22], [164, 114], [158, 286], [62, 286], [56, 114]], 0.35), c1, { f: 'p1' }),
    piece(poly([[110, 22], [148, 88], [72, 88]]), c2, { f: 'p2' }),
    oval(110, 146, 28, 28, C.sky, { f: 's1' }),
    piece(blob([[84, 290], [110, 368], [136, 290]], 0.45), C.amber, { f: 't' }),
  ]);
}

function ufo() {
  return svg(320, 180, [
    oval(160, 74, 72, 44, C.sky, { f: 'p0' }),
    oval(160, 102, 144, 34, C.slate, { f: 'p1' }),
    ...[76, 132, 188, 244].map((x) => oval(x, 102, 12, 12, C.goldPale, { f: 's1' })),
  ]);
}

function satellite() {
  return svg(320, 200, [
    box(16, 54, 92, 92, C.slateDeep, { f: 'p0', r: 8 }),
    box(212, 54, 92, 92, C.slateDeep, { f: 'p0', r: 8 }),
    box(122, 64, 76, 72, C.gold, { f: 'p1', r: 12 }),
    box(106, 94, 108, 12, C.stonePale, { f: 's1', r: 4 }),
  ]);
}

function spaceStation() {
  return svg(460, 260, [
    box(20, 116, 420, 28, C.white, { f: 'p0', r: 8 }),
    box(42, 34, 72, 192, C.slateDeep, { f: 'p1', r: 8 }),
    box(346, 34, 72, 192, C.slateDeep, { f: 'p1', r: 8 }),
    box(186, 64, 88, 132, C.stonePale, { f: 'p2', r: 18 }),
    oval(230, 130, 22, 22, C.sky, { f: 's1' }),
  ]);
}

function asteroid(c) {
  return svg(200, 170, [
    piece(blob([[26, 86], [56, 26], [136, 20], [178, 72], [154, 144], [64, 148]], 0.45), c, { f: 'p0' }),
    oval(82, 74, 18, 14, C.inkSoft, { f: 's1', op: 0.35 }),
    oval(128, 108, 14, 10, C.inkSoft, { f: 's1', op: 0.35 }),
  ]);
}

function comet() {
  return svg(340, 180, [
    piece(poly([[28, 42], [250, 96], [234, 132], [14, 92]]), C.goldPale, { f: 't', op: 0.5 }),
    piece(poly([[56, 56], [252, 98], [236, 128], [46, 102]]), C.amber, { f: 'p0', op: 0.7 }),
    oval(252, 110, 34, 34, C.sky, { f: 'p1' }),
  ]);
}

function nebula(c1, c2) {
  return svg(420, 280, [
    oval(144, 138, 118, 84, c1, { f: 'p0', op: 0.45 }),
    oval(266, 132, 124, 92, c2, { f: 'p1', op: 0.45 }),
    oval(210, 152, 92, 64, C.goldPale, { f: 't', op: 0.35 }),
  ]);
}

function rover() {
  return svg(260, 190, [
    box(64, 72, 132, 64, C.goldPale, { f: 'p0', r: 12 }),
    box(150, 28, 22, 48, C.stonePale, { f: 'p1', r: 4 }),
    box(136, 18, 50, 26, C.white, { f: 's1', r: 8 }),
    oval(74, 154, 24, 24, C.ink, { f: 'p2' }),
    oval(130, 154, 24, 24, C.ink, { f: 'p2' }),
    oval(186, 154, 24, 24, C.ink, { f: 'p2' }),
  ]);
}

function craterGround(c1, c2) {
  return svg(1200, 240, [
    piece(blob([[0, 240], [0, 56], [340, 28], [780, 50], [1200, 32], [1200, 240]], 0.5), c1, { f: 'p0' }),
    oval(260, 130, 96, 30, c2, { f: 's1' }),
    oval(690, 110, 126, 36, c2, { f: 's1' }),
    oval(1010, 150, 84, 26, c2, { f: 's1' }),
  ]);
}

function spaceBackdrop() {
  return svg(1200, 720, [
    box(0, 0, 1200, 720, C.night, { f: 'p0', r: 0 }),
    ...[90, 230, 410, 580, 740, 920, 1090].map((x, i) =>
      oval(x, 80 + (i * 97) % 480, 6 + (i % 3) * 3, 6 + (i % 3) * 3, C.goldPale, { f: 't' }),
    ),
  ]);
}

export const files = {
  'el-planet-earth': () => planet(C.slate, C.leaf, 96),
  'el-planet-mars': () => planet(C.coral, C.redDeep, 84),
  'el-planet-saturn': () => planet(C.amber, C.sand, 88, true, C.goldPale),
  'el-planet-jupiter': () => planet(C.sand, C.coral, 114),
  'el-planet-neptune': () => planet(C.tealDeep, C.sky, 88),
  'el-planet-uranus': () => planet(C.tealPale, C.white, 82, true, C.sky),
  'el-planet-venus': () => planet(C.goldPale, C.amber, 76),
  'el-planet-mercury': () => planet(C.stone, C.stoneDeep, 64),
  'el-planet-plum': () => planet(C.plum, C.mauve, 86, true, C.blush),
  'el-moon-cratered': () => planet(C.stonePale, C.stoneDeep, 90),
  'el-sun-corona': () => svg(280, 280, [
    oval(140, 140, 126, 126, C.amber, { f: 'p0', op: 0.35 }),
    oval(140, 140, 98, 98, C.mustard, { f: 'p1' }),
    oval(140, 140, 76, 76, C.goldPale, { f: 's1' }),
  ]),
  'el-rocket-red': () => rocket(C.white, C.red),
  'el-rocket-teal': () => rocket(C.cream, C.teal),
  'el-rocket-gold': () => rocket(C.white, C.amber),
  'el-ufo': ufo,
  'el-satellite': satellite,
  'el-space-station': spaceStation,
  'el-asteroid-grey': () => asteroid(C.stoneDeep),
  'el-asteroid-rust': () => asteroid(C.wood),
  'el-comet': comet,
  'el-nebula-plum': () => nebula(C.plum, C.teal),
  'el-nebula-gold': () => nebula(C.coral, C.amber),
  'el-mars-rover': rover,
  'el-moon-ground': () => craterGround(C.stonePale, C.stoneDeep),
  'el-mars-ground': () => craterGround(C.coral, C.redDeep),
  'el-space-backdrop': spaceBackdrop,
  'el-galaxy-spiral': () => svg(320, 220, [
    oval(160, 110, 140, 54, C.plum, { f: 'p0', rot: -18, at: [160, 110], op: 0.65 }),
    oval(160, 110, 96, 38, C.sky, { f: 'p1', rot: -18, at: [160, 110], op: 0.65 }),
    oval(160, 110, 34, 24, C.goldPale, { f: 's1' }),
  ]),
  'el-black-hole': () => svg(280, 220, [
    oval(140, 110, 122, 42, C.amber, { f: 'p0', rot: -12, at: [140, 110] }),
    oval(140, 110, 62, 62, C.ink, { f: 'p1' }),
  ]),
  'el-lunar-lander': () => svg(240, 220, [
    piece(ribbon([[96, 134], [46, 200]], 10), C.stonePale, { f: 'p0' }),
    piece(ribbon([[144, 134], [194, 200]], 10), C.stonePale, { f: 'p0' }),
    box(66, 74, 108, 68, C.gold, { f: 'p1', r: 14 }),
    oval(120, 56, 46, 36, C.white, { f: 'p2' }),
  ]),
  'el-astro-helmet': () => svg(180, 180, [
    oval(90, 90, 72, 72, C.white, { f: 'p0' }),
    oval(90, 88, 52, 42, C.night, { f: 'p1' }),
    oval(70, 74, 14, 10, C.sky, { f: 't', op: 0.8 }),
  ]),
  'el-control-console': () => svg(340, 180, [
    piece(poly([[28, 166], [62, 54], [278, 54], [312, 166]]), C.slateDeep, { f: 'p0' }),
    box(74, 68, 92, 48, C.teal, { f: 's1', r: 8 }),
    oval(206, 92, 16, 16, C.coral, { f: 's2' }),
    oval(246, 92, 16, 16, C.amber, { f: 's2' }),
  ]),
  'el-constellation': () => svg(280, 200, [
    layer('t', [flatStrip('M 36 146 L 96 64 L 172 96 L 244 40', C.sky, 4, { op: 0.65 })]),
    oval(36, 146, 10, 10, C.goldPale, { f: 's1' }),
    oval(96, 64, 12, 12, C.goldPale, { f: 's1' }),
    oval(172, 96, 10, 10, C.goldPale, { f: 's1' }),
    oval(244, 40, 12, 12, C.goldPale, { f: 's1' }),
  ]),
  'el-space-portal': () => svg(240, 280, [
    oval(120, 140, 94, 120, C.plum, { f: 'p0', op: 0.65 }),
    oval(120, 140, 72, 94, C.tealPale, { f: 'p1', op: 0.75 }),
    oval(120, 140, 44, 62, C.goldPale, { f: 's1', op: 0.85 }),
  ]),
  'el-orbit-ring': () => svg(360, 160, [
    oval(180, 80, 164, 56, C.sky, { f: 't', op: 0.25 }),
  ]),
  'el-meteor-shower': () => svg(320, 200, [
    piece(poly([[28, 30], [126, 94], [116, 104]]), C.goldPale, { f: 't' }),
    piece(poly([[120, 20], [230, 92], [220, 102]]), C.amber, { f: 't' }),
    piece(poly([[180, 62], [298, 142], [288, 152]]), C.goldPale, { f: 't' }),
  ]),
  'el-flag-moon': () => svg(140, 200, [
    box(34, 24, 10, 166, C.stonePale, { f: 'p0', r: 4 }),
    box(44, 28, 76, 48, C.teal, { f: 'p1', r: 6 }),
  ]),
};
