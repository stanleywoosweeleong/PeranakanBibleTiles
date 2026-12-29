/* Verse Tiles: the code (reference <-> tiles) and the tile artwork.
   Plain script: works in the page (window.VT) and in Node (module.exports).
   Every tile is drawn on a 200 x 200 grid. */
(function (root) {
"use strict";
var need = function (name, file) { return root[name] || (typeof require === "function" ? require(file) : null); };
var CHURCH = need("CHURCH", "./church.js"), PROMISEART = need("PROMISEART", "./promises.js"), WORDLIST = need("WORDLIST", "./wordlist.js");

/* ---------- the code ---------- */
var MORSE = CHURCH.MORSE;
/* The value tiles, in the groups the app shows them in. The Trinity is not a value: it is who God is, so it stands by itself. */
var GROUPS = [["trinity"],
  ["love", "joy", "peace", "patience", "kindness", "goodness", "faithful", "gentle", "control"],     /* the fruit of the Spirit, in the order of Galatians 5:22-23 */
  ["grace", "mercy", "forgive", "hope", "healing", "light", "truth", "word"],
  ["holy", "justice", "humble", "service", "sacrifice", "obey", "courage", "wisdom"],
  ["faith", "prayer", "worship", "thanks", "caring", "giving", "unity", "mission"],
  ["sin", "death", "judgment", "atonement", "repentance", "redemption"],     /* the way of salvation, in its order */
  ["christmas", "tempted", "transfig", "palms", "supper", "gethsemane", "ascension", "pentecost"],     /* the great days, in the order of the Gospel */
  ["christ", "eternity"],     /* these two lead the verses for each moment */
  ["encourage", "bold", "journey", "meal", "fasting", "gospel", "born", "setfree", "pure", "near"],
  ["marriage", "dedicate", "baptism", "fellowship", "together"],
  ["remember", "intercede", "firm", "enemies", "relief", "gather"],     /* the life of a church; Christians who suffer for their faith */
  ["cheer", "tithe", "mites", "secret", "pity", "cost", "perfume", "yourself"],     /* giving and offering */
  ["free", "bonds", "spiritual", "rich", "supplied"],     /* freedom and blessing in Christ */
  ["teach", "account", "answer"],     /* growing as a disciple, beside Obedience */
  ["nogods", "noidol", "holyname", "keepday", "parents", "nokill", "noadult", "nosteal", "nolie", "nocovet"],     /* the ten commandments, in their order */
  ["seadry", "manna", "oilstay", "cana", "loaves", "calm", "sight", "lazarus"], ["sower", "samaritan", "lostsheep", "prodigal", "mustard", "onepearl", "lamps", "talents"],     /* miracles, and parables */
  ["commission", "sendme", "reapers", "setapart", "comeover", "goodfeet", "helpers", "everynation"],     /* christian mission: the call, and the work */
  ["passover", "unleavened", "firstfruits", "weeks", "trumpets", "atoneday", "booths"],     /* the feasts of the LORD, Leviticus 23 */
  ["hopeweek", "peaceweek", "joyweek", "loveweek", "marysyes", "immanuel", "shepherds", "magi"],     /* advent: its four weeks, then the story of the birth */
  ["wiseword", "knowword", "giftfaith", "giftheal", "mighty", "prophecy", "discern", "tongues", "interpret"]];     /* the gifts of the Spirit, 1 Corinthians 12:8-10, in its order */
var VALUES = [].concat.apply([], GROUPS);

/* The promises of God (src/promises.js). A promise tile takes the place of the value tile in the verses that hold the promise. */
var PROMISES = PROMISEART.ids, WORDS = WORDLIST.ids;
function heart(value) { return (PROMISES.indexOf(value) < 0 ? "v-" : "q-") + value; }

/* The code is always nine tiles, three rows of three.
   Row 1, gold tiles:   book number, two numerals, with the book's own tile between them.
   Row 2, red tiles: chapter.   Row 3, blue tiles: verse.
   The value tile takes the free places of the chapter row, or of the verse row when the chapter has three numerals
   (Psalms 100 to 150). Only Psalm 119:100 to 176 fill all nine places; there the value shows in the wall layout alone.
   Free places left over take a clothing tile: one piece of Peranakan dress for each verse, always the same one.
   It is ornament and carries no meaning, so it has no beads and bars, and reading a set back skips it. */
var WEAR = ["sarong", "manek", "kebaya", "kerosang", "pending"];
function wearOf(b, c, v) { return "w-" + WEAR[(b + c + v) % WEAR.length]; }
function row(kind, n, value, spare) {
  var d = String(n).split("");
  if (d.length === 1) { var side = value ? heart(value) : spare; return [side, kind + d[0], side]; }
  if (d.length === 2) return [kind + d[0], value ? heart(value) : spare, kind + d[1]];
  return [kind + d[0], kind + d[1], kind + d[2]];
}
function bookId(b) { return "k" + (b < 10 ? "0" : "") + b; }
function encode(b, c, v, value) {
  var k = bookId(b), long = c > 99, w = wearOf(b, c, v);
  return [["b" + k[1], k, "b" + k[2]], row("c", c, long ? "" : value, w), row("e", v, long ? value : "", w)];
}
function hasValue(c, v) { return c < 100 || v < 100; }
/* Reads a set back from its tiles alone, in any layout: only the colour, the numeral and the order count.
   The book tile says the same as the two gold numerals, so either is enough; if they disagree the set is refused.
   Returns null when the tiles do not make a complete reference. */
function decode(tiles) {
  var s = { b: "", c: "", e: "" }, value = null, order = "", k = 0;
  tiles.forEach(function (t) {
    var m = /^([bce])(\d)$/.exec(t);
    if (m) { s[m[1]] += m[2]; order += m[1]; }
    else if (/^k\d\d$/.test(t)) k = +t.slice(1);
    else if (/^[vq]-/.test(t)) value = t.slice(2);
  });
  if (!/^(bb)?c{1,3}e{1,3}$/.test(order) || (!s.b && !k) || (s.b && k && +s.b !== k)) return null;
  if (s.c[0] === "0" || s.e[0] === "0") return null;
  return { b: k || +s.b, c: +s.c, v: +s.e, value: value };
}

/* ---------- the artwork ---------- */
/* Drawn by church.js. Every drawing carries its own colours, named after the tile, so any number of tiles can share one picture. */
var PALE = "#FFFAF0";
function art(id) { return CHURCH.art(id); }
/* every design there is: 30 numerals, 66 books, 33 values, the Trinity, 6 on the way of salvation, 8 great days, 5 pieces of clothing, 1 plain, 92 words, 30 promises */
function allIds() {
  var a = []; ["b", "c", "e"].forEach(function (p) { for (var d = 0; d < 10; d++) a.push(p + d); });
  for (var n = 1; n <= 66; n++) a.push(bookId(n));
  return a.concat(VALUES.map(function (v) { return "v-" + v; }), WEAR.map(function (w) { return "w-" + w; }), ["ps"], WORDS.map(function (w) { return "d-" + w; }), PROMISES.map(function (p) { return "q-" + p; }));
}
/* one tile as a stand-alone SVG, sized in millimetres for a printer when mm is given */
function tileSVG(id, mm) {
  var size = mm ? ' width="' + mm + 'mm" height="' + mm + 'mm"' : "";
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200"' + size + ">" + art(id) + "</svg>";
}
/* one tile inside a larger picture, cut off at its own edges: the corner flowers are drawn whole and end where the tile ends */
function place(id, x, y, s) { return '<svg x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" viewBox="-100 -100 200 200">' + art(id) + "</svg>"; }
/* a numeral's petals alone, on a round field */
function flowerSVG(d) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-74 -74 148 148">' + CHURCH.flower(d) + "</svg>"; }

/* ---------- laying a set ---------- */
/* square: 3 x 3.  row: the same nine in one line, for a stair or a shelf.
   wall: the square inside a ring, 5 x 5. The ring is dressed from top to bottom: kebaya and brooches above, belts at the
   waist, sarong and beaded slippers below. Four plain tiles stay between them as rests, as on the church's wall. */
/* The word tiles hang above the code, three to a row, in the order of the verse. A short row is filled with the verse's own
   piece of clothing, as the numbers are. They carry no number, so the code under them reads as it always did. */
function wordRows(words, wear) {
  var out = []; for (var i = 0; i < words.length; i += 3) { var r = words.slice(i, i + 3).map(function (w) { return "d-" + w; }); out.push(r.length === 1 ? [wear, r[0], wear] : r.length === 2 ? [r[0], wear, r[1]] : r); }
  return out;
}
function lay(grid, layout, value, words, wear) {
  var top = wordRows(words || [], wear);
  if (layout === "row") return [[].concat.apply([], top.concat(grid))];
  if (layout !== "wall") return top.concat(grid);
  var v = heart(value), out = [[v, "w-kebaya", "w-kerosang", "w-kebaya", v]];
  top.forEach(function (r) { out.push(["ps"].concat(r, ["ps"])); });
  grid.forEach(function (r, i) { var s = i === 1 ? "w-pending" : "ps"; out.push([s].concat(r, [s])); });
  return out.concat([[v, "w-sarong", "w-manek", "w-sarong", v]]);
}
/* o: {grout, pad, px} */
function setSVG(rows, o) {
  o = o || {};
  var T = 200, g = o.gap == null ? 8 : o.gap, p = o.pad == null ? 16 : o.pad, W = rows[0].length * (T + g) - g + 2 * p, H = rows.length * (T + g) - g + 2 * p, used = {}, body = "";
  rows.forEach(function (r, y) { r.forEach(function (id, x) { used[id] = 1; body += '<use href="#vt-t-' + id + '" x="' + (p + x * (T + g)) + '" y="' + (p + y * (T + g)) + '" width="200" height="200"/>'; }); });
  var syms = Object.keys(used).map(function (id) { return '<symbol id="vt-t-' + id + '" viewBox="-100 -100 200 200">' + art(id) + "</symbol>"; }).join("");
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '"' + (o.px ? ' width="' + o.px + '" height="' + Math.round(o.px * H / W) + '"' : "") + (o.attrs || "") + "><defs>" + syms + '</defs><rect width="' + W + '" height="' + H + '" fill="' + (o.grout || PALE) + '"/>' + body + "</svg>";
}

var EN = "genesis,exodus,leviticus,numbers,deuteronomy,joshua,judges,ruth,1-samuel,2-samuel,1-kings,2-kings,1-chronicles,2-chronicles,ezra,nehemiah,esther,job,psalms,proverbs,ecclesiastes,song-of-solomon,isaiah,jeremiah,lamentations,ezekiel,daniel,hosea,joel,amos,obadiah,jonah,micah,nahum,habakkuk,zephaniah,haggai,zechariah,malachi,matthew,mark,luke,john,acts,romans,1-corinthians,2-corinthians,galatians,ephesians,philippians,colossians,1-thessalonians,2-thessalonians,1-timothy,2-timothy,titus,philemon,hebrews,james,1-peter,2-peter,1-john,2-john,3-john,jude,revelation".split(",");
var PARTNAME = { b: "gold-book", c: "maroon-chapter", e: "blue-verse" };
function fileName(id) { return id === "ps" ? "plain-green" : id[0] === "w" ? "clothing-" + id.slice(2) : id[0] === "k" ? "book-" + id.slice(1) + "-" + EN[+id.slice(1) - 1] : /^v-/.test(id) ? "value-" + id.slice(2) : id[0] === "d" ? "word-" + id.slice(2) : id[0] === "q" ? "promise-" + id.slice(2) : PARTNAME[id[0]] + "-" + id[1]; }
var VT = { MORSE: MORSE, VALUES: VALUES, GROUPS: GROUPS, WEAR: WEAR, WORDS: WORDS, PROMISES: PROMISES, heart: heart, wearOf: wearOf, encode: encode, decode: decode, hasValue: hasValue, bookId: bookId, lay: lay, setSVG: setSVG, tileSVG: tileSVG, art: art, place: place, flowerSVG: flowerSVG, allIds: allIds, fileName: fileName, flower: CHURCH.flower };
if (typeof module !== "undefined" && module.exports) module.exports = VT; else root.VT = VT;
})(typeof self !== "undefined" ? self : this);
