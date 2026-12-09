// Forest & Enchanted Woods elements: trees, foliage, mushrooms, rocks, streams, camp, bridges.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, rrect, ellipsePath, piece, oval, box, flat, flatStrip, layer, ribbon, svg } from '../kit.mjs';

const r1 = (v) => Math.round(v * 10) / 10;

function oakTree(trunkC, leafC, leafHi, leafDeep, W = 420, H = 560) {
  const cx = W / 2;
  const trunk = blob([[cx - 34, H - 10], [cx - 24, H * 0.56], [cx - 56, H * 0.42], [cx - 36, H * 0.36], [cx - 10, H * 0.48], [cx + 10, H * 0.48], [cx + 42, H * 0.35], [cx + 58, H * 0.42], [cx + 24, H * 0.56], [cx + 36, H - 10]], 0.35);
  return svg(W, H, [
    piece(trunk, trunkC, { f: 'p0' }),
    layer('t', [flatStrip(`M ${cx - 8} ${H - 30} Q ${cx - 10} ${H * 0.65} ${cx - 4} ${H * 0.52}`, C.woodDeep, 5)]),
    piece(ellipsePath(cx - 72, H * 0.36, 98, 84), leafDeep, { f: 'p1' }),
    piece(ellipsePath(cx + 74, H * 0.35, 96, 82), leafDeep, { f: 'p1' }),
    piece(ellipsePath(cx, H * 0.28, 128, 108), leafC, { f: 'p2' }),
    layer('s1', [
      flat(ellipsePath(cx - 48, H * 0.24, 62, 48), leafHi, { op: 0.78 }),
      flat(ellipsePath(cx + 38, H * 0.21, 52, 40), leafHi, { op: 0.65 }),
    ]),
  ]);
}

function pineTree(trunkC, c1, c2, c3, snowy = false, W = 340, H = 580) {
  const cx = W / 2;
  const tier = (y, w, h) => blob([[cx, y - h], [cx + w * 0.5, y], [cx + w * 0.16, y - 6], [cx - w * 0.16, y - 6], [cx - w * 0.5, y]], 0.18);
  const snowCap = (y, w, h) => blob([[cx, y - h], [cx + w * 0.28, y - h * 0.48], [cx + w * 0.1, y - h * 0.55], [cx - w * 0.08, y - h * 0.45], [cx - w * 0.28, y - h * 0.52]], 0.35);
  return svg(W, H, [
    box(cx - 22, H - 130, 44, 125, trunkC, { f: 'p0', r: 8 }),
    piece(tier(H - 100, 290, 210), c3, { f: 'p1' }),
    piece(tier(H - 220, 236, 185), c2, { f: 'p2' }),
    piece(tier(H - 340, 174, 175), c1, { f: 'p3' }),
    ...(snowy ? [
      piece(snowCap(H - 100, 290, 210), C.snow, { f: 's1' }),
      piece(snowCap(H - 220, 236, 185), C.snow, { f: 's1' }),
      piece(snowCap(H - 340, 174, 175), C.snow, { f: 's2' }),
    ] : []),
  ]);
}

function birchTree(leafC, leafHi) {
  const W = 280, H = 560, cx = 140;
  return svg(W, H, [
    piece(blob([[cx - 18, H - 8], [cx - 14, 160], [cx + 12, 160], [cx + 18, H - 8]], 0.15), C.white, { f: 'p0' }),
    layer('t', [
      flat(rrect(cx - 13, 430, 16, 7, 3), C.inkSoft),
      flat(rrect(cx - 2, 360, 14, 6, 3), C.inkSoft),
      flat(rrect(cx - 12, 290, 15, 7, 3), C.inkSoft),
      flat(rrect(cx + 1, 225, 11, 5, 3), C.inkSoft),
    ]),
    piece(ellipsePath(cx - 40, 170, 74, 66), leafC, { f: 'p1' }),
    piece(ellipsePath(cx + 46, 160, 70, 62), leafC, { f: 'p1' }),
    piece(ellipsePath(cx, 122, 86, 74), leafHi, { f: 'p2' }),
  ]);
}

