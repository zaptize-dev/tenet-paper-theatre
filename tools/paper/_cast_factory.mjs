// Shared humanoid/creature rig builder for built-in cast characters.
// Produces the exact 15+ part hierarchy expected by src/play/director.js and tools/cast.mjs.
import { C, blob, poly, rrect, ellipsePath, piece, flat, flatStrip, layer, ribbon, group, svg } from './kit.mjs';
import { face } from './cast.mjs';

const turn = (deg, at, body) => `<g${deg ? ` transform="rotate(${deg} ${at[0]} ${at[1]})"` : ''}>${Array.isArray(body) ? body.join('') : body}</g>`;

function spline(pts) {
  const out = [], n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    for (let s = 0; s < 8; s++) {
      const t = s / 8, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (-p0[a] + p2[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t3)));
    }
  }
  out.push(pts[n - 1]);
  return out.map((p, i) => {
    const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return { p, n: [-dy / l, dx / l], f: i / (out.length - 1) };
  });
}

function limb(pts, w0, w1) {
  const S = spline(pts), w = (f) => (w0 + (w1 - w0) * f) / 2;
  const L = S.map(({ p, n, f }) => [p[0] + n[0] * w(f), p[1] + n[1] * w(f)]);
  const R = S.map(({ p, n, f }) => [p[0] - n[0] * w(f), p[1] - n[1] * w(f)]).reverse();
  const r1 = (v) => Math.round(v * 10) / 10, P = (q) => `${r1(q[0])} ${r1(q[1])}`;
  return `M ${L.map(P).join(' L ')} A ${r1(w1 / 2)} ${r1(w1 / 2)} 0 0 0 ${P(R[0])} L ${R.map(P).join(' L ')} A ${r1(w0 / 2)} ${r1(w0 / 2)} 0 0 0 ${P(L[0])} Z`;
}

export const STD_JOINT = {
  neck: [300, 446], hip: [300, 646],
  shoulder: (s) => [300 + s * 62, 480], elbow: (s) => [300 + s * 80, 574], hand: (s) => [300 + s * 90, 666],
  hipJ: (s) => [300 + s * 28, 650], knee: (s) => [300 + s * 30, 750], ankle: (s) => [300 + s * 30, 848],
};

function hairBack(style, pal) {
  if (style === 'longWave' || style === 'princess') {
    return piece(blob([[132, 220], [116, 360], [108, 490], [148, 540], [300, 520], [452, 540], [492, 490], [484, 360], [468, 220], [300, 120]], 0.5), pal.hairDeep, { f: 'p0' });
  }
  if (style === 'bob') {
    return piece(blob([[134, 210], [122, 340], [146, 420], [300, 410], [454, 420], [478, 340], [466, 210], [300, 118]], 0.5), pal.hairDeep, { f: 'p0' });
  }
  if (style === 'mane') {
    const pts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 - Math.PI / 2;
      const r0 = 200, r1 = i % 2 ? 248 : 220;
      pts.push([300 + Math.cos(a) * r0 * 1.1, 310 + Math.sin(a) * r0 * 0.95]);
      pts.push([300 + Math.cos(a + Math.PI / 14) * r1 * 1.1, 310 + Math.sin(a + Math.PI / 14) * r1 * 0.95]);
    }
    return piece(blob(pts, 0.45), pal.hairDeep, { f: 'p0' });
  }
  if (style === 'curly') {
    return layer('p0', [
      flat(ellipsePath(146, 260, 74, 88), pal.hairDeep),
      flat(ellipsePath(454, 260, 74, 88), pal.hairDeep),
      flat(ellipsePath(300, 148, 168, 92), pal.hair),
    ]);
  }
  if (style === 'bald' || style === 'robot' || style === 'helmet' || style === 'ninja') return '';
  return piece(blob([[130, 290], [120, 200], [166, 122], [300, 94], [434, 122], [480, 200], [470, 290]], 0.5), pal.hairDeep, { f: 'p0' });
}

