// City & Transport elements: buildings, shops, vehicles, street furniture, skylines.
// Shapes and colours only; the look comes from the active style (see ../styles/paper.mjs).
import { C, blob, poly, rrect, ellipsePath, piece, oval, box, flat, flatStrip, layer, svg } from '../kit.mjs';

function shopBuilding(wallC, roofC, awningC1, awningC2, W = 380, H = 460) {
  const wins = [76, 176, 276].map((x) => flat(rrect(x, 126, 46, 62, 6), C.goldPale));
  const stripes = Array.from({ length: 6 }, (_, i) =>
    flat(rrect(36 + i * 52, 236, 52, 34, 4), i % 2 ? awningC1 : awningC2),
  );
  return svg(W, H, [
    box(36, 78, W - 72, H - 86, wallC, { f: 'p0', r: 8 }),
    box(24, 52, W - 48, 32, roofC, { f: 'p1', r: 6 }),
    layer('s1', wins),
    box(156, 314, 68, 138, C.woodDeep, { f: 's1', r: 8 }),
    box(54, 304, 84, 88, C.sky, { f: 's1', r: 8 }),
    box(242, 304, 84, 88, C.sky, { f: 's1', r: 8 }),
    layer('p2', stripes),
  ]);
}

function apartment(wallC, roofC, floors = 3) {
  const W = 320, H = 160 + floors * 110;
  const wins = [];
  for (let r = 0; r < floors; r++) {
    for (let c = 0; c < 3; c++) {
      wins.push(flat(rrect(54 + c * 82, 92 + r * 102, 48, 64, 6), (r + c) % 2 ? C.goldPale : C.sky));
    }
  }
  return svg(W, H, [
    box(26, 54, W - 52, H - 62, wallC, { f: 'p0', r: 8 }),
    box(16, 32, W - 32, 28, roofC, { f: 'p1', r: 6 }),
    layer('s1', wins),
    box(126, H - 94, 68, 86, C.woodDeep, { f: 's1', r: 8 }),
  ]);
}

function car(bodyC, topC, W = 320, H = 170) {
  return svg(W, H, [
    piece(blob([[48, 96], [86, 36], [218, 36], [260, 96]], 0.25), topC, { f: 'p0' }),
    box(20, 80, 280, 56, bodyC, { f: 'p1', r: 22 }),
    box(94, 46, 56, 36, C.sky, { f: 's1', r: 6 }),
    box(160, 46, 54, 36, C.sky, { f: 's1', r: 6 }),
    oval(76, 136, 28, 28, C.ink, { f: 'p2' }),
    oval(244, 136, 28, 28, C.ink, { f: 'p2' }),
    oval(76, 136, 12, 12, C.stonePale, { f: 's2' }),
    oval(244, 136, 12, 12, C.stonePale, { f: 's2' }),
  ]);
}

function bus(bodyC, stripeC) {
  return svg(460, 210, [
    box(20, 32, 420, 140, bodyC, { f: 'p0', r: 24 }),
    box(20, 114, 420, 18, stripeC, { f: 's1', r: 2 }),
    ...[44, 114, 184, 254, 324].map((x) => box(x, 54, 54, 48, C.sky, { f: 's1', r: 8 })),
    box(390, 54, 34, 88, C.sky, { f: 's1', r: 8 }),
    oval(104, 174, 30, 30, C.ink, { f: 'p2' }),
    oval(356, 174, 30, 30, C.ink, { f: 'p2' }),
    oval(104, 174, 13, 13, C.stonePale, { f: 's2' }),
    oval(356, 174, 13, 13, C.stonePale, { f: 's2' }),
  ]);
}

function bicycle(frameC) {
  return svg(260, 170, [
    oval(58, 118, 40, 40, C.ink, { f: 'p0' }),
    oval(58, 118, 28, 28, C.white, { f: 's1' }),
    oval(202, 118, 40, 40, C.ink, { f: 'p0' }),
    oval(202, 118, 28, 28, C.white, { f: 's1' }),
    layer('p1', [
      flatStrip('M 58 118 L 122 118 L 166 56 L 96 56 Z', frameC, 9),
      flatStrip('M 166 56 L 202 118', frameC, 9),
      flatStrip('M 96 56 L 90 36', frameC, 8),
      flatStrip('M 166 56 L 176 34 L 194 34', frameC, 8),
    ]),
    box(76, 30, 32, 12, C.woodDeep, { f: 's2', r: 6 }),
  ]);
}

