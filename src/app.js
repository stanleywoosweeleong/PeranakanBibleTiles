"use strict";
(function () {
var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k]; }); }
var store = { get: function (k) { try { return localStorage.getItem("versetiles." + k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem("versetiles." + k, v); } catch (e) { } } };

/* ---------- state ---------- */
var LAYS = ["square", "row", "wall"];
var S = { b: 43, c: 3, v: 16, value: null, layout: "square" };    /* value null = the app chooses */
var lang = store.get("lang"), size = +store.get("size") || 0, page = "make", t = T.en, names = BOOKS.en;
var READ = { b: "", c: "", e: "" }, part = "b", PAST = [], warn = "", G = null;

/* starting verses, checked against the King James text; the first verse fits the drawing on the tile where one does */
var READY = {
  love: [[62, 4, 19], [43, 3, 16], [46, 13, 13], [24, 31, 3]], peace: [[43, 14, 27], [50, 4, 7], [23, 26, 3], [1, 8, 11]],
  hope: [[58, 6, 19], [45, 15, 13], [24, 29, 11], [66, 22, 16]], healing: [[66, 22, 2], [19, 147, 3], [23, 53, 5], [28, 14, 5]],
  joy: [[23, 35, 1], [16, 8, 10], [50, 4, 4], [42, 2, 10]], faith: [[58, 11, 1], [20, 3, 5], [49, 2, 8], [46, 16, 13]],
  light: [[20, 6, 23], [43, 8, 12], [40, 5, 14], [43, 1, 5]], word: [[43, 1, 1], [6, 1, 8], [23, 40, 8], [55, 3, 16]]
};
var SUGGEST = {}; Object.keys(READY).forEach(function (k) { READY[k].forEach(function (r) { SUGGEST[r.join("-")] = k; }); });

/* ---------- verse text ---------- */
var START = [], n0 = 0; COUNTS.forEach(function (bk) { START.push(bk.map(function (n) { var a = n0; n0 += n; return a; })); });
var TEXT = { kjv: null, cuv: null }, failed = {};
function index(b, c, v) { return START[b - 1][c - 1] + v - 1; }
function valid(b, c, v) { return !!(COUNTS[b - 1] && COUNTS[b - 1][c - 1] && v >= 1 && v <= COUNTS[b - 1][c - 1]); }
function load(id) {
  if (TEXT[id]) return Promise.resolve();
  return fetch("text/" + id + "-1.txt").then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (s) {
    var a = s.replace(/\n$/, "").split("\n");
    if (a.length !== 31102) throw new Error("text is incomplete: " + a.length);     /* never show a shifted verse */
    TEXT[id] = a; failed[id] = false;
  }).catch(function (e) { failed[id] = true; console.warn("verse text", id, e); });
}
/* Chinese: "<" means the words sit in the verse before, ">" in the verse after */
function verseText(b, c, v) {
  var id = lang === "zh" ? "cuv" : "kjv", a = TEXT[id];
  if (!a) return { state: failed[id] ? "failed" : "loading" };
  var i = index(b, c, v), merged = false, s = a[i];
  if (s === ">") { merged = true; s = a[i + 1]; }
  while (s === "<") { merged = true; s = a[--i]; }
  if (a[index(b, c, v) + 1] === "<" && !merged && v < COUNTS[b - 1][c - 1]) merged = true;
  return { state: "ok", text: s, merged: merged };
}
/* Which value does a verse name? Read from the King James words. "Held his peace" (kept silent) and "peace offering" do not count. */
var WORDS = {
  love: /\b(love[ds]?|loveth|lovest|lovingkindness(?:es)?|charity|beloved)\b/gi, peace: /\b(peace|peaceable|peacemakers)\b/gi, hope: /\b(hope[ds]?|hopeth)\b/gi,
  healing: /\b(heal(?:ed|eth|ing|s)?|made whole)\b/gi, joy: /\b(joy|joyful|joyfully|joyous|rejoice[ds]?|rejoiceth|rejoicing|gladness)\b/gi,
  faith: /\b(faith|faithful|faithfully|faithfulness|believe[ds]?|believeth|believing|trust|trusted|trusteth)\b/gi,
  light: /\b(light|lights|lamp|lamps|shine|shined|shineth)\b/gi, word: /\b(word of (?:the LORD|God)|thy words?|scriptures?)\b/gi
};
function autoValue(b, c, v) {
  var set = SUGGEST[[b, c, v].join("-")]; if (set) return { value: set, why: t.whySet };
  if (!TEXT.kjv) return { value: "word", why: "" };
  var s = TEXT.kjv[index(b, c, v)].replace(/\b(hold|held|holdeth|holdest|holding)\b[^.;:]{0,20}\bpeace\b/gi, "").replace(/\bpeace offerings?\b/gi, ""), best = null;
  VT.VALUES.forEach(function (k) { var m = s.match(WORDS[k]); if (m && (!best || m.length > best.n)) best = { value: k, n: m.length, word: m[0].toLowerCase() }; });
  return best ? { value: best.value, why: fill(t.whyWord, { w: best.word }) } : { value: "word", why: t.whyNone };
}
function current() { var a = autoValue(S.b, S.c, S.v); return S.value ? { value: S.value, why: t.whyPick } : a; }
function refName(b, c, v) { return (t === T.en && b === 19 ? "Psalm" : names[b - 1]) + " " + c + (v ? ":" + v : ""); }