function hairFront(style, pal) {
  if (style === 'bald' || style === 'robot' || style === 'helmet' || style === 'ninja') return '';
  if (style === 'bun' || style === 'ponytail') {
    return [
      piece(blob([[134, 286], [140, 178], [214, 122], [300, 114], [386, 122], [460, 178], [466, 286], [428, 224], [300, 198], [172, 224]], 0.45), pal.hair, { f: 'p2' }),
      piece(ellipsePath(style === 'bun' ? 300 : 418, style === 'bun' ? 88 : 148, 56, 46), pal.hair, { f: 'p3' }),
    ].join('');
  }
  if (style === 'spiky') {
    return piece(blob([[132, 280], [126, 180], [172, 92], [220, 124], [268, 62], [308, 116], [356, 68], [396, 126], [446, 98], [474, 186], [468, 280], [420, 214], [300, 194], [180, 214]], 0.35), pal.hair, { f: 'p2' });
  }
  if (style === 'mane') {
    return piece(blob([[140, 250], [156, 148], [300, 108], [444, 148], [460, 250], [402, 198], [300, 188], [198, 198]], 0.4), pal.hair, { f: 'p2' });
  }
  return piece(blob([[132, 286], [138, 176], [210, 118], [300, 108], [390, 118], [462, 176], [468, 286], [422, 218], [300, 194], [178, 218]], 0.45), pal.hair, { f: 'p2' });
}

function headgearPiece(hat, pal) {
  if (!hat) return '';
  if (hat === 'crown') {
    return piece(poly([[214, 142], [202, 54], [258, 96], [300, 38], [342, 96], [398, 54], [386, 142]]), pal.accent || C.amber, { f: 's2' });
  }
  if (hat === 'wizard') {
    return [
      piece(ellipsePath(300, 142, 166, 26), pal.outfitDeep, { f: 's1' }),
      piece(poly([[204, 138], [312, 14], [396, 138]]), pal.outfit, { f: 's2' }),
    ].join('');
  }
  if (hat === 'chef') {
    return [
      piece(blob([[206, 142], [206, 86], [394, 86], [394, 142]], 0.2), C.white, { f: 's1' }),
      piece(ellipsePath(300, 64, 112, 54), C.white, { f: 's2' }),
    ].join('');
  }
  if (hat === 'astronaut') {
    return [
      piece(ellipsePath(300, 290, 206, 198), C.white, { f: 'p0', op: 0.25 }),
      layer('t', [flat(ellipsePath(300, 290, 196, 188), C.sky, { op: 0.16 })]),
    ].join('');
  }
  if (hat === 'hardhat' || hat === 'fire') {
    const hc = hat === 'fire' ? C.amber : C.mustard;
    return [
      piece(blob([[138, 168], [164, 78], [300, 56], [436, 78], [462, 168]], 0.45), hc, { f: 's1' }),
      piece(ellipsePath(300, 168, 178, 18), hc, { f: 's2' }),
    ].join('');
  }
  if (hat === 'pirate') {
    return piece(blob([[126, 152], [178, 66], [300, 48], [422, 66], [474, 152], [300, 132]], 0.3), pal.outfitDeep, { f: 's2' });
  }
  if (hat === 'beret') {
    return piece(ellipsePath(286, 116, 136, 48), pal.accent || C.red, { f: 's2', rot: -10, at: [286, 116] });
  }
  if (hat === 'horns') {
    return [
      piece(blob([[180, 180], [134, 92], [180, 62], [218, 148]], 0.35), C.sand, { f: 's1' }),
      piece(blob([[420, 180], [466, 92], [420, 62], [382, 148]], 0.35), C.sand, { f: 's1' }),
    ].join('');
  }
  if (hat === 'antenna') {
    return [
      piece(ribbon([[300, 132], [300, 56]], 12), C.stonePale, { f: 's1' }),
      piece(ellipsePath(300, 44, 22, 22), pal.accent || C.amber, { f: 's2' }),
    ].join('');
  }
  if (hat === 'safari' || hat === 'straw') {
    return [
      piece(ellipsePath(300, 148, 190, 26), C.sand, { f: 's1' }),
      piece(blob([[204, 144], [220, 66], [380, 66], [396, 144]], 0.3), C.woodPale, { f: 's2' }),
    ].join('');
  }
  if (hat === 'cap') {
    return [
      piece(blob([[158, 156], [174, 82], [300, 64], [426, 82], [442, 156]], 0.45), pal.accent || C.coral, { f: 's1' }),
      piece(ellipsePath(372, 152, 92, 16), pal.outfitDeep, { f: 's2' }),
    ].join('');
  }
  if (hat === 'red-hood') {
    const hoodCol = pal.accent || C.red;
    return [
      piece(blob([[112, 340], [116, 178], [186, 86], [300, 66], [414, 86], [484, 178], [488, 340], [452, 238], [392, 168], [300, 148], [208, 168], [148, 238]], 0.5), hoodCol, { f: 's2' }),
      piece(blob([[220, 444], [380, 444], [300, 488]], 0.3), hoodCol, { f: 's1' }),
    ].join('');
  }
  return '';
}

