/* Glazed relief in plain SVG: no filters, one light from the top left for the whole tile.
   Shapes are lists of bezier outlines, turned and mirrored as numbers, so the light never turns with them.
   Every tile is drawn on a 200 x 200 grid with 0,0 at the top left corner.
   Works in the page (window.GLAZE) and in Node (module.exports). */
(function (root) {
"use strict";
const D = Math.PI / 180, K = 0.5522847498, r1 = n => String(Math.round(n * 10) / 10), r2 = n => String(Math.round(n * 100) / 100);
/* ---- outlines: {m:[x,y], s:[[x1,y1,x2,y2,x,y]...]} ; a shape is an array of outlines ---- */
const line = (a, b) => [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3, a[0] + 2 * (b[0] - a[0]) / 3, a[1] + 2 * (b[1] - a[1]) / 3, b[0], b[1], 1];
const poly = p => [{ m: p[0], s: p.slice(1).concat([p[0]]).map((q, i) => line(p[i], q)) }];
const path = (m, segs, open) => { let p = m; const s = segs.map(q => { const r = q.length === 2 ? line(p, q) : q; p = [r[4], r[5]]; return r; }); if (!open && (Math.abs(p[0] - m[0]) > .01 || Math.abs(p[1] - m[1]) > .01)) s.push(line(p, m)); return [{ m, s, open }]; };
const circle = (x, y, r) => [{ m: [x + r, y], s: [[x + r, y + K * r, x + K * r, y + r, x, y + r], [x - K * r, y + r, x - r, y + K * r, x - r, y], [x - r, y - K * r, x - K * r, y - r, x, y - r], [x + K * r, y - r, x + r, y - K * r, x + r, y]] }];
const oval = (x, y, a, b) => T(circle(0, 0, 1), [a, 0, 0, b, x, y]);
/* arc of a circle, angles in degrees, 0 = right, clockwise on screen */
function arcSeg(cx, cy, r, a0, a1) { const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 60)), out = [], st = (a1 - a0) / n * D, k = 4 / 3 * Math.tan(st / 4); let a = a0 * D;
  for (let i = 0; i < n; i++) { const b = a + st; out.push([cx + r * (Math.cos(a) - k * Math.sin(a)), cy + r * (Math.sin(a) + k * Math.cos(a)), cx + r * (Math.cos(b) + k * Math.sin(b)), cy + r * (Math.sin(b) - k * Math.cos(b)), cx + r * Math.cos(b), cy + r * Math.sin(b)]); a = b; } return out; }
