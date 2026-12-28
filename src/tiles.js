/* Verse Tiles: the code (reference <-> tiles) and the tile artwork.
   Plain script: works in the page (window.VT) and in Node (module.exports).
   Every tile is drawn on a 200 x 200 grid. */
(function (root) {
"use strict";
var BOOKART = root.BOOKART || (typeof require === "function" ? require("./books.js") : null);     /* the 66 book tiles and the clothing tiles */
var VALUEART = root.VALUEART || (typeof require === "function" ? require("./values.js") : null);   /* the value tiles that are not drawn below, and the Trinity */

/* ---------- the code ---------- */
/* International Morse for the ten numerals. "." = bead, "-" = bar. */
var MORSE = { 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----." };
/* The value tiles, in the groups the app shows them in. The Trinity is not a value: it is who God is, so it stands by itself. */
var GROUPS = [["trinity"],
  ["love", "joy", "peace", "patience", "kindness", "goodness", "faithful", "gentle", "control"],     /* the fruit of the Spirit, in the order of Galatians 5:22-23 */
  ["grace", "mercy", "forgive", "hope", "healing", "light", "truth", "word"],
  ["holy", "justice", "humble", "service", "sacrifice", "obey", "courage", "wisdom"],
  ["faith", "prayer", "worship", "thanks", "caring", "giving", "unity", "mission"]];
var VALUES = [].concat.apply([], GROUPS);

/* A set is always nine tiles, three rows of three.
   Row 1, gold frames:   book number, two numerals, with the book's own tile between them.
   Row 2, maroon frames: chapter.   Row 3, blue frames: verse.
   The value tile takes the free places of the chapter row, or of the verse row when the chapter has three numerals
   (Psalms 100 to 150). Only Psalm 119:100 to 176 fill all nine places; there the value shows in the wall layout alone.
   Free places left over take a clothing tile: one piece of Peranakan dress for each verse, always the same one.
   It is ornament and carries no meaning, so it has no frame and no beads, and reading a set back skips it. */
var WEAR = ["sarong", "manek", "kebaya", "kerosang", "pending"];
function wearOf(b, c, v) { return "w-" + WEAR[(b + c + v) % WEAR.length]; }
function row(kind, n, value, spare) {
  var d = String(n).split("");
  if (d.length === 1) { var side = value ? "v-" + value : spare; return [side, kind + d[0], side]; }
  if (d.length === 2) return [kind + d[0], value ? "v-" + value : spare, kind + d[1]];
  return [kind + d[0], kind + d[1], kind + d[2]];
}
function bookId(b) { return "k" + (b < 10 ? "0" : "") + b; }
function encode(b, c, v, value) {
  var k = bookId(b), long = c > 99, w = wearOf(b, c, v);
  return [["b" + k[1], k, "b" + k[2]], row("c", c, long ? "" : value, w), row("e", v, long ? value : "", w)];
}
function hasValue(c, v) { return c < 100 || v < 100; }
/* Reads a set back from its tiles alone, in any layout: only frame colour, numeral and order count.
   The book tile says the same as the two gold numerals, so either is enough; if they disagree the set is refused.
   Returns null when the tiles do not make a complete reference. */
function decode(tiles) {
  var s = { b: "", c: "", e: "" }, value = null, order = "", k = 0;
  tiles.forEach(function (t) {
    var m = /^([bce])(\d)$/.exec(t);
    if (m) { s[m[1]] += m[2]; order += m[1]; }
    else if (/^k\d\d$/.test(t)) k = +t.slice(1);
    else if (/^v-/.test(t)) value = t.slice(2);
  });
  if (!/^(bb)?c{1,3}e{1,3}$/.test(order) || (!s.b && !k) || (s.b && k && +s.b !== k)) return null;
  if (s.c[0] === "0" || s.e[0] === "0") return null;
  return { b: k || +s.b, c: +s.c, v: +s.e, value: value };
}

/* ---------- the artwork ---------- */
var C = { cream: "#F7EEDD", pale: "#FFFAF0", maroon: "#7B1831", wine: "#560E22", red: "#BE2533", gold: "#EDC234", ochre: "#B97F14",
  forest: "#1E5541", sage: "#8C9C80", navy: "#27336A", peri: "#8A93D0", teal: "#3E9FA8", aqua: "#9ED6D6", rose: "#E88F9C", orange: "#DE6B35", ink: "#3A1420" };

function f(n) { return String(Math.round(n * 100) / 100); }
function el(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra ? " " + extra : "") + "/>"; }
function circ(x, y, r, fill, extra) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (extra ? " " + extra : "") + "/>"; }
function ring(n, body, off) { var s = ""; for (var i = 0; i < n; i++) s += '<g transform="rotate(' + f((off || 0) + i * 360 / n) + ')">' + body + "</g>"; return s; }
function fan(n, body, mid, step) { var s = ""; for (var i = 0; i < n; i++) s += '<g transform="rotate(' + f(mid + (i - (n - 1) / 2) * step) + ')">' + body + "</g>"; return s; }
function at(x, y, body, rot, sc) { return '<g transform="translate(' + f(x) + " " + f(y) + ")" + (rot ? " rotate(" + f(rot) + ")" : "") + (sc ? " scale(" + sc + ")" : "") + '">' + body + "</g>"; }
/* petals point up from the origin: a = inner radius, b = outer radius, w = half width */
function pPoint(a, b, w) { var L = b - a; return "M0 " + f(-a) + "C" + f(w * 1.25) + " " + f(-a - L * .3) + " " + f(w * 1.1) + " " + f(-a - L * .72) + " 0 " + f(-b) + "C" + f(-w * 1.1) + " " + f(-a - L * .72) + " " + f(-w * 1.25) + " " + f(-a - L * .3) + " 0 " + f(-a) + "Z"; }
function pRound(a, b, w) { var L = b - a; return "M0 " + f(-a) + "C" + f(w * .7) + " " + f(-a - L * .25) + " " + f(w * 1.5) + " " + f(-b) + " 0 " + f(-b) + "C" + f(-w * 1.5) + " " + f(-b) + " " + f(-w * .7) + " " + f(-a - L * .25) + " 0 " + f(-a) + "Z"; }
function pHeart(a, b, w) { var L = b - a; return "M0 " + f(-a) + "C" + f(w * .5) + " " + f(-a - L * .3) + " " + f(w * 1.35) + " " + f(-a - L * .55) + " " + f(w) + " " + f(-b + L * .06) + "C" + f(w * .72) + " " + f(-b - L * .06) + " " + f(w * .15) + " " + f(-b + L * .02) + " 0 " + f(-b + L * .2) + "C" + f(-w * .15) + " " + f(-b + L * .02) + " " + f(-w * .72) + " " + f(-b - L * .06) + " " + f(-w) + " " + f(-b + L * .06) + "C" + f(-w * 1.35) + " " + f(-a - L * .55) + " " + f(-w * .5) + " " + f(-a - L * .3) + " 0 " + f(-a) + "Z"; }
function line(c, w) { return 'stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"'; }

function grad(id, a, b, r) { return '<radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + r + '"><stop offset="0.12" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient>'; }
var DEFS = grad("vt-red", "#E2505A", "#8E1429", 60) + grad("vt-maroon", "#B23A50", C.wine, 60) + grad("vt-gold", "#F9E07A", "#D79C1C", 60) +
  grad("vt-rose", "#FBD3D3", "#DB6F83", 60) + grad("vt-navy", "#6F7CC6", C.navy, 60) + grad("vt-green", "#5E9478", C.forest, 60) +
  grad("vt-teal", "#A6DEDC", "#2F8C97", 60) + grad("vt-orange", "#F4A45C", "#C94F24", 60) + grad("vt-white", "#F3E3C4", "#FFFDF8", 60) +
  '<radialGradient id="vt-pm" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#8A2140"/><stop offset="1" stop-color="#6A1229"/></radialGradient>' +     /* cloth of the brooch tile */
  '<radialGradient id="vt-ps" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#9DAB90"/><stop offset="1" stop-color="#7F9073"/></radialGradient>' + BOOKART.DEFS + VALUEART.DEFS;

/* the ten flowers: the number of petals is the numeral */
var FLOWER = [
  function () { return '<circle r="43" fill="none" stroke="' + C.maroon + '" stroke-width="15"/><circle r="43" fill="none" stroke="' + C.cream + '" stroke-width="1.6"/>' + circ(0, 0, 50.5, "none", line(C.gold, 1.6)) + circ(0, 0, 35.5, "none", line(C.gold, 1.6)); },
  function () {
    return el("M0 52V6", "none", line(C.forest, 5)) +
      el("M0 50C-8 26 -30 22 -38 4C-42 30 -26 50 0 50Z", "url(#vt-green)") + el("M0 50C8 26 30 22 38 4C42 30 26 50 0 50Z", "url(#vt-green)") +
      at(0, 16, el(pPoint(0, 72, 27), "url(#vt-orange)", line(C.pale, 2)) + el("M0 -8V-46", "none", line(C.pale, 2.2)) + el("M-7 -14C-12 -26 -11 -34 -8 -40M7 -14C12 -26 11 -34 8 -40", "none", line(C.pale, 1.8)));
  },
  function () { return ring(2, el(pPoint(4, 56, 25), "url(#vt-green)", line(C.pale, 2)) + el("M0 -10V-44M0 -20L9 -28M0 -20L-9 -28M0 -30L7 -37M0 -30L-7 -37", "none", line("#CFE3CF", 2)), 45) + circ(0, 0, 9, C.gold, line(C.pale, 2)) + circ(0, 0, 3.4, C.maroon); },
  function () { return ring(3, el(pRound(3, 55, 26), "url(#vt-maroon)", line(C.pale, 2)) + el(pPoint(12, 42, 7), C.rose)) + circ(0, 0, 10, C.gold, line(C.pale, 2)) + circ(0, 0, 4, C.maroon); },
  function () { return ring(4, el(pHeart(3, 55, 24), "url(#vt-gold)", line(C.pale, 2)) + el("M0 -14V-36M0 -22L8 -34M0 -22L-8 -34", "none", line(C.ochre, 2)), 45) + circ(0, 0, 10, C.maroon, line(C.pale, 2)) + circ(0, 0, 4, C.gold); },
  function () { return ring(5, el(pRound(3, 55, 20.5), "url(#vt-red)", line(C.pale, 2)) + el("M0 -14V-42M0 -20L7 -38M0 -20L-7 -38", "none", line("#F7B9B4", 1.8))) + circ(0, 0, 10, C.gold, line(C.pale, 2)) + ring(5, circ(0, -5.4, 1.7, C.maroon), 36); },
  function () { return ring(6, el(pPoint(3, 57, 15.5), "url(#vt-white)", line(C.forest, 2.4)) + el("M0 -14V-42", "none", line(C.sage, 2))) + ring(6, el("M0 0V-15", "none", line(C.ochre, 1.8)) + circ(0, -17, 2.7, C.orange), 30) + circ(0, 0, 7, C.gold, line(C.forest, 1.6)); },
  function () { return ring(7, el(pRound(6, 55, 14.6), "url(#vt-navy)", line(C.pale, 2)) + circ(0, -40, 3.6, C.aqua)) + circ(0, 0, 12, C.gold, line(C.pale, 2)) + ring(7, circ(0, -7, 1.7, C.maroon)); },
  function () { return ring(8, el(pPoint(5, 57, 14), "url(#vt-rose)", line(C.maroon, 1.8)) + el("M0 -18V-44", "none", line("#C65A70", 1.7))) + circ(0, 0, 12, C.gold, line(C.maroon, 1.8)) + ring(6, circ(0, -6.6, 1.7, C.forest)) + circ(0, 0, 1.9, C.forest); },
  function () { return ring(9, el(pRound(8, 56, 11.4), "url(#vt-teal)", line(C.pale, 1.8)) + el("M0 -20V-42", "none", line("#E4F6F4", 1.8))) + circ(0, 0, 13, C.maroon, line(C.pale, 2)) + circ(0, 0, 6, C.gold); }
];

/* frame of each part: ground colour, bead colour, corner figure, spandrel figure */
var PART = {
  b: { ground: C.gold, bead: C.wine, line: C.wine, spand: C.forest, spand2: C.gold,
    corner: ring(4, el(pPoint(1.5, 12, 4.6), C.maroon), 45) + circ(0, 0, 2.6, C.pale) },
  c: { ground: C.maroon, bead: C.pale, line: C.gold, spand: C.maroon, spand2: C.rose,
    corner: circ(0, 0, 10.5, "none", line(C.gold, 2.2)) + circ(0, 0, 4.6, C.gold) },
  e: { ground: C.navy, bead: C.pale, line: C.peri, spand: C.navy, spand2: C.peri,
    corner: el("M0 -11.5L11.5 0L0 11.5L-11.5 0Z", "none", line(C.aqua, 2.2)) + el("M0 -5L5 0L0 5L-5 0Z", C.aqua) }
};
var BAND = 31, PITCH = (200 - 2 * BAND) / 5;
function bar(c) { return el("M-11.2 0C-9 -5.2 -5 -5.6 0 -5.6C5 -5.6 9 -5.2 11.2 0C9 5.2 5 5.6 0 5.6C-5 5.6 -9 5.2 -11.2 0Z", c); }
function numeral(part, d) {
  var P = PART[part], side = "", s;
  MORSE[d].split("").forEach(function (m, i) { side += at(-100 + BAND + PITCH * (i + .5), -100 + BAND / 2, m === "." ? circ(0, 0, 5.4, P.bead) : bar(P.bead)); });
  s = '<rect x="-100" y="-100" width="200" height="200" fill="' + P.ground + '"/>';
  s += ring(4, side + at(-100 + BAND / 2, -100 + BAND / 2, P.corner));
  s += '<rect x="-68" y="-68" width="136" height="136" fill="' + C.cream + '" ' + line(P.line, 2) + "/>";
  s += ring(4, el("M-64 -64H-22C-42 -58 -58 -42 -64 -22Z", P.spand) + at(-65, -65, fan(3, el(pPoint(5, 24, 3.8), P.spand2), 135, 30)));
  s += circ(0, 0, 63, C.cream, line(P.line, 2));
  return s + FLOWER[d]();
}

/* the value tiles: no beads, so they are never mistaken for a numeral */
function hearts(x, y, s, fill, rot) { return at(x, y, el("M0 14C-20 0 -18 -16 -9 -16C-4 -16 -1 -13 0 -9C1 -13 4 -16 9 -16C18 -16 20 0 0 14Z", fill, line(C.pale, 1.8)), rot, s); }
function frame(ground, inner, edge) { return '<rect x="-100" y="-100" width="200" height="200" fill="' + ground + '"/><rect x="-91" y="-91" width="182" height="182" fill="' + inner + '" ' + line(edge, 2.4) + "/>"; }
var DOVE = '<g>' +
  el("M-30 6C-24 -6 -12 -10 0 -7C8 -5 14 -9 17 -15C21 -21 30 -21 33 -14L41 -11L33 -8C31 6 18 18 0 18C-12 18 -20 14 -26 16L-46 24C-44 16 -38 10 -30 6Z", C.pale, line(C.navy, 2)) +
  el("M-4 -2C-10 -22 -26 -34 -44 -36C-40 -30 -38 -27 -39 -24C-34 -24 -32 -21 -32 -17C-28 -17 -25 -14 -24 -9C-18 2 -8 8 6 5C4 2 -2 2 -4 -2Z", "url(#vt-teal)", line(C.navy, 2)) +
  circ(27, -14, 1.9, C.navy) + "</g>";
function sprig(n, len, w) { var s = el("M0 0V" + f(-len), "none", line(C.forest, 2.6)); for (var i = 0; i < n; i++) { var y = -len * (i + .6) / n; s += at(0, y, el(pPoint(0, w * 2.6, w * .62), "url(#vt-green)"), 48) + at(0, y, el(pPoint(0, w * 2.6, w * .62), "url(#vt-green)"), -48); } return s + at(0, -len, el(pPoint(0, w * 2.6, w * .62), "url(#vt-green)")); }
var VALUE = {
  love: function () {
    return frame(C.maroon, C.cream, C.gold) +
      ring(4, at(-91, -91, el("M0 0H46C40 22 22 40 0 46Z", "url(#vt-rose)") + el("M0 0H24C21 12 12 21 0 24Z", C.maroon))) +
      ring(4, at(0, -91, fan(3, el(pPoint(2, 24, 5.6), C.forest), 180, 48))) +
      ring(8, hearts(0, -61, .62, C.rose, 0), 22.5) +
      ring(4, el(pHeart(4, 54, 25), "url(#vt-red)", line(C.pale, 2.4)) + el(pHeart(16, 40, 10), C.rose), 0) +
      ring(4, el(pPoint(4, 36, 5), C.forest), 45) + circ(0, 0, 9, C.gold, line(C.pale, 2)) + circ(0, 0, 3.6, C.maroon);
  },
  peace: function () {
    return frame(C.teal, C.cream, C.navy) +
      ring(4, at(-91, -91, el("M0 0H40L0 40Z", C.navy) + at(13, 13, ring(4, el(pPoint(1, 10, 4), C.aqua))))) +
      circ(0, 0, 80, "none", line(C.gold, 3)) + ring(24, circ(0, -73, 2.2, C.teal)) +
      at(0, 66, sprig(5, 84, 8.5)) + at(-35, 4, DOVE, 0, ".84") + '<g transform="translate(35 4) scale(-.84 .84)">' + DOVE + "</g>";
  },
  hope: function () {
    var anchor = circ(0, -14, 6.5, "none", line(C.navy, 4)) + el("M0 -20V-66M-13 -30H13", "none", line(C.navy, 6)) + el("M-27 -47C-24 -66 -10 -73 0 -74C10 -73 24 -66 27 -47L18 -53C15 -60 8 -64 0 -64C-8 -64 -15 -60 -18 -53Z", C.navy) + el("M-32 -44L-27 -58L-16 -49ZM32 -44L27 -58L16 -49Z", C.navy);
    return frame(C.navy, C.cream, C.gold) +
      ring(4, at(-60, -60, ring(8, el(pPoint(3, 25, 6), "url(#vt-gold)", line(C.ochre, 1))) + circ(0, 0, 5, C.maroon))) +
      ring(4, anchor) + ring(4, el(pPoint(4, 34, 5.5), "url(#vt-gold)", line(C.ochre, 1)), 45) + circ(0, 0, 9.5, C.maroon, line(C.gold, 2.4));
  },
  healing: function () {
    return frame(C.forest, C.cream, C.gold) +
      ring(4, at(-91, -91, el("M0 0H34C34 20 20 34 0 34Z", C.sage) + circ(12, 12, 6, C.gold))) +
      ring(4, sprig(4, 58, 11)) + ring(4, at(0, -28, sprig(2, 26, 8)), 45) +
      ring(12, circ(0, -78, 6.2, "url(#vt-red)", line(C.gold, 1.6)) , 15) + circ(0, 0, 10, C.gold, line(C.forest, 2)) + ring(6, circ(0, -5.4, 1.6, C.forest));
  },
  joy: function () {
    return frame(C.rose, C.cream, C.maroon) +
      ring(4, at(-91, -91, el("M0 0H16C15 9 9 15 0 16Z", C.forest) + fan(3, el(pPoint(4, 46, 9), "url(#vt-green)"), 135, 34))) + ring(4, at(0, -88, el(pRound(0, 14, 11), C.forest), 180)) +
      ring(8, el(pRound(18, 78, 23), "url(#vt-orange)", line(C.pale, 2.2)), 22.5) + ring(8, el(pRound(12, 60, 18), "url(#vt-red)", line(C.pale, 2))) +
      ring(8, el(pRound(6, 40, 12), "url(#vt-rose)", line(C.pale, 1.8)), 22.5) + circ(0, 0, 13, C.gold, line(C.maroon, 2)) + ring(8, circ(0, -7.4, 1.8, C.maroon));
  },
  faith: function () {
    return frame(C.sage, C.cream, C.forest) +
      ring(4, at(-50, -50, ring(4, el(pPoint(2, 30, 9.5), "url(#vt-green)"), 45) + circ(0, 0, 6.5, C.gold, line(C.forest, 1.6)))) +
      el(ringPath(), "url(#vt-maroon)", line(C.gold, 2.6)) + ring(4, el("M0 -18V-60", "none", line(C.gold, 2.4)) + circ(0, -68, 3.6, C.gold)) +
      circ(0, 0, 14, C.gold, line(C.pale, 2)) + circ(0, 0, 5, C.maroon);
  },
  light: function () {
    return frame(C.gold, C.navy, C.ochre) +
      ring(16, el(pPoint(30, 90, 5), "url(#vt-gold)"), 11.25) + ring(4, at(-91, -91, circ(17, 17, 6, C.aqua))) +
      circ(0, 0, 46, C.navy, line(C.gold, 3)) +
      ring(8, el("M0 -10C15 -20 12 -32 0 -43C-3 -34 -14 -30 0 -10Z", "url(#vt-orange)", line(C.gold, 1.6))) + circ(0, 0, 11, C.pale, line(C.gold, 2.4));
  },
  word: function () {
    return frame(C.wine, C.cream, C.gold) +
      ring(4, at(-91, -91, el("M0 0H44L0 44Z", "url(#vt-navy)") + at(14, 14, ring(5, el(pRound(1, 10, 4), C.gold))))) +
      circ(0, 0, 80, "none", line(C.maroon, 3)) + ring(32, el(pPoint(60, 74, 2.8), C.gold)) +
      el("M0 38C-16 26 -38 25 -56 31V-24C-38 -30 -16 -29 0 -17C16 -29 38 -30 56 -24V31C38 25 16 26 0 38Z", C.maroon, line(C.gold, 2.4)) +
      el("M0 29C-14 18 -34 17 -49 22V-28C-34 -33 -14 -32 0 -21C14 -32 34 -33 49 -28V22C34 17 14 18 0 29Z", C.pale, line(C.maroon, 1.8)) +
      el("M0 -21V29M-40 -18C-30 -21 -18 -19 -9 -13M-40 -7C-30 -10 -18 -8 -9 -2M-40 4C-30 1 -18 3 -9 9", "none", line(C.maroon, 2)) +
      at(25, -5, el("M-4 -13H4V-6H11V2H4V15H-4V2H-11V-6H-4Z", C.red));
  }
};
function ringPath() { return "M0 -84C10 -84 18 -78 20 -70C14 -50 12 -34 13 -13C34 -12 50 -14 70 -20C78 -18 84 -10 84 0C84 10 78 18 70 20C50 14 34 12 13 13C12 34 14 50 20 70C18 78 10 84 0 84C-10 84 -18 78 -20 70C-14 50 -12 34 -13 13C-34 12 -50 14 -70 20C-78 18 -84 10 -84 0C-84 -10 -78 -18 -70 -20C-50 -14 -34 -12 -13 -13C-12 -34 -14 -50 -20 -70C-18 -78 -10 -84 0 -84Z"; }

function art(id) {
  if (id === "ps") return '<rect x="-100" y="-100" width="200" height="200" fill="url(#vt-' + id + ')"/>';
  if (/^v-/.test(id)) return VALUE[id.slice(2)] ? VALUE[id.slice(2)]() : VALUEART.art(id.slice(2));
  if (id[0] === "w") return BOOKART.wear(id.slice(2));
  if (id[0] === "k") return BOOKART.art(+id.slice(1));
  return numeral(id[0], +id[1]);
}
/* every design there is: 30 numerals, 66 books, 33 values, the Trinity, 5 pieces of clothing, 1 plain */
function allIds() {
  var a = []; ["b", "c", "e"].forEach(function (p) { for (var d = 0; d < 10; d++) a.push(p + d); });
  for (var n = 1; n <= 66; n++) a.push(bookId(n));
  return a.concat(VALUES.map(function (v) { return "v-" + v; }), WEAR.map(function (w) { return "w-" + w; }), ["ps"]);
}
/* Every picture carries its own colours, and only the ones it uses. A picture that borrows its colours from another
   drawing in the page loses them on an iPhone when that drawing is hidden or redrawn. */
var DEF = {};
DEFS.replace(/<(\w+) id="([\w-]+)"[^]*?<\/\1>/g, function (m, tag, id) { DEF[id] = m; return m; });
function defs(body) { var seen = {}, s = ""; body.replace(/url\(#([\w-]+)\)/g, function (m, id) { if (!seen[id]) { seen[id] = 1; s += DEF[id]; } return m; }); return s; }
/* one tile as a stand-alone SVG, sized in millimetres for a printer when mm is given */
function tileSVG(id, mm) {
  var size = mm ? ' width="' + mm + 'mm" height="' + mm + 'mm"' : "";
  var a = art(id); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200"' + size + "><defs>" + defs(a) + "</defs>" + a + "</svg>";
}
/* a numeral's flower alone, without its frame */
function flowerSVG(d) { var a = FLOWER[d](); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-66 -66 132 132"><defs>' + defs(a) + "</defs>" + a + "</svg>"; }

/* ---------- laying a set ---------- */
/* square: 3 x 3.  row: the same nine in one line, for a stair or a shelf.
   wall: the square inside a ring, 5 x 5. The ring is dressed from top to bottom: kebaya and brooches above, belts at the
   waist, sarong and beaded slippers below. Four plain tiles stay between them as rests, as on the church's wall. */
function lay(grid, layout, value) {
  if (layout === "row") return [grid[0].concat(grid[1], grid[2])];
  if (layout !== "wall") return grid;
  var v = "v-" + value, out = [[v, "w-kebaya", "w-kerosang", "w-kebaya", v]];
  grid.forEach(function (r, i) { var s = i === 1 ? "w-pending" : "ps"; out.push([s].concat(r, [s])); });
  return out.concat([[v, "w-sarong", "w-manek", "w-sarong", v]]);
}
/* o: {grout, pad, px} */
function setSVG(rows, o) {
  o = o || {};
  var T = 200, g = o.gap == null ? 8 : o.gap, p = o.pad == null ? 16 : o.pad, W = rows[0].length * (T + g) - g + 2 * p, H = rows.length * (T + g) - g + 2 * p, used = {}, body = "";
  rows.forEach(function (r, y) { r.forEach(function (id, x) { used[id] = 1; body += '<use href="#vt-t-' + id + '" x="' + (p + 100 + x * (T + g)) + '" y="' + (p + 100 + y * (T + g)) + '"/>'; }); });
  var syms = Object.keys(used).map(function (id) { return '<g id="vt-t-' + id + '">' + art(id) + "</g>"; }).join("");
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '"' + (o.px ? ' width="' + o.px + '" height="' + Math.round(o.px * H / W) + '"' : "") + (o.attrs || "") + "><defs>" + defs(syms) + syms + '</defs><rect width="' + W + '" height="' + H + '" fill="' + (o.grout || C.pale) + '"/>' + body + "</svg>";
}

var EN = "genesis,exodus,leviticus,numbers,deuteronomy,joshua,judges,ruth,1-samuel,2-samuel,1-kings,2-kings,1-chronicles,2-chronicles,ezra,nehemiah,esther,job,psalms,proverbs,ecclesiastes,song-of-solomon,isaiah,jeremiah,lamentations,ezekiel,daniel,hosea,joel,amos,obadiah,jonah,micah,nahum,habakkuk,zephaniah,haggai,zechariah,malachi,matthew,mark,luke,john,acts,romans,1-corinthians,2-corinthians,galatians,ephesians,philippians,colossians,1-thessalonians,2-thessalonians,1-timothy,2-timothy,titus,philemon,hebrews,james,1-peter,2-peter,1-john,2-john,3-john,jude,revelation".split(",");
var PARTNAME = { b: "gold-book", c: "maroon-chapter", e: "blue-verse" };
function fileName(id) { return id === "ps" ? "plain-green" : id[0] === "w" ? "clothing-" + id.slice(2) : id[0] === "k" ? "book-" + id.slice(1) + "-" + EN[+id.slice(1) - 1] : /^v-/.test(id) ? "value-" + id.slice(2) : PARTNAME[id[0]] + "-" + id[1]; }
var VT = { MORSE: MORSE, VALUES: VALUES, GROUPS: GROUPS, WEAR: WEAR, COLORS: C, encode: encode, decode: decode, hasValue: hasValue, bookId: bookId, lay: lay, setSVG: setSVG, tileSVG: tileSVG, art: art, DEFS: DEFS, defs: defs, flowerSVG: flowerSVG, allIds: allIds, fileName: fileName, flower: function (d) { return FLOWER[d](); } };
if (typeof module !== "undefined" && module.exports) module.exports = VT; else root.VT = VT;
})(typeof self !== "undefined" ? self : this);