function animalEars(earStyle, pal) {
  if (!earStyle) return '';
  if (earStyle === 'fox' || earStyle === 'cat') {
    return [
      piece(poly([[148, 224], [126, 68], [244, 160]]), pal.skin, { f: 'p0' }),
      piece(poly([[452, 224], [474, 68], [356, 160]]), pal.skin, { f: 'p0' }),
      piece(poly([[158, 200], [144, 102], [220, 162]]), pal.hairDeep, { f: 's1' }),
      piece(poly([[442, 200], [456, 102], [380, 162]]), pal.hairDeep, { f: 's1' }),
    ].join('');
  }
  if (earStyle === 'bear' || earStyle === 'mouse') {
    const r = earStyle === 'mouse' ? 68 : 48;
    return [
      piece(ellipsePath(162, 162, r, r), pal.skin, { f: 'p0' }),
      piece(ellipsePath(438, 162, r, r), pal.skin, { f: 'p0' }),
      layer('s1', [flat(ellipsePath(162, 162, r * 0.56, r * 0.56), pal.muzzle || C.blush), flat(ellipsePath(438, 162, r * 0.56, r * 0.56), pal.muzzle || C.blush)]),
    ].join('');
  }
  if (earStyle === 'rabbit') {
    return [
      piece(ellipsePath(214, 96, 34, 102), pal.skin, { f: 'p0', rot: -12, at: [214, 96] }),
      piece(ellipsePath(386, 96, 34, 102), pal.skin, { f: 'p0', rot: 12, at: [386, 96] }),
      layer('s1', [
        flat(ellipsePath(214, 96, 16, 72), C.blush, { rot: -12, at: [214, 96] }),
        flat(ellipsePath(386, 96, 16, 72), C.blush, { rot: 12, at: [386, 96] }),
      ]),
    ].join('');
  }
  if (earStyle === 'elephant') {
    return [
      piece(ellipsePath(106, 294, 72, 102), pal.skin, { f: 'p0' }),
      piece(ellipsePath(494, 294, 72, 102), pal.skin, { f: 'p0' }),
      layer('s1', [flat(ellipsePath(112, 296, 46, 68), C.blush, { op: 0.45 }), flat(ellipsePath(488, 296, 46, 68), C.blush, { op: 0.45 })]),
    ].join('');
  }
  if (earStyle === 'antlers') {
    return [
      piece(ribbon([[200, 170], [156, 74], [122, 46]], 14), pal.hairDeep, { f: 'p0' }),
      piece(ribbon([[400, 170], [444, 74], [478, 46]], 14), pal.hairDeep, { f: 'p0' }),
    ].join('');
  }
  return '';
}

function animalTail(tail, pal) {
  if (!tail) return '';
  if (tail === 'bushy') {
    return piece(blob([[236, 636], [108, 560], [64, 466], [132, 434], [202, 514], [244, 606]], 0.55), pal.skin, { f: 'p0' });
  }
  if (tail === 'long') {
    return piece(ribbon([[244, 628], [154, 650], [92, 594], [116, 536]], 18), pal.skin, { f: 'p0' });
  }
  if (tail === 'round') {
    return piece(ellipsePath(214, 632, 34, 34), pal.muzzle || C.white, { f: 'p0' });
  }
  return '';
}

