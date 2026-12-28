/* The promises of God: every one stands under the bow, the Bible's own sign of a promise (Genesis 9:13).
   A promise tile may stand in the place of the value tile. No Morse, and no solid gold, red or blue ground. */
(function (root) {
"use strict";
const g = root.GLAZE || require("./glaze.js"), O = root.ORN || require("./ornament.js"), A = root.WORDART || require("./words.js"), { D, line, poly, path, circle, oval, arcSeg, pt, sector, ring, lineArc, foil, leaf, drop, petal, heart, flame, mv, rot, at, flip, mirror, sc, smooth, spline, blade, times, corners, star, ngon, rect, arch, dome, Tile } = g, { lf, bent, F } = O, { W, grp, tint, cl, st, plait, wheat, o } = A;
const LT = "#FBF3DD", GO = "#EED27E", seg = (a, b) => [{ m: a, s: [line(a, b)], open: true }], both = f => { f(z => z, 1); f(mirror, -1); };
const O1 = [100, 112], bowIn = () => path([42, 186], [[42, 112], ...arcSeg(...O1, 58, 180, 360), [158, 186]]), inBow = (t, f) => t.inside(bowIn(), f);
/* a word drawing in the promise's own colours, smaller, under the bow */
const pic = (t, id, m, k, x = 100, y = 122) => tint(t, m, () => grp(t, k, x, y, () => W[id](t)));
const glow = (t, y, r, a = .8, x = 100) => t.glow(x, y, r, a, "#FFE9A8");
const wave = (t, y, h, a = 5) => { const s = []; for (let x = 14; x < 186; x += 28.7) s.push([x + 9, y - a, x + 19, y - a, x + 28.7, y]); t.cell(path([14, y], s.concat([[186, 210], [14, 210]])), h, { line: 1.5, h: .6, c: [100, 160], r: [0, 90], flow: "out" }); };
const hill = (t, y, h, a = 10) => t.cell(path([20, y], [[60, y - a, 80, y - a, 110, y - 2], [130, y + 4, 160, y - 4, 180, y - 6], [180, 210], [20, 210]]), h, { line: 1.6, h: .7, c: [100, 170], r: [0, 90], flow: "out" });
const rays = (t, x, y, n, r0, r1, from, to, w = 2.6) => { for (let i = 0; i < n; i++) t.fill(at(leaf(-r0, -(i % 2 ? r1 * .82 : r1), i % 2 ? w * .7 : w, .5), from + (to - from) * i / (n - 1), x, y), "gold", .95); };
const lily = (t, x, y, k, a = 0) => { const R = s => mv(rot(sc(s, k), a), x, y), C = { c: [x, y], r: [0, 40 * k], flow: "out", line: 1.4, h: .7 }; [-1, 1].forEach(z => t.cell(R(path([0, 0], [[z * 8, -8, z * 12, -20, z * 25, -30], [z * 21, -14, z * 14, -2, 0, 0]])), "cream", C)); t.cell(R(path([0, 0], [[-9, -8, -11, -22, 0, -36], [11, -22, 9, -8, 0, 0]])), "cream", C); [-5, 0, 5].forEach(d => { const e = [x + (d * 1.2) * k, y - 27 * k]; t.fill(circle(e[0], e[1], 1.6), "gold"); }); };
const P = {
  /* Isaiah 43:2 */
  withthee(t) { inBow(t, () => { [0, 1].forEach(q => { const S = path([22, 200], [[22, 134], [40, 108, 58, 104, 72, 116], [80, 126, 70, 136, 62, 130], [74, 150, 84, 170, 84, 200]]); t.cell(q ? mirror(S) : S, "teal", { line: 1.8, h: .9, c: [q ? 140 : 60, 120], r: [0, 90], flow: "out" }); }); t.cell(poly([[92, 122], [108, 122], [120, 200], [80, 200]]), "gold", { line: 1.7, h: .7, c: [100, 120], r: [0, 80], flow: "out" }); });
    t.glow(100, 92, 44, 1, "#FFF1C4"); times(12, (a, i) => t.fill(at(leaf(-18, i % 2 ? -28 : -36, 2, .5), a, 100, 96), "gold", .95)); t.cell(mv(flame(40, 11, .18), 100, 116), "blood", { c: [100, 104], r: [0, 38], line: 1.7, h: .8 }); t.cell(mv(flame(24, 5.8, .18), 100, 115), "gold", { c: [100, 106], r: [0, 24], flow: "out", line: 1.1, h: .4 }); },
  /* Matthew 11:28-30, take my yoke upon you, and ye shall find rest */
  rest(t) { glow(t, 112, 56); inBow(t, () => { [["teal", 166], ["aqua", 178]].forEach(q => wave(t, q[1], q[0], 3)); }); rays(t, 100, 106, 15, 32, 50, -98, 98); pic(t, "yoke", { green: "honey", sage: "gold", ivory: "cream" }, .66, 100, 118); },
  /* Isaiah 40:31 */
  strength(t) { glow(t, 96, 58, .9); rays(t, 100, 118, 9, 40, 58, -34, 34, 2.2); pic(t, "wings", { green: "gold", sage: "honey" }, .64, 100, 124); inBow(t, () => { cl(t, 72, 180, .8, "aqua"); cl(t, 130, 181, .8, "teal"); }); },
  /* Proverbs 3:6 */
  guide(t) { inBow(t, () => { glow(t, 88, 50, 1); pic(t, "way", { green: "green", sage: "jade", ivory: "cream" }, .74, 100, 132); }); },
  /* Matthew 6:28-33, consider the lilies: your Father knoweth that ye have need of all these things */
  needs(t) { glow(t, 100, 54, .7); [[100, 176, 100, 96, 0], [96, 176, 70, 116, -16], [104, 176, 130, 116, 16]].forEach(q => t.cell(blade([[q[0], q[1]], [(q[0] + q[2]) / 2 - q[4] * .3, (q[1] + q[3]) / 2], [q[2], q[3]]], 1.7, 8), "green", { line: 1, h: .4 })); [[-58, 44], [58, 44], [-34, 52], [34, 52], [-78, 34], [78, 34]].forEach((q, i) => bent(t, 100, 178, q[0], q[1], 5.6, q[0] > 0 ? 16 : -16, i % 2 ? "jade" : "green")); lily(t, 100, 100, 1.02); lily(t, 70, 122, .8, -18); lily(t, 130, 122, .8, 18); },
  /* Psalm 121:5-7 */
  keep(t) { glow(t, 110, 60, .6); inBow(t, () => { hill(t, 166, "green"); hill(t, 178, "teal", -6); }); pic(t, "shield", { green: "wine", sage: "gold", cream: "cream" }, .62, 100, 116); },
  /* Matthew 7:7 */
  ask(t) { glow(t, 118, 60, .8); pic(t, "gate", { green: "honey", sage: "gold", ivory: "cream" }, .66, 100, 120); },
  /* 1 Corinthians 10:13, a way to escape */
  wayout(t) { inBow(t, () => { t.cell(rect(20, 50, 160, 150), "ink", { line: 0, h: .4, c: [100, 96], r: [0, 110], flow: "out" }); [70, 90, 110, 130, 150, 170].forEach((y, i) => { t.ln(seg([30, y], [170, y]), "#4A3140", 1.2, .9); [46, 74, 126, 154].forEach(x => t.ln(seg([x + (i % 2) * 12, y - 20], [x + (i % 2) * 12, y]), "#4A3140", 1.2, .9)); }); t.cell(dome(100, 24, 70, 140), "gold", { line: 2.2, h: .9, c: [100, 100], r: [0, 50], flow: "out" }); t.cell(dome(100, 17.5, 77, 140), "cream", { line: 1.4, h: -.4, c: [100, 104], r: [0, 44] }); rays(t, 100, 128, 7, 10, 42, -40, 40, 2);
    [[24, 138, 8], [31, 146, 9], [38, 155, 10], [46, 165, 11], [54, 176, 14]].forEach((q, i) => t.cell(rect(100 - q[0], q[1], 2 * q[0], q[2]), i % 2 ? "honey" : "gold", { line: 1.5, h: .6, c: [100, q[1]], r: [0, 56], flow: "out" })); }); },
  /* Romans 8:28, all things work together for good: many strands become one flower */
  good(t) { glow(t, 92, 50, .8); inBow(t, () => plait(t, 100, 116, 196, 18, ["blood", "teal", "gold"], 11)); [[-62, 44], [62, 44], [-88, 38], [88, 38]].forEach((q, i) => bent(t, 100, 134, q[0], q[1], 6.4, q[0] > 0 ? 18 : -18, i < 2 ? "jade" : "green")); F.peony(t, 100, 98, 33, "cream", "rose"); },
  /* Matthew 5:4: the vessel of balm */
  comfort(t) { glow(t, 118, 58, .7); pic(t, "healing", { green: "teal", sage: "jade", ivory: "gold" }, .7, 100, 118); },
  /* Isaiah 46:4, even to hoar hairs will I carry you: the almond in white blossom (Ecclesiastes 12:5) */
  oldage(t) { glow(t, 104, 58, .55); const B = [[[78, 186], [84, 150], [100, 120], [116, 74]], [[90, 142], [76, 122], [66, 98]], [[104, 114], [122, 108], [140, 104]], [[86, 158], [110, 150], [134, 144]]]; B.forEach((c, i) => t.cell(blade(c, u => (i ? 3 : 5) - u * (i ? 1.8 : 3), 10), "bronze", { line: 1.1, h: .6, c: [100, 130], r: [0, 60], flow: "out" })); [[70, 118, -80], [128, 124, 60], [120, 90, 70], [98, 100, -60], [118, 160, 120], [74, 140, -70]].forEach((q, i) => lf(t, ...q, 18, 4.6, i % 2 ? "jade" : "sage")); [[116, 74, 13], [66, 96, 13], [140, 103, 12], [134, 143, 12], [97, 122, 11], [104, 92, 9], [82, 120, 8], [112, 148, 9]].forEach((q, i) => F.blossom(t, ...q, "cream", "rose", { a: i * 23 })); },
  /* Galatians 6:9 */
  reap(t) { glow(t, 100, 58, .8); pic(t, "harvest", { green: "wine" }, .7, 100, 121); },
  /* Ezekiel 36:26 */
  newheart(t) { glow(t, 112, 56, .9); rays(t, 100, 116, 20, 48, 58, 0, 342, 1.8); pic(t, "heart", { green: "blood", sage: "jade", cream: "cream" }, .6, 100, 116); },
  /* John 1:12: the best robe the father put on his son (Luke 15:22) */
  child(t) { glow(t, 112, 58, .7); pic(t, "veil", { green: "blood", sage: "gold", cream: "cream" }, .66, 100, 122); },
  /* John 14:16, the Comforter: the Spirit descending like a dove (Matthew 3:16) */
  spirit(t) { t.glow(100, 78, 56, 1, "#FFE9A8"); both(m => { for (let i = 0; i < 6; i++) { const a = 104 - i * 13, L = 54 - i * 4.4, q = pt(93, 112, L, -a - 90 + 0), k = pt(93, 112, L * .55, -a - 90 + 16); t.cell(m(blade([[95, 118 - i * 1.6], k, q], u => 5.2 * Math.pow(Math.sin(Math.PI * (.1 + .86 * u)), .6) + .2)), i % 2 ? "ivory" : "cream", { c: [96, 116], r: [0, 56], flow: "out", line: 1.3, h: .6 }); } }); [-17, 17, 0].forEach(a => t.cell(at(leaf(8, -30, 4.6, .75, .6, .3), a, 100, 104), a ? "cream" : "ivory", { c: [100, 104], r: [0, 34], flow: "out", line: 1.3, h: .5 }));
    t.cell(path([100, 92], [[111, 100, 114, 116, 108, 132], [106, 138, 108, 142, 106, 147], [104, 152, 96, 152, 94, 147], [92, 142, 94, 138, 92, 132], [86, 116, 89, 100, 100, 92]]), "cream", { c: [96, 114], r: [0, 40], flow: "out", line: 1.6, h: .9 }); t.cell(poly([[97, 150], [103, 150], [100, 157]]), "gold", { line: .9, h: .2 }); inBow(t, () => { [["teal", 174], ["aqua", 183]].forEach(q => wave(t, q[1], q[0], 3)); }); },
  /* Philippians 1:6: the house of God, finished to the last stone */
  finish(t) { glow(t, 112, 60, .7); pic(t, "temple", { green: "honey", sage: "gold", ivory: "cream" }, .66, 100, 124); },
  /* Romans 8:39, the love of God, which is in Christ Jesus our Lord */
  never(t) { glow(t, 112, 58, .9); const H = k => mv(sc(heart(1), 2.35 * k, 2.4 * k), 100, 121); t.cell(H(1), "blood", { line: 2, h: 1.1, c: [84, 98], r: [0, 74], flow: "out" }); t.ln(H(.86), GO, 1.2, .9); t.cell(poly([[95.5, 92], [104.5, 92], [104.5, 106], [118, 106], [118, 114.5], [104.5, 114.5], [104.5, 141], [95.5, 141], [95.5, 114.5], [82, 114.5], [82, 106], [95.5, 106]]), "gold", { line: 1.7, h: .8, c: [100, 108], r: [0, 40], flow: "out" }); [-1, 1].forEach(z => [[0, 0], [15, -13], [28, -30]].forEach((q, i) => bent(t, 100 + z * (14 + q[0]), 172 + q[1] * .7, z * (62 - i * 18), 26, 4.6, z * 14, i % 2 ? "jade" : "green"))); },
  /* John 10:28: the tree of life (Revelation 22:2) */
  life(t) { glow(t, 104, 60, .7); inBow(t, () => { wave(t, 172, "teal", 3); wave(t, 181, "aqua", 3); }); pic(t, "tree", { green: "green", sage: "jade" }, .7, 100, 116); [[76, 98], [124, 98], [88, 82], [112, 82], [100, 100], [66, 114], [134, 114], [100, 70]].forEach(p => t.cell(circle(...p, 4.4), "blood", { c: [p[0] - 1, p[1] - 1], r: [0, 6], flow: "out", line: 1.1, h: .5 })); },
  /* John 11:25 */
  risen(t) { inBow(t, () => { glow(t, 120, 66, .8, 90); pic(t, "tomb", { green: "sage", sage: "honey", ivory: "cream" }, .72, 100, 128); }); },
  /* John 14:3, I will come again */
  again(t) { t.glow(100, 100, 58, 1, "#FFF1C4"); rays(t, 100, 104, 16, 20, 52, 0, 337.5, 2); pic(t, "star", { green: "gold", sage: "honey" }, .6, 100, 102); inBow(t, () => { cl(t, 66, 168, .8, "cream"); cl(t, 134, 168, .8, "cream"); cl(t, 100, 182, 1, "aqua"); }); },
  /* James 1:12 */
  crown(t) { glow(t, 108, 58, .8); pic(t, "crown", { green: "gold", sage: "honey", ivory: "blood" }, .66, 100, 122); },
  /* 2 Peter 3:13 and Revelation 21:2, the holy city */
  newearth(t) { inBow(t, () => { t.glow(100, 92, 62, 1, "#FFE9A8"); rays(t, 100, 130, 13, 40, 72, -72, 72, 2.4); pic(t, "city", { green: "gold", sage: "cream", ivory: "wine" }, .66, 100, 128); hill(t, 180, "green", 5); }); },
  /* Revelation 21:4 */
  notears(t) { t.glow(100, 120, 54, 1, "#FFE9A8"); inBow(t, () => [["teal", 158], ["aqua", 172], ["teal", 186]].forEach(q => wave(t, q[1], q[0], 6))); [-1, 1].forEach(z => bent(t, 100, 156, z * 78, 42, 7, -z * 10, "sage")); F.rose(t, 100, 126, 33, "cream", "rose"); t.cell(mv(drop(0, 28, 8), 100, 62), "aqua", { line: 1.6, h: .9, c: [97, 78], r: [0, 22], flow: "out" }); },
  /* Genesis 9:13-17: the ark, the water, and the cloud that carries the bow */
  noah(t) { inBow(t, () => { glow(t, 118, 56, .6); cl(t, 72, 84, .62, "cream"); cl(t, 128, 88, .6, "cream"); t.cell(rect(74, 116, 52, 22), "honey", { line: 1.5, h: .7, c: [90, 122], r: [0, 40], flow: "out" }); t.cell(poly([[66, 117], [76, 104], [124, 104], [134, 117]]), "wine", { line: 1.6, h: .7, c: [100, 106], r: [0, 36], flow: "out" }); [84, 100, 116].forEach(x => t.cell(rect(x - 4, 122, 8, 9), "night", { line: 1.1, h: -.3 })); t.cell(path([50, 134], [[74, 142, 126, 142, 150, 134], [146, 152, 136, 164, 124, 170], [76, 170], [64, 164, 54, 152, 50, 134]]), "honey", { line: 1.9, h: 1, c: [86, 140], r: [0, 56], flow: "out" }); [146, 154].forEach(y => t.ln([{ m: [55, y - 2], s: [[78, y + 6, 122, y + 6, 145, y - 2]], open: true }], "#5A3410", 1.2, .7)); wave(t, 160, "teal"); wave(t, 172, "aqua"); wave(t, 183, "teal"); }); },
  /* Genesis 8:22 */
  season(t) { inBow(t, () => { t.glow(100, 92, 50, 1, "#FFE9A8"); t.cell(circle(100, 102, 23), "gold", { line: 1.7, h: .8, c: [100, 102], r: [0, 23], flow: "out" }); rays(t, 100, 102, 13, 27, 42, -90, 90, 2.4); pic(t, "field", { jB: "honey", green: "bronze" }, .78, 100, 142); }); },
  /* Genesis 12:3 and 15:5 */
  nations(t) { inBow(t, () => { [[100, 74, 12], [74, 88, 7], [126, 88, 7], [58, 108, 5], [142, 108, 5], [88, 104, 5], [112, 104, 5], [100, 120, 6], [72, 124, 4.6], [128, 124, 4.6], [84, 66, 4], [116, 66, 4], [54, 128, 4], [146, 128, 4]].forEach(q => st(t, ...q, "gold")); hill(t, 148, "honey", 12); hill(t, 164, "gold", -8); hill(t, 178, "honey", 8); }); },
  /* 2 Samuel 7:16 */
  throne(t) { glow(t, 110, 60, .8); pic(t, "throne", { green: "gold", sage: "wine", ivory: "cream" }, .68, 100, 122); },
  /* Jeremiah 29:11 */
  future(t) { inBow(t, () => { t.glow(100, 110, 60, .9, "#FFE9A8"); rays(t, 100, 138, 13, 44, 78, -76, 76, 2.4); pic(t, "seed", { green: "jade", sage: "bronze", ivory: "cream" }, .72, 100, 122); [[-52, 26], [52, 26]].forEach(q => bent(t, 100, 100.5, q[0], q[1], 7, q[0] > 0 ? 18 : -18, "green")); }); },
  /* Joel 2:24-25: the floors full of wheat, the vats that overflow */
  restore(t) { glow(t, 108, 58, .7); tint(t, {}, () => [-40, 40, -20, 20, 0].forEach(a => wheat(t, 100 + a * .5, 134, 62 - Math.abs(a) * .3, a))); [[78, 122], [92, 118], [108, 118], [122, 122], [85, 132], [100, 129], [115, 132], [71, 132], [129, 132]].forEach(q => t.cell(circle(...q, 8.4), "plum", { c: [q[0] - 2, q[1] - 2], r: [0, 11], flow: "out", line: 1.2, h: .5 })); t.cell(path([54, 136], [[146, 136], [142, 156, 126, 168, 100, 168], [74, 168, 58, 156, 54, 136]]), "gold", { line: 2, h: 1.1, c: [86, 142], r: [0, 56], flow: "out" }); for (let i = 0; i < 7; i++) t.cell(mv(petal(0, 17, 5.4), 70 + i * 10, 161 - Math.abs(i - 3) * 1.4), "honey", { line: 1, h: .4, c: [100, 150], r: [0, 40], flow: "out" }); t.cell(path([88, 168], [[112, 168], [114, 176, 120, 180, 124, 184], [76, 184], [80, 180, 86, 176, 88, 168]]), "gold", { line: 1.5, h: .6, c: [100, 174], r: [0, 24], flow: "out" }); },
  /* Isaiah 55:10-11 */
  sure(t) { inBow(t, () => { cl(t, 100, 88, .92, "cream"); [[66, 96], [83, 96], [100, 96], [117, 96], [134, 96], [74, 112], [91, 112], [108, 112], [125, 112]].forEach(q => t.cell(mv(drop(0, 12, 3.4), ...q), "aqua", { line: 1, h: .5, c: q, r: [0, 12], flow: "out" })); hill(t, 170, "bronze", 6); [[64, 172, .8], [100, 172, 1], [136, 170, .8]].forEach(([x, y, k]) => { t.cell(blade([[x, y], [x, y - 20 * k], [x, y - 40 * k]], 1.8), "green", { line: 1, h: .4 }); [[14, 50], [14, -50], [26, 38], [26, -38], [37, 0]].forEach(([d, a], i) => lf(t, x, y - d * k, a, 20 * k, 5 * k, i % 2 ? "jade" : "green")); }); }); }
};
function art(id) { const t = new Tile("q" + id); t.ground("cream", { r: [40, 150], flow: "in" }); corners((x, y, q) => [-26, 0, 26].forEach(z => t.cell(mv(rot(leaf(-9, z ? -27 : -33, 4.6, .5), q + 135 + z), x, y), z ? "sage" : "wine", { c: [x, y], r: [0, 34], line: 1.1, h: .4 })));
  [["wine", 90], ["honey", 81], ["green", 72], ["cobalt", 63]].forEach(q => t.cell(path([100 - q[1], 190], [[100 - q[1], 112], ...arcSeg(...O1, q[1], 180, 360), [100 + q[1], 190]]), q[0], { line: 1.8, h: .8, c: O1, r: [40, 96], flow: "out" })); t.cell(bowIn(), "night", { line: 2.2, h: .8, c: [100, 116], r: [0, 90], flow: "out" }); P[id](t); t.cell(rect(8, 184, 184, 9), "gold", { line: 1.7, h: .6, c: [100, 188], r: [0, 96], flow: "out" }); return t.art(); }
/* Where each promise stands, its key verse first. A promise tile is offered only for these verses, so no promise is stretched.
   To whom each was made, and what it asks, is in src/i18n-more.js. */
const AT = { withthee: [[23, 43, 2], [58, 13, 5], [40, 28, 20], [5, 31, 8]], rest: [[40, 11, 28], [40, 11, 29], [58, 4, 9]], strength: [[23, 40, 31], [23, 40, 29]], guide: [[20, 3, 6], [19, 32, 8]], needs: [[40, 6, 33], [50, 4, 19], [19, 34, 10]], keep: [[19, 121, 7], [19, 121, 8], [53, 3, 3]], ask: [[40, 7, 7], [40, 7, 8], [24, 33, 3], [62, 5, 14]], wayout: [[46, 10, 13]], good: [[45, 8, 28], [1, 50, 20]], comfort: [[40, 5, 4], [23, 66, 13], [47, 1, 4]], oldage: [[23, 46, 4], [19, 92, 14]], reap: [[48, 6, 9], [19, 126, 5]],
  newheart: [[26, 36, 26], [24, 31, 33]], child: [[43, 1, 12], [62, 3, 1], [45, 8, 16]], spirit: [[43, 14, 16], [44, 2, 38], [42, 11, 13]], finish: [[50, 1, 6], [52, 5, 24]], never: [[45, 8, 39], [45, 8, 38]],
  life: [[43, 10, 28], [62, 5, 11], [43, 5, 24]], risen: [[43, 11, 25], [43, 6, 40], [46, 15, 22], [45, 8, 11]], again: [[43, 14, 3], [44, 1, 11], [66, 22, 20]], crown: [[59, 1, 12], [66, 2, 10], [55, 4, 8]], newearth: [[61, 3, 13], [66, 21, 1], [23, 65, 17]], notears: [[66, 21, 4], [23, 25, 8], [66, 7, 17]],
  noah: [[1, 9, 13], [1, 9, 15]], season: [[1, 8, 22]], nations: [[1, 12, 3], [1, 22, 18], [48, 3, 8]], throne: [[10, 7, 16], [42, 1, 33], [23, 9, 7]], future: [[24, 29, 11], [24, 29, 13]], restore: [[29, 2, 25], [29, 2, 26]], sure: [[23, 55, 11], [42, 21, 33]] };
const GROUPS = [["withthee", "rest", "strength", "guide", "needs", "keep", "ask", "wayout", "good", "comfort", "oldage", "reap"], ["newheart", "child", "spirit", "finish", "never"], ["life", "risen", "again", "crown", "newearth", "notears"], ["noah", "season", "nations", "throne", "future", "restore", "sure"]];
const API = { ids: Object.keys(P), art, AT, GROUPS };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.PROMISEART = API;
})(typeof self !== "undefined" ? self : this);
