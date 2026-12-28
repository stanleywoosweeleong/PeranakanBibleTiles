/* The value tiles added on 28 Dec 2026, and the tile of the Trinity. The first eight are in tiles.js.
   Each one repeats a sign round a centre, inside the plain band that all value tiles share, so it is never taken for a numeral or a book.
   A motif is drawn pointing up and turned round the centre. */
var VALUEART = (function (root) {
"use strict";
const K = (root.BOOKART || require("./books.js")).kit, { C, f, el, circ, line, ring, fan, at, both, pt, rd, pool, ball, leaf, bloom, rose, lotus, hub6, hub12, drop, star, heart, cloud, heart8, curl } = K;
const P = line(C.pale, 1.8), p1 = line(C.pale, 1.3), GR = "url(#vt-green)", GO = "url(#vt-gold)", RE = "url(#vt-red)", RO = "url(#vt-rose)", TE = "url(#vt-teal)", NA = "url(#vt-navy)", MA = "url(#vt-maroon)", WH = "url(#vt-white)", OR = "url(#vt-orange)", BROWN = "#8A5A2B";
const A = b => ring(4, b), D = b => ring(4, b, 45), sc = (s, b) => `<g transform="scale(${s})">${b}</g>`;
const DEFS = pool("v-sky", "#7FCBD8", "#1E6FA0") + pool("v-dawn", "#F7B79A", "#B8476A") + pool("v-scarlet", "#D23A44", "#8E1429") + pool("v-mint", "#DCEBD9", "#8DB79A") + pool("v-plum", "#8A6BB0", "#3E2A66") + pool("v-soil", "#A8713C", "#5E3212", 34) + pool("v-rock", "#4E8F86", "#1F4A5C") + ball("v-stone", "#FFFDF5", "#A79C86") + ball("v-pine", "#F9DE7A", "#D98A1E") + ball("v-loaf", "#F3C77F", "#B06A24") + ball("v-hen", "#D9683E", "#8E2A1C");
const frame = (band, inner, edge, body) => `<path d="M-100 -100H100V100H-100Z" fill="${band}"/>` + el("M-91 -91H91V91H-91Z", inner, line(edge, 2.4)) + body;
/* corner figures */
const tri = (c, fl) => A(at(-91, -91, el("M0 0H42L0 42Z", c) + at(13.5, 13.5, fl)));
const quart = (c, c2, r = 34) => A(at(-91, -91, el(`M0 0H${r}A${r} ${r} 0 0 1 0 ${r}Z`, c) + el(`M0 0H${r * .5}A${r * .5} ${r * .5} 0 0 1 0 ${r * .5}Z`, c2)));
const spray = (c, l = 38, w = 8) => A(at(-91, -91, fan(3, el(pt(3, l, w), c), 135, 32)));
const mini = (n, r, c, m = C.gold) => bloom(n, r, c, m);

const V = {
  patience: () => { /* the seed in good ground, growing slowly: Luke 8:15 */
    const shoot = el("M0 -22V-62", "none", line(C.forest, 4)) + both(at(0, -40, el(pt(0, 31, 9), GR, p1), 58)) + el("M0 -56C-13 -60 -12 -76 0 -88C12 -76 13 -60 0 -56Z", RO, P) + el("M0 -56C-8 -58 -9 -66 -6 -72L0 -64L6 -72C9 -66 8 -58 0 -56Z", GR, p1);
    return frame(BROWN, "url(#e-honey)", C.pale, tri(C.forest, mini(4, 11, C.gold, C.forest)) + D(at(0, -62, drop(30), 180, 1)) + A(shoot) + circ(0, 0, 32, "url(#v-soil)", P) + A(at(0, -5, el("M0 -17C8 -13 8 -4 0 0C-8 -4 -8 -13 0 -17Z", "url(#e-amber)", p1) + el("M0 -17V-27", "none", line("#CFE3CF", 2.4))))); },
  kindness: () => { /* a cup of cold water: Matthew 10:42 */
    const cup = el("M-22 -64H22C22 -44 15 -34 6 -32H-6C-15 -34 -22 -44 -22 -64Z", WH, line(C.navy, 2)) + el("M-9 -32H9L11 -26H-11Z", NA, line(C.pale, 1.2)) + el("M22 -60C36 -62 36 -42 17 -43", "none", line(C.navy, 4)) + el("M-22 -64C-22 -72 22 -72 22 -64C22 -57 -22 -57 -22 -64Z", TE, line(C.navy, 2)) + el("M-14 -65C-8 -68 -3 -62 3 -65C8 -67 11 -66 14 -64", "none", line("#E4F6F4", 1.8)) + at(-1, -47, mini(5, 8.5, C.red));
    return frame(C.navy, "url(#e-pink)", C.pale, tri(TE, mini(4, 11, C.pale, C.navy)) + D(leaf(18, 50, 7) + both(at(0, -34, el(pt(0, 22, 5.5), GR, p1), 60)) + at(0, -58, mini(5, 9.5, C.pale, C.red))) + A(cup) + sc(.8, lotus(RE, GO))); },
  goodness: () => { /* honey: taste and see that the LORD is good, Psalm 34:8 */
    const hx = r => { let d = ""; for (let i = 0; i < 6; i++) d += (i ? "L" : "M") + f(r * Math.sin(i * Math.PI / 3)) + " " + f(-r * Math.cos(i * Math.PI / 3)); return d + "Z"; };
    const cell = (x, y, c) => at(x, y, el(hx(17.5), c, line(C.pale, 2.4)) + el(hx(10.5), "none", line("#FBE9B0", 1.4)));
    const w = 30.3, h = 26.2, AM = "url(#e-amber)", OC = "#C77F1C"; let comb = "";
    [[-1, 0, AM], [1, 0, AM], [-.5, -1, OC], [.5, -1, AM], [-.5, 1, AM], [.5, 1, OC]].forEach(q => comb += cell(q[0] * w, q[1] * h, q[2]));
    comb += [[0, -2, AM], [0, 2, AM]].map(q => cell(q[0] * w, q[1] * h, q[2])).join("") + [[-1.5, -1, OC], [1.5, 1, OC], [1.5, -1, AM], [-1.5, 1, AM]].map(q => cell(q[0] * w, q[1] * h, q[2])).join("");
    const bee = both(el("M2 -4C10 -20 26 -18 24 -7C22 1 9 2 2 0Z", "#E3F1F0", line(C.navy, 1.4))) + el("M0 -9C8 -9 9 4 6 11C4 16 2 18 0 21C-2 18 -4 16 -6 11C-9 4 -8 -9 0 -9Z", C.gold, line(C.navy, 1.6)) + el("M-7 0H7M-7 6H7M-5 12H5", "none", line(C.navy, 2.8)) + circ(0, -11, 5, C.navy);
    return frame(C.ochre, C.cream, C.maroon, spray(GR, 40, 9) + comb + at(0, 0, el(hx(17.5), C.maroon, line(C.pale, 2.4)) + mini(6, 12, C.gold, C.maroon)) + at(-67, 0, bee, -90, .92) + at(67, 0, bee, 90, .92) + [-1, 1].map(s => both(at(28, s * 73, mini(5, 9, RE)))).join("")); },
  faithful: () => { /* the rainbow of the promise: Genesis 9:16 */
    const cols = ["#C22F3B", "#E8823C", C.gold, "#4E9A6C", "#2F8C97", "#4B4FA3"], y = -40;
    const bow = [40, 34.5, 29, 23.5, 18, 12.5].map((r, i) => el(`M${-r} ${y}A${r} ${r} 0 0 1 ${r} ${y}`, "none", `stroke="${cols[i]}" stroke-width="5.8"`)).join("") + el(`M-43 ${y}A43 43 0 0 1 43 ${y}`, "none", line(C.pale, 1.8)) + el(`M-9.5 ${y}A9.5 9.5 0 0 1 9.5 ${y}`, "none", line(C.pale, 1.8));
    return frame(C.navy, "url(#e-peri)", C.gold, A(bow) + D(at(0, -56, cloud(WH, C.pale), 0, 1.12)) + A(at(-91, -91, circ(15, 15, 6, C.gold))) + circ(0, 0, 25, C.cream, P) + ring(12, el(pt(10, 23, 3.2), GO)) + circ(0, 0, 10, C.gold, line(C.ochre, 1.4)) + circ(0, 0, 4, C.maroon)); },
  gentle: () => { /* lambs, gently led: Isaiah 40:11 */
    const wool = [[-17, -56], [-15, -66], [-5, -71], [6, -70], [14, -64], [15, -54], [7, -49], [-4, -48], [-13, -50]];
    const lamb = [[-12], [-5], [6], [12]].map(q => el(`M${q[0]} -50V-37`, "none", line("#5B463A", 4))).join("") + wool.map(q => circ(q[0], q[1], 8.6, C.pale, line("#B9AE97", 1.6))).join("") + el("M-17 -57L-15 -66L-5 -70L6 -70L14 -64L15 -54L7 -49L-13 -49Z", C.pale) + el("M-9 -60C-6 -64 -2 -62 -3 -58M2 -63C5 -66 9 -64 8 -60M0 -54C3 -57 7 -55 6 -52", "none", line("#CBBFA6", 1.6)) + circ(-25, -57, 4.5, C.pale, line("#B9AE97", 1.4)) +
      el("M15 -72C22 -77 32 -73 34 -66C35 -60 31 -56 26 -58C20 -59 14 -63 15 -72Z", "#6B5446", line(C.pale, 1.4)) + el("M17 -70C12 -72 8 -69 8 -65C13 -64 17 -66 19 -69Z", "#5B463A", line(C.pale, 1)) + circ(25, -67.5, 1.7, C.pale) + circ(16, -74, 5, C.pale, line("#B9AE97", 1.2));
    return frame(C.forest, "url(#v-mint)", C.pale, tri(C.forest, mini(5, 11, RO, C.gold)) + circ(0, 0, 38, "#4E8A6C", P) + ring(24, el(pt(33, 43, 2.4), "#4E8A6C")) + A(lamb) + D(at(0, -56, mini(5, 9.5, C.rose, C.gold)) + el("M0 -36V-47", "none", line(C.forest, 2.2))) + ring(8, at(0, -27, mini(5, 5.2, C.pale, C.gold))) + sc(.82, lotus(GO, RE))); },
  control: () => { /* the bridle: James 3:2 */
    const head = el("M-20 -24C-26 -42 -22 -66 -8 -77L-7 -89L1 -79C8 -78 13 -73 17 -66L31 -51C34 -47 32 -41 27 -40C22 -39 18 -42 14 -46C9 -47 6 -46 4 -43C5 -36 10 -30 16 -24Z", "url(#e-horn)", P) + el("M-7 -88C-16 -82 -28 -66 -28 -50C-29 -40 -27 -31 -22 -24L-14 -28C-19 -38 -18 -62 -4 -76Z", "#3E2010", line(C.pale, 1.3)) + el("M-24 -46L-17 -44M-23 -58L-15 -54M-17 -69L-10 -64M-23 -35L-17 -34", "none", line("#8A5A2B", 1.6));
    const bridle = el("M-4 -77L8 -45M21 -62L15 -46M17 -48C8 -38 -6 -32 -17 -31M5 -58L19 -64", "none", line(C.gold, 3)) + circ(17, -48, 3.6, C.red, p1) + circ(6, -57, 2.6, C.red, line(C.pale, 1)) + circ(9, -69, 2, C.pale) + circ(28, -45.5, 1.4, C.pale);
    return frame(C.wine, "url(#e-sage)", C.gold, quart(C.maroon, C.gold) + D(leaf(26, 66, 8) + at(0, -68, mini(5, 9, RE))) + A(at(-2, -3, head + bridle, 0, .95)) + circ(0, 0, 25, C.maroon, line(C.gold, 2)) + sc(.8, heart8(GO, C.maroon, C.gold))); },
  grace: () => { /* the fountain that anyone may drink from freely: Revelation 21:6 */
    const W = "#D8F0F0", jet = both(el("M0 -46C1 -72 11 -88 22 -84C32 -80 33 -64 32 -52", "none", line(W, 3.6)) + el("M0 -46C1 -62 7 -72 13 -70C19 -67 20 -58 19 -48", "none", line("#8FD0D0", 3.2)) + circ(32, -46, 2.4, W) + circ(19, -42.5, 2, "#8FD0D0")) + el("M0 -46V-80", "none", line(C.pale, 3.6)) + circ(0, -86, 3, C.pale);
    const bowl = el("M-24 -44H24C22 -33 12 -30 5 -29L7 -20H-7L-5 -29C-12 -30 -22 -33 -24 -44Z", GO, P) + el("M-26 -47H26V-42H-26Z", C.gold, p1);
    return frame(C.rose, "url(#v-plum)", C.gold, tri(C.rose, mini(4, 11, C.pale, C.maroon)) + A(jet + bowl) + D(leaf(24, 48, 6, TE) + at(0, -57, mini(5, 10, RO))) + circ(0, 0, 23, "url(#e-sea)", line(C.gold, 2.4)) + circ(0, 0, 16, "none", line(W, 1.3)) + sc(.55, lotus(WH, RO))); },
  mercy: () => { /* his mercies are new every morning: Lamentations 3:22-23 */
    const s = at(0, -33, fan(7, el(pt(35, 58, 4.6), C.gold, line(C.pale, 1.4)), 0, 27) + el("M-31 0A31 31 0 0 1 31 0Z", GO, P) + el("M-21 0A21 21 0 0 1 21 0", "none", line(C.ochre, 2)) + el("M-11 0A11 11 0 0 1 11 0Z", OR));
    return frame(C.orange, "url(#v-dawn)", C.pale, tri(C.orange, mini(4, 11, C.gold, C.maroon)) + A(s) + circ(0, 0, 39, GR, P) + ring(12, el("M-9 -34C-5 -40 5 -40 9 -34", "none", line("#A9CDB2", 1.8))) + ring(8, leaf(17, 32, 4.5, "#7FB394"), 22.5) + sc(.84, heart8(RO, C.gold, C.maroon))); },
  forgive: () => { /* scarlet made white as snow: Isaiah 1:18 */
    const arm = (L, w) => el(`M0 0V${-L}` + [.42, .62, .82].map((q, i) => { const y = -L * q, b = L * [.3, .27, .17][i]; return `M0 ${f(y)}L${f(b * .82)} ${f(y - b * .58)}M0 ${f(y)}L${f(-b * .82)} ${f(y - b * .58)}`; }).join(""), "none", line(C.pale, w));
    const small = ring(6, arm(15, 2.2)) + circ(0, 0, 2.2, C.gold);
    return frame(C.wine, "url(#v-scarlet)", C.pale, ring(6, arm(82, 5)) + ring(6, el("M0 -22L10 -34L0 -46L-10 -34Z", "url(#v-scarlet)", line(C.pale, 3)) + el(pt(27, 41, 3.6), RO), 0) + ring(6, el(pt(12, 34, 5), RO, p1), 30) + ring(6, circ(0, -58, 3, C.gold), 30) + circ(0, 0, 13, C.pale) + sc(.5, heart8(RE, C.gold, C.maroon)) + D(at(0, -106, small))); },
  truth: () => { /* the truth shall make you free: John 8:32. Swallows fly out through an open ring */
    const bird = both(el("M1 -2L15 27L4 14L0 8Z", NA, p1) + el("M2 -14C14 -22 32 -20 44 1C32 -6 18 -5 4 3Z", NA, P) + el("M12 -13C22 -14 30 -10 36 -4", "none", line(C.peri, 1.6))) + el("M0 -30C6 -28 8 -18 6.5 -6C5.5 2 3 8 0 12C-3 8 -5.5 2 -6.5 -6C-8 -18 -6 -28 0 -30Z", NA, P) + el("M0 -14C3.5 -10 3.5 0 0 6C-3.5 0 -3.5 -10 0 -14Z", WH) + el("M-4.5 -21C-2 -17 2 -17 4.5 -21C3 -27 -3 -27 -4.5 -21Z", C.red) + el("M-2 -29.5L0 -36L2 -29.5Z", C.orange);
    return frame(C.navy, "url(#e-sand)", C.pale, tri(C.navy, mini(4, 11, C.aqua, C.gold)) + circ(0, 0, 55, "none", line(C.ochre, 3.4) + ' stroke-dasharray="1 7"') + A(at(0, -55, bird, 72, .86)) + ring(8, leaf(14, 30, 5), 22.5) + sc(.8, hub12(MA, C.gold))); },
  holy: () => { /* white lilies, long a church sign of purity; 1 Peter 1:16 */
    const lily = el("M0 -22V-46", "none", line("#9CC3A6", 3)) + both(el("M0 -38C6 -48 9 -58 16 -66C22 -73 31 -74 33 -66C27 -67 23 -62 20 -54C16 -44 9 -38 0 -36Z", WH, line("#A9BC9C", 1.6))) + el("M0 -34C-12 -42 -13 -62 0 -84C13 -62 12 -42 0 -34Z", WH, line("#A9BC9C", 1.6)) + el("M0 -42V-72", "none", line("#D6D9B4", 1.8)) + both(el("M2 -60C5 -68 7 -74 11 -78", "none", line(C.ochre, 1.6)) + at(11.5, -79, el("M-1.6 -4C2 -4 3 3 0 4C-3 3 -3 -3 -1.6 -4Z", C.orange), 30));
    return frame(C.gold, "url(#e-crown2)", C.pale, A(at(-91, -91, circ(16, 16, 6.5, C.gold))) + D(leaf(18, 78, 9.5, "#7FB394") + both(at(0, -34, el(pt(0, 30, 5.5), "#7FB394", p1), 42))) + A(lily) + sc(.86, heart8(GO, C.maroon, C.gold))); },
  justice: () => { /* righteousness as a mighty stream: Amos 5:24 */
    const edge = "C12 -26 6 -34 13 -40C22 -47 13 -55 20 -61C29 -68 21 -76 29 -82C33 -86 32 -90 32 -96";
    const mir = edge.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => -x + " " + y);
    const st = el("M10 -18" + edge + "H0V-18Z", "url(#v-sky)") + el("M-10 -18" + mir + "H0V-18Z", "url(#v-sky)") + el("M10 -18" + edge + "M-10 -18" + mir, "none", line(C.pale, 3)) +
      [[-36, 8], [-50, 11], [-65, 15], [-81, 19]].map(([y, w]) => el(`M${-w} ${y}C${-w * .6} ${y - 8} ${-w * .3} ${y - 8} 0 ${y}C${w * .3} ${y - 8} ${w * .6} ${y - 8} ${w} ${y}`, "none", line(C.pale, 2.6))).join("");
    return frame(C.teal, "url(#v-mint)", C.pale, `<g clip-path="url(#v-in)">${A(st)}</g>` + D(leaf(26, 62, 8) + both(at(0, -40, el(pt(0, 26, 6), GR, p1), 48)) + at(0, -74, mini(6, 15, GO, C.maroon))) + circ(0, 0, 27, C.navy, line(C.pale, 3)) + heart8(GO, C.maroon, C.gold)); },
  humble: () => { /* flowers that bow their heads; 1 Peter 5:6 */
    const bell = (c, s) => sc(s, el("M0 -2C7 -2 10 5 10 13C10 17 13 19 15 23C10 24 8 21 5 25C3 22 -3 22 -5 25C-8 21 -10 24 -15 23C-13 19 -10 17 -10 13C-10 5 -7 -2 0 -2Z", c, line(C.pale, 1.6)) + el("M-4 5V15M4 5V15", "none", line("#C9B8E4", 1.6)) + circ(0, 26, 2.6, C.gold));
    const m = both(el("M0 -20C0 -52 4 -80 20 -80C30 -80 32 -72 31 -64", "none", line(C.forest, 3)) + at(31, -64, bell("url(#v-plum)", 1))) + el("M0 -20V-60", "none", line(C.forest, 3)) + at(0, -54, mini(5, 8.5, GO, C.maroon));
    return frame("#5B4A8A", C.cream, C.gold, spray(GR, 36, 8) + D(leaf(18, 46, 8)) + A(m) + sc(.86, heart8(GO, C.maroon, C.gold))); },
  service: () => { /* the basin and the towel: John 13:14 */
    const towel = el("M-19 -36C-17 -50 -21 -64 -19 -80H19C21 -64 17 -50 19 -36Z", WH, P) + el("M-19 -72H19M-19.5 -67H19.500M-18.5 -49H18.5", "none", line(C.red, 3)) + el("M-7 -80C-8 -66 -5 -52 -7 -38M7 -80C6 -66 9 -52 7 -38", "none", line("#D9CDB4", 1.6)) + [-16, -9.5, -3, 3, 9.5, 16].map(x => el(`M${x} -81V-87`, "none", line(C.pale, 2.2))).join("");
    return frame(C.aqua, "url(#e-brick)", C.pale, tri(C.navy, mini(4, 11, C.aqua, C.gold)) + D(leaf(38, 76, 7, TE) + both(at(0, -50, el(pt(0, 22, 5.5), TE, p1), 58)) + at(0, -56, mini(5, 9.5, GO, C.maroon))) + A(towel) + circ(0, 0, 39, GO, line(C.ochre, 1.6)) + ring(24, circ(0, -35, 1.7, C.maroon)) + circ(0, 0, 31, "url(#e-sea)", P) + ring(8, el("M-8 -22C-4 -26 4 -26 8 -22", "none", line("#E4F6F4", 1.8))) + sc(.72, lotus(WH, RO))); },
  sacrifice: () => { /* the crown of thorns: Ephesians 5:2 */
    const wind = (ph, c, w) => { let d = ""; for (let i = 0; i <= 120; i++) { const t = i * Math.PI / 60, r = 57 + 6.5 * Math.sin(8 * t + ph); d += (i ? "L" : "M") + f(r * Math.sin(t)) + " " + f(-r * Math.cos(t)); } return el(d + "Z", "none", line(C.pale, w + 3)) + el(d + "Z", "none", line(c, w)); };
    const th = (r, a, s) => `<g transform="rotate(${a})">${at(0, -r, el("M-4.5 2C-2 -4 -1 -10 4 -17C4 -9 5 -3 5 2Z", "#5E3212", line(C.pale, 1)), s < 0 ? 180 : 0)}</g>`;
    let t = ""; for (let i = 0; i < 16; i++) { t += th(62, i * 22.5 + 6, 1); t += th(51, i * 22.5 + 16, -1); }
    return frame(C.red, "url(#e-creamg)", C.maroon, quart(MA, C.gold, 30) + t + wind(0, "#8A5A2B", 5.5) + wind(2.1, "#6B3F1A", 5) + wind(4.2, "#A8713C", 4.5) + ring(4, at(0, -57, rose(13)), 45) + ring(8, el(pt(22, 38, 5), GR, p1), 22.5) + ring(8, el(rd(5, 29, 8.5), RE, P)) + ring(8, el(rd(4, 20, 6), RO, p1), 22.5) + circ(0, 0, 8, C.gold, P)); },
  obey: () => { /* Noah built the ark as God commanded: Genesis 6:22 */
    const ark = el("M-17 -58V-69H17V-58Z", "url(#v-loaf)", P) + el("M-22 -69L-12 -81H12L22 -69Z", RE, P) + el("M-10.5 -66H-4.500V-60.500H-10.500ZM4.5 -66H10.500V-60.500H4.500Z", C.wine) + el("M-36 -61C-30 -57 -20 -57 0 -57C20 -57 30 -57 36 -61C35 -46 27 -36 18 -34H-18C-27 -36 -35 -46 -36 -61Z", "url(#e-horn)", P) + el("M-32 -50C-18 -47 18 -47 32 -50M-26 -42C-14 -40 14 -40 26 -42", "none", line("#F0C48A", 1.6));
    const sea = r => { let d = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, b = a + Math.PI / 8, m = a + Math.PI / 16; d += (i ? "" : `M${f(r * Math.sin(a))} ${f(-r * Math.cos(a))}`) + `Q${f((r + 9) * Math.sin(m))} ${f(-(r + 9) * Math.cos(m))} ${f(r * Math.sin(b))} ${f(-r * Math.cos(b))}`; } return d + "Z"; };
    return frame(C.gold, "url(#e-turq)", C.navy, tri(C.navy, star(8, 11, 5, C.gold, "")) + D(at(0, -62, drop(17))) + A(at(0, -3, ark)) + el(sea(36), "#2F8C97", P) + `<g transform="rotate(11.25)">${el(sea(28), "#27336A", P)}</g>` + el(sea(18), "#2F8C97", P) + sc(.5, heart8(GO, C.maroon, C.gold))); },
  courage: () => { /* David's sling and five smooth stones: 1 Samuel 17:40 */
    const st = s => sc(s, el("M-10 1C-11 -7 -4 -10 2 -9.500C10 -9 11 -2 10 3C8 9 -5 10 -8 7C-10 5 -10 3 -10 1Z", "url(#v-stone)", line(C.pale, 1.4)));
    const sl = both(el("M2 -18C20 -30 30 -44 24 -62", "none", line(C.ochre, 5.4)) + el("M2 -18C20 -30 30 -44 24 -62", "none", line(C.gold, 3) + ' stroke-dasharray="4 3.5"')) + at(0, -73, st(1.25)) + el("M-28 -68C-20 -44 20 -44 28 -68C16 -58 -16 -58 -28 -68Z", "#A8622C", P) + el("M-20 -60C-10 -51 10 -51 20 -60", "none", line("#F0C48A", 1.6));
    return frame(BROWN, "url(#e-mar)", C.gold, quart(C.gold, C.maroon, 30) + D(leaf(22, 60, 8) + both(at(0, -40, el(pt(0, 22, 5), GR, p1), 55)) + at(0, -66, mini(5, 10, RO))) + A(sl) + circ(0, 0, 25, C.wine, line(C.gold, 2.2)) + st(1.7)); },
  wisdom: () => { /* more precious than rubies: Proverbs 3:15 */
    const gem = s => sc(s, el("M-13 -24H13L24 -13V13L13 24H-13L-24 13V-13Z", "#8E1429", line(C.gold, 4)) + el("M-13 -24H13L8 -13H-8Z", "#F08B86") + el("M-24 -13L-13 -24L-8 -13L-13 -8Z", "#D9466A") + el("M24 -13L13 -24L8 -13L13 -8Z", "#D23A44") + el("M-8 -13H8L13 -8V8L8 13H-8L-13 8V-8Z", "#C22F3B", line("#F6B7B0", 1.2)) + el("M-24 13V-13L-13 -8V8Z", "#B3213A") + el("M-13 24H13L8 13H-8Z", "#6B0F22") + el("M-8 -9H3L-9 3Z", "#F6B7B0"));
    const set = at(0, -58, ring(8, circ(0, -28, 3.2, "url(#e-pearl)"), 22.5) + gem(.86));
    return frame(C.gold, "url(#e-cobalt)", C.pale, D(el("M0 -20C-10 -34 -10 -48 0 -60C10 -48 10 -34 0 -20Z", GO, line(C.ochre, 1.2)) + both(el("M2 -44C16 -46 24 -58 18 -68C13 -74 6 -68 10 -63", "none", line(C.gold, 3.2))) + circ(0, -74, 6, "url(#e-emer)", p1)) + A(set) + sc(.78, gem(.8)) + ring(12, circ(0, -26, 2.3, "url(#e-pearl)"))); },
  prayer: () => { /* the windows opened to pray, as on a Peranakan shophouse: Daniel 6:10 */
    const lou = "#2F8C97", sh = el("M15 -36L31 -32V-70L15 -74Z", lou, P) + [-67, -61.5, -56, -50.5, -45, -39.5].map(y => el(`M18 ${y - 1}L28.5 ${y + 1.6}`, "none", line("#CFEDEB", 1.7))).join("");
    const win = both(sh) + el("M-15 -34V-72A15 15 0 0 1 15 -72V-34Z", GO, line(C.pale, 3)) + el("M0 -46L4 -58L12 -72M0 -46L-4 -58L-12 -72M0 -46V-80M0 -46L10 -56M0 -46L-10 -56", "none", line("#FFF6D6", 1.8)) + el("M-19 -34H19V-28H-19Z", RO, P) + el("M-19 -73A19 19 0 0 1 19 -73", "none", line(RO.replace(/.*/, C.rose), 3.4));
    return frame(C.peri, "url(#e-dusk)", C.gold, A(at(-74, -74, star(8, 11, 4.5, C.gold, ""))) + D(at(0, -62, star(4, 13, 3.6, C.gold, "")) + at(0, -40, star(4, 6, 2, C.pale, ""))) + A(at(0, -2, win, 0, .95)) + circ(0, 0, 21, C.maroon, line(C.gold, 2)) + sc(.76, heart8(RO, C.gold, C.maroon))); },
  worship: () => { /* palm branches before the Lamb: Revelation 7:9 */
    let fr = ""; for (let i = 0; i < 9; i++) { const y = -28 - i * 5.6, L = [15, 21, 25, 27, 27, 25, 22, 18, 13][i]; fr += both(at(0, y, el(pt(0, L, 3.7), i % 2 ? "#5E9478" : C.forest, line(C.pale, 1)), 56 - i * 3.5)); }
    const palm = fr + at(0, -73, el(pt(0, 14, 3.7), C.forest, line(C.pale, 1))) + el("M0 -14V-76", "none", line("#CFE0A8", 2.2));
    return frame(C.maroon, "url(#e-sand)", C.pale, A(palm) + D(sc(.98, palm)) + ring(8, at(0, -84, circ(0, 0, 4, C.red, p1)), 22.5) + circ(0, 0, 20, C.maroon, P) + sc(.7, heart8(GO, C.red, C.gold))); },
  thanks: () => { /* the first of the harvest, given back with thanks: Deuteronomy 26:10 */
    let sk = ""; for (let i = -3; i <= 3; i++) sk += `M${i * 9 - 16} -32L${i * 9 + 16} -64M${i * 9 + 16} -32L${i * 9 - 16} -64`;
    const body = "M0 -28C15 -28 18 -38 17 -48C16 -60 10 -66 0 -66C-10 -66 -16 -60 -17 -48C-18 -38 -15 -28 0 -28Z";
    const pine = el("M0 -62C-6 -70 -14 -74 -19 -72C-14 -80 -7 -78 -4 -75C-6 -82 -3 -88 0 -91C3 -88 6 -82 4 -75C7 -78 14 -80 19 -72C14 -74 6 -70 0 -62Z", GR, p1) + el(body, "url(#v-pine)", P) + `<g clip-path="url(#v-pc)">${el(sk, "none", line("#A8641A", 1.5))}</g>` + el(body, "none", P);
    return frame(C.orange, C.cream, C.maroon, spray(GR, 38, 8.5) + D(leaf(18, 58, 9) + both(at(0, -34, el(pt(0, 26, 6), GR, p1), 50)) + at(0, -60, mini(5, 12, RE))) + A(pine) + sc(.96, heart8(RE, C.gold, C.maroon))); },
  caring: () => { /* the hen and her chicks: Matthew 23:37 */
    const hen = el("M-22 -58C-30 -62 -36 -72 -33 -80C-28 -78 -27 -76 -26 -73C-26 -80 -22 -83 -18 -84C-17 -77 -14 -70 -8 -66C-2 -63 4 -66 6 -72C8 -80 14 -85 21 -82C26 -80 27 -75 26 -71C25 -60 24 -46 12 -40H-10C-18 -42 -23 -50 -22 -58Z", "url(#v-hen)", P) + el("M11 -83C9 -90 14 -91 15 -87C17 -92 22 -90 21 -86C25 -88 27 -84 24 -81Z", C.red, line(C.pale, 1.1)) + el("M26 -76L34 -73L26 -70Z", C.gold, line(C.pale, 1)) + el("M24 -69C28 -68 28 -62 25 -62C22 -62 22 -67 24 -69Z", C.red) + circ(20, -76, 1.9, C.pale) + el("M-15 -58C-10 -64 4 -62 10 -56C6 -46 -8 -44 -15 -58Z", "#F0B45A", line(C.pale, 1.4)) + el("M-9 -56C-4 -52 0 -52 5 -54M-5 -51C-2 -49 1 -49 3 -50", "none", line("#8E2A1C", 1.6));
    const chick = both("") + circ(0, 0, 6.5, C.gold, line(C.ochre, 1.2)) + circ(5, -7, 4.6, C.gold, line(C.ochre, 1.2)) + el("M9 -8L13 -6.500L9 -5Z", C.orange) + circ(6, -8, 1.1, C.ink || "#3A1420") + el("M-4 -1C-1 3 3 2 4 -1", "none", line(C.ochre, 1.3));
    return frame(C.red, "url(#e-turq)", C.pale, tri(C.maroon, mini(5, 11, C.gold, C.red)) + circ(0, 0, 37, "#5E9478", P) + ring(20, el(pt(31, 42, 2.6), "#5E9478"), 9) + A(at(0, 2, hen)) + D(at(-3, -46, chick, 0, 1.15)) + ring(8, at(0, -27, mini(5, 5, C.pale, C.gold))) + sc(.8, lotus(RE, GO))); },
  giving: () => { /* the boy's five loaves and two fishes: John 6:9 */
    const loaf = (x, y, r) => at(x, y, el("M-12 5C-14 -4 -7 -9 0 -9C7 -9 14 -4 12 5C6 8 -6 8 -12 5Z", "url(#v-loaf)", p1) + el("M-5 -6L-3 1M1 -7L3 0", "none", line("#FBE6BE", 1.7)), r);
    const bas = loaf(-13, -61, -14) + loaf(13, -61, 14) + loaf(0, -69, 0) + el("M-27 -57H27L20 -29H-20Z", "#B98242", P) + el("M-25 -50H25M-23 -43H23M-21.5 -36H21.5", "none", line("#7A4A1E", 1.8)) + el("M-16 -57L-13 -29M-5.5 -57L-4.5 -29M5.5 -57L4.5 -29M16 -57L13 -29", "none", line("#F0CE96", 1.8)) + el("M-29 -60H29V-54H-29Z", "#D9A760", p1);
    const fish = el("M-20 0C-12 -11 6 -12 17 0C6 12 -12 11 -20 0Z", WH, line(C.navy, 1.8)) + el("M-18 0L-29 -8C-27 -3 -27 3 -29 8Z", TE, line(C.navy, 1.6)) + circ(9, -2, 1.8, C.navy) + el("M3 -7C0 -3 0 3 3 7M-4 -6C-7 -2 -7 2 -4 6", "none", line(C.navy, 1.4));
    return frame(C.gold, "url(#e-crown2)", C.pale, A(at(-91, -91, circ(15, 15, 6, C.gold))) + A(bas) + D(at(0, -56, fish, 0, .86) + el(pt(22, 42, 5), "#7FB394", p1)) + circ(0, 0, 21, C.cream, P) + sc(.74, heart8(RE, C.gold, C.maroon))); },
  unity: () => { /* knit together in love: Colossians 2:2. Four ribbons woven into one cloth */
    const cols = ["#B3213A", C.gold, "#2F8C97", C.forest], ed = ["#F2A7A2", "#FFF3C4", "#CFEDEB", "#BFD9C4"], X = [-63, -21, 21, 63], w = 15.5;
    const strip = (i, a, b) => el(`M${X[i] - w} ${a}H${X[i] + w}V${b}H${X[i] - w}Z`, cols[i]) + el(`M${X[i] - w} ${a}V${b}M${X[i] + w} ${a}V${b}`, "none", `stroke="${C.pale}" stroke-width="2.2"`) + el(`M${X[i] - 9} ${a}V${b}M${X[i] + 9} ${a}V${b}`, "none", `stroke="${ed[i]}" stroke-width="1.8"`);
    let s = X.map((x, i) => strip(i, -90, 90)).join("") + `<g transform="rotate(90)">${X.map((x, i) => strip(i, -90, 90)).join("")}</g>`;
    /* over and under: where the sum of the places is even the upright ribbon comes back on top */
    X.forEach((x, i) => X.forEach((y, j) => { if ((i + j) % 2 === 0) s += strip(i, y - w - 1.1, y + w + 1.1); }));
    X.forEach((x, i) => X.forEach((y, j) => { s += at(x, y, (i + j) % 2 ? heart(.36, C.pale) : mini(5, 6.5, C.pale, C.maroon)); }));
    return frame(C.ochre, C.wine, C.pale, s); },
  mission: () => { /* fishers of men: Matthew 4:19 */
    let n = ""; for (let i = -7; i <= 7; i++) n += `M${i * 21 - 91} -91L${i * 21 + 91} 91M${i * 21 + 91} -91L${i * 21 - 91} 91`;
    const fish = (a, b) => el("M0 -84C13 -74 15 -56 4 -42L0 -36L-4 -42C-15 -56 -13 -74 0 -84Z", a, P) + el("M0 -40L-12 -26C-5 -29 5 -29 12 -26Z", b, P) + el("M-9.5 -66C-5 -61 5 -61 9.5 -66M-10.5 -58C-5 -53 5 -53 10.5 -58M-8.5 -50C-4 -46 4 -46 8.5 -50", "none", line(C.pale, 1.5)) + both(circ(5, -72, 1.9, C.navy, line(C.pale, 1.2)) + el("M11 -62L20 -55L10 -52Z", b, p1));
    return frame(C.teal, "url(#e-cobalt)", C.pale, `<g clip-path="url(#v-in)">${el(n, "none", line("#8FA2D6", 1.7))}</g>` + quart(C.teal, C.gold, 34) + A(fish(OR, C.gold)) + `<g transform="rotate(45) scale(.8)">${A(fish(TE, C.aqua))}</g>` + circ(0, 0, 18, C.maroon, P) + sc(.66, heart8(GO, C.red, C.gold))); },
  trinity: () => { /* three equal rings, linked so that none can be taken away, and one light: Matthew 28:19 */
    const R = 34, d = 26, T = Math.PI * 2 / 3, cs = [0, 1, 2].map(i => [d * Math.sin(i * T), -d * Math.cos(i * T)]);
    const arc = (i, a, b) => { const [x, y] = cs[i], q = t => f(x + R * Math.sin(t)) + " " + f(y - R * Math.cos(t)); return `M${q(a)}A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${q(b)}`; };
    const edge = d => el(d, "none", `stroke="${C.wine}" stroke-width="12.5"`), band = d => el(d, "none", `stroke="${C.gold}" stroke-width="9"`) + el(d, "none", `stroke="#FFF3C4" stroke-width="1.8"`);
    const full = i => { const [x, y] = cs[i]; return `M${f(x)} ${f(y - R)}A${R} ${R} 0 1 1 ${f(x - .01)} ${f(y - R)}Z`; };
    /* each ring passes over the next one and under the one before, all the way round */
    let s = [0, 1, 2].map(i => edge(full(i)) + band(full(i))).join("");
    const X = (i, j) => { const [x1, y1] = cs[i], [x2, y2] = cs[j], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), h = Math.sqrt(R * R - L * L / 4); return [1, -1].map(k => [mx + k * h * -dy / L, my + k * h * dx / L]); };
    const ang = (i, p) => Math.atan2(p[0] - cs[i][0], -(p[1] - cs[i][1]));
    [[0, 1], [1, 2], [2, 0]].forEach(([i, j]) => X(i, j).forEach(p => { const a = ang(i, p); s += edge(arc(i, a - .27, a + .27)) + band(arc(i, a - .36, a + .36)); }));
    const foil = r => { let o = ""; for (let i = 0; i < 3; i++) { const a = i * T; o += circ(38 * Math.sin(a), -38 * Math.cos(a), r, C.gold); } return o; };
    return frame(C.gold, "url(#v-plum)", C.pale, ring(24, el(pt(40, 118, 3.4), "#F0CF6A", 'opacity=".5"')).replace(/^/, '<g clip-path="url(#v-in)">') + "</g>" + A(at(-91, -91, el("M0 0H30A30 30 0 0 1 0 30Z", C.gold) + ring(3, el(rd(0, 9, 4.5), C.maroon), 0).replace(/^/, '<g transform="translate(11 11) rotate(-45)">') + "</g>")) + foil(47.5) + foil(45.5).split(C.gold).join(C.maroon) + circ(0, 0, 30, C.maroon) + s + circ(0, 0, 9, C.pale) + ring(12, el(pt(6, 14, 1.8), C.pale))); }
};
const EXTRA = '<clipPath id="v-in"><path d="M-90 -90H90V90H-90Z"/></clipPath><clipPath id="v-pc"><path d="M0 -28C15 -28 18 -38 17 -48C16 -60 10 -66 0 -66C-10 -66 -16 -60 -17 -48C-18 -38 -15 -28 0 -28Z"/></clipPath>';
return { DEFS: DEFS + EXTRA, art: k => V[k] && V[k](), ids: Object.keys(V) };
})(typeof self !== "undefined" ? self : {});
if (typeof module !== "undefined" && module.exports) module.exports = VALUEART;