function trainLocomotive() {
  return svg(440, 240, [
    box(64, 72, 236, 108, C.red, { f: 'p0', r: 16 }),
    box(254, 24, 136, 156, C.slateDeep, { f: 'p1', r: 12 }),
    box(92, 20, 38, 56, C.inkSoft, { f: 'p1', r: 6 }),
    box(282, 48, 76, 58, C.goldPale, { f: 's1', r: 8 }),
    piece(poly([[64, 180], [18, 180], [64, 122]]), C.mustard, { f: 's1' }),
    oval(114, 192, 32, 32, C.ink, { f: 'p2' }),
    oval(204, 192, 32, 32, C.ink, { f: 'p2' }),
    oval(324, 192, 36, 36, C.ink, { f: 'p2' }),
  ]);
}

function trainCar(c) {
  return svg(400, 210, [
    box(20, 40, 360, 128, c, { f: 'p0', r: 14 }),
    box(12, 28, 376, 20, C.woodDeep, { f: 'p1', r: 8 }),
    ...[54, 136, 218, 300].map((x) => box(x, 66, 56, 52, C.goldPale, { f: 's1', r: 8 })),
    oval(90, 174, 26, 26, C.ink, { f: 'p2' }),
    oval(310, 174, 26, 26, C.ink, { f: 'p2' }),
  ]);
}

function airplane(c) {
  return svg(420, 180, [
    piece(blob([[36, 98], [84, 74], [330, 74], [396, 98], [330, 116], [84, 116]], 0.35), C.white, { f: 'p0' }),
    piece(poly([[64, 84], [34, 22], [86, 22], [118, 84]]), c, { f: 'p1' }),
    piece(poly([[184, 96], [134, 152], [198, 152], [250, 96]]), c, { f: 'p2' }),
    ...[134, 174, 214, 254, 294].map((x) => oval(x, 92, 10, 10, C.sky, { f: 's1' })),
  ]);
}

function hotAirBalloon(c1, c2) {
  return svg(280, 380, [
    piece(blob([[140, 24], [244, 62], [256, 150], [186, 248], [94, 248], [24, 150], [36, 62]], 0.55), c1, { f: 'p0' }),
    piece(blob([[140, 24], [184, 62], [188, 150], [162, 248], [118, 248], [92, 150], [96, 62]], 0.45), c2, { f: 'p1' }),
    box(110, 290, 60, 56, C.wood, { f: 'p2', r: 8 }),
    layer('t', [flatStrip('M 102 248 L 114 290 M 178 248 L 166 290', C.woodDeep, 5)]),
  ]);
}

function parkBench() {
  return svg(300, 150, [
    box(24, 34, 252, 42, C.wood, { f: 'p0', r: 8 }),
    box(16, 86, 268, 22, C.woodPale, { f: 'p1', r: 6 }),
    box(36, 30, 16, 110, C.inkSoft, { f: 's1', r: 4 }),
    box(248, 30, 16, 110, C.inkSoft, { f: 's1', r: 4 }),
  ]);
}

function trafficLight() {
  return svg(120, 340, [
    box(52, 160, 16, 170, C.inkSoft, { f: 'p0', r: 4 }),
    box(26, 20, 68, 162, C.ink, { f: 'p1', r: 16 }),
    oval(60, 54, 18, 18, C.red, { f: 's1' }),
    oval(60, 100, 18, 18, C.amber, { f: 's1' }),
    oval(60, 146, 18, 18, C.leaf, { f: 's1' }),
  ]);
}

function clockTower() {
  return svg(260, 620, [
    box(60, 160, 140, 450, C.sand, { f: 'p0', r: 8 }),
    piece(poly([[44, 166], [130, 24], [216, 166]]), C.tealDeep, { f: 'p1' }),
    oval(130, 244, 46, 46, C.white, { f: 's1' }),
    layer('t', [flatStrip('M 130 244 L 130 214 M 130 244 L 154 244', C.ink, 5)]),
    box(102, 504, 56, 106, C.woodDeep, { f: 's1', r: 8 }),
  ]);
}

function fountain() {
  return svg(360, 260, [
    box(30, 194, 300, 48, C.stone, { f: 'p0', r: 18 }),
    box(150, 96, 60, 104, C.stoneDeep, { f: 'p1', r: 8 }),
    oval(180, 96, 84, 22, C.stonePale, { f: 'p2' }),
    piece(blob([[110, 96], [140, 26], [180, 14], [220, 26], [250, 96]], 0.5), C.sky, { f: 't', op: 0.75 }),
  ]);
}