const pt = (cx, cy, r, a) => [cx + r * Math.cos(a * D), cy + r * Math.sin(a * D)];
const sector = (cx, cy, ri, ro, a0, a1) => [{ m: pt(cx, cy, ro, a0), s: arcSeg(cx, cy, ro, a0, a1).concat([line(pt(cx, cy, ro, a1), pt(cx, cy, ri, a1))], ri ? arcSeg(cx, cy, ri, a1, a0) : [], [line(pt(cx, cy, ri, a0), pt(cx, cy, ro, a0))]) }];
const ring = (cx, cy, ri, ro) => circle(cx, cy, ro).concat(circle(cx, cy, ri));
const arcs = list => { let m = pt(list[0][0], list[0][1], list[0][2], list[0][3]), s = []; list.forEach(a => { const st = pt(a[0], a[1], a[2], a[3]), last = s.length ? s[s.length - 1].slice(4) : m; if (Math.hypot(st[0] - last[0], st[1] - last[1]) > .05) s.push(line(last, st)); s = s.concat(arcSeg(a[0], a[1], a[2], a[3], a[4])); }); const e = s[s.length - 1].slice(4); if (Math.hypot(e[0] - m[0], e[1] - m[1]) > .05) s.push(line(e, m)); return [{ m, s }]; };
const lineArc = (x, y, r, a0, a1) => [{ m: pt(x, y, r, a0), s: arcSeg(x, y, r, a0, a1), open: true }];
/* q lobes of radius r, their centres q away from x,y: foil(3,..) trefoil, foil(4,..) quatrefoil */
const foil = (n, q, r, x = 100, y = 100, off = -90) => { const v = 90 - Math.asin(q * Math.sin(180 / n * D) / r) / D, h = 90 + 180 / n; return arcs(Array.from({ length: n }, (_, i) => { const a = off + i * 360 / n, c = pt(x, y, q, a); return [c[0], c[1], r, a - h + v, a + h - v]; })); };
/* leaf from (0,y0) to (0,y1), widest at t (0..1) */
const leaf = (y0, y1, w, t = .5, tip = .3, base = .5) => { const L = y1 - y0, ym = y0 + L * t; return path([0, y0], [[w * base * 1.6, y0 + L * t * .18, w, ym - L * t * .5, w, ym], [w, ym + L * (1 - t) * .55, w * tip, y1 - L * (1 - t) * .28, 0, y1], [-w * tip, y1 - L * (1 - t) * .28, -w, ym + L * (1 - t) * .55, -w, ym], [-w, ym - L * t * .5, -w * base * 1.6, y0 + L * t * .18, 0, y0]]); };
const drop = (y0, y1, w) => { const s = y1 > y0 ? 1 : -1, c = y1 - s * w; return path([0, y0], [[w * .28, y0 + (c - y0) * .45, w, c - s * w * .9, w, c], [w, c + s * w * K, w * K, y1, 0, y1], [-w * K, y1, -w, c + s * w * K, -w, c], [-w, c - s * w * .9, -w * .28, y0 + (c - y0) * .45, 0, y0]]); };
/* petal of a flower, pointing up: rounded shoulders and a small tip */
const petal = (a, b, w) => { const L = b - a, y = q => -(a + L * q); return path([0, y(0)], [[w * .30, y(.12), w * .92, y(.34), w, y(.60)], [w * 1.06, y(.82), w * .42, y(.90), 0, y(1)], [-w * .42, y(.90), -w * 1.06, y(.82), -w, y(.60)], [-w * .92, y(.34), -w * .30, y(.12), 0, y(0)]]); };
/* round petal with a notch, for peony and plum blossom */
const lobe = (a, b, w, n = .12) => { const L = b - a, y = q => -(a + L * q); return path([0, y(0)], [[w * .5, y(.10), w * 1.12, y(.42), w, y(.76)], [w * .86, y(1.06), w * .22, y(1.06), 0, y(1 - n)], [-w * .22, y(1.06), -w * .86, y(1.06), -w, y(.76)], [-w * 1.12, y(.42), -w * .5, y(.10), 0, y(0)]]); };
const heart = (s = 1) => path([0, 15 * s], [[-22 * s, 0, -20 * s, -17 * s, -10 * s, -17 * s], [-4.5 * s, -17 * s, -1 * s, -13.5 * s, 0, -9 * s], [1 * s, -13.5 * s, 4.5 * s, -17 * s, 10 * s, -17 * s], [20 * s, -17 * s, 22 * s, 0, 0, 15 * s]]);
const flame = (H, w, lean = .5) => path([-w, 0], [[-w * 1.25, -H * .34, w * .1, -H * .5, w * lean, -H], [w * .42, -H * .74, w * 1.5, -H * .42, w, 0], [w * .7, H * .1, -w * .7, H * .1, -w, 0]]);
/* transforms */
const T = (sh, M) => { const f = (x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]]; return sh.map(o => ({ m: f(o.m[0], o.m[1]), open: o.open, s: o.s.map(q => f(q[0], q[1]).concat(f(q[2], q[3]), f(q[4], q[5]), q[6] ? [1] : [])) })); };
const mv = (sh, x, y) => T(sh, [1, 0, 0, 1, x, y]);
const rot = (sh, a, x = 0, y = 0) => { const c = Math.cos(a * D), s = Math.sin(a * D); return T(sh, [c, s, -s, c, x - c * x + s * y, y - s * x - c * y]); };
const at = (sh, a, x = 100, y = 100) => mv(rot(sh, a), x, y);             /* drawn round 0,0 with "up" = -y, turned by a, put at x,y */
const flip = sh => T(sh, [-1, 0, 0, 1, 0, 0]), mirror = sh => T(sh, [-1, 0, 0, 1, 200, 0]);
const sc = (sh, k, l = k) => T(sh, [k, 0, 0, l, 0, 0]);
/* shortest text for an outline: relative numbers, one decimal */
const d = sh => sh.map(o => { const q = n => Math.round(n * 10); let x = q(o.m[0]), y = q(o.m[1]), s = "M" + num([x, y]); o.s.forEach(p => { const c = [q(p[0]) - x, q(p[1]) - y, q(p[2]) - x, q(p[3]) - y, q(p[4]) - x, q(p[5]) - y]; s += p[6] ? "l" + num([c[4], c[5]]) : "c" + num(c); x += c[4]; y += c[5]; }); return s + (o.open ? "" : "z"); }).join("");
const num = a => a.map(n => { const s = String(n / 10); return s.replace(/^(-?)0\./, "$1."); }).reduce((t, s) => t + (t && s[0] !== "-" ? " " : "") + s, "");
/* smooth line through points, and curved blades */
const smooth = (p, closed) => { const n = p.length, P = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))], s = []; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2); s.push([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]]); } return [{ m: p[0], s, open: !closed }]; };
const spline = (c, n) => { const o = [], seg = c.length - 1, P = i => c[Math.max(0, Math.min(seg, i))]; for (let k = 0; k <= n; k++) { let t = k / n * seg; const i = Math.min(seg - 1, Math.floor(t)); t -= i; const [a, b, e, f] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; o.push([0, 1].map(j => .5 * (2 * b[j] + (e[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * e[j] - f[j]) * t * t + (3 * b[j] - a[j] - 3 * e[j] + f[j]) * t * t * t))); } return o; };
const blade = (c, w, n = 8) => { const p = spline(c, n), L = [], R = []; p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / h, y = (b[0] - a[0]) / h, k = typeof w === "function" ? w(i / n) : w; L.push([q[0] + x * k, q[1] + y * k]); R.push([q[0] - x * k, q[1] - y * k]); });
  const A = smooth(L), B = smooth(R.reverse()); return [{ m: A[0].m, s: A[0].s.concat([line(L[n], R[0])], B[0].s, [line(R[n], L[0])]) }]; };
