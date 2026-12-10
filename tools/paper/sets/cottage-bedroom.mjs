// Cozy cottage bedroom for classic fairy tales (e.g. Little Red Riding Hood's grandmother's room)
// Clean layering: background walls/furniture -> floor -> bed -> actors (unobstructed!)
const W = 3800, H = 2000, FLOOR = 1760;

const place = (depth, items) => ({
  depth,
  items: items.map((it) => ({
    ...it,
    x: it.x - (1 - depth) * (W / 2),
    y: it.y - (1 - depth) * (H / 2),
  })),
});

export const set = {
  name: 'Quarto da Casinha',
  size: [W, H],
  sky: [[0, '#f3dfd0'], [1200, '#e6c8b2'], [2000, '#caa388']],
  marks: {
    enterLeft: [-260, FLOOR],
    farLeft: [540, FLOOR],
    door: [620, FLOOR],
    left: [1060, FLOOR],
    centre: [1900, FLOOR],
    center: [1900, FLOOR],
    bedSide: [2320, FLOOR],
    right: [2720, FLOOR],
    bed: [2860, FLOOR - 190],
    window: [1900, FLOOR],
    farRight: [3300, FLOOR],
    enterRight: [4060, FLOOR],
  },
  layers: [
    place(0.82, [
      { el: 'el-wall-cream', x: 950, y: 1800, w: 2200 },
      { el: 'el-wall-cream', x: 2850, y: 1800, w: 2200 },
      { el: 'el-window-starry', x: 1900, y: 1120, w: 560 },
      { el: 'el-curtain-pair-teal', x: 1900, y: 1160, w: 680 },
      { el: 'el-frame-mountain', x: 1220, y: 860, w: 340 },
      { el: 'el-wall-clock', x: 2560, y: 820, w: 220 },
    ]),
    { depth: 1, items: [
      { el: 'el-floor-oak', x: 950, y: 2040, w: 2100 },
      { el: 'el-floor-oak', x: 2850, y: 2040, w: 2100 },
      { el: 'el-arched-door', x: 540, y: 1760, w: 420 },
      { el: 'el-rug-coral', x: 1860, y: 1880, w: 1250 },
      { el: 'el-bookshelf-wood', x: 1120, y: 1760, w: 440 },
      { el: 'el-bed-coral', x: 2920, y: 1760, w: 920 },
      { el: 'el-study-lamp-amber', x: 2340, y: 1760, w: 240 },
    ] },
    { actors: true, depth: 1 },
  ],
};