function mailbox() {
  return svg(120, 220, [
    box(52, 104, 16, 108, C.inkSoft, { f: 'p0', r: 4 }),
    box(24, 28, 72, 84, C.red, { f: 'p1', r: 18 }),
    box(40, 46, 40, 10, C.ink, { f: 's1', r: 4 }),
  ]);
}

function lighthouse() {
  return svg(260, 560, [
    piece(poly([[86, 140], [174, 140], [204, 540], [56, 540]]), C.white, { f: 'p0' }),
    piece(poly([[78, 220], [182, 220], [188, 290], [72, 290]]), C.red, { f: 's1' }),
    piece(poly([[68, 370], [192, 370], [198, 440], [62, 440]]), C.red, { f: 's1' }),
    box(82, 74, 96, 68, C.goldPale, { f: 'p1', r: 8 }),
    piece(poly([[68, 78], [130, 24], [192, 78]]), C.redDeep, { f: 'p2' }),
  ]);
}

function windmill() {
  return svg(340, 460, [
    piece(poly([[116, 140], [224, 140], [258, 446], [82, 446]]), C.cream, { f: 'p0' }),
    piece(poly([[102, 146], [170, 62], [238, 146]]), C.red, { f: 'p1' }),
    layer('p2', [
      flat(rrect(162, 26, 16, 264, 6), C.woodDeep),
      flat(rrect(38, 150, 264, 16, 6), C.woodDeep),
      flat(rrect(178, 38, 34, 96, 4), C.sand),
      flat(rrect(128, 182, 34, 96, 4), C.sand),
      flat(rrect(52, 116, 96, 34, 4), C.sand),
      flat(rrect(192, 166, 96, 34, 4), C.sand),
    ]),
  ]);
}

function barn(c) {
  return svg(440, 380, [
    piece(poly([[44, 160], [116, 64], [220, 26], [324, 64], [396, 160], [396, 366], [44, 366]]), c, { f: 'p0' }),
    piece(poly([[30, 164], [112, 56], [220, 16], [328, 56], [410, 164], [386, 174], [318, 74], [220, 36], [122, 74], [54, 174]]), C.white, { f: 'p1' }),
    box(156, 224, 128, 142, C.woodDeep, { f: 's1', r: 6 }),
    box(184, 94, 72, 68, C.goldPale, { f: 's1', r: 6 }),
  ]);
}

function bridgeArch() {
  return svg(640, 220, [
    piece(blob([[12, 210], [12, 118], [180, 62], [460, 62], [628, 118], [628, 210], [490, 210], [440, 134], [320, 112], [200, 134], [150, 210]], 0.35), C.stone, { f: 'p0' }),
    piece(blob([[18, 92], [180, 38], [460, 38], [622, 92], [622, 112], [460, 60], [180, 60], [18, 112]], 0.3), C.stoneDeep, { f: 'p1' }),
  ]);
}

function citySkyline(c1, c2) {
  return svg(1200, 380, [
    box(10, 110, 140, 270, c2, { f: 'p0', r: 4 }),
    box(160, 48, 160, 332, c1, { f: 'p0', r: 4 }),
    box(336, 132, 150, 248, c2, { f: 'p0', r: 4 }),
    box(500, 24, 180, 356, c1, { f: 'p0', r: 4 }),
    box(694, 96, 150, 284, c2, { f: 'p0', r: 4 }),
    box(860, 64, 160, 316, c1, { f: 'p0', r: 4 }),
    box(1036, 122, 154, 258, c2, { f: 'p0', r: 4 }),
  ]);
}