/* ---------- drawing ---------- */
/* Every tile on the screen is a picture of its own (img), with its colours inside it, made once and kept.
   Never draw a tile as inline SVG here: colours are looked up by name across the whole page, and iPhones drop them
   when the drawing that holds the name is on a hidden screen. */
var PICS = {};
function dataURI(svg, w, h) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", '<svg width="' + w + '" height="' + (h || w) + '" ')); }
function src(id) { return PICS[id] || (PICS[id] = dataURI(id[0] === "f" ? VT.flowerSVG(+id[1]) : VT.tileSVG(id), 240)); }
function pic(id) { return '<img class="bt" alt="" decoding="async" data-id="' + id + '" src="' + src(id) + '">'; }
/* several tiles as one picture */
function setPic(r, o, alt) { var q = sized(VT.setSVG(r, o), r[0].length * 208); return '<img alt="' + esc(alt || "") + '" data-tiles="' + r.map(function (x) { return x.join(); }).join() + '" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(q.svg) + '">'; }
function bookPic(n) { return pic(VT.bookId(n)); }
function meaning(n) { var r = REFS[n - 1]; return MEAN[lang || "en"][n - 1] + (lang === "zh" ? "，" : ", ") + (r.length === 3 ? refName(r[0], r[1], r[2]) : r[0] + ":" + r[1]); }
/* where a long name may break under its picture */
function soft(s) { return s.replace(/Deutero|Ecclesi(?=astes)|Lamen(?=ta)|Corin(?=thi)|Thessa|Philip(?=pians)|Pengkhut/, "$&\u00ad"); }
function bookButtons(from, to, chosen, only) { var s = '<div class="books">'; for (var n = from; n <= to; n++) if (!only || only(n)) s += '<button type="button" data-b="' + n + '" aria-pressed="' + (n === chosen) + '">' + bookPic(n) + esc(soft(names[n - 1])) + "</button>"; return s + "</div>"; }
function morse(d) { var x = 0, s = ""; VT.MORSE[d].split("").forEach(function (m) { s += m === "." ? '<circle cx="' + (x + 5) + '" cy="5" r="4.500"/>' : '<rect x="' + x + '" y="1.500" width="17" height="7" rx="3.500"/>'; x += m === "." ? 14 : 21; }); return '<svg class="m" viewBox="0 0 ' + (x - 4) + ' 10" fill="#7B1831" aria-hidden="true">' + s + "</svg>"; }
function rows() { var v = current().value; return VT.lay(VT.encode(S.b, S.c, S.v, v), S.layout, v); }

function drawMake() {
  var cur = current(), v = cur.value, name = refName(S.b, S.c, S.v), r = rows();
  $("#valB").textContent = names[S.b - 1]; $("#valC").textContent = S.c; $("#valV").textContent = S.v;
  $("#why").textContent = VT.hasValue(S.c, S.v) || S.layout === "wall" ? cur.why : t.noVal;
  $$("#vals button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.v === v); });
  $$("#lays button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.l === S.layout); });
  $("#ref").textContent = name;
  $("#setpic").innerHTML = setPic(r, null, name);
  var x = verseText(S.b, S.c, S.v);
  $("#vtext").textContent = x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading;
  $("#vsrc").textContent = x.state === "ok" ? t.src + (x.merged ? (lang === "zh" ? "。" : ". ") + t.merged : "") : "";
  var bb = (S.b < 10 ? "0" : "") + S.b;
  $("#how").innerHTML = '<p><i class="bg-b"></i><span>' + esc(fill(t.rBook, { d: bb[0] + (lang === "zh" ? "、" : ", ") + bb[1], n: S.b, name: names[S.b - 1] })) + '</span></p><p class="pic">' + bookPic(S.b) + "<span>" + esc(fill(t.rPic, { name: names[S.b - 1], m: meaning(S.b) })) + '</span></p><p><i class="bg-c"></i><span>' + esc(fill(t.rCh, { n: S.c })) + '</span></p><p><i class="bg-e"></i><span>' + esc(fill(t.rVs, { n: S.v })) + "</span></p>" + (VT.hasValue(S.c, S.v) || S.layout === "wall" ? '<p class="pic">' + pic("v-" + v) + "<span>" + esc(fill(t.rVal, { v: t.v[v] })) + "</span></p>" : "");
  var count = {}, total = 0; r.forEach(function (q) { q.forEach(function (id) { count[id] = (count[id] || 0) + 1; total++; }); });
  var worn = Object.keys(count).filter(function (id) { return id[0] === "w"; });
  if (worn.length) $("#how").innerHTML += '<p class="pic">' + pic(worn[0]) + "<span>" + esc(fill(t.rWear, { w: worn.map(function (id) { return t.w[id.slice(2)]; }).join(lang === "zh" ? "、" : ", ") })) + "</span></p>";
  $("#orderSum").textContent = fill(t.order, { n: total });
  $("#order").innerHTML = Object.keys(count).map(function (id) { return '<button type="button" data-tile="' + id + '">' + pic(id) + "× " + count[id] + "</button>"; }).join("");
  $("#sendSet").href = "https://wa.me/?text=" + encodeURIComponent(fill(t.sendMsg, { ref: name }) + (x.state === "ok" ? "\n" + x.text : "") + "\n" + APP_URL + "#" + hash());
  store.set("last", hash());
}
function hash() { return "v-" + [S.b, S.c, S.v, S.value || "auto", S.layout].join("-"); }
function fromHash(h) {
  var m = /^#?v-(\d+)-(\d+)-(\d+)-([a-z]+)-([a-z]+)$/.exec(h || ""); if (!m || !valid(+m[1], +m[2], +m[3])) return false;
  S = { b: +m[1], c: +m[2], v: +m[3], value: VT.VALUES.indexOf(m[4]) < 0 ? null : m[4], layout: LAYS.indexOf(m[5]) < 0 ? "square" : m[5] }; return true;
}
function go(b, c, v) { S.b = b; S.c = c; S.v = v; S.value = null; openPick(null); drawMake(); }

/* ---------- pickers ---------- */
var open = null, tab = null;
function openPick(k) {
  open = k; $$("[data-open]").forEach(function (x) { x.setAttribute("aria-expanded", x.dataset.open === k); });
  var p = $("#picker"); p.hidden = !k; if (!k) { p.innerHTML = ""; return; }
  if (k === "b") {
    if (tab === null) tab = S.b > 39 ? 1 : 0;
    p.innerHTML = '<div class="grid2"><button type="button" class="b" data-tab="0" aria-pressed="' + (tab === 0) + '">' + esc(t.ot) + '</button><button type="button" class="b" data-tab="1" aria-pressed="' + (tab === 1) + '">' + esc(t.nt) + "</button></div>" +
      (tab ? bookButtons(40, 66, S.b) : bookButtons(1, 39, S.b));
  } else {
    var n = k === "c" ? COUNTS[S.b - 1].length : COUNTS[S.b - 1][S.c - 1], s = "";
    for (var i = 1; i <= n; i++) s += '<button type="button" class="b" data-' + k + '="' + i + '" aria-pressed="' + (i === S[k]) + '">' + i + "</button>";
    p.innerHTML = '<div class="nums">' + s + "</div>";
  }
}
$$("[data-open]").forEach(function (x) { x.onclick = function () { tab = null; openPick(open === x.dataset.open ? null : x.dataset.open); }; });
$("#picker").onclick = function (e) {
  var x = e.target.closest("button"); if (!x) return; var d = x.dataset;
  if (d.tab) { tab = +d.tab; openPick("b"); return; }
  S.value = null;
  if (d.b) { S.b = +d.b; S.c = 1; S.v = 1; openPick(COUNTS[S.b - 1].length > 1 ? "c" : "v"); }
  else if (d.c) { S.c = +d.c; S.v = 1; openPick("v"); }
  else if (d.v) { S.v = +d.v; openPick(null); $("#ref").scrollIntoView({ block: "start" }); }
  drawMake();
};

/* ---------- words on the page ---------- */
function buildStatic() {
  t = T[lang || "en"]; names = BOOKS[lang || "en"];
  document.documentElement.lang = t.html; document.title = t.app;
  $$("[data-t]").forEach(function (x) { x.textContent = t[x.dataset.t]; });
  $$("[data-label]").forEach(function (x) { x.setAttribute("aria-label", t[x.dataset.label]); });
  $("#langBtn").textContent = t.code;
  $$("[data-lang]").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.lang === lang); });
  $("#vals").innerHTML = VT.VALUES.map(function (k) { return '<button type="button" data-v="' + k + '">' + pic("v-" + k) + esc(t.v[k]) + "</button>"; }).join("");
  $("#lays").innerHTML = LAYS.map(function (k) { return '<button type="button" class="b" data-l="' + k + '">' + esc(t[k]) + "</button>"; }).join("");
  $("#readyList").innerHTML = VT.VALUES.map(function (k) { return '<div class="fam">' + pic("v-" + k) + "<div>" + READY[k].map(function (r) { return '<button type="button" class="b" data-go="' + r.join("-") + '">' + esc(refName(r[0], r[1], r[2])) + "</button>"; }).join("") + "</div></div>"; }).join("");
  $("#logo").innerHTML = pic("v-love"); $("#ks1").innerHTML = setPic([["b1", "c1", "e1"]], { pad: 0 }); $("#ks2").innerHTML = pic("c5"); $("#plain").innerHTML = pic("ps");
  $("#ks3").innerHTML = setPic([["b4", "k43", "b3"]], { pad: 0 }); $("#k43").textContent = "43 = " + names[42];
  $("#flow").innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return "<div>" + pic("f" + d) + d + morse(d) + "</div>"; }).join("");
  $("#blist").innerHTML = ""; $("#bookGrid").innerHTML = ""; lists();
  $("#vlist").innerHTML = VT.VALUES.map(function (k) { var r = READY[k][0]; return "<div>" + pic("v-" + k) + "<p><b>" + esc(t.v[k]) + "</b>" + esc(t.vd[k]) + "<br>" + esc(refName(r[0], r[1], r[2])) + "</p></div>"; }).join("");
  $("#wlist").innerHTML = ["kebaya", "kerosang", "pending", "sarong", "manek"].map(function (k) { return "<div>" + pic("w-" + k) + "<p><b>" + esc(t.w[k]) + "</b>" + esc(t.wd[k]) + "</p></div>"; }).join("");
  $("#skips").innerHTML = "";
  $("#shareWa").href = "https://wa.me/?text=" + encodeURIComponent(t.shareMsg + " " + APP_URL);
}
/* the two long lists of book tiles are drawn only when they are looked at */
function lists() {
  if (page === "key" && !$("#blist").firstChild) $("#blist").innerHTML = names.map(function (n, i) { return "<li>" + bookPic(i + 1) + "<p><b>" + (i + 1) + ". " + esc(n) + "</b>" + esc(meaning(i + 1)) + "</p></li>"; }).join("");
  if ($("#skipPick").open && !$("#skips").firstChild) $("#skips").innerHTML = VT.VALUES.map(function (k) { return pic("v-" + k); }).concat(VT.WEAR.map(function (k) { return pic("w-" + k); }), pic("ps")).join("");
  if ($("#bookPick").open) $("#bookGrid").innerHTML = bookButtons(1, 66, 0, function (n) { return can("b", READ.b, n); });
}
["#bookPick", "#skipPick"].forEach(function (x) { $(x).addEventListener("toggle", lists); });
function redraw() { warn = ""; buildStatic(); if (open) openPick(open); drawMake(); drawRead(); }
function ensureText() { load("kjv").then(function () { return lang === "zh" ? load("cuv") : null; }).then(function () { drawMake(); drawRead(); }); }
function setLang(l) { lang = l; store.set("lang", l); redraw(); ensureText(); }
$$("[data-lang]").forEach(function (x) { x.onclick = function () { $("#first").hidden = true; closeAll(); setLang(x.dataset.lang); }; });
$("#vals").onclick = function (e) { var x = e.target.closest("button"); if (x) { S.value = x.dataset.v; drawMake(); } };
$("#lays").onclick = function (e) { var x = e.target.closest("button"); if (x) { S.layout = x.dataset.l; drawMake(); } };
$("#readyList").onclick = function (e) { var x = e.target.closest("[data-go]"); if (x) { var r = x.dataset.go.split("-"); $("#ready").open = false; go(+r[0], +r[1], +r[2]); $("#ref").scrollIntoView({ block: "start" }); } };

