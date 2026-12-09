// Shared stage set builder for built-in sets.
// Composes verified el-* elements from the catalog with proper parallax and standard marks.
const W = 3800, H = 2000, FLOOR = 1760;

const place = (depth, items) => ({
  depth,
  items: items.map((it) => {
    const dx = (1 - depth) * (W / 2), dy = (1 - depth) * (H / 2);
    return { ...it, x: it.x - dx, y: it.y - dy };
  }),
});

export function createSet(cfg) {
  const {
    name,
    sky,
    far = [],
    mid = [],
    ground = [],
    near = [],
  } = cfg;

  const marks = {
    enterLeft: [-260, FLOOR],
    left: [980, FLOOR],
    centre: [1900, FLOOR],
    right: [2820, FLOOR],
    enterRight: [4060, FLOOR],
  };

  return {
    name,
    size: [W, H],
    sky,
    marks,
    layers: [
      place(0.15, far),
      place(0.45, mid),
      { depth: 1, items: ground },
      { actors: true, depth: 1 },
      ...(near.length ? [place(1.08, near)] : []),
    ],
  };
}