export const files = {
  'el-shop-bakery': () => shopBuilding(C.cream, C.coral, C.red, C.white),
  'el-shop-book': () => shopBuilding(C.sand, C.tealDeep, C.teal, C.goldPale),
  'el-shop-cafe': () => shopBuilding(C.paper, C.woodDeep, C.moss, C.cream),
  'el-shop-flower': () => shopBuilding(C.white, C.blush, C.coral, C.goldPale),
  'el-shop-toy': () => shopBuilding(C.goldPale, C.red, C.slate, C.amber),
  'el-schoolhouse': () => shopBuilding(C.coral, C.slateDeep, C.red, C.cream, 440, 460),
  'el-library': () => shopBuilding(C.stonePale, C.slateDeep, C.teal, C.cream, 440, 460),
  'el-hospital': () => shopBuilding(C.white, C.red, C.red, C.white, 420, 460),
  'el-fire-station': () => shopBuilding(C.red, C.inkSoft, C.amber, C.red, 420, 460),
  'el-apt-tall': () => apartment(C.sand, C.slateDeep, 4),
  'el-apt-brick': () => apartment(C.coral, C.woodDeep, 3),
  'el-apt-mint': () => apartment(C.tealPale, C.tealDeep, 3),
  'el-apt-plum': () => apartment(C.mauve, C.plumDeep, 3),
  'el-car-red': () => car(C.red, C.coral),
  'el-car-blue': () => car(C.slate, C.sky),
  'el-car-yellow': () => car(C.mustard, C.amber),
  'el-car-teal': () => car(C.teal, C.tealPale),
  'el-car-mint': () => car(C.leaf, C.sage),
  'el-taxi': () => car(C.amber, C.goldPale),
  'el-bus-school': () => bus(C.amber, C.ink),
  'el-bus-city': () => bus(C.teal, C.white),
  'el-bus-red': () => bus(C.red, C.goldPale),
  'el-bicycle-red': () => bicycle(C.red),
  'el-bicycle-teal': () => bicycle(C.teal),
  'el-bicycle-gold': () => bicycle(C.mustard),
  'el-train-engine': trainLocomotive,
  'el-train-car-blue': () => trainCar(C.slate),
  'el-train-car-red': () => trainCar(C.coral),
  'el-train-car-green': () => trainCar(C.moss),
  'el-airplane-red': () => airplane(C.red),
  'el-airplane-blue': () => airplane(C.slate),
  'el-balloon-rainbow': () => hotAirBalloon(C.coral, C.amber),
  'el-balloon-teal': () => hotAirBalloon(C.teal, C.goldPale),
  'el-balloon-plum': () => hotAirBalloon(C.plum, C.blush),
  'el-park-bench': parkBench,
  'el-traffic-light': trafficLight,
  'el-clock-tower': clockTower,
  'el-city-fountain': fountain,
  'el-mailbox-red': mailbox,
  'el-lighthouse': lighthouse,
  'el-windmill': windmill,
  'el-barn-red': () => barn(C.red),
  'el-barn-wood': () => barn(C.wood),
  'el-stone-bridge': bridgeArch,
  'el-skyline-day': () => citySkyline(C.slate, C.stonePale),
  'el-skyline-night': () => citySkyline(C.night, C.slateDeep),
  'el-skyline-sunset': () => citySkyline(C.plum, C.mauve),
  'el-road-strip': () => svg(1200, 140, [
    box(0, 14, 1200, 126, C.smoke, { f: 'p0', r: 0 }),
    ...[40, 200, 360, 520, 680, 840, 1000].map((x) => box(x, 68, 90, 14, C.goldPale, { f: 't', r: 4 })),
  ]),
  'el-sidewalk': () => svg(1200, 90, [box(0, 6, 1200, 84, C.stonePale, { f: 'p0', r: 0 })]),
  'el-crosswalk': () => svg(340, 120, [
    ...[16, 84, 152, 220, 288].map((x) => box(x, 16, 40, 88, C.white, { f: 'p0', r: 6 })),
  ]),
  'el-bus-stop': () => svg(280, 280, [
    box(24, 34, 232, 22, C.tealDeep, { f: 'p0', r: 8 }),
    box(44, 56, 16, 214, C.inkSoft, { f: 'p1', r: 4 }),
    box(220, 56, 16, 214, C.inkSoft, { f: 'p1', r: 4 }),
    box(64, 180, 152, 24, C.wood, { f: 's1', r: 6 }),
  ]),
  'el-hydrant': () => svg(100, 150, [
    box(30, 44, 40, 90, C.red, { f: 'p0', r: 10 }),
    oval(50, 44, 24, 16, C.redDeep, { f: 'p1' }),
    box(16, 72, 68, 18, C.stonePale, { f: 's1', r: 6 }),
  ]),
  'el-trash-bin': () => svg(110, 150, [
    box(22, 34, 66, 106, C.teal, { f: 'p0', r: 10 }),
    box(16, 20, 78, 18, C.tealDeep, { f: 'p1', r: 8 }),
  ]),
  'el-street-tree': () => svg(220, 340, [
    box(98, 190, 24, 140, C.wood, { f: 'p0', r: 6 }),
    oval(110, 120, 82, 92, C.moss, { f: 'p1' }),
    oval(110, 104, 58, 66, C.leaf, { f: 's1' }),
  ]),
  'el-scooter-red': () => svg(180, 170, [
    oval(44, 134, 22, 22, C.ink, { f: 'p0' }),
    oval(138, 134, 22, 22, C.ink, { f: 'p0' }),
    box(42, 118, 96, 16, C.red, { f: 'p1', r: 8 }),
    box(126, 36, 14, 90, C.stonePale, { f: 's1', r: 4 }),
    box(112, 30, 38, 12, C.inkSoft, { f: 's2', r: 5 }),
  ]),
  'el-sailboat-city': () => svg(280, 280, [
    piece(poly([[24, 206], [256, 206], [216, 260], [64, 260]]), C.wood, { f: 'p0' }),
    piece(poly([[134, 22], [134, 194], [44, 194]]), C.white, { f: 'p1' }),
    piece(poly([[144, 46], [234, 194], [144, 194]]), C.coral, { f: 'p2' }),
  ]),
  'el-helicopter': () => svg(360, 190, [
    box(36, 24, 240, 14, C.inkSoft, { f: 'p0', r: 6 }),
    box(148, 36, 18, 34, C.inkSoft, { f: 'p0', r: 4 }),
    oval(156, 104, 86, 46, C.amber, { f: 'p1' }),
    box(230, 92, 104, 20, C.amber, { f: 'p1', r: 8 }),
    oval(134, 96, 38, 26, C.sky, { f: 's1' }),
    box(92, 160, 132, 12, C.ink, { f: 's2', r: 5 }),
  ]),
  'el-delivery-truck': () => svg(380, 200, [
    box(24, 34, 224, 124, C.cream, { f: 'p0', r: 12 }),
    box(252, 72, 104, 86, C.teal, { f: 'p1', r: 16 }),
    box(274, 88, 60, 40, C.sky, { f: 's1', r: 6 }),
    oval(84, 162, 26, 26, C.ink, { f: 'p2' }),
    oval(296, 162, 26, 26, C.ink, { f: 'p2' }),
  ]),
  'el-museum': () => svg(480, 380, [
    box(46, 126, 388, 240, C.stonePale, { f: 'p0', r: 6 }),
    piece(poly([[26, 130], [240, 26], [454, 130]]), C.stone, { f: 'p1' }),
    ...[76, 166, 286, 376].map((x) => box(x, 146, 28, 200, C.white, { f: 's1', r: 4 })),
    box(204, 246, 72, 120, C.woodDeep, { f: 's2', r: 8 }),
  ]),
  'el-park-statue': () => svg(180, 320, [
    box(42, 200, 96, 108, C.stone, { f: 'p0', r: 6 }),
    oval(90, 146, 30, 48, C.stoneDeep, { f: 'p1' }),
    oval(90, 82, 22, 22, C.stoneDeep, { f: 'p2' }),
  ]),
  'el-billboard': () => svg(380, 280, [
    box(116, 174, 22, 96, C.inkSoft, { f: 'p0', r: 4 }),
    box(242, 174, 22, 96, C.inkSoft, { f: 'p0', r: 4 }),
    box(26, 26, 328, 156, C.white, { f: 'p1', r: 12 }),
    box(42, 42, 296, 124, C.goldPale, { f: 's1', r: 8 }),
  ]),
  'el-ferris-wheel': () => svg(440, 480, [
    piece(poly([[120, 466], [220, 230], [320, 466], [296, 466], [220, 286], [144, 466]]), C.slateDeep, { f: 'p0' }),
    oval(220, 220, 176, 176, C.coral, { f: 'p1', op: 0.25 }),
    ...[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
      const rad = (a * Math.PI) / 180;
      const x = 220 + Math.cos(rad) * 168, y = 220 + Math.sin(rad) * 168;
      return box(x - 18, y - 16, 36, 32, i % 2 ? C.amber : C.teal, { f: 's1', r: 8 });
    }),
  ]),
  'el-carousel-tent': () => svg(420, 360, [
    box(52, 168, 316, 162, C.cream, { f: 'p0', r: 8 }),
    piece(poly([[30, 172], [210, 36], [390, 172]]), C.red, { f: 'p1' }),
    piece(poly([[116, 172], [210, 36], [304, 172]]), C.goldPale, { f: 'p2' }),
    box(34, 322, 352, 26, C.woodDeep, { f: 's1', r: 8 }),
  ]),
  'el-gazebo': () => svg(360, 340, [
    box(46, 286, 268, 40, C.white, { f: 'p0', r: 8 }),
    ...[70, 172, 274].map((x) => box(x, 126, 18, 160, C.white, { f: 'p1', r: 4 })),
    piece(poly([[26, 130], [180, 26], [334, 130]]), C.teal, { f: 'p2' }),
  ]),
};