function willowTree() {
  const W = 480, H = 540, cx = 240;
  const strands = Array.from({ length: 9 }, (_, i) => {
    const x = 90 + i * 38;
    const y0 = 140 + Math.abs(i - 4) * 14;
    const y1 = 410 + (i % 2) * 38;
    return flat(ribbon([[x, y0], [x - 8, (y0 + y1) / 2], [x + 6, y1]], 12), i % 2 ? C.moss : C.leaf, { op: 0.9 });
  });
  return svg(W, H, [
    piece(blob([[cx - 32, H - 10], [cx - 22, 240], [cx + 22, 240], [cx + 34, H - 10]], 0.3), C.wood, { f: 'p0' }),
    piece(ellipsePath(cx, 175, 175, 110), C.mossDeep, { f: 'p1' }),
    layer('p2', strands),
    piece(ellipsePath(cx, 145, 140, 82), C.leaf, { f: 'p3' }),
  ]);
}

function palmTree(lean = 1) {
  const W = 380, H = 540;
  const bx = lean > 0 ? 150 : 230, tx = lean > 0 ? 225 : 155;
  const fronds = [-145, -105, -45, 5, 45, 105].map((a, idx) => {
    const rad = (a * Math.PI) / 180;
    const ex = tx + Math.cos(rad) * 145, ey = 140 + Math.sin(rad) * 95 + 35;
    const mx = tx + Math.cos(rad) * 75, my = 140 + Math.sin(rad) * 52 - 14;
    return piece(blob([[tx, 140], [mx, my - 16], [ex, ey], [mx, my + 18]], 0.45), idx % 2 ? C.leaf : C.moss, { f: 'p2' });
  });
  return svg(W, H, [
    piece(ribbon([[bx, H - 10], [(bx + tx) / 2 - 14 * lean, 340], [tx, 140]], 26), C.wood, { f: 'p0' }),
    ...fronds,
    oval(tx - 12, 152, 16, 14, C.woodDeep, { f: 's1' }),
    oval(tx + 14, 156, 15, 13, C.woodDeep, { f: 's1' }),
  ]);
}

function bush(c1, c2, berryColor = null, W = 280, H = 180) {
  return svg(W, H, [
    piece(ellipsePath(76, 114, 62, 50), c2, { f: 'p0' }),
    piece(ellipsePath(204, 116, 62, 48), c2, { f: 'p0' }),
    piece(ellipsePath(140, 94, 82, 68), c1, { f: 'p1' }),
    ...(berryColor ? [layer('t', [
      flat(ellipsePath(92, 92, 8), berryColor),
      flat(ellipsePath(144, 72, 9), berryColor),
      flat(ellipsePath(186, 104, 8), berryColor),
      flat(ellipsePath(122, 116, 7), berryColor),
    ])] : []),
  ]);
}

function mushroom(capC, dotC, glowing = false, W = 180, H = 200) {
  return svg(W, H, [
    ...(glowing ? [layer('t', [flat(ellipsePath(90, 96, 84, 78), C.goldPale)], { op: 0.25 })] : []),
    piece(blob([[72, 186], [76, 102], [104, 102], [108, 186]], 0.25), C.cream, { f: 'p0' }),
    piece(blob([[22, 106], [38, 42], [90, 26], [142, 42], [158, 106], [90, 114]], 0.65), capC, { f: 'p1' }),
    layer('t', [
      flat(ellipsePath(62, 70, 12, 10), dotC),
      flat(ellipsePath(106, 58, 15, 12), dotC),
      flat(ellipsePath(122, 86, 9, 8), dotC),
    ]),
  ]);
}

function boulder(c1, c2, mossy = false, W = 280, H = 180) {
  return svg(W, H, [
    piece(blob([[24, 162], [38, 72], [116, 32], [218, 54], [256, 156]], 0.45), c2, { f: 'p0' }),
    piece(blob([[58, 146], [78, 62], [154, 48], [212, 98], [198, 148]], 0.5), c1, { f: 'p1' }),
    ...(mossy ? [piece(blob([[70, 66], [118, 34], [176, 48], [152, 74], [94, 78]], 0.55), C.moss, { f: 's1' })] : []),
  ]);
}