/* ---------- reading tiles back ---------- */
/* One question at a time: the two gold tiles, then the maroon ones, then the blue ones.
   READ holds the numerals tapped so far, part is the row being asked for (null = all known), PAST is for Undo.
   Only a tile that can still lead to a real verse is taken; any other tap says why not. A row ends by itself when no
   further tile could follow, and otherwise with the "no more" button, because only the wall can tell 1 from 16. */
var ORDER = ["b", "c", "e"];
function most(p) { return p === "b" ? 66 : p === "c" ? COUNTS[+READ.b - 1].length : COUNTS[+READ.b - 1][+READ.c - 1]; }
/* can a number that starts with s stand in this row?  n given: can it be n? */
function can(p, s, n) {
  if (n) { var x = String(n); if (p === "b" && n < 10) x = "0" + x; return x.indexOf(s) === 0; }
  for (var i = most(p); i > 0; i--) if (can(p, s, i)) return true;
  return false;
}
function another(p) { for (var d = 0; d < 10; d++) if (can(p, READ[p] + d)) return true; return false; }
function keep() { PAST.push({ r: { b: READ.b, c: READ.c, e: READ.e }, p: part }); warn = ""; }
/* go to the first row that is still empty; what an earlier row now rules out is emptied first */
function next() {
  var n = COUNTS[+READ.b - 1].length;
  if (n === 1) READ.c = "1";
  if (READ.c && +READ.c > n) READ.c = READ.e = "";
  if (READ.c && READ.e && +READ.e > most("e")) READ.e = "";
  part = !READ.c ? "c" : !READ.e ? "e" : null;
  $("#bookPick").open = $("#skipPick").open = false;
}
function why(p, s) {
  if (p === "b") return t.badB;
  if (s === "0") return t.zero;
  return p === "c" ? fill(t.badC, { name: names[READ.b - 1], m: most("c") }) : fill(t.badE, { ref: refName(+READ.b, +READ.c), m: most("e") });
}
function drawRead() {
  var some = !!(READ.b || READ.c || READ.e), more = !!(part && part !== "b" && READ[part] && another(part));
  $("#slots").innerHTML = ORDER.map(function (p) {
    var on = p === part, d = READ[p].split("").filter(String), box = '<i class="hole"></i>', s = G ? [] : d.map(function (x) { return pic(p + x); }), whole = p === "b" && d.length === 2;
    if (whole && !G) s.splice(1, 0, bookPic(+READ.b));
    if (G) s = []; else if (p === "b") while (!whole && s.length < 2) s.push(box); else if (!d.length || (on && more)) s.push(box);
    var val = p === "b" ? (whole ? soft(names[READ.b - 1]) : "") : READ[p];
    return '<button type="button" class="slot s-' + p + '" data-part="' + p + '"' + (on ? ' aria-current="step"' : "") + (READ[p] && !G && !(part && ORDER.indexOf(p) > ORDER.indexOf(part)) ? "" : " disabled") + "><span>" + esc(p === "b" ? t.book : p === "c" ? t.chapter : t.verse) + '</span><span class="got">' + s.join("") + "</span><b>" + esc(val) + "</b></button>";
  }).join("");
  $("#readTitle").hidden = $("#act").hidden = !!G; $("#game").hidden = !G; if (G) { drawGame(); more = more && G.lv > 0; }
  $("#undo").disabled = !PAST.length; $("#clear").disabled = !some;
  $("#ask").hidden = $("#keys").hidden = !part; $("#skipPick").hidden = !part || !!G; $("#answer").hidden = !!part;
  $("#bookPick").hidden = part !== "b" || !!G; $("#enough").hidden = !more;
  if (part) {
    if (more) $("#enough").textContent = part === "c" ? t.endC : t.endE;
    var k = $("#keys"), want = G ? "g" : part; k.className = G ? "keys num" : "keys";
    if (k.dataset.p !== want) { k.dataset.p = want; k.innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return '<button type="button" data-d="' + d + '">' + (G ? "" : pic(part + d)) + d + "</button>"; }).join(""); }
    if (G) return;
    $("#askNow").textContent = part === "b" ? (READ.b ? t.askB2 : t.askB1) : READ[part] ? (part === "c" ? t.askC2 : t.askE2) : part === "c" ? t.askC1 : (COUNTS[READ.b - 1].length === 1 ? fill(t.oneCh, { name: names[READ.b - 1] }) + (lang === "zh" ? "" : " ") : "") + t.askE1;
    $("#askNote").textContent = warn || t.skipRule; $("#askNote").className = warn ? "warn" : "";
    $$("#keys [data-d]").forEach(function (x) { x.setAttribute("aria-disabled", !can(part, READ[part] + x.dataset.d)); });
    lists(); return;
  }
  var b = +READ.b, c = +READ.c, v = +READ.e, x = verseText(b, c, v), a = $("#answer");
  a.innerHTML = '<h2></h2><p class="vtext"></p><p></p><button type="button" class="go"></button><p></p>';
  a.children[0].textContent = refName(b, c, v); a.children[1].textContent = x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading;
  a.children[2].textContent = x.state === "ok" ? t.src + (x.merged ? (lang === "zh" ? "。" : ". ") + t.merged : "") : "";
  a.children[3].textContent = G ? t.gNext : t.openSet; a.children[3].onclick = G ? round : function () { go(b, c, v); show("make"); };
  a.children[4].textContent = G ? "" : t.fix; a.children[4].hidden = !!G;
  if (G) { var w = document.createElement("b"); w.className = "won"; w.textContent = (G.miss ? t.gWon : t.gFirst) + (lang === "zh" ? "" : " ") + fill(t.gTally, { n: SCORE.all }); a.insertBefore(w, a.firstChild); }
}
function up() { try { scrollTo(0, 0); } catch (e) { } }
$("#keys").onclick = function (e) {
  var x = e.target.closest("[data-d]"); if (!x || !part) return;
  if (G) { answer(x.dataset.d); return; }
  var s = READ[part] + x.dataset.d;
  if (!can(part, s)) { warn = why(part, s); drawRead(); return; }
  keep(); READ[part] = s; if (!another(part)) next(); drawRead(); if (!part) up();
};
$("#enough").onclick = function () { if (G) { finish(); return; } keep(); next(); drawRead(); up(); };
/* tap a row above to read it again; the other rows stay as long as they still fit */
$("#slots").onclick = function (e) { var x = e.target.closest("[data-part]"); if (x) { keep(); READ[x.dataset.part] = ""; if (part && part !== x.dataset.part && ORDER.indexOf(part) > ORDER.indexOf(x.dataset.part)) READ[part] = ""; part = x.dataset.part; drawRead(); } };
$("#bookGrid").onclick = function (e) { var x = e.target.closest("[data-b]"); if (!x) return; keep(); READ.b = VT.bookId(+x.dataset.b).slice(1); next(); drawRead(); up(); };
$("#undo").onclick = function () { var o = PAST.pop(); if (!o) return; READ = o.r; part = o.p; warn = ""; drawRead(); };
$("#clear").onclick = function () { keep(); READ = { b: "", c: "", e: "" }; part = "b"; drawRead(); up(); };

