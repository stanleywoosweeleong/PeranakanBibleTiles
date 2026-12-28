/* Ornament shared by the value, book and clothing tiles: corner flowers, panels, leaves. */
(function (root) {
"use strict";
const g = root.GLAZE || require("./glaze.js"), { D, circle, pt, leaf, petal, lobe, rot, mv, at, times, corners, path, arcSeg, line, smooth, spline, blade, poly, flip } = g;
/* a leaf at x,y pointing in direction a (0 = up) */
const lf = (t, x, y, a, L, w, hue, o) => t.cell(mv(rot(leaf(0, -L, w, .5, .28, .5), a), x, y), hue, Object.assign({ line: 1.3, h: .6, c: [x, y], r: [0, L], flow: "out" }, o));
/* a long leaf that bends */
const bent = (t, x, y, a, L, w, bend, hue, o) => { const p = (r, b) => { const q = pt(x, y, r, a - 90 + b); return q; }; t.cell(blade([[x, y], p(L * .35, bend * .15), p(L * .7, bend * .5), p(L, bend)], u => w * Math.pow(Math.sin(Math.PI * (.08 + .92 * u)), .8) + .12, 7), hue, Object.assign({ line: 1.3, h: .6, c: [x, y], r: [0, L], flow: "out" }, o)); };
/* ---- flowers, seen from the front. r = size, rows of petals from outside in ---- */
const F = {
  peony(t, x, y, r, A = "rose", B = "wine", o = {}) { const C = { c: [x, y], r: [0, r], flow: "in", line: r > 26 ? 1.5 : 1.1, h: r > 26 ? .8 : .45 }, off = o.a || 0;
    [[8, 1, .40, 0, A], [8, .76, .33, 22.5, B], [6, .52, .28, 0, A]].forEach(q => times(q[0], a => t.cell(mv(rot(lobe(r * .1, r * q[1], r * q[2] * .92), a), x, y), q[4], C), q[3] + off)); t.cell(circle(x, y, r * .19), "gold", { c: [x, y], r: [0, r * .19], flow: "out", line: C.line, h: .4 }); },
  /* a garden rose: five round petals, five more inside, and the green tips of the calyx between them */
  rose(t, x, y, r, A = "rose", B = "cream", o = {}) { const big = r > 26, C = { c: [x, y], r: [0, r], flow: "in", line: big ? 1.5 : 1.1, h: big ? .8 : .45 }, off = o.a || 0;
    if (r > 14) times(5, a => t.cell(mv(rot(leaf(-r * .5, -r * 1.04, r * .15, .4), a), x, y), "green", { c: [x, y], r: [0, r], flow: "in", line: 1, h: .3 }), 36 + off);
    times(5, a => t.cell(mv(rot(lobe(r * .1, r * .97, r * .56, .07), a), x, y), A, C), off); times(5, a => t.cell(mv(rot(lobe(r * .08, r * .6, r * .36, .06), a), x, y), B, C), 36 + off); t.cell(circle(x, y, r * .2), "gold", { c: [x, y], r: [0, r * .2], flow: "out", line: C.line, h: .4 }); if (r > 18) times(5, a => t.fill(circle(...pt(x, y, r * .12, a - 90), r * .03), "#5A3410"), off); },
  mum(t, x, y, r, A = "gold", B = "honey", o = {}) { const C = { c: [x, y], r: [0, r], flow: "in", line: r > 26 ? 1.3 : 1, h: r > 26 ? .6 : .35 }, off = o.a || 0;
    times(16, a => t.cell(mv(rot(petal(r * .2, r, r * .17), a), x, y), A, C), off); times(12, a => t.cell(mv(rot(petal(r * .15, r * .66, r * .155), a), x, y), B, C), off + 15); t.cell(circle(x, y, r * .24), "wine", { c: [x, y], r: [0, r * .24], flow: "out", line: C.line, h: .4 }); },
  blossom(t, x, y, r, A = "cream", B = "wine", o = {}) { const C = { c: [x, y], r: [0, r], flow: "in", line: r > 14 ? 1.4 : 1, h: r > 14 ? .7 : .35 }, off = o.a || 0;
    times(5, a => t.cell(mv(rot(lobe(r * .08, r, r * .52, .04), a), x, y), A, C), off); times(5, a => { t.ln([{ m: [x, y], s: [line([x, y], pt(x, y, r * .5, a - 90))], open: true }], B, r > 14 ? 1 : .7); t.fill(circle(...pt(x, y, r * .54, a - 90), r * .07), "gold"); }, off); t.cell(circle(x, y, r * .2), "gold", { c: [x, y], r: [0, r * .2], flow: "out", line: 1, h: .3 }); } };
/* the porcelain plaque: a square with hollowed corners */
const plaque = (m, r) => { const a = m, b = 200 - m; return path([a + r, a], [[b - r, a], ...arcSeg(b, a, r, 180, 90), [b, b - r], ...arcSeg(b, b, r, 270, 180), [a + r, b], ...arcSeg(a, b, r, 0, -90), [a, a + r], ...arcSeg(a, a, r, 90, 0)]); };
const API = { lf, bent, F, plaque };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.ORN = API;
})(typeof self !== "undefined" ? self : this);