function wildflower(petalC, centerC, W = 120, H = 180) {
  const cx = 60, cy = 58;
  const petals = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3;
    return flat(ellipsePath(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24, 16, 13), petalC);
  });
  return svg(W, H, [
    piece(ribbon([[cx, 172], [cx - 6, 116], [cx, cy]], 9), C.moss, { f: 'p0' }),
    piece(ellipsePath(cx + 18, 132, 18, 9), C.leaf, { f: 's1', rot: -25, at: [cx + 18, 132] }),
    layer('p1', petals),
    oval(cx, cy, 14, 14, centerC, { f: 's2' }),
  ]);
}

function woodenBridge() {
  return svg(560, 220, [
    piece(ribbon([[20, 168], [280, 96], [540, 168]], 22), C.woodDeep, { f: 'p0' }),
    piece(ribbon([[28, 118], [280, 46], [532, 118]], 12), C.wood, { f: 'p1' }),
    ...[60, 170, 280, 390, 500].map((x) => box(x - 10, 68, 20, 96, C.wood, { f: 's1', r: 4 })),
  ]);
}

function campfire() {
  return svg(260, 240, [
    box(36, 176, 188, 30, C.woodDeep, { f: 'p0', r: 10, rot: -10, at: [130, 191] }),
    box(36, 176, 188, 30, C.wood, { f: 'p1', r: 10, rot: 12, at: [130, 191] }),
    piece(blob([[84, 180], [74, 108], [130, 26], [186, 108], [176, 180]], 0.55), C.coral, { f: 'p2' }),
    piece(blob([[102, 180], [98, 122], [130, 62], [162, 122], [158, 180]], 0.55), C.amber, { f: 's1' }),
    layer('t', [flat(ellipsePath(130, 148, 20, 28), C.goldPale)]),
  ]);
}

function tent() {
  return svg(420, 320, [
    piece(poly([[28, 296], [210, 38], [392, 296]]), C.coral, { f: 'p0' }),
    piece(poly([[210, 38], [392, 296], [268, 296]]), C.redDeep, { f: 'p1' }),
    piece(poly([[158, 296], [210, 148], [262, 296]]), C.night, { f: 's1' }),
    piece(poly([[130, 296], [210, 148], [176, 296]]), C.cream, { f: 's2' }),
  ]);
}

function waterfall() {
  return svg(360, 520, [
    piece(blob([[20, 500], [36, 40], [324, 40], [340, 500]], 0.25), C.stoneDeep, { f: 'p0' }),
    piece(blob([[92, 46], [268, 46], [286, 460], [74, 460]], 0.2), C.sky, { f: 'p1' }),
    layer('t', [
      flatStrip('M 136 68 Q 126 240 138 440', C.white, 14, { op: 0.75 }),
      flatStrip('M 192 60 Q 204 230 190 440', C.white, 18, { op: 0.8 }),
      flatStrip('M 238 74 Q 230 250 242 435', C.white, 10, { op: 0.6 }),
    ]),
    piece(ellipsePath(180, 466, 136, 36), C.white, { f: 's1', op: 0.9 }),
  ]);
}

function hollowTree() {
  return svg(440, 560, [
    piece(blob([[140, 550], [160, 240], [98, 172], [126, 152], [190, 210], [250, 210], [314, 152], [342, 172], [280, 240], [300, 550]], 0.3), C.wood, { f: 'p0' }),
    piece(ellipsePath(220, 420, 42, 62), C.woodDeep, { f: 'p1' }),
    piece(ellipsePath(220, 426, 30, 48), C.ink, { f: 's1' }),
    piece(ellipsePath(220, 140, 175, 112), C.moss, { f: 'p2' }),
    piece(ellipsePath(146, 168, 92, 74), C.leaf, { f: 'p3' }),
  ]);
}

function treehouse() {
  return svg(480, 560, [
    piece(blob([[180, 550], [196, 240], [284, 240], [300, 550]], 0.25), C.wood, { f: 'p0' }),
    piece(ellipsePath(240, 140, 195, 118), C.mossDeep, { f: 'p1' }),
    box(130, 200, 220, 130, C.woodPale, { f: 'p2', r: 10 }),
    piece(poly([[108, 204], [240, 116], [372, 204]]), C.red, { f: 'p3' }),
    box(212, 244, 56, 84, C.woodDeep, { f: 's1', r: 6 }),
    oval(172, 260, 20, 20, C.goldPale, { f: 's2' }),
    box(138, 330, 18, 210, C.woodDeep, { f: 's1', r: 4 }),
    box(182, 330, 18, 210, C.woodDeep, { f: 's1', r: 4 }),
  ]);
}