/* a scroll: a blade that curls into a spiral, starting at x,y in direction a; turn = +1 clockwise or -1 */
const curlPts = (x, y, a, len, turn, tight = 1.9) => { const p = [[x, y]]; let q = a; const n = 14; for (let i = 0; i < n; i++) { const t = i / n, st = len / n * (1.5 - t); q += turn * (4 + 34 * t * tight); x += Math.cos(q * D) * st; y += Math.sin(q * D) * st; p.push([x, y]); } return p; };
const times = (n, f, a0 = 0) => { for (let i = 0; i < n; i++) f(a0 + i * 360 / n, i); };
const corners = f => [[0, 0], [200, 0], [200, 200], [0, 200]].forEach((c, i) => f(c[0], c[1], i * 90, i));
const star = (n, r, q, a0 = -90, x = 100, y = 100) => poly(Array.from({ length: 2 * n }, (_, i) => pt(x, y, i % 2 ? q : r, a0 + i * 180 / n)));
const ngon = (n, r, a0 = 0, x = 100, y = 100) => poly(Array.from({ length: n }, (_, i) => pt(x, y, r, a0 + i * 360 / n)));
const rect = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
/* pointed arch and round arch, standing on y1 */
const arch = (x, w, y0, ys, y1) => path([x - w, y1], [[x - w, ys], [x - w, ys - (ys - y0) * .52, x - w * .52, y0 + (ys - y0) * .2, x, y0], [x + w * .52, y0 + (ys - y0) * .2, x + w, ys - (ys - y0) * .52, x + w, ys], [x + w, y1]]);
const dome = (x, w, y0, y1) => path([x - w, y1], [[x - w, y0 + w]].concat(arcSeg(x, y0 + w, w, 180, 360), [[x + w, y1]]));

/* ---- glazes: [deep, body, thin] ---- */
const G = {
  wine: ["#3A0914", "#6E1428", "#A33144"], blood: ["#4A0A12", "#8A1622", "#BE3B3F"], green: ["#0A2A22", "#1C5141", "#4F8A6E"], cobalt: ["#0B1638", "#1D3269", "#4B68A6"],
  teal: ["#08323B", "#135663", "#4B909A"], sage: ["#5E7362", "#8FA38B", "#BCC9AF"], ivory: ["#CDB98E", "#EADCB9", "#FAF3DF"], gold: ["#80500C", "#C08F2A", "#EED27E"],
  honey: ["#5A3410", "#99631F", "#D29C46"], ink: ["#120A10", "#26151F", "#4A3140"], bronze: ["#1E0F08", "#54321A", "#9A6C35"], night: ["#060B20", "#101C44", "#27407C"],
  plum: ["#1C0A20", "#3E1B45", "#70496F"], cream: ["#DCCBA0", "#F1E6C8", "#FBF5E4"], rose: ["#8E3A4C", "#C27180", "#E8B3B2"], aqua: ["#1E6E74", "#4E9FA0", "#A3D0C8"],
  silver: ["#6B7478", "#A9B2B0", "#E3E6DE"], brine: ["#123F4A", "#2C6F79", "#66A5A6"], celadon: ["#5F7A62", "#86A083", "#B9C9AC"], brass: ["#AF7A1E", "#C99A35", "#DDB658"], madder2: ["#6E0F1C", "#8F1B29", "#A93640"], garnet: ["#24060E", "#470C1B", "#6E1A2C"], madder: ["#5E2236", "#94465C", "#C38390"], jade: ["#1B5A4B", "#3E8A74", "#93C4AC"] };
