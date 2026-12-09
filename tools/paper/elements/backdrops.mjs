// Backdrops, Horizons, Grounds, Walls & Lighting Washes (1200x720 / 1200x260) for instant set composition.
import { C, blob, poly, oval, box, layer, svg } from '../kit.mjs';

const skyGrad = (top, mid, bot) => svg(1200, 720, [
  box(0, 0, 1200, 260, top, { f: 'p0', r: 0 }),
  box(0, 240, 1200, 260, mid, { f: 'p0', r: 0 }),
  box(0, 480, 1200, 240, bot, { f: 'p0', r: 0 }),
]);

const horizon = (c1, c2) => svg(1200, 300, [
  pieceFromPts([[0, 300], [0, 150], [280, 76], [620, 138], [940, 70], [1200, 146], [1200, 300]], c2, 'p0'),
  pieceFromPts([[0, 300], [0, 210], [360, 146], [760, 182], [1080, 126], [1200, 196], [1200, 300]], c1, 'p1'),
]);

const pieceFromPts = (pts, color, f = 'p0') =>
  svgPart(blob(pts, 0.7), color, f);
function svgPart(d, color, f) {
  return `<path d="${d}" fill="${color}" filter="url(#${f})"/>`;
}

const ground = (c1, c2) => svg(1200, 220, [
  box(0, 24, 1200, 196, c1, { f: 'p0', r: 0 }),
  box(0, 0, 1200, 34, c2, { f: 'p1', r: 0 }),
]);

const wall = (c1, wainscotC) => svg(1200, 720, [
  box(0, 0, 1200, 720, c1, { f: 'p0', r: 0 }),
  box(0, 500, 1200, 220, wainscotC, { f: 'p1', r: 0 }),
  box(0, 492, 1200, 16, C.woodDeep, { f: 's1', r: 0 }),
]);

const glow = (c, op = 0.35) => svg(600, 600, [oval(300, 300, 280, 280, c, { f: 't', op })]);

const curtains = (c) => svg(1200, 720, [
  box(0, 0, 120, 720, c, { f: 'p0', r: 0 }),
  box(1080, 0, 120, 720, c, { f: 'p0', r: 0 }),
  box(0, 0, 1200, 64, c, { f: 'p1', r: 0 }),
]);

const skies = {
  'el-bg-sky-day': () => skyGrad(C.slate, C.sky, C.cream),
  'el-bg-sky-clear': () => skyGrad(C.teal, C.sky, C.white),
  'el-bg-sky-sunset': () => skyGrad(C.plum, C.coral, C.amber),
  'el-bg-sky-sunrise': () => skyGrad(C.mauve, C.blush, C.goldPale),
  'el-bg-sky-night': () => skyGrad(C.ink, C.night, C.slateDeep),
  'el-bg-sky-storm': () => skyGrad(C.inkSoft, C.smoke, C.slate),
  'el-bg-sky-aurora': () => skyGrad(C.night, C.tealDeep, C.tealPale),
  'el-bg-sky-pastel': () => skyGrad(C.sky, C.blush, C.cream),
  'el-bg-sky-golden': () => skyGrad(C.amber, C.goldPale, C.cream),
  'el-bg-sky-autumn': () => skyGrad(C.coral, C.amber, C.sand),
  'el-bg-sky-winter': () => skyGrad(C.slateDeep, C.sky, C.snow),
  'el-bg-sky-ocean': () => skyGrad(C.tealDeep, C.teal, C.tealPale),
  'el-bg-sky-space': () => skyGrad(C.ink, C.night, C.plumDeep),
  'el-bg-sky-forest': () => skyGrad(C.tealDeep, C.moss, C.sage),
  'el-bg-sky-magic': () => skyGrad(C.plumDeep, C.plum, C.mauve),
};

const horizons = {
  'el-hz-meadow': () => horizon(C.leaf, C.moss),
  'el-hz-forest': () => horizon(C.mossDeep, C.tealDeep),
  'el-hz-autumn': () => horizon(C.coral, C.amber),
  'el-hz-winter': () => horizon(C.snow, C.sky),
  'el-hz-desert': () => horizon(C.sand, C.woodPale),
  'el-hz-night': () => horizon(C.night, C.slateDeep),
  'el-hz-mountain': () => horizon(C.slate, C.slateDeep),
  'el-hz-sunset': () => horizon(C.plum, C.coral),
  'el-hz-sea': () => horizon(C.teal, C.tealDeep),
  'el-hz-village': () => horizon(C.sage, C.moss),
};

const grounds = {
  'el-gnd-grass': () => ground(C.moss, C.leaf),
  'el-gnd-meadow': () => ground(C.leaf, C.sage),
  'el-gnd-forest': () => ground(C.mossDeep, C.moss),
  'el-gnd-sand': () => ground(C.sand, C.goldPale),
  'el-gnd-earth': () => ground(C.wood, C.woodPale),
  'el-gnd-stone': () => ground(C.stone, C.stonePale),
  'el-gnd-cobble': () => ground(C.stoneDeep, C.stone),
  'el-gnd-snow': () => ground(C.white, C.snow),
  'el-gnd-ice': () => ground(C.sky, C.white),
  'el-gnd-night': () => ground(C.night, C.slateDeep),
  'el-gnd-water': () => ground(C.teal, C.tealPale),
  'el-gnd-road': () => ground(C.smoke, C.grey),
  'el-gnd-wood': () => ground(C.woodDeep, C.wood),
  'el-gnd-marble': () => ground(C.cream, C.white),
  'el-gnd-carpet-red': () => ground(C.red, C.amber),
  'el-gnd-carpet-plum': () => ground(C.plum, C.mauve),
  'el-gnd-carpet-teal': () => ground(C.tealDeep, C.tealPale),
  'el-gnd-mars': () => ground(C.coral, C.redDeep),
  'el-gnd-moon': () => ground(C.stonePale, C.stoneDeep),
  'el-gnd-moss': () => ground(C.mossDeep, C.leaf),
};

const walls = {
  'el-wall-wood': () => wall(C.cream, C.wood),
  'el-wall-teal': () => wall(C.tealPale, C.tealDeep),
  'el-wall-rose': () => wall(C.snow, C.blush),
  'el-wall-gold': () => wall(C.paper, C.amber),
  'el-wall-stone': () => wall(C.stonePale, C.stoneDeep),
  'el-wall-night': () => wall(C.slateDeep, C.night),
  'el-wall-library': () => wall(C.woodDeep, C.wood),
  'el-wall-school': () => wall(C.cream, C.sage),
  'el-wall-castle': () => wall(C.stone, C.stoneDeep),
  'el-wall-ballroom': () => wall(C.goldPale, C.woodPale),
};

const glows = {
  'el-wash-gold': () => glow(C.goldPale, 0.35),
  'el-wash-amber': () => glow(C.amber, 0.32),
  'el-wash-coral': () => glow(C.coral, 0.3),
  'el-wash-teal': () => glow(C.tealPale, 0.32),
  'el-wash-sky': () => glow(C.sky, 0.32),
  'el-wash-plum': () => glow(C.mauve, 0.32),
  'el-wash-white': () => glow(C.white, 0.4),
  'el-wash-rose': () => glow(C.blush, 0.32),
  'el-curtain-frame-red': () => curtains(C.red),
  'el-curtain-frame-plum': () => curtains(C.plum),
  'el-curtain-frame-teal': () => curtains(C.tealDeep),
  'el-curtain-frame-gold': () => curtains(C.amber),
};

export const files = {
  ...skies,
  ...horizons,
  ...grounds,
  ...walls,
  ...glows,
};