function log() {
  return svg(320, 140, [
    box(26, 46, 268, 70, C.wood, { f: 'p0', r: 28 }),
    oval(270, 81, 24, 34, C.woodPale, { f: 'p1' }),
    oval(270, 81, 12, 18, C.woodDeep, { f: 's1' }),
  ]);
}

function fern(c1, c2) {
  return svg(220, 200, [
    piece(ribbon([[110, 190], [66, 110], [24, 56]], 18), c2, { f: 'p0' }),
    piece(ribbon([[110, 190], [154, 110], [196, 56]], 18), c2, { f: 'p0' }),
    piece(ribbon([[110, 190], [110, 100], [110, 24]], 20), c1, { f: 'p1' }),
  ]);
}

function pathStrip(color) {
  return svg(900, 180, [
    piece(blob([[10, 150], [240, 92], [640, 110], [890, 56], [890, 136], [620, 166], [240, 150], [10, 174]], 0.6), color, { f: 'p0' }),
  ]);
}

function acorn() {
  return svg(120, 140, [
    piece(ellipsePath(60, 84, 32, 40), C.woodPale, { f: 'p0' }),
    piece(blob([[22, 62], [32, 32], [60, 24], [88, 32], [98, 62]], 0.45), C.woodDeep, { f: 'p1' }),
    box(54, 10, 12, 20, C.woodDeep, { f: 's1', r: 4 }),
  ]);
}

function beehive() {
  return svg(180, 220, [
    oval(90, 148, 62, 36, C.mustard, { f: 'p0' }),
    oval(90, 106, 54, 32, C.amber, { f: 'p1' }),
    oval(90, 68, 40, 26, C.goldPale, { f: 'p2' }),
    oval(90, 142, 16, 20, C.ink, { f: 's1' }),
  ]);
}

function lanternPost() {
  return svg(160, 420, [
    box(70, 90, 20, 320, C.woodDeep, { f: 'p0', r: 6 }),
    box(66, 78, 80, 16, C.wood, { f: 'p1', r: 5 }),
    box(114, 94, 34, 48, C.goldPale, { f: 's1', r: 8 }),
    piece(poly([[106, 96], [131, 74], [156, 96]]), C.inkSoft, { f: 's2' }),
  ]);
}

function signpost() {
  return svg(240, 320, [
    box(110, 50, 20, 260, C.woodDeep, { f: 'p0', r: 6 }),
    piece(poly([[30, 72], [186, 72], [212, 94], [186, 116], [30, 116]]), C.woodPale, { f: 'p1' }),
    piece(poly([[210, 134], [54, 134], [28, 156], [54, 178], [210, 178]]), C.wood, { f: 'p2' }),
  ]);
}

function berryCluster(c) {
  return svg(140, 140, [
    piece(ellipsePath(70, 56, 46, 32), C.moss, { f: 'p0' }),
    oval(46, 78, 18, 18, c, { f: 'p1' }),
    oval(84, 74, 19, 19, c, { f: 'p1' }),
    oval(66, 104, 18, 18, c, { f: 'p2' }),
  ]);
}

function vine() {
  return svg(180, 420, [
    piece(ribbon([[90, 10], [64, 120], [116, 230], [72, 340], [96, 410]], 10), C.mossDeep, { f: 'p0' }),
    oval(54, 90, 22, 12, C.leaf, { f: 's1', rot: -30, at: [54, 90] }),
    oval(126, 170, 22, 12, C.moss, { f: 's1', rot: 25, at: [126, 170] }),
    oval(62, 270, 22, 12, C.leaf, { f: 's1', rot: -20, at: [62, 270] }),
    oval(116, 350, 20, 11, C.moss, { f: 's1', rot: 25, at: [116, 350] }),
  ]);
}