/* ---------- the game: learn the code by playing ---------- */
/* It uses the reading steps above (READ, part, next, another). Two things differ: the wall is on the screen, and the keys are
   plain numbers, so the player has to count petals. A wrong answer is never entered; it brings the tile up large with its
   petals numbered. Easy marks the tile to read and ends each row by itself. Medium and Hard leave both to the player,
   as at a real wall, and every second Hard set hangs as a whole wall. Three sets, then the next level. */
var ROUNDS = [
  [[43, 1, 1], [62, 4, 8], [50, 4, 7], [40, 5, 9], [49, 2, 8], [60, 5, 7], [33, 6, 8], [6, 1, 9], [40, 7, 7], [62, 1, 9], [20, 3, 5], [1, 1, 1]],
  [[43, 3, 16], [45, 8, 28], [50, 4, 13], [19, 23, 1], [24, 29, 11], [23, 40, 31], [43, 14, 6], [46, 13, 13], [40, 11, 28], [58, 11, 1], [48, 5, 22], [43, 8, 12]],
  [[45, 12, 12], [19, 119, 105], [58, 13, 8], [19, 118, 24], [24, 31, 3], [19, 139, 14], [23, 53, 5], [19, 100, 5], [66, 21, 4], [19, 147, 3], [42, 2, 11], [19, 121, 2]]
];
/* kept on the phone: the level, all sets read so far, and how many of each level */
var SCORE = { lv: 0, all: 0, done: [0, 0, 0] }, DESK = {}, seat = "read";
(function (a) { if (a.length === 5 && a.every(function (n) { return n >= 0; }) && a[0] < 3) SCORE = { lv: a[0], all: a[1], done: a.slice(2) }; })((store.get("game") || "").split(".").map(Number));
/* reading a real wall and playing keep their own places */
function sit(p) {
  if (p === seat) return;
  DESK[seat] = { r: READ, p: part, h: PAST, g: G }; seat = p; warn = "";
  var o = DESK[p];
  if (o) { READ = o.r; part = o.p; PAST = o.h; G = o.g; drawRead(); } else round();
}
function round() {
  var lv = SCORE.lv, n = SCORE.done[lv], r = ROUNDS[lv][n % ROUNDS[lv].length], v = autoValue(r[0], r[1], r[2]).value;
  var grid = VT.lay(VT.encode(r[0], r[1], r[2], v), lv === 2 && n % 2 ? "wall" : "square", v), ids = [].concat.apply([], grid), pos = { b: [], c: [], e: [] };
  ids.forEach(function (id, i) { if (/^[bce]\d$/.test(id)) pos[id[0]].push(i); });
  G = { lv: lv, ids: ids, cols: grid[0].length, pos: pos, look: null, count: false, note: "", miss: 0 };
  READ = { b: "", c: "", e: "" }; part = "b"; PAST = []; drawRead(); up();
}
function saveGame() { store.set("game", [SCORE.lv, SCORE.all].concat(SCORE.done).join(".")); }
function due() { return part ? G.pos[part][READ[part].length] : undefined; }          /* where the next numeral hangs; none = the row is read */
function help(note) { G.miss++; G.look = due(); G.count = !note; G.note = note || ""; drawRead(); }
function won() { var lv = G.lv; SCORE.all++; SCORE.done[lv]++; if (lv < 2 && SCORE.done[lv] % 3 === 0) SCORE.lv = lv + 1; saveGame(); }
function advance() { next(); if (!part) won(); }
function answer(d) {
  var i = due();
  if (i === undefined) { help(part === "c" ? "gEndC" : "gEndE"); return; }
  if (G.ids[i][1] !== d) { help(); return; }
  READ[part] += d; G.look = null; G.count = false; G.note = "";
  if (due() === undefined && (part === "b" || !G.lv || !another(part))) advance();
  drawRead(); if (!part) up();
}
function finish() { if (due() !== undefined) { help(part === "c" ? "gMoreC" : "gMoreE"); return; } G.look = null; G.note = ""; G.count = false; advance(); drawRead(); if (!part) up(); }
/* a flower with its petals numbered */
function counted(d) {
  var s = "", n = +d, a, r;
  for (var i = 0; i < n; i++) { a = ((n === 2 || n === 4 ? 45 : 0) + i * 360 / n) * Math.PI / 180; r = n === 1 ? 20 : 39; var x = r * Math.sin(a), y = -r * Math.cos(a); s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11" fill="#FFFCF5" stroke="#2B1118" stroke-width="1.8"/><text x="' + x.toFixed(1) + '" y="' + (y + 5.6).toFixed(1) + '" font-family="system-ui,-apple-system,Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#2B1118">' + (i + 1) + "</text>"; }
  return '<img class="bt" alt="" data-count="' + d + '" src="' + dataURI(VT.flowerSVG(d).replace("</svg>", s + "</svg>"), 264) + '">';
}
function drawGame() {
  var i = due(), read = {}, mark = G.lv && !G.count && !/^gMore/.test(G.note) ? undefined : i, look = G.look === null || G.look === undefined ? (G.lv ? undefined : i) : G.look;
  ORDER.forEach(function (p) { READ[p].split("").forEach(function (d, j) { read[G.pos[p][j]] = d; }); });
  if (!part) look = G.ids.indexOf(VT.bookId(+READ.b));
  $("#levels").innerHTML = [0, 1, 2].map(function (l) { return '<button type="button" class="b" data-lv="' + l + '" aria-pressed="' + (l === G.lv) + '">' + esc(t["l" + l]) + "</button>"; }).join("");
  $("#hang").style.gridTemplateColumns = "repeat(" + G.cols + ",1fr)";
  $("#hang").innerHTML = G.ids.map(function (id, j) { return '<button type="button" data-i="' + j + '" aria-label="' + esc(fill(t.gTile, { n: j + 1 })) + '"' + (j === mark ? ' class="now"' : "") + (read[j] ? ' data-n="' + read[j] + '"' : "") + ">" + pic(id) + "</button>"; }).join("");
  var id = look === undefined ? "" : G.ids[look];
  $("#big").innerHTML = G.count ? counted(id[1]) : id ? pic(id) : esc(t.gTap);
  if (!part) return;
  var P = part.toUpperCase(), n = $("#askNote"), own = G.look !== null && G.look !== undefined;
  $("#askNow").textContent = G.lv ? t["g" + P + (READ[part] ? 2 : 1)] : t["g" + P];
  n.className = G.count || G.note ? "tell" : "";
  n.textContent = G.count ? (id[1] === "0" ? t.nNone : id[1] === "1" ? t.nOne : fill(t.nMany, { n: "123456789".slice(0, +id[1]).split("").join(lang === "zh" ? "、" : ", ") })) :
    G.note ? t[G.note] : !own ? (G.lv ? t.skipRule : t.gZero) : /^[bce]\d$/.test(id) ? t["k" + id[0].toUpperCase()] : id[0] === "k" ? t.kSign : id === "ps" ? t.kPlain : fill(t.kSkip, { w: id[0] === "v" ? t.v[id.slice(2)] : t.w[id.slice(2)] });
}
/* tapping a tile on the wall only brings it closer and says what it is */
$("#hang").onclick = function (e) { var x = e.target.closest("[data-i]"); if (!x || !part) return; G.look = +x.dataset.i; G.count = false; G.note = ""; drawRead(); };
$("#levels").onclick = function (e) { var x = e.target.closest("[data-lv]"); if (!x || (+x.dataset.lv === G.lv && part)) return; SCORE.lv = +x.dataset.lv; saveGame(); round(); };

/* ---------- pages, text size, dialogs ---------- */
function show(p) { page = p; if (p === "read" || p === "play") sit(p); lists(); $$(".page").forEach(function (x) { x.hidden = x.id !== "p-" + (p === "play" ? "read" : p); }); $$("[data-page]").forEach(function (x) { if (x.dataset.page === p) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current"); }); try { scrollTo(0, 0); } catch (e) { } }
$$("[data-page]").forEach(function (x) { x.onclick = function () { show(x.dataset.page); }; });
function setSize() { document.documentElement.style.setProperty("--k", [1, 1.15, 1.32][size]); document.documentElement.dataset.z = size; }
$("#sizeBtn").onclick = function () { size = (size + 1) % 3; store.set("size", size); setSize(); };
var back = null;
function openD(d, from) { back = from || null; d.hidden = false; d.querySelector(".sheet-x").focus(); }
function closeAll() { $$(".sheet").forEach(function (x) { x.hidden = true; }); if (back) back.focus(); back = null; }
$$("[data-close]").forEach(function (x) { x.onclick = closeAll; });
$$(".sheet").forEach(function (x) { x.addEventListener("click", function (e) { if (e.target === x) closeAll(); }); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
$("#langBtn").onclick = function () { openD($("#langDlg"), this); };

/* share box (Woo Brothers standard) */
$("#shareUrl").textContent = APP_URL; $("#previewNote").hidden = !PREVIEW;
$("#shareBtn").onclick = function () { var n = false; try { n = !!navigator.share && window.top === window; } catch (e) { } $("#shareMore").hidden = !n; $("#shareStatus").textContent = ""; openD($("#shareDlg"), this); };
$("#shareCopy").onclick = function () {
  function bad() { $("#shareStatus").textContent = t.copyFail; }
  try { navigator.clipboard.writeText(APP_URL).then(function () { $("#shareStatus").textContent = t.copied; }, bad); } catch (e) { bad(); }
};
$("#shareMore").onclick = function () { navigator.share({ title: t.app, text: t.shareMsg, url: APP_URL }).catch(function () { }); };

/* ---------- saving ---------- */
var job = null;
function toPNG(svg, w, h) {
  return new Promise(function (ok, no) {
    var im = new Image();
    im.onload = function () { try { var c = document.createElement("canvas"); c.width = w; c.height = h; var g = c.getContext("2d"); g.fillStyle = "#FFFAF0"; g.fillRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h); c.toBlob(function (b) { b ? ok(b) : no(new Error("no picture")); }, "image/png"); } catch (e) { no(e); } };
    im.onerror = function () { no(new Error("svg")); };
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}
function sized(svg, w) { var m = /viewBox="(\S+) (\S+) (\S+) (\S+)"/.exec(svg), h = Math.round(w * m[4] / m[3]); return { svg: svg.replace("<svg ", '<svg width="' + w + '" height="' + h + '" '), w: w, h: h }; }
/* kind "png": save the picture.  kind "svg": save the line drawing, show it as a picture. */
function save(svg, w, name, kind, from) {
  var q = sized(svg, w); job = null;
  $("#saveStatus").textContent = kind === "png" ? t.making : ""; $("#saveHint").textContent = kind === "png" ? t.saveHint : t.printHint;
  $("#saveImg").src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(q.svg); $("#saveImg").alt = name;
  $("#saveGo").disabled = true; $("#saveShare").hidden = true; openD($("#saveDlg"), from);
  var mine = {}; job = mine;
  (kind === "svg" ? Promise.resolve(new Blob([svg], { type: "image/svg+xml" })) : toPNG(q.svg, q.w, q.h)).then(function (blob) {
    if (job !== mine) return;
    mine.blob = blob; mine.name = name + "." + kind; $("#saveGo").disabled = false; $("#saveStatus").textContent = "";
    if (kind === "png") { var fr = new FileReader(); fr.onload = function () { if (job === mine) $("#saveImg").src = fr.result; }; fr.readAsDataURL(blob); }
    try { mine.file = new File([blob], mine.name, { type: blob.type }); $("#saveShare").hidden = !(navigator.canShare && navigator.canShare({ files: [mine.file] })); } catch (e) { }
  }).catch(function (e) { console.warn(e); if (job === mine) $("#saveStatus").textContent = t.saveFail; });
}
var host = null;                                  /* the private preview page saves through its host */
if (window.claude && window.claude.use) window.claude.use("downloads").then(function (d) { host = d; }, function () { });
$("#saveGo").onclick = function () {
  if (!job || !job.blob) return; var st = $("#saveStatus");
  if (window.claude && window.claude.use) { if (!host) { st.textContent = t.saveFail; return; } host.save({ filename: job.name, data: job.blob }).then(function () { st.textContent = t.saved; }, function () { st.textContent = t.saveFail; }); return; }
  try { var u = URL.createObjectURL(job.blob), a = document.createElement("a"); a.href = u; a.download = job.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); } catch (e) { st.textContent = t.saveFail; }
};
$("#saveShare").onclick = function () { if (job && job.file) navigator.share({ files: [job.file] }).catch(function () { }); };
function fileName() { return "verse-tiles-" + BOOKS.en[S.b - 1].toLowerCase().replace(/ /g, "-") + "-" + S.c + "-" + S.v; }
$("#savePic").onclick = function () { save(VT.setSVG(rows()), S.layout === "row" ? 2700 : 1800, fileName(), "png", this); };
$("#savePrint").onclick = function () { save(VT.setSVG(rows()), 900, fileName(), "svg", this); };
$("#order").onclick = function (e) { var x = e.target.closest("[data-tile]"); if (x) save(VT.tileSVG(x.dataset.tile), 600, "tile-" + VT.fileName(x.dataset.tile), "svg", x); };
$("#saveKey").onclick = function () { save(KEYPIC(t, names, VT), 1800, "verse-tiles-key-" + (lang || "en"), "png", this); };

/* ---------- start ---------- */
if (T[lang] === undefined) lang = null;
setSize();
if (!fromHash(location.hash)) fromHash(store.get("last"));
redraw(); show("make"); ensureText();
if (!lang) { $("#firstPic").innerHTML = setPic(VT.encode(43, 3, 16, "love"), { pad: 14 }); $("#first").hidden = false; }
window.addEventListener("hashchange", function () { if (fromHash(location.hash)) { openPick(null); drawMake(); show("make"); } });

/* offline use and updates; not in the private preview */
if (!PREVIEW && "serviceWorker" in navigator && window.isSecureContext && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").then(function (reg) {
    var asked = 0, ask = function () { var w = reg.active || navigator.serviceWorker.controller; if (w) { asked = Date.now(); w.postMessage("check"); } };
    navigator.serviceWorker.ready.then(ask);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && Date.now() - asked >= 36e5) ask(); });
  }).catch(function (e) { console.warn("Offline use is not available:", e); });
  navigator.serviceWorker.addEventListener("message", function (e) { if (e.data === "updated") $("#toast").hidden = false; });
}
$("#toast").onclick = function () { location.reload(); };
window.__vt = { state: function () { return S; }, text: verseText, auto: autoValue, valid: valid, counts: COUNTS };
})();