/* the clear colours of the church's tiles: yellow, maroon, green, blue */
Object.assign(G, {wine:['#4E1522','#7E2438','#B93A50'],blood:['#6B1B2B','#A82A42','#D9495F'],green:['#123D33','#24695A','#46937C'],jade:['#1A5546','#33806B','#5FAE95'],sage:['#6E8268','#94A78C','#BECBB4'],gold:['#C79A12','#F0CF38','#FBEC8E'],honey:['#A8780F','#DDB12C','#F7DE6A'],brass:['#B88A12','#E8C433','#F8E47A'],bronze:['#4A2417','#7A3E2A','#A9654A'],teal:['#16525C','#2C8390','#6FBFC8'],aqua:['#3A9AA6','#6CCFDB','#B5EAEF'],cream:['#EBD9B8','#F8E9CF','#FFFBF1'],ivory:['#E6D9C6','#F7F0E4','#FFFFFF'],night:['#17224C','#27356C','#4F61A6'],rose:['#B94A60','#DB7A8A','#F2B5BE']});
/* true when an outline lies wholly outside the tile: half of every corner flower does */
const off = sh => { let a = 1e9, b = 1e9, c = -1e9, e = -1e9; sh.forEach(o => [o.m].concat(o.s.map(q => [q[4], q[5]])).forEach(p => { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); e = Math.max(e, p[1]); })); return c < -1 || e < -1 || a > 201 || b > 201; };
let FINE = false;     /* true for pictures that are saved or printed; false for the screen */
class Tile {
  constructor(name) { this.n = name + "-"; this.i = 0; this.defs = ""; this.b = ""; this.gr = {}; }
  id() { return this.n + (this.i++).toString(36); }
  grad(hue, o) { const g = G[hue] || hue, f = o.flow || "in", c = o.c || [100, 100], a = o.r || [0, 100], key = [hue, f, c, a].join();
    if (!this.gr[key]) { const id = this.gr[key] = this.id(), st = f === "in" ? g : [g[2], g[1], g[0]], t = x => r2(Math.max(0, Math.min(1, x))), R = a[1];
      this.defs += `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r1(R)}"><stop offset="${t(a[0] / R)}" stop-color="${st[0]}"/><stop offset="${t((a[0] / R + 1) / 2)}" stop-color="${st[1]}"/><stop offset="1" stop-color="${st[2]}"/></radialGradient>`; }
    return `url(#${this.gr[key]})`; }
  /* one glazed cell. h > 0 stands up, h < 0 is sunk. line = width of the raised line round it */
  cell(sh, hue, o = {}) { if (!sh || !sh.length || off(sh)) return ""; const id = this.id(), c = this.id(), h = o.h === undefined ? .9 : o.h, ln = o.line === undefined ? 1.6 : o.line, g = G[hue] || hue, k = Math.abs(h), sg = h > 0 ? 1 : -1, u = a => `<use href="#${id}" ${a}/>`, tr = m => `transform="translate(${r1(m)} ${r1(m)})"`;
    this.defs += `<path id="${id}" d="${d(sh)}"${sh.length > 1 ? ' fill-rule="evenodd" clip-rule="evenodd"' : ""}/>`;
    let s = u(`fill="${this.grad(hue, o)}"`);
    if (k) { this.defs += `<clipPath id="${c}"><use href="#${id}"/></clipPath>`; const sh2 = o.shine === undefined ? 1 : o.shine, N = FINE ? (k > 1.2 ? 8 : k > .75 ? 6 : 3) : (k > .75 ? 3 : k > .45 ? 2 : 1), M = FINE ? N : (k > .75 ? 2 : 1); let q, i, m;
      s += `<g clip-path="url(#${c})" fill="none"><g stroke="${g[0]}" opacity=".95">`;
      for (i = 0; i < N; i++) { q = N === 1 ? .55 : (i + .5) / N; s += u(`stroke-width="${r1(12 * k * (1 - q) + 1)}" opacity="${r2(.62 / N)}"`); }   /* glaze pools against the line */
      for (i = 0; i < M; i++) { q = 1 - i / M * .9; if (M === 1) q = .6; m = -sg * 3.4 * q * k; s += u(`${tr(m)} stroke-width="${r1(6.4 * q * k + ln)}" opacity="${r2(.24 / M)}"`); }
      s += `</g><g stroke="#fff8e6">`;
      for (i = 0; i < M; i++) { q = 1 - i / M * .9; if (M === 1) q = .6; m = sg * 2.6 * q * k; s += u(`${tr(m)} stroke-width="${r1(4.6 * q * k + ln)}" opacity="${r2(.2 / M * sh2)}"`); }
      s += "</g></g>"; }
    if (ln) s += u(`${tr(.6)} fill="none" stroke="#1a0a0c" stroke-width="${ln}" opacity=".24"`) + u(`fill="none" stroke="${o.lc || "#EADDBD"}" stroke-width="${ln}" stroke-linejoin="round"`) + (ln > 1.2 ? u(`${tr(-.3)} fill="none" stroke="#fffdf4" stroke-width="${r2(ln * .36)}" stroke-linejoin="round" opacity=".75"`) : "");
    this.b += s; return id; }
  ground(hue, o = {}) { this.b += `<path d="M0 0H200V200H0z" fill="${this.grad(hue, Object.assign({ r: [30, 150] }, o))}"/>`; }
  /* a flat raised or engraved line */
  ln(sh, col, w = 1.2, op = 1, cap) { this.b += `<path d="${d(sh)}" fill="none" stroke="${(G[col] || [0, col])[1]}" stroke-width="${w}" stroke-linejoin="round"${cap ? ' stroke-linecap="round"' : ""}${op < 1 ? ` opacity="${op}"` : ""}/>`; }
  fill(sh, col, op = 1) { this.b += `<path d="${d(sh)}" fill="${(G[col] || [0, col])[1]}"${op < 1 ? ` opacity="${op}"` : ""}/>`; }
  /* a ribbon in one of the glazes with a pale line on both sides, for weaving */
  band(sh, w, hue, o = {}) { const g = G[hue] || hue, P = (c, k, s2) => `<path d="${d(s2 || sh)}" fill="none" stroke="${c}" stroke-width="${r1(k)}" stroke-linejoin="round"${o.cap ? ' stroke-linecap="round"' : ""}/>`;
    this.b += P(o.lc || "#F3E8CC", w + (o.line || 2)) + P(g[0], w) + P(g[1], w * .74) + (o.flat ? "" : P(g[2], w * .26)); }
  pearl(x, y, r, hue = "gold") { const g = G[hue], k = "p" + hue; if (!this.gr[k]) { const i = this.gr[k] = this.id(); this.defs += `<radialGradient id="${i}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fffbea"/><stop offset=".25" stop-color="${g[2]}"/><stop offset=".65" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[0]}"/></radialGradient>`; }
    this.b += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="url(#${this.gr[k]})" stroke="${g[0]}" stroke-width=".5"/>`; }
  /* the light sits inside each shape now, so nothing glows behind a sign */
  glow() {}
  /* what is drawn inside f shows only inside the shape */
  inside(sh, f) { const i = this.id(); this.defs += `<clipPath id="${i}"><path d="${d(sh)}"${sh.length > 1 ? ' clip-rule="evenodd"' : ""}/></clipPath>`; this.b += `<g clip-path="url(#${i})">`; f(); this.b += "</g>"; }
  /* the finished tile: light over the whole glaze and a soft edge */
  /* bare: a drawing without the tile under it */
  art(bare) { if (bare) return `<g transform="translate(-100 -100)"><defs>${this.defs}</defs>${this.b}</g>`; const s = this.n + "S"; this.defs += `<linearGradient id="${s}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset=".42" stop-color="#fff" stop-opacity=".02"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#12040a" stop-opacity=".07"/></linearGradient>`;
    return `<g transform="translate(-100 -100)"><defs>${this.defs}</defs>${this.b}<path d="M0 0H200V200H0z" fill="url(#${s})"/><path d="M0 200V0H200" fill="none" stroke="#fff" stroke-width="2.4" opacity=".3"/><path d="M200 0V200H0" fill="none" stroke="#12040a" stroke-width="2.4" opacity=".3"/></g>`; }
}
const API = { D, line, poly, path, circle, oval, arcSeg, pt, sector, ring, arcs, lineArc, foil, leaf, drop, petal, lobe, heart, flame, T, mv, rot, at, flip, mirror, sc, d, smooth, spline, blade, curlPts, times, corners, star, ngon, rect, arch, dome, G, Tile, r1, fine: v => { FINE = v; } };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.GLAZE = API;
})(typeof self !== "undefined" ? self : this);