function stump() {
  return svg(220, 180, [
    piece(blob([[40, 166], [62, 68], [158, 68], [180, 166]], 0.25), C.wood, { f: 'p0' }),
    oval(110, 68, 52, 22, C.woodPale, { f: 'p1' }),
    oval(110, 68, 28, 11, C.woodDeep, { f: 's1' }),
  ]);
}

function reedClump() {
  return svg(180, 280, [
    piece(ribbon([[90, 270], [64, 160], [50, 40]], 10), C.moss, { f: 'p0' }),
    piece(ribbon([[90, 270], [116, 150], [134, 30]], 10), C.leaf, { f: 'p0' }),
    box(42, 28, 18, 56, C.woodDeep, { f: 's1', r: 8, rot: -10, at: [51, 56] }),
    box(122, 18, 18, 56, C.woodDeep, { f: 's1', r: 8, rot: 10, at: [131, 46] }),
  ]);
}

function fairyRing() {
  return svg(360, 160, [
    oval(180, 100, 150, 44, C.moss, { f: 'p0', op: 0.45 }),
    ...[52, 116, 180, 244, 308].map((x, i) =>
      oval(x, i % 2 ? 78 : 112, 18, 12, i % 2 ? C.coral : C.goldPale, { f: 's1' }),
    ),
  ]);
}

