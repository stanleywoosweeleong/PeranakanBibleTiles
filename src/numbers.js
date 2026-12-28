/* The thirty number tiles. A solid ground tells the part (gold book, red chapter, blue verse), the ivory petals are the number,
   and the marks along each edge say the same number in Morse. All four edges are alike, so a tile laid any way up reads the same. */
(function (root) {
"use strict";
const g = root.GLAZE || require("./glaze.js"), { D, poly, path, circle, pt, ring, leaf, petal, mv, rot, at, times, corners, Tile } = g;
const MORSE = { 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----." };
const PART = { b: ["brass", "green", "green"], c: ["madder2", "garnet", "ivory"], e: ["cobalt", "night", "ivory"] };
const bar = (x, w) => path([x + 3, -89.4], [[x + w - 3, -89.4], [x + w, -89.4, x + w, -83, x + w - 3, -83], [x + 3, -83], [x, -83, x, -89.4, x + 3, -89.4]]);
/* the dark round field with the petals on it */
function bloom(t, n, field) {
  t.cell(circle(100, 100, 71), field, { h: -1, line: 3, lc: "#EBDFC0", r: [0, 74], flow: "out", shine: .5 }); t.ln(circle(100, 100, 65), "#EBDFC0", .9, .55);
  if (!n) { t.cell(ring(100, 100, 28, 43), "ivory", { h: 1, line: 0, r: [24, 46], flow: "in" }); t.ln(circle(100, 100, 35.5), "#C08F2A", 1, .7); return; }
  const w = n < 4 ? 19 : Math.min(18, 38 * Math.tan(Math.PI / n) * .8);
  times(n, a => { t.cell(at(petal(6, 60, w), a), "ivory", { h: 1, line: 0, r: [0, 62], flow: "in" }); t.fill(at(poly([[-1.1, -15], [1.1, -15], [0, -46]]), a), "#8A6420", .5); if (w > 14) [-1, 1].forEach(z => t.fill(at(rot(poly([[-.7, -16], [.7, -16], [0, -38]]), z * w * .85), a), "#8A6420", .32)); });
  t.cell(circle(100, 100, 10.5), "gold", { line: 1.6, r: [0, 11], flow: "out" });
}
function art(id) {
  const P = PART[id[0]], n = +id[1], t = new Tile(id), m = MORSE[n].split(""), W = m.map(c => c === "." ? 7.4 : 20), gap = 7.4, L = W.reduce((a, b) => a + b, 0) + gap * 4;
  t.ground(P[0], { flow: "in", r: [60, 150] });
  corners((x, y, r) => { [-45, 0, 45].forEach(q => t.cell(mv(rot(leaf(-7, q ? -30 : -37, 5.6, .55, .3, .5), r + 135 + q), x, y), q ? "ivory" : P[1], { c: [x, y], r: [0, 38], line: 1.3, h: .5, flow: "out" })); t.cell(circle(x, y, 9), "gold", { c: [x, y], r: [0, 9], line: 1.3, h: .4, flow: "out" }); });
  times(4, a => { let x = -L / 2; m.forEach((c, i) => { t.cell(at(W[i] < 10 ? circle(x + W[i] / 2, -86.2, 3.7) : bar(x, W[i]), a), P[2], { line: 0, h: .3, r: [60, 120], flow: id[0] === "b" ? "in" : "out" }); x += W[i] + gap; }); });
  bloom(t, n, P[1]); return t.art();
}
const API = { MORSE, art, flower: n => { const t = new Tile("f" + n); bloom(t, n, "green"); return t.art(true); }, ids: ["b", "c", "e"].reduce((a, p) => a.concat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => p + d)), []) };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.NUMART = API;
})(typeof self !== "undefined" ? self : this);