function glassesLayer(pal) {
  return layer('t', [
    flat(ellipsePath(216, 324, 48, 44), C.white, { op: 0.22 }),
    flat(ellipsePath(384, 324, 48, 44), C.white, { op: 0.22 }),
    flatStrip('M 264 324 L 336 324', pal.glasses || C.inkSoft, 7),
  ]);
}

export function createCharacter(cfg) {
  const {
    id,
    name,
    palette,
    hairStyle = 'short',
    hat = null,
    earStyle = null,
    snout = false,
    tail = null,
    headKind = 'round',
    dress = false,
    cape = false,
    glasses = false,
    wings = false,
    mustache = false,
  } = cfg;

  const pal = {
    skin: C.skin,
    hair: C.wood,
    hairDeep: C.woodDeep,
    iris: '#2c221c',
    outfit: C.teal,
    outfitDeep: C.tealDeep,
    pants: C.slateDeep,
    shoe: C.woodDeep,
    accent: C.amber,
    lip: C.lip,
    ...palette,
  };

  const FACE = { cx: 300, cy: 324, gap: 84, eye: [34, 38], pupil: 24 };
  const BROW = { dy: -58, len: 28, tilt: 0, w: 7, color: pal.hairDeep, arch: 4 };

  function makeHead(look = -1, mood = {}) {
    const f = face({
      ...FACE, look: [look * 0.7, 0.08], iris: pal.iris, skin: pal.skin, lidColor: pal.skin,
      nose: false, mouth: 'smile', my: 62, brow: BROW,
      cheek: { dx: 118, dy: 58, r: 26, color: C.blush, op: 0.55 }, ...mood,
    });
    const headShape = headKind === 'box'
      ? piece(rrect(126, 148, 348, 294, 46), pal.skin, { f: 'p1' })
      : piece(blob([[300, 144], [396, 152], [456, 208], [478, 304], [468, 382], [418, 430], [300, 446], [182, 430], [132, 382], [122, 304], [144, 208], [204, 152]]), pal.skin, { f: 'p1' });
    const muzzle = snout ? [
      layer('s1', [flat(ellipsePath(300, 386, 82, 54), pal.muzzle || C.cream)]),
      layer('t', [flat(ellipsePath(300, 356, 22, 15), pal.nose || C.ink)]),
    ] : [];
    const head = [
      animalEars(earStyle, pal),
      hairBack(hairStyle, pal),
      ...(earStyle ? [] : [layer('s1', [flat(ellipsePath(132, 342, 22, 28), pal.skin), flat(ellipsePath(468, 342, 22, 28), pal.skin)])]),
      headShape,
      hairFront(hairStyle, pal),
      ...muzzle,
      ...f.open,
      ...(mustache ? [layer('t', [flat(blob([[252, 368], [300, 356], [348, 368], [338, 384], [300, 376], [262, 384]], 0.45), pal.hair)])] : []),
      ...(glasses ? [glassesLayer(pal)] : []),
      headgearPiece(hat, pal),
    ].filter(Boolean);
    return { head, blink: f.blink };
  }

  function bodyParts() {
    const upper = (s) => {
      const p = STD_JOINT.shoulder(s), e = STD_JOINT.elbow(s);
      return [piece(limb([p, [p[0] + s * 6, (p[1] + e[1]) / 2], e], 40, 34), pal.outfit, { f: 'p0' })];
    };
    const fore = (s) => {
      const e = STD_JOINT.elbow(s), h = STD_JOINT.hand(s);
      return [
        piece(limb([e, [h[0], h[1] - 6]], 26, 22), pal.skin, { f: 'p0' }),
        layer('s1', [flat(ellipsePath(h[0], h[1], 17, 18), pal.skin)]),
      ];
    };
    const thigh = (s) => {
      const hp = STD_JOINT.hipJ(s), k = STD_JOINT.knee(s);
      return [piece(limb([[hp[0], hp[1] - 18], [k[0], k[1] - 8]], 44, 38), dress ? pal.skin : pal.pants, { f: 'p0' })];
    };
    const shin = (s) => {
      const k = STD_JOINT.knee(s), a = STD_JOINT.ankle(s);
      return [
        piece(limb([k, [a[0], a[1] - 16]], 32, 26), dress ? pal.skin : pal.pants, { f: 'p0' }),
        layer('s1', [flat(blob([[a[0] - s * 22, 888], [a[0] - s * 24, 846], [a[0] + s * 22, 840], [a[0] + s * 44, 868], [a[0] + s * 36, 890]], 0.75), pal.shoe)]),
      ];
    };
    const torso = [
      animalTail(tail, pal),
      ...(wings ? [
        piece(blob([[240, 480], [90, 410], [80, 520], [210, 560]], 0.5), C.white, { f: 'p0', op: 0.72 }),
        piece(blob([[360, 480], [510, 410], [520, 520], [390, 560]], 0.5), C.white, { f: 'p0', op: 0.72 }),
      ] : []),
      ...(cape ? [piece(poly([[242, 466], [358, 466], [428, 790], [172, 790]]), pal.accent, { f: 'p0' })] : []),
      piece(blob([[286, 424], [314, 424], [316, 470], [284, 470]], 0.4), pal.skin, { f: 'p0' }),
      dress
        ? piece(blob([[248, 464], [352, 464], [374, 570], [426, 780], [300, 796], [174, 780], [226, 570]], 0.35), pal.outfit, { f: 'p1' })
        : piece(blob([[244, 464], [356, 464], [370, 566], [362, 660], [238, 660], [230, 566]], 0.35), pal.outfit, { f: 'p1' }),
      layer('s1', [flat(poly([[282, 464], [318, 464], [300, 518]]), pal.accent)]),
    ];
    return {
      torso,
      upperBack: upper(-1), foreBack: fore(-1), upperFront: upper(1), foreFront: fore(1),
      thighBack: thigh(-1), shinBack: shin(-1), thighFront: thigh(1), shinFront: shin(1),
    };
  }

  function makeBody(pose = {}) {
    const { back = [6, 0], front = [-6, 0], legBack = [0, 0], legFront = [0, 0] } = pose;
    const P = bodyParts();
    const arm = (s, [sh, el], up, fo) => turn(sh, STD_JOINT.shoulder(s), [turn(el, STD_JOINT.elbow(s), fo), ...up]);
    const leg = (s, [hp, kn], th, sh) => turn(hp, STD_JOINT.hipJ(s), [turn(kn, STD_JOINT.knee(s), sh), ...th]);
    return {
      back: group('arm-back', arm(-1, back, P.upperBack, P.foreBack), `data-pivot="${STD_JOINT.shoulder(-1)}" data-hand="${STD_JOINT.hand(-1)}"`),
      costume: group('costume', [leg(-1, legBack, P.thighBack, P.shinBack), leg(1, legFront, P.thighFront, P.shinFront), ...P.torso]),
      front: group('arm-front', arm(1, front, P.upperFront, P.foreFront), `data-pivot="${STD_JOINT.shoulder(1)}" data-hand="${STD_JOINT.hand(1)}"`),
    };
  }

  const character = {
    name,
    skeleton: '人形（头、身体、带手肘的两臂、带膝盖的两腿）',
    neck: STD_JOINT.neck,
    headCrop: [50, 0, 500, 480],
    layers({ look = -1, mood = {}, pose = {}, shut = false } = {}) {
      const h = makeHead(look, mood), b = makeBody(pose);
      return [
        { svg: svg(600, 900, [b.back, b.costume]) },
        { svg: svg(600, 900, [group('head', h.head), shut ? group('shut', h.blink) : '']), head: true },
        { svg: svg(600, 900, [b.front]) },
      ];
    },
    moods: [['平常', {}], ['笑', { mood: { mouth: 'grin' } }], ['惊讶', { mood: { mouth: 'o' } }]],
    poses: [['站立', {}], ['挥手', { pose: { front: [-125, -24] } }]],
    palette: [['肤色', pal.skin], ['头发', pal.hair], ['服装', pal.outfit], ['点缀', pal.accent]],
  };

  function rig() {
    const P = bodyParts();
    const { cx, cy, gap, eye, pupil } = FACE;
    const one = (body) => svg(600, 900, body);
    const eyes = [-1, 1].map((s) => [cx + s * gap, cy, s]);
    const brow = (s) => {
      const ex = cx + s * gap, y = cy + BROW.dy, l = BROW.len * 0.55;
      return flat(ribbon([[ex - s * l, y], [ex, y - BROW.arch], [ex + s * l, y]], BROW.w, BROW.w * 0.55), BROW.color);
    };
    const my = cy + 62;
    const mouths = {
      smile: flat(`M ${cx - 17} ${my - 4} Q ${cx} ${my + 16} ${cx + 17} ${my - 4} Q ${cx} ${my + 4} ${cx - 17} ${my - 4} Z`, pal.lip),
      grin: flat(`M ${cx - 26} ${my - 8} Q ${cx} ${my + 30} ${cx + 26} ${my - 8} Q ${cx} ${my - 1} ${cx - 26} ${my - 8} Z`, pal.lip) + flat(`M ${cx - 20} ${my - 4} Q ${cx} ${my + 2} ${cx + 20} ${my - 4} Q ${cx} ${my + 9} ${cx - 20} ${my - 4} Z`, '#fff'),
      o: flat(ellipsePath(cx, my + 2, 9, 12), pal.lip),
      frown: flat(`M ${cx - 16} ${my + 6} Q ${cx} ${my - 10} ${cx + 16} ${my + 6} Q ${cx} ${my - 2} ${cx - 16} ${my + 6} Z`, pal.lip),
    };
    const h = makeHead(0, { mouth: 'none', brow: null, pupil: 0.001 });
    const parts = [
      { id: 'foreBack', parent: 'upperBack', pivot: STD_JOINT.elbow(-1), body: P.foreBack },
      { id: 'upperBack', parent: 'torso', pivot: STD_JOINT.shoulder(-1), body: P.upperBack },
      { id: 'shinBack', parent: 'thighBack', pivot: STD_JOINT.knee(-1), body: P.shinBack },
      { id: 'thighBack', parent: 'torso', pivot: STD_JOINT.hipJ(-1), body: P.thighBack },
      { id: 'shinFront', parent: 'thighFront', pivot: STD_JOINT.knee(1), body: P.shinFront },
      { id: 'thighFront', parent: 'torso', pivot: STD_JOINT.hipJ(1), body: P.thighFront },
      { id: 'torso', parent: null, pivot: STD_JOINT.hip, body: P.torso },
      { id: 'head', parent: 'torso', pivot: STD_JOINT.neck, body: h.head },
      { id: 'pupils', parent: 'head', pivot: [cx, cy], slide: [eye[0] - pupil - 1, eye[1] - pupil - 1],
        body: eyes.map(([ex, ey]) => flat(ellipsePath(ex, ey, pupil, pupil * 1.06), pal.iris) + flat(ellipsePath(ex - pupil * 0.34, ey - pupil * 0.38, pupil * 0.3), '#fff', { op: 0.92 })) },
      { id: 'lids', parent: 'head', pivot: [cx, cy], show: 'eyes', when: 'shut', body: [h.blink] },
      { id: 'browL', parent: 'head', pivot: [cx - gap, cy + BROW.dy], body: [layer('t', [brow(-1)])] },
      { id: 'browR', parent: 'head', pivot: [cx + gap, cy + BROW.dy], body: [layer('t', [brow(1)])] },
      ...Object.entries(mouths).map(([mName, body]) => ({ id: `mouth-${mName}`, parent: 'head', pivot: [cx, my], show: 'mouth', when: mName, body: [body] })),
      { id: 'foreFront', parent: 'upperFront', pivot: STD_JOINT.elbow(1), body: P.foreFront },
      { id: 'upperFront', parent: 'torso', pivot: STD_JOINT.shoulder(1), body: P.upperFront },
    ];
    return { name: id, size: [600, 900], root: 'torso', feet: [300, 890], parts: parts.map((p) => ({ ...p, svg: one(p.body), body: undefined })) };
  }

  return { character, rig };
}