export const files = {
  'el-oak-tree': () => oakTree(C.wood, C.moss, C.leaf, C.mossDeep),
  'el-oak-autumn': () => oakTree(C.woodDeep, C.coral, C.amber, C.redDeep),
  'el-oak-blossom': () => oakTree(C.wood, C.blush, C.snow, C.mauve),
  'el-oak-night': () => oakTree(C.woodDeep, C.tealDeep, C.teal, C.night),
  'el-pine-tree': () => pineTree(C.woodDeep, C.leaf, C.moss, C.mossDeep, false),
  'el-forest-pine-dark': () => pineTree(C.woodDeep, C.teal, C.tealDeep, C.night, false),
  'el-pine-snow': () => pineTree(C.woodDeep, C.teal, C.tealDeep, C.night, true),
  'el-pine-tall': () => pineTree(C.wood, C.leaf, C.moss, C.mossDeep, false, 300, 680),
  'el-birch-tree': () => birchTree(C.leaf, C.goldPale),
  'el-birch-autumn': () => birchTree(C.amber, C.goldPale),
  'el-willow-tree': willowTree,
  'el-palm-tree': () => palmTree(1),
  'el-palm-left': () => palmTree(-1),
  'el-bush-green': () => bush(C.leaf, C.mossDeep),
  'el-bush-berry': () => bush(C.moss, C.mossDeep, C.red),
  'el-bush-blossom': () => bush(C.moss, C.mossDeep, C.blush),
  'el-bush-autumn': () => bush(C.amber, C.coral, C.redDeep),
  'el-mushroom-red': () => mushroom(C.red, C.cream, false),
  'el-mushroom-glow': () => mushroom(C.tealPale, C.goldPale, true),
  'el-mushroom-purple': () => mushroom(C.plum, C.mauve, true),
  'el-mushroom-amber': () => mushroom(C.amber, C.cream, false),
  'el-boulder-grey': () => boulder(C.stone, C.stoneDeep, false),
  'el-boulder-moss': () => boulder(C.stone, C.stoneDeep, true),
  'el-boulder-warm': () => boulder(C.sand, C.woodPale, false),
  'el-flower-red': () => wildflower(C.red, C.amber),
  'el-flower-yellow': () => wildflower(C.amber, C.woodDeep),
  'el-flower-pink': () => wildflower(C.blush, C.goldPale),
  'el-flower-blue': () => wildflower(C.sky, C.goldPale),
  'el-flower-purple': () => wildflower(C.mauve, C.amber),
  'el-flower-white': () => wildflower(C.white, C.mustard),
  'el-wood-bridge': woodenBridge,
  'el-forest-campfire': campfire,
  'el-camp-tent': tent,
  'el-waterfall': waterfall,
  'el-hollow-tree': hollowTree,
  'el-treehouse': treehouse,
  'el-forest-log': log,
  'el-fern-green': () => fern(C.leaf, C.mossDeep),
  'el-fern-teal': () => fern(C.tealPale, C.tealDeep),
  'el-forest-path': () => pathStrip(C.sand),
  'el-mud-path': () => pathStrip(C.woodPale),
  'el-acorn': acorn,
  'el-beehive': beehive,
  'el-forest-lantern': lanternPost,
  'el-signpost': signpost,
  'el-berries-red': () => berryCluster(C.red),
  'el-berries-blue': () => berryCluster(C.slate),
  'el-hanging-vine': vine,
  'el-tree-stump': stump,
  'el-reed-clump': reedClump,
  'el-fairy-ring': fairyRing,
  'el-pine-mini': () => pineTree(C.woodDeep, C.leaf, C.moss, C.mossDeep, false, 220, 360),
  'el-bush-small': () => bush(C.leaf, C.moss, null, 200, 140),
  'el-oak-golden': () => oakTree(C.woodDeep, C.mustard, C.goldPale, C.woodPale),
  'el-oak-giant': () => oakTree(C.woodDeep, C.moss, C.leaf, C.mossDeep, 540, 680),
  'el-mushroom-pair': () => svg(240, 200, [
    piece(blob([[62, 184], [66, 114], [90, 114], [94, 184]], 0.25), C.cream, { f: 'p0' }),
    piece(blob([[22, 116], [42, 58], [78, 46], [116, 58], [134, 116]], 0.6), C.coral, { f: 'p1' }),
    piece(blob([[154, 184], [156, 134], [174, 134], [176, 184]], 0.25), C.cream, { f: 'p0' }),
    piece(blob([[126, 136], [142, 92], [165, 84], [188, 92], [204, 136]], 0.6), C.amber, { f: 'p2' }),
  ]),
  'el-moss-rock-small': () => boulder(C.stonePale, C.stone, true, 180, 120),
  'el-forest-arch': () => svg(520, 440, [
    piece(blob([[20, 430], [20, 190], [100, 40], [260, 16], [420, 40], [500, 190], [500, 430], [410, 430], [400, 210], [340, 110], [260, 96], [180, 110], [120, 210], [110, 430]], 0.4), C.mossDeep, { f: 'p0' }),
    piece(ellipsePath(130, 110, 88, 60), C.leaf, { f: 'p1' }),
    piece(ellipsePath(390, 110, 88, 60), C.leaf, { f: 'p1' }),
  ]),
  'el-bamboo-clump': () => svg(220, 460, [
    box(54, 30, 24, 420, C.leaf, { f: 'p0', r: 6 }),
    box(98, 14, 26, 436, C.moss, { f: 'p1', r: 6 }),
    box(144, 48, 22, 402, C.leaf, { f: 'p2', r: 6 }),
    oval(42, 120, 26, 10, C.mossDeep, { f: 's1', rot: -25, at: [42, 120] }),
    oval(172, 140, 26, 10, C.mossDeep, { f: 's1', rot: 20, at: [172, 140] }),
  ]),
  'el-cactus-saguaro': () => svg(220, 380, [
    box(90, 36, 44, 334, C.moss, { f: 'p0', r: 22 }),
    box(36, 126, 56, 32, C.moss, { f: 'p1', r: 16 }),
    box(36, 76, 32, 82, C.moss, { f: 'p1', r: 16 }),
    box(134, 156, 56, 32, C.leaf, { f: 'p2', r: 16 }),
    box(158, 96, 32, 92, C.leaf, { f: 'p2', r: 16 }),
  ]),
  'el-dead-tree': () => svg(360, 500, [
    piece(blob([[154, 490], [164, 240], [88, 120], [108, 108], [176, 206], [202, 198], [268, 96], [286, 110], [214, 240], [224, 490]], 0.25), C.woodDeep, { f: 'p0' }),
  ]),
  'el-sunbeam-forest': () => svg(360, 520, [
    piece(poly([[120, 0], [210, 0], [340, 520], [20, 520]]), C.goldPale, { f: 't', op: 0.28 }),
  ]),
  'el-pond-lily': () => svg(380, 120, [
    oval(190, 68, 174, 44, C.tealPale, { f: 'p0' }),
    oval(130, 62, 42, 18, C.moss, { f: 's1' }),
    oval(254, 74, 36, 14, C.leaf, { f: 's1' }),
    oval(130, 52, 16, 12, C.blush, { f: 's2' }),
  ]),
  'el-clover-patch': () => svg(200, 110, [
    oval(100, 66, 86, 32, C.moss, { f: 'p0' }),
    oval(64, 54, 18, 16, C.leaf, { f: 's1' }),
    oval(104, 48, 18, 16, C.leaf, { f: 's1' }),
    oval(142, 58, 18, 16, C.leaf, { f: 's1' }),
  ]),
  'el-stone-well': () => svg(280, 320, [
    box(66, 194, 148, 116, C.stone, { f: 'p0', r: 10 }),
    box(76, 70, 16, 126, C.woodDeep, { f: 'p1', r: 4 }),
    box(188, 70, 16, 126, C.woodDeep, { f: 'p1', r: 4 }),
    piece(poly([[44, 78], [140, 16], [236, 78]]), C.red, { f: 'p2' }),
    oval(140, 194, 78, 18, C.stoneDeep, { f: 's1' }),
  ]),
  'el-wooden-fence': () => svg(480, 160, [
    box(16, 62, 448, 18, C.woodPale, { f: 'p0', r: 4 }),
    box(16, 112, 448, 18, C.woodPale, { f: 'p0', r: 4 }),
    ...[40, 140, 240, 340, 440].map((x) => box(x - 12, 22, 24, 130, C.wood, { f: 'p1', r: 6 })),
  ]),
  'el-forest-grass': () => svg(240, 100, [
    piece(blob([[12, 96], [30, 30], [54, 74], [84, 18], [108, 70], [140, 16], [164, 72], [198, 28], [228, 96]], 0.2), C.leaf, { f: 'p0' }),
  ]),
  'el-tall-grass': () => svg(240, 160, [
    piece(blob([[14, 152], [38, 26], [66, 112], [98, 14], [126, 108], [162, 20], [190, 110], [224, 152]], 0.25), C.moss, { f: 'p0' }),
  ]),
  'el-stepping-stones': () => svg(460, 100, [
    oval(64, 58, 52, 24, C.stone, { f: 'p0' }),
    oval(184, 48, 46, 20, C.stonePale, { f: 'p1' }),
    oval(300, 62, 54, 24, C.stone, { f: 'p0' }),
    oval(406, 48, 42, 18, C.stoneDeep, { f: 'p1' }),
  ]),
  'el-firefly-cluster': () => svg(220, 180, [
    oval(48, 60, 14, 14, C.goldPale, { f: 't', op: 0.7 }),
    oval(146, 42, 18, 18, C.amber, { f: 't', op: 0.65 }),
    oval(104, 120, 15, 15, C.goldPale, { f: 't', op: 0.8 }),
    oval(182, 114, 12, 12, C.amber, { f: 't', op: 0.6 }),
  ]),
  'el-cherry-tree': () => oakTree(C.woodDeep, C.blush, C.snow, C.coral),
  'el-pine-cluster': () => svg(480, 460, [
    piece(poly([[120, 40], [220, 410], [20, 410]]), C.mossDeep, { f: 'p0' }),
    piece(poly([[260, 16], [370, 420], [150, 420]]), C.moss, { f: 'p1' }),
    piece(poly([[376, 62], [464, 410], [288, 410]]), C.tealDeep, { f: 'p2' }),
  ]),
  'el-forest-hills': () => svg(1200, 320, [
    piece(blob([[0, 320], [0, 170], [240, 80], [520, 140], [820, 64], [1200, 150], [1200, 320]], 0.7), C.mossDeep, { f: 'p0' }),
    piece(blob([[0, 320], [0, 210], [340, 140], [720, 180], [1040, 112], [1200, 190], [1200, 320]], 0.7), C.moss, { f: 'p1' }),
  ]),
  'el-forest-ground': () => svg(1200, 220, [
    piece(blob([[0, 220], [0, 48], [320, 28], [760, 46], [1200, 24], [1200, 220]], 0.5), C.leaf, { f: 'p0' }),
  ]),
  'el-meadow-ground': () => svg(1200, 220, [
    piece(blob([[0, 220], [0, 44], [420, 22], [880, 40], [1200, 28], [1200, 220]], 0.5), C.sage, { f: 'p0' }),
  ]),
};
