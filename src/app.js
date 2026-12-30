"use strict";
(function () {
var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
function fill(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return o[k]; }); }
var store = { get: function (k) { try { return localStorage.getItem("versetiles." + k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem("versetiles." + k, v); } catch (e) { } } };

/* ---------- state ---------- */
var LAYS = ["square", "row", "wall"];
var S = { b: 43, c: 3, v: 16, value: null, layout: "square", words: null, quiet: false };    /* value or words null = the app chooses; quiet: in the colours of mourning */
var lang = store.get("lang"), size = [0, 1, 2].indexOf(+store.get("size")) < 0 ? 0 : +store.get("size"), page = "make", t = T.en, names = BOOKS.en;
var READ = { b: "", c: "", e: "" }, part = "b", PAST = [], warn = "";

var READY = MATCH.READY;     /* the key verse of each value first */

/* ---------- verse text ---------- */
var START = [], n0 = 0; COUNTS.forEach(function (bk) { START.push(bk.map(function (n) { var a = n0; n0 += n; return a; })); });
var TEXT = { kjv: null, cuv: null }, failed = {};
function index(b, c, v) { return START[b - 1][c - 1] + v - 1; }
function valid(b, c, v) { return !!(COUNTS[b - 1] && COUNTS[b - 1][c - 1] && v >= 1 && v <= COUNTS[b - 1][c - 1]); }
/* the worker reads these two names in the page, to have the text before it brings a page that needs it */
var FILES = { kjv: "text/kjv-1.txt", cuv: "text/cuv-1.txt" }, busy = {}, SLOW = 90000;
function load(id) {
  if (TEXT[id]) return Promise.resolve();
  if (busy[id]) return busy[id];
  failed[id] = false; var stop = window.AbortController ? new AbortController() : null, clock;
  function get(how) { return fetch(FILES[id], Object.assign(stop ? { signal: stop.signal } : {}, how)).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (s) {
    var a = s.replace(/\n$/, "").split("\n");
    if (a.length !== 31102) throw new Error("incomplete");     /* never show a shifted verse */
    return a;
  }); }
  /* a damaged copy kept on the phone is thrown away, and the file asked for once more */
  var all = get().catch(function (e) { if (e.message !== "incomplete") throw e; return (window.caches ? caches.open("verse-tiles-text").then(function (c) { return c.delete(new URL(FILES[id], location.href).href); }) : Promise.resolve()).then(function () { return get({ cache: "reload" }); }); });
  return busy[id] = Promise.race([all, new Promise(function (ok, no) { clock = setTimeout(function () { if (stop) stop.abort(); no(new Error("too slow")); }, SLOW); })])
    .then(function (a) { TEXT[id] = a; }, function (e) { failed[id] = true; console.warn("verse text", id, e); })
    .then(function () { clearTimeout(clock); busy[id] = null; });
}
/* the Bible that is shown, and the King James text, which chooses the word tiles in every language */
function need() { return lang === "zh" || HAN ? ["cuv", "kjv"] : ["kjv"]; }
var HAN = false;     /* Chinese words were typed in the search, whatever language the app is in: then the Chinese text is needed too */
/* a text that did not come is asked for again: at the next verse or screen, when the phone is online again, or by the button */
function retry() { if (!need().some(function (id) { return failed[id]; })) return false; ensureText(); return true; }
function retryNow() { if (retry()) drawTexts(); }
/* Chinese: "<" means the words sit in the verse before, ">" in the verse after */
function verseText(b, c, v) { return lang === "ms" && AVB[[b, c, v].join("-")] ? textIn("avb", b, c, v) : textIn(lang === "zh" ? "cuv" : "kjv", b, c, v); }
/* the words of one Bible, whatever language the app is in: kjv, cuv or avb (only where the app has the verse) */
function textIn(id, b, c, v) {
  if (id === "avb") return { state: "ok", text: AVB[[b, c, v].join("-")], merged: false, avb: true };
  var a = TEXT[id];
  if (!a) return { state: failed[id] ? "failed" : "loading" };
  var i = index(b, c, v), from, to;
  if (a[i] === ">") i++;
  while (a[i] === "<") i--;
  for (from = i; a[from - 1] === ">"; from--) ;
  for (to = i; a[to + 1] === "<"; to++) ;
  return { state: "ok", text: a[i], merged: to > from, from: place(b, from), to: place(b, to) };     /* from and to: the first and last verse in these words */
}
function place(b, i) { var c = START[b - 1].length; while (START[b - 1][c - 1] > i) c--; return [c, i - START[b - 1][c - 1] + 1]; }
/* the King James text chooses the tiles in every language, so nothing is sent before it is there or is known to have failed:
   else a verse could go out with other tiles, or without its verse of hope or its blessing, than the screen shows a moment later */
function onTheWay() { return verseText(S.b, S.c, S.v).state === "loading" || !TEXT.kjv && !failed.kjv; }
/* the reference for words that are shown or sent: joined verses carry all their numbers, so Scripture never stands under too narrow a reference */
function held(b, c, v, x) { return !x.merged ? refName(b, c, v) : refName(b, x.from[0], x.from[1]) + (x.from[0] === x.to[0] ? "-" + x.to[1] : " - " + x.to[0] + ":" + x.to[1]); }
/* the words of a verse, marked with their own language, and the line that names the Bible they come from */
function vLang(x) { return lang === "zh" && x.state === "ok" ? "zh-Hans" : lang === "ms" && x.state === "ok" && !x.avb ? "en" : t.html; }
function vSrc(x) { return x.state !== "ok" ? "" : x.avb ? t.srcAvb : t.src + (x.merged ? (lang === "zh" ? "。" : ". ") + t.merged : ""); }
/* the words that choose the tiles: the King James text of the verse. Four verses hold other words in the Chinese Union Version
   under the same number, so there the King James words with the same sense are read */
var ZHSENSE = { "45-16-24": "Erastus the chamberlain of the city saluteth you, and Quartus a brother.", "50-1-16": [50, 1, 17], "50-1-17": [50, 1, 16], "62-5-7": "And it is the Spirit that beareth witness, because the Spirit is truth." };
function sense(b, c, v) { var z = lang === "zh" && ZHSENSE[[b, c, v].join("-")]; return !TEXT.kjv ? "" : typeof z === "string" ? z : z ? TEXT.kjv[index(z[0], z[1], z[2])] : TEXT.kjv[index(b, c, v)]; }
/* does this tile stay off the verse (src/unfit.js)? Asked of the verse whose words are read */
/* what a verse may carry beside its number tiles: 2 word tiles and a blessing, 1 word tiles only, 0 neither (src/unfit.js) */
function may(b, c, v) { var z = lang === "zh" && ZHSENSE[[b, c, v].join("-")]; return !WORDLIST.hard(sense(b, c, v)) ? 2 : z && typeof z !== "string" ? UNFIT.allows(z[0], z[1], z[2]) : UNFIT.allows(b, c, v); }
function off(kind, k, b, c, v) { var z = lang === "zh" && ZHSENSE[[b, c, v].join("-")]; return z && typeof z !== "string" ? UNFIT.off(kind, k, z[0], z[1], z[2]) : UNFIT.off(kind, k, b, c, v); }
/* Which value fits a verse? The verses matched by hand come first, then what the King James words point to (src/match.js).
   Verses where the word is turned round are left out (src/unfit.js). list holds every value that fits, best first; the first is the one the app uses. */
function autoValue(b, c, v) {
  var kjv = sense(b, c, v), hand = kjv && lang === "zh" && ZHSENSE[[b, c, v].join("-")] ? [] : MATCH.HAND[[b, c, v].join("-")] || [], found = kjv ? MATCH.read(kjv).filter(function (x) { return !off("v", x.value, b, c, v); }) : [], list = hand.slice(), said = {};
  found.forEach(function (x) { said[x.value] = x.word; if (list.indexOf(x.value) < 0) list.push(x.value); });
  function why(k) { return k === "spirit" && !promiseHere(k, b, c, v) ? (MATCH.spirit(kjv) ? t.whySpirit : t.whyPick) : t.q[k] ? t.whyProm : hand.indexOf(k) >= 0 ? t.whySet : said[k] ? fill(t.whyWord, { w: said[k] }) : t.whyPick; }
  /* a promise tile is offered only for the verses that hold the promise; the key verse of a value keeps its value first */
  var p = VT.PROMISES.filter(function (k) { return PROMISEART.AT[k].some(function (r) { return r[0] === b && r[1] === c && r[2] === v; }); })[0];
  if (p) list.splice(list.length && READY[list[0]] && READY[list[0]][0].join() === [b, c, v].join() ? 1 : 0, 0, p);
  if (list.indexOf("spirit") < 0 && MATCH.spirit(kjv) && may(b, c, v) && !off("v", "spirit", b, c, v)) list.push("spirit");
  return list.length ? { value: list[0], why: why(list[0]), list: list, says: why, fits: true } : { value: "word", why: TEXT.kjv ? t.whyNone : "", list: ["word"], says: function (k) { return k === "word" ? t.whyNone : t.whyPick; } };
}
/* the name and the meaning of what stands in the heart of the verse: a value or a promise */
function nm(k) { return t.v[k] || t.q[k]; }
/* the word tiles: what the person chose, or what the King James words of the verse point to */
/* only what fits the verse can stand in its set: what the app finds in it, The Word (faith, hope and love), and the tile that the
   Creed lays with its verse. Anything else, from an old link or one written by hand, gives way to the app's own choice. The choice
   itself is kept, because a fitting one can be known only once the King James text is there */
function creedLays(kind, k) { return CREED.LINES.some(function (q) { return q[0] === kind + "-" + k && q[1] === S.b && q[2] === S.c && q[3] === S.v; }); }
function fitsValue(k, a) { return k === "word" || a.list.indexOf(k) >= 0 || creedLays("v", k); }
function notHere(k) { return off("d", k, S.b, S.c, S.v); }
function wordsHere() { return WORDLIST.read(sense(S.b, S.c, S.v), notHere).map(function (x) { return x.id; }); }
function wordsNow() {
  var own = TEXT.kjv ? WORDLIST.pick(sense(S.b, S.c, S.v), notHere, may(S.b, S.c, S.v)) : []; if (!S.words) return own;
  var here = wordsHere(), kept = S.words.filter(function (k) { return here.indexOf(k) >= 0 || creedLays("d", k); });
  return kept.length || !S.words.length ? kept : own;
}
function current() { var a = autoValue(S.b, S.c, S.v), v = S.value && fitsValue(S.value, a) ? S.value : a.value; return { value: v, why: v === a.value ? a.why : a.says(v), list: a.list }; }
function refName(b, c, v) { return (t === T.en && b === 19 ? "Psalm" : names[b - 1]) + " " + c + (v ? ":" + v : ""); }

/* ---------- drawing ---------- */
/* Every tile on the screen is a picture of its own (img), with its colours inside it, made once and kept.
   Never draw a tile as inline SVG here: colours are looked up by name across the whole page, and iPhones drop them
   when the drawing that holds the name is on a hidden screen. */
var PICS = {};
/* only the characters that a picture address may not hold are changed: a third shorter than changing them all */
function coded(svg) { return "data:image/svg+xml;charset=utf-8," + svg.replace(/[%#<>"'&{}|\\^`]|[^\x20-\x7e]/g, encodeURIComponent).replace(/'/g, "%27"); }
function dataURI(svg, w, h) { return coded(svg.replace("<svg ", '<svg width="' + w + '" height="' + (h || w) + '" ')); }
function src(id) { var k = (toned ? "~" : "") + id; return PICS[k] || (PICS[k] = dataURI(tone(id[0] === "f" ? VT.flowerSVG(+id[1]) : VT.tileSVG(id)), 240)); }
/* the colours of mourning (src/quiet.js): what is drawn inside inTone comes out in blue, white and silver, in the app as in every file */
var toned = false;
function tone(svg) { return toned ? QUIET(svg) : svg; }
function inTone(on, draw) { var was = toned; toned = !!on; try { return draw(); } finally { toned = was; } }
/* a line that names the colours of the tiles, or a clothing tile's own words, in the colours that are shown */
function said2(k) { return S.quiet ? t[k + "2"] : t[k]; }
function wearSays(k) { return S.quiet ? t.wd2[k] : t.wd[k]; }
function pic(id) { return '<img class="bt" alt="" decoding="async" data-id="' + id + '" src="' + src(id) + '">'; }
/* several tiles as one picture. room: its size stands in the page at once, so nothing below it moves when the picture itself comes a moment later */
function setPic(r, o, alt, room) { var q = sized(tone(VT.setSVG(r, o)), r[0].length * 208); return '<img alt="' + esc(alt || "") + '"' + (room ? ' width="' + q.w + '" height="' + q.h + '"' : "") + ' data-tiles="' + r.map(function (x) { return x.join(); }).join() + '" src="' + coded(q.svg) + '">'; }
/* what a tile is called, for those who hear the screen */
function tileName(id) { var k = id.slice(2), n = id.slice(1); return id === "ps" ? t.psName : /^[bce]\d$/.test(id) ? fill(said2("numT")[id[0]], { n: n }) : id[0] === "k" ? names[n - 1] : id[0] === "d" ? t.d[k] : id[0] === "w" ? t.w[k] : nm(k); }
function bookPic(n) { return pic(VT.bookId(n)); }
function meaning(n) { var r = REFS[n - 1]; return MEAN[lang || "en"][n - 1] + (lang === "zh" ? "，" : ", ") + (r.length === 3 ? refName(r[0], r[1], r[2]) : r[0] + ":" + r[1]); }
/* where a long name may break under its picture */
function tied(s) { return s.replace(/^([123]) /, "$1\u00a0"); }     /* the number of a book stays with its name */
function soft(s) { return tied(s).replace(/Encourage(?=ment)|Trans(?=figuration)|Geth(?=semane)|Getse(?=mani)|Deutero|Ecclesi(?=astes)|Lamen(?=ta)|Corin(?=thi)|Thessa|Chroni(?=cles)|Tesalo(?=nika)|Philip(?=pians)|Pengkhut|Faith(?=ful)|Forgive(?=n)|Thank(?=ful)|Pengua(?=sa)|Pengam(?=pun)|Penyem(?=b)|Pengor(?=b)|Keren(?=dah)|Kesyu(?=kur)|Kemu(?=rah)|Ampunkan(?=lah)|Terlaksana(?=lah)|sebagai(?=mana)|menyem(?=buhkan)|Mengerja(?=kan)|Mentafsir(?=kan)|pengeta(?=huan)|Interpre(?=tation)/, "$&\u00ad"); }
function bookButtons(from, to, chosen, only) { var s = '<div class="books">'; for (var n = from; n <= to; n++) if (!only || only(n)) s += '<button type="button" data-b="' + n + '" aria-pressed="' + (n === chosen) + '">' + bookPic(n) + esc(soft(names[n - 1])) + "</button>"; return s + "</div>"; }
function morse(d) { var x = 0, s = ""; VT.MORSE[d].split("").forEach(function (m) { s += m === "." ? '<circle cx="' + (x + 5) + '" cy="5" r="4.500"/>' : '<rect x="' + x + '" y="1.500" width="17" height="7" rx="3.500"/>'; x += m === "." ? 14 : 21; }); return '<svg class="m" viewBox="0 0 ' + (x - 4) + ' 10" fill="#6B1220" aria-hidden="true">' + s + "</svg>"; }
function rows() { var v = current().value; return VT.lay(VT.encode(S.b, S.c, S.v, v), S.layout, v, wordsNow(), VT.wearOf(S.b, S.c, S.v)); }

/* how far below the header an open list may start: under the small picture, of which 8px are behind the header */
function fitMini() { var h = $("#miniBar").offsetHeight; if (h) document.documentElement.style.setProperty("--mini", h - 8 + "px"); }
/* only when the width changes: the bars of a browser fold while one scrolls, and nothing may be measured again then */
var wide = window.innerWidth;
window.addEventListener("resize", function () { if (window.innerWidth === wide) return; wide = window.innerWidth; fitMini(); fitRefs(); fitEnd(); });
/* a long book name gets smaller, to four fifths at most; then it takes a second line, at a space or, as a numbered book has none
   to give (its number stays with its name), at a syllable: 1 Thessa-lonians. Only a word that is still too wide gets smaller again. It is never cut */
function fitRefs() {
  var b = $("#valB"), s = b.firstChild, room, k; if (!s) return; b.classList.remove("two"); s.textContent = tied(names[S.b - 1]); s.style.fontSize = ""; room = b.clientWidth; if (!room) return;
  k = room / s.scrollWidth; if (k >= 1 && s.offsetWidth <= room) return; k = Math.min(k, room / s.offsetWidth);
  if (k < .8 && /[ \-\u00ad]/.test(soft(names[S.b - 1]).replace(/^\d /, ""))) { s.textContent = soft(names[S.b - 1]); b.classList.add("two"); s.style.fontSize = "80%"; k = s.scrollWidth > room ? .8 * room / s.scrollWidth : .8; }
  s.style.fontSize = Math.floor(k * 98) + "%";
}
$("#mini").onclick = up;
function drawMake() { inTone(S.quiet, drawSet); }
function drawSet() {
  var cur = current(), v = cur.value, name = refName(S.b, S.c, S.v), r = rows();
  $("#p-make").classList.toggle("quiet", S.quiet); $("#says").textContent = said2("says"); $("#toneBox").hidden = !mourns();
  $$("#tones button").forEach(function (x) { x.setAttribute("aria-pressed", (x.dataset.tone === "1") === S.quiet); });
  $("#valB").innerHTML = "<span>" + esc(tied(names[S.b - 1])) + "</span>"; $("#valC").textContent = S.c; $("#valV").textContent = S.v;
  $("#nowVal").innerHTML = pic(VT.heart(v)) + "<p><b>" + esc(nm(v)) + "</b>" + esc(promiseHere(v, S.b, S.c, S.v) ? t.whyProm + " " + fill(t.promWho, { w: t.qw[v] }) : cur.why) + "</p>";
  $("#hope").innerHTML = hopeBox(v); $("#hope").hidden = !MATCH.HOPE[v];
  drawWords();
  $("#why").textContent = VT.hasValue(S.c, S.v) || S.layout === "wall" ? "" : t.noVal; $("#why").hidden = !$("#why").textContent;
  /* the others that fit this verse, and The Word, which fits every verse. Where nothing else fits there is nothing to choose */
  var more = cur.list.concat("word").filter(function (k, i, a) { return k !== v && a.indexOf(k) === i; });
  $("#lOthers").hidden = $("#vals").hidden = !more.length;
  $("#vals").innerHTML = more.map(valButton).join("");
  $$("#lays button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.l === S.layout); });
  drawSides();
  $("#setpic").innerHTML = setPic(r, null, name, true); $("#mini").innerHTML = $("#setpic").innerHTML.replace(/alt="[^"]*" width="\d+" height="\d+"/, 'alt=""'); $("#miniBar").classList.toggle("wide", S.layout === "row"); fitMini(); fitRefs();
  var x = verseText(S.b, S.c, S.v);
  $("#vtext").textContent = x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading;
  $("#again").hidden = x.state !== "failed"; $("#ref").textContent = held(S.b, S.c, S.v, x); $("#vtext").lang = vLang(x); $("#vsrc").textContent = vSrc(x);
  drawMore(v);
  var bl = blessFor(); $("#bless").hidden = !bl;
  $("#bless").innerHTML = bl ? '<div class="from">' + pic("v-word") + '<div><h3 id="blessT">' + esc(bl.label) + "</h3><p>" + esc(t.blessTile) + '</p></div></div><blockquote class="vtext" lang="' + bl.lang + '">' + esc(bl.text) + '</blockquote><p class="at">' + esc(bl.ref) + "</p>" + (bl.version ? "<p>" + esc(bl.version) + "</p>" : "") : "";
  var bb = (S.b < 10 ? "0" : "") + S.b;
  $("#how").innerHTML = '<p><i class="bg-b"></i><span>' + esc(fill(said2("rBook"), { d: bb[0] + (lang === "zh" ? "、" : ", ") + bb[1], n: S.b }) + fill(t.inName, { name: names[S.b - 1] })) + '</span></p><p class="pic">' + bookPic(S.b) + "<span>" + esc(fill(t.rPic, { name: names[S.b - 1], m: meaning(S.b) })) + '</span></p><p><i class="bg-c"></i><span>' + esc(fill(said2("rCh"), { n: S.c })) + '</span></p><p><i class="bg-e"></i><span>' + esc(fill(t.rVs, { n: S.v })) + "</span></p>" + (VT.hasValue(S.c, S.v) || S.layout === "wall" ? '<p class="pic">' + pic(VT.heart(v)) + "<span>" + esc(promiseHere(v, S.b, S.c, S.v) ? fill(t.rProm, { v: t.q[v], d: t.qw[v] }) : fill(t.rVal, { v: nm(v), d: t.vd[v] || t.spiritD })) + "</span></p>" : "");
  var count = {}, total = 0; r.forEach(function (q) { q.forEach(function (id) { count[id] = (count[id] || 0) + 1; total++; }); });
  var worn = Object.keys(count).filter(function (id) { return id[0] === "w"; });
  if (worn.length) $("#how").innerHTML += '<p class="pic">' + pic(worn[0]) + "<span>" + esc(fill(t.rWear, { w: worn.map(function (id) { return t.w[id.slice(2)]; }).join(lang === "zh" ? "、" : ", ") })) + "</span></p>";
  var ww = wordsNow(); if (ww.length) $("#how").innerHTML = '<p class="pic">' + pic("d-" + ww[0]) + "<span>" + esc(fill(t.rWord, { w: ww.map(function (k) { return t.d[k]; }).join(lang === "zh" ? "、" : ", ") })) + "</span></p>" + $("#how").innerHTML;
  $("#orderSum").textContent = fill(t.order, { n: total });
  $("#order").innerHTML = Object.keys(count).map(function (id) { return '<button type="button" data-tile="' + id + '" aria-label="' + esc(tileName(id) + " × " + count[id]) + '">' + pic(id) + esc(soft(tileName(id))) + "<b>× " + count[id] + "</b>" + "</button>"; }).join("");
  $("#sendSet").href = "https://wa.me/?text=" + encodeURIComponent(caption()); getReady();
  if (!$("#tileDlg").hidden) drawTile();     /* the words of the verse came while the window was open */
  store.set("last", hash());
}
/* the words under the picture in WhatsApp: for a family in mourning first a line of sympathy, which the sender can change there; the reference, the verse, its Bible, a verse of hope where one belongs, and the link that opens the same tiles */
function credit(x) { return x.avb ? t.srcAvb : t.srcShort; }
/* in brackets, with none inside */
function within(s) { return "(" + s.replace(" (", ", ").replace(")", "") + ")"; }
function caption() {
  var x = verseText(S.b, S.c, S.v), h = hopeFor() || blessFor();
  return (S.quiet ? t.sorry + "\n\n" : S.wish ? t.wish[S.wish] + "\n\n" : "") + held(S.b, S.c, S.v, x) + (x.state === "ok" ? "\n" + x.text + "\n" + within(credit(x)) : "") +
    (h ? hopeWords(h) : "") + "\n\n" + APP_URL + "#" + hash(current().value);
}
function hopeWords(h) { return "\n\n" + h.label + (lang === "zh" ? "：" : ": ") + h.ref + (h.text ? "\n" + h.text + (h.version ? "\n" + within(h.version) : "") : ""); }
/* Sin, Death and Judgment never go out alone. version: only where it is another Bible than the verse above it */
function hopeFor() { var r = MATCH.HOPE[current().value]; return !r || r.join() === [S.b, S.c, S.v].join() ? null : besideIt(t.hopeC, r); }
/* a blessing goes with The Word where no value, promise or sign fits the verse itself (src/bless.js). Never with a verse of hope,
   and never beside killing, idols, evil or a sorrow, where it could read as if the deed were blessed */
function blessFor() {
  if (!TEXT.kjv || current().value !== "word" || autoValue(S.b, S.c, S.v).fits || may(S.b, S.c, S.v) < 2 || UNFIT.turned(S.b, S.c, S.v)) return null;
  var r = BLESS.pick(index(S.b, S.c, S.v), [S.b, S.c, S.v]), h = besideIt(t.bless, r); return h.text ? h : null;
}
function besideIt(label, r) {
  var x = verseText(S.b, S.c, S.v), y = verseText(r[0], r[1], r[2]);
  return { label: label, lang: vLang(y), ref: held(r[0], r[1], r[2], y), text: y.state === "ok" ? y.text : "", version: y.state === "ok" && (x.state !== "ok" || credit(x) !== credit(y)) ? credit(y) : "" };
}
/* a link that is sent names its value, so it shows the same tiles even if the app later suggests another */
function mourns() { return MATCH.QUIET[[S.b, S.c, S.v].join("-")] === 1; }     /* only these verses can stand in the colours of mourning */
function hash(v) { return (S.quiet ? "m-" : "v-") + [S.b, S.c, S.v, v || S.value || "auto", S.layout].join("-") + (S.words ? "-" + (S.words.join(".") || "none") : ""); }
function promiseHere(k, b, c, v) { return VT.PROMISES.indexOf(k) >= 0 && PROMISEART.AT[k].some(function (r) { return r.join() === [b, c, v].join(); }); }
function fromHash(h) {
  var m = /^#?([vm])-(\d+)-(\d+)-(\d+)-([a-z]+)-([a-z]+)(?:-([a-z.]+))?$/.exec(h || ""), dress = m && m.splice(1, 1)[0]; if (!m || !valid(+m[1], +m[2], +m[3])) return false;
  S = { b: +m[1], c: +m[2], v: +m[3], value: VT.VALUES.indexOf(m[4]) < 0 && m[4] !== "spirit" && !promiseHere(m[4], +m[1], +m[2], +m[3]) ? null : m[4], words: m[6] ? m[6].split(".").filter(function (k, i, a) { return VT.WORDS.indexOf(k) >= 0 && a.indexOf(k) === i; }).slice(0, 6) : null, layout: LAYS.indexOf(m[5]) < 0 ? "square" : m[5], quiet: false }; S.quiet = dress === "m" && mourns(); return true;
}
/* The tiles of this verse that other verses have too, straight under the verse: one tap opens the list. Four rows, the rest folded in.
   The Word only where the verse itself speaks of it, not where it stands because nothing else fits. NMANY: tools/count_values.js */
var NMANY = {"trinity":11,"love":464,"joy":423,"peace":221,"patience":100,"kindness":45,"goodness":119,"faithful":125,"gentle":39,"control":39,"grace":353,"mercy":327,"forgive":133,"hope":186,"healing":126,"light":205,"truth":205,"word":501,"holy":340,"justice":281,"humble":66,"service":92,"sacrifice":108,"obey":213,"courage":210,"wisdom":364,"faith":479,"prayer":393,"worship":499,"thanks":131,"caring":254,"giving":97,"unity":68,"mission":225,"sin":152,"death":54,"judgment":144,"atonement":110,"repentance":92,"redemption":128,"christmas":42,"tempted":20,"transfig":25,"palms":34,"supper":25,"gethsemane":26,"ascension":28,"pentecost":26,"christ":20,"eternity":32,"encourage":27,"bold":26,"journey":24,"meal":22,"fasting":23,"gospel":31,"born":20,"setfree":22,"pure":22,"near":17,"marriage":29,"dedicate":28,"baptism":32,"fellowship":30,"together":41,"remember":13,"intercede":13,"firm":30,"enemies":13,"relief":22,"gather":14,"cheer":10,"tithe":13,"mites":6,"secret":5,"pity":23,"cost":8,"perfume":11,"yourself":10,"free":12,"bonds":10,"spiritual":10,"rich":12,"supplied":11,"teach":22,"account":16,"answer":10,"nogods":8,"noidol":9,"holyname":7,"keepday":13,"parents":10,"nokill":7,"noadult":8,"nosteal":8,"nolie":9,"nocovet":7,"seadry":9,"manna":14,"oilstay":5,"cana":7,"loaves":12,"calm":11,"sight":8,"lazarus":8,"sower":11,"samaritan":5,"lostsheep":7,"prodigal":8,"mustard":7,"onepearl":2,"lamps":10,"talents":10,"commission":3,"sendme":4,"reapers":5,"setapart":5,"comeover":2,"goodfeet":4,"helpers":9,"everynation":7,"passover":8,"unleavened":6,"firstfruits":6,"weeks":6,"trumpets":4,"atoneday":6,"booths":10,"hopeweek":4,"peaceweek":4,"joyweek":4,"loveweek":4,"marysyes":4,"immanuel":4,"shepherds":12,"magi":5,"wiseword":4,"knowword":4,"giftfaith":4,"giftheal":4,"mighty":5,"prophecy":7,"discern":5,"tongues":7,"interpret":5,"spirit":232,"withthee":4,"rest":3,"strength":2,"guide":2,"needs":3,"keep":3,"ask":4,"wayout":1,"good":2,"comfort":3,"oldage":2,"reap":2,"newheart":2,"child":3,"finish":2,"never":2,"life":3,"risen":4,"again":3,"crown":3,"newearth":3,"notears":3,"noah":2,"season":1,"nations":3,"throne":3,"future":2,"restore":2,"sure":2}, moreNow = "";
function leads(v) {
  var own = autoValue(S.b, S.c, S.v), a = v === "word" && (!own.fits || own.list.indexOf("word") < 0) ? [] : [VT.heart(v)];
  return TEXT.kjv ? a.concat(wordsNow().map(function (k) { return "d-" + k; })) : [];
}
/* the four verses that hold other words in the Chinese Union Version (ZHSENSE) move these counts */
var ZHMORE = { "d-city": 1, "d-brethren": 1, "d-news": 1, "d-heaven": -1, "d-word": -1, "v-grace": -1, "v-truth": 1, "q-spirit": 1 };
function manyOf(id) { var k = id.slice(2); return (id[0] === "d" ? WORDLIST.MANY[k] : NMANY[k]) + (lang === "zh" && ZHMORE[id] || 0); }
function leadRow(id) { var n = manyOf(id); return '<button type="button" data-find="' + id + '">' + pic(id) + "<span><b>" + esc(tileName(id)) + "</b>" + esc(n === 1 ? t.findOne : fill(t.findMany, { n: much(n) })) + '</span><i class="ar" aria-hidden="true"></i></button>'; }
function drawMore(v) {
  var a = leads(v), cut = a.length > 5 ? 4 : 5, h = !a.length ? "" : "<h3>" + esc(t.moreT) + '</h3><div class="leads">' + a.slice(0, cut).map(leadRow).join("") + "</div>" +
    (a.length > cut ? "<details><summary>" + esc(fill(t.moreMore, { n: a.length - cut })) + '</summary><div class="leads">' + a.slice(cut).map(leadRow).join("") + "</div></details>" : "");
  $("#more").hidden = !h; if (h !== moreNow) $("#more").innerHTML = moreNow = h;     /* unchanged: what was opened stays open */
}
function valButton(k) { return '<button type="button" data-v="' + k + '">' + pic(VT.heart(k)) + esc(soft(nm(k))) + "</button>"; }
/* the words of this verse as buttons: pressed ones are in the set */
function wordButton(k, on) { return '<button type="button" data-w="' + k + '" aria-pressed="' + on + '">' + pic("d-" + k) + esc(t.d[k]) + "</button>"; }
function drawWords(note) { inTone(S.quiet, function () { drawWordList(note); }); }
function drawWordList(note) {
  var on = wordsNow(), s = sense(S.b, S.c, S.v), all = wordsHere();
  on.forEach(function (k) { if (all.indexOf(k) < 0) all.push(k); });
  $("#words").innerHTML = all.map(function (k) { return wordButton(k, on.indexOf(k) >= 0); }).join("");
  $("#wordNote").textContent = note || (!s ? failed.kjv && verseText(S.b, S.c, S.v).state === "ok" ? t.wordsFail : "" : !all.length ? t.wordsNone : !S.words && !on.length ? t.wordsHard : t.wordsHint);
}
/* put a word in or take it out; the set keeps the order of the verse, and added words follow */
function toggleWord(k) {
  var a = wordsNow().slice(), i = a.indexOf(k), at = {}; if (i < 0 && a.length === 6) { drawWords(t.wordsMax); return; }
  if (i < 0) a.push(k); else a.splice(i, 1);
  WORDLIST.read(sense(S.b, S.c, S.v), notHere).forEach(function (x) { at[x.id] = x.at; });
  S.words = a.map(function (w, j) { return [at[w] === undefined ? 1e4 + j : at[w], w]; }).sort(function (x, y) { return x[0] - y[0]; }).map(function (x) { return x[1]; }); drawMake();
}
/* all values in their groups; b makes one button */
var OWN = VT.GROUPS.slice(0, 6), OWNS = [].concat.apply([], OWN).length;     /* the great days have a list of their own */
function grouped(b) { return OWN.map(function (g, i) { return '<div class="lab">' + esc(t.g[i]) + '</div><div class="vals">' + g.map(b).join("") + "</div>"; }).join(""); }
/* the verse before or after, across chapters and books; null at Genesis 1:1 and Revelation 22:21 */
function beside(d) {
  var b = S.b, c = S.c, v = S.v + d;
  if (v < 1) { c--; if (c < 1) { b--; if (b < 1) return null; c = COUNTS[b - 1].length; } v = COUNTS[b - 1][c - 1]; }
  else if (v > COUNTS[b - 1][c - 1]) { v = 1; c++; if (c > COUNTS[b - 1].length) { c = 1; b++; if (b > 66) return null; } }
  return [b, c, v];
}
/* What the person moves with keeps its place on the screen, though a set may have more rows than the one before: the picture after
   a swipe on it, the two buttons after a tap on one, so the thumb can stay where it is. The page is moved in the same turn as the
   new set is drawn, so nothing is seen to jump. The browser's own way of doing this is off on this page (overflow-anchor), or
   the two would add up. Near the top of the page there may be no room to hold the buttons for a shorter set: then the page ends at its
   top, and from there on they stay. thumb: where they were last held, until something else moves them. Taps go on from that very place, so that
   the half pixels that a phone rounds away never add up. */
var thumb = null;
function topOf(e) { return e.getBoundingClientRect().top; }
function hold(e, y, draw) { draw(); var by = topOf(e) - y; if (Math.abs(by) >= .5) window.scrollBy(0, by); }
function resting() { return thumb !== null && Math.abs(topOf($(".sides")) - thumb) < 1.5; }
function step(d, tapped) {
  var r = beside(d); if (!r) return false;
  var e = $(tapped ? ".sides" : "#setpic"), y = tapped && resting() ? thumb : topOf(e);
  hold(e, y, function () { var kept = $("#creedBack").hidden; go(r[0], r[1], r[2]); $("#creedBack").hidden = kept; });
  thumb = !tapped ? null : Math.abs(topOf(e) - y) < 1.5 ? y : topOf(e); return true;
}
/* the text of a Bible comes a moment after the first tiles and can bring a row more: the buttons stay, where one taps on them
   or the top of the picture is already out of sight */
function drawKept() {
  var e = $(".sides"), y = topOf(e), on = resting(); if (page !== "make" || y > window.innerHeight || !(on || topOf($("#setpic")) < $(".top").offsetHeight)) { drawMake(); return; }
  hold(e, on ? thumb : y, drawMake);
}
function drawSides() { [[-1, "#prevV", "prevV"], [1, "#nextV", "nextV"]].forEach(function (q) { var r = beside(q[0]), x = $(q[1]), n = r && refName(r[0], r[1], r[2]); x.style.visibility = r ? "" : "hidden"; if (r) { x.classList.toggle("far", r[0] !== S.b);     /* a name can take several lines: then the arrow stands in the middle of them */ x.querySelector("span").textContent = r[0] === S.b ? r[1] + ":" + r[2] : n;     /* the book is named only when it changes */ x.setAttribute("aria-label", t[q[2]] + ": " + n); } }); $("#swipeNote").hidden = learnt(); }
/* the line under the picture goes once both its ways have been used: a tap on a tile, and a swipe */
function learnt() { return store.get("swiped") === "1" && store.get("tapped") === "1"; }
function go(b, c, v) { $("#creedBack").hidden = true; S.b = b; S.c = c; S.v = v; S.value = null; S.words = null; S.quiet = false; S.wish = null; waiting = false; retry(); openPick(null); drawMake(); }

/* ---------- pickers ---------- */
var open = null, tab = null;
function openPick(k) {
  open = k; $$("[data-open]").forEach(function (x) { x.setAttribute("aria-expanded", x.dataset.open === k); });
  var p = $("#picker"); p.hidden = !k; if (!k) { p.innerHTML = ""; return; }
  var shut = '<button type="button" class="b shut" data-shut="1">' + esc(t.close) + "</button></div>";
  if (k === "b") {
    if (tab === null) tab = S.b > 39 ? 1 : 0;
    p.innerHTML = '<div class="pickbar"><button type="button" class="b" data-tab="0" aria-pressed="' + (tab === 0) + '">' + esc(t.ot) + '</button><button type="button" class="b" data-tab="1" aria-pressed="' + (tab === 1) + '">' + esc(t.nt) + "</button>" + shut +
      (tab ? bookButtons(40, 66, S.b) : bookButtons(1, 39, S.b));
  } else {
    var n = k === "c" ? COUNTS[S.b - 1].length : COUNTS[S.b - 1][S.c - 1], s = "";
    for (var i = 1; i <= n; i++) s += '<button type="button" class="b" data-' + k + '="' + i + '" aria-pressed="' + (i === S[k]) + '">' + i + "</button>";
    p.innerHTML = '<div class="pickbar">' + shut + '<div class="nums">' + s + "</div>";
  }
}
$$("[data-open]").forEach(function (x) { x.onclick = function () { tab = null; openPick(open === x.dataset.open ? null : x.dataset.open); }; });
$("#picker").onclick = function (e) {
  var x = e.target.closest("button"); if (!x) return; var d = x.dataset;
  if (d.shut) { openPick(null); $(".refs").scrollIntoView({ block: "start" }); return; }
  if (d.tab) { tab = +d.tab; openPick("b"); return; }
  S.value = null; S.words = null; S.quiet = false; S.wish = null;
  if (d.b) { S.b = +d.b; S.c = 1; S.v = 1; openPick(COUNTS[S.b - 1].length > 1 ? "c" : "v"); }
  else if (d.c) { S.c = +d.c; S.v = 1; openPick("v"); }
  else if (d.v) { S.v = +d.v; openPick(null); up(); }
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
  $("#lays").innerHTML = LAYS.map(function (k) { return '<button type="button" class="b" data-l="' + k + '">' + esc(t[k]) + "</button>"; }).join("");
  fam = prom = day = mom = null; $("#readyList").innerHTML = $("#lifeList").innerHTML = $("#greatList").innerHTML = $("#promList").innerHTML = "";
  $("#creedPic").src = src("d-cross"); buildPages(); $("#logo").innerHTML = pic("v-love"); $("#titleBtn").setAttribute("aria-label", t.app + (lang === "zh" ? "：" : ": ") + t.logoT); drawTitle(); $("#ks1").innerHTML = setPic([["b1", "c1", "e1"]], { pad: 0 }); $("#ks2").innerHTML = pic("c5"); $("#plain").innerHTML = pic("ps");
  $("#ks3").innerHTML = setPic([["b4", "k43", "b3"]], { pad: 0 }); $("#k43").textContent = "43 = " + names[42];
  $("#flow").innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return "<div>" + pic("f" + d) + d + morse(d) + "</div>"; }).join("");
  $("#blist").innerHTML = ""; $("#bookGrid").innerHTML = ""; lists();
  $("#vlist").innerHTML = $("#tlist").innerHTML = $("#qlist").innerHTML = $("#dlist").innerHTML = "";
  $("#wordTitle").textContent = fill(t.wordTitle, { n: VT.WORDS.length }); $("#promTitle").textContent = fill(t.promTitle, { n: VT.PROMISES.length });
  $("#wlist").innerHTML = ["kebaya", "kerosang", "pending", "sarong", "manek"].map(function (k) { return "<div>" + pic("w-" + k) + "<p><b>" + esc(t.w[k]) + "</b>" + esc(t.wd[k]) + "</p></div>"; }).join("");
  $("#kinds").innerHTML = "";
  $("#shareWa").href = "https://wa.me/?text=" + encodeURIComponent(t.shareMsg + " " + APP_URL);
}
/* Sin, Death and Judgment never stand alone: a verse of hope is named beside each, with its words, and one tap opens it */
function hopeBox(k) {
  var r = MATCH.HOPE[k]; if (!r) return "";
  var x = verseText(r[0], r[1], r[2]);
  return '<button type="button" class="hope" data-go="' + r.join("-") + '"><span><b>' + esc(t.hopeV) + '</b><span class="at">' + esc(held(r[0], r[1], r[2], x)) + (x.avb ? " · AVB" : "") + '</span><span lang="' + vLang(x) + '">' + esc(x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading) + "</span></span></button>";
}
document.addEventListener("click", function (e) { var x = e.target.closest("button.hope"); if (!x) return; var r = x.dataset.go.split("-"); closeAll(); if (page !== "make") visit("make"); go(+r[0], +r[1], +r[2]); up(); });
/* the two long lists of book tiles are drawn only when they are looked at */
function valueLine(k) {
  var L = VT.GROUPS.filter(function (x) { return x.indexOf(k) >= 0; })[0], more = L.slice(L.indexOf(k) + 1).some(function (x) { return MATCH.HOPE[k] && MATCH.HOPE[x] && MATCH.HOPE[x].join() === MATCH.HOPE[k].join(); });     /* more: a later tile of the group has the same verse of hope, so it is written once */
  var g = MATCH.SIGN[k], key = READY[k][0], from = g && g[0].join() !== key.join() ? (lang === "zh" ? "，" : ", ") + refName(g[0][0], g[0][1], g[0][2]) : "";
  return "<div>" + rowTo("v-" + k, "<b>" + esc(t.v[k]) + "</b>" + seen(t.vd[k] + from) + ' <span class="kv">' + esc(fill(t.keyVerse, { r: refName(key[0], key[1], key[2]) })) + "</span>") + "</div>" + (more ? "" : hopeBox(k));
}
/* what one sees in a tile: a line for each part, starting with the part itself */
function seen(s) {
  var a = s.split("\n"); if (a.length < 2) return esc(s);
  return '<span class="seen">' + a.map(function (x) { var m = /^([^:：]*[^\d:：])([:：] ?)(.+)$/.exec(x); return "<span>" + (m ? "<strong>" + esc(m[1] + m[2]) + "</strong>" + esc(m[3]) : esc(x)) + "</span>"; }).join("") + "</span>";
}
/* a row of the Key that opens the verses of its tile */
function rowTo(id, h) { return '<button type="button" class="row" data-find="' + id + '">' + pic(id) + "<span>" + h + "</span></button>"; }
function much(n) { return String(n).replace(/(\d)(?=\d{3}$)/, "$1,"); }
/* verses to start from: choose a value, then one of its verses; fam is the value being looked at */
var fam = null;
function readyShow() {
  $("#readyList").innerHTML = fam ? '<div class="nowval">' + pic("v-" + fam) + "<p><b>" + esc(t.v[fam]) + "</b>" + seen(t.vd[fam]) + "</p></div>" + hopeBox(fam) + '<div class="grid2 wide2">' + READY[fam].map(function (r) { return '<button type="button" class="b" data-go="' + r.join("-") + '">' + esc(soft(refName(r[0], r[1], r[2]))) + "</button>"; }).join("") + '</div><button type="button" class="go alt" data-fam="">' + esc(fill(t.backVals, { n: OWNS })) + "</button>" :
    grouped(function (k) { return '<button type="button" data-fam="' + k + '">' + pic("v-" + k) + esc(soft(t.v[k])) + "</button>"; });
}
/* a promise first, then its verses; prom is the promise being looked at */
var prom = null;
function promShow() {
  $("#promList").innerHTML = prom ? '<div class="nowval">' + pic("q-" + prom) + "<p><b>" + esc(t.q[prom]) + "</b>" + esc(fill(t.promWho, { w: t.qw[prom] })) + '</p></div><div class="grid2 wide2">' + PROMISEART.AT[prom].map(function (r) { return '<button type="button" class="b" data-go="' + r.join("-") + '">' + esc(soft(refName(r[0], r[1], r[2]))) + "</button>"; }).join("") + '</div><button type="button" class="go alt" data-prom="">' + esc(fill(t.promBack, { n: VT.PROMISES.length })) + "</button>" :
    "<p>" + esc(t.promPick) + "</p>" + PROMISEART.GROUPS.map(function (g, i) { return '<div class="lab">' + esc(t.qg[i]) + '</div><div class="vals">' + g.map(function (k) { return '<button type="button" data-prom="' + k + '">' + pic("q-" + k) + esc(t.q[k]) + "</button>"; }).join("") + "</div>"; }).join("");
}
$("#promList").onclick = function (e) { var x = e.target.closest("button"); if (!x) return; if (x.dataset.prom !== undefined) { prom = x.dataset.prom || null; promShow(); $("#proms").scrollIntoView({ block: "start" }); } else { var r = x.dataset.go.split("-"), k = prom; $("#proms").open = false; prom = null; $("#promList").innerHTML = ""; go(+r[0], +r[1], +r[2]); S.value = k; drawMake(); up(); } };
/* a verse from the words someone remembers (src/seek.js), typed in any of the three languages, whatever language the app is in: Chinese
   signs are looked for in the Chinese text, Latin letters in the English and in the Malay, and each verse stands in the Bible it was
   found in. SEEN is what is on the screen: parts, each { by: the texts a verse is shown in, list, n: how many are written, spots }.
   It looks again when the words, the language or the text change, and a moment after the last letter */
var SEEN = null, AVBAT = Object.keys(AVB).map(function (k) { return k.split("-").map(Number); }).sort(function (a, b) { return index(a[0], a[1], a[2]) - index(b[0], b[1], b[2]); }), KNOWN = {}, seekClock;
Object.keys(READY).forEach(function (k) { READY[k].forEach(function (r) { KNOWN[index(r[0], r[1], r[2])] = 1; }); }); AVBAT.forEach(function (r) { KNOWN[index(r[0], r[1], r[2])] = 1; });
var AVBTEXT = AVBAT.map(function (r) { return AVB[r.join("-")]; }), FILE = { en: "kjv", zh: "cuv", ms: "avb" }, SHORT = { kjv: "KJV", cuv: "CUV", avb: "AVB" };
function lineAt(i) { for (var b = 1; b < 66 && START[b][0] <= i; ) b++; var p = place(b, i); return [b, p[0], p[1]]; }
/* someone may type the reference itself, with the book's name in any of the languages: John 3:16, 约翰福音3:16, Yohanes 3:16 -> [b, c, v, language] */
function named(q) {
  var m = /^(.*?[^\d\s:.])[\s第]*(\d+)(?:[\s:.：章篇第]+(\d+))?[\s节章篇]*$/.exec(q.trim()), k, b = 0, l, c, v; if (!m) return null;
  k = m[1].toLowerCase().replace(/[\s.-]/g, "").replace(/^psalm$/, "psalms"); if (k.length < 2) return null;
  var all = [lang || "en", "en", "ms", "zh"], at = function (x, whole) { return BOOKS[x].findIndex(function (n) { n = n.toLowerCase().replace(/[\s-]/g, ""); return whole ? n === k : n.indexOf(k) === 0; }) + 1; };
  [true, false].some(function (whole) { return all.some(function (x) { b = at(x, whole); l = x; return b; }); });
  if (b && COUNTS[b - 1].length === 1 && !m[3]) { c = 1; v = +m[2]; } else { c = +m[2]; v = +(m[3] || 1); }
  return b && valid(b, c, v) ? [b, c, v, l] : null;
}
/* one verse found: its place, the Bible it stands in, and its words with the marks; twice or three times where the words came from more than one text */
function seekRow(p, r) {
  var h = p.by.map(function (l) {
    var id = FILE[l]; if (id === "avb" && !AVB[r.join("-")]) return "";
    var x = textIn(id, r[0], r[1], r[2]), out = "", from = 0, spots; if (x.state !== "ok") return ""; spots = p.spots(x.text, l); if (p.by.length > 1 && !spots.length) return "";
    spots.forEach(function (q) { out += esc(x.text.slice(from, q[0])) + "<mark>" + esc(x.text.slice(q[0], q[0] + q[1])) + "</mark>"; from = q[0] + q[1]; });
    return "<b>" + esc(held(r[0], r[1], r[2], x)) + " · " + (l === "zh" && lang === "zh" ? "和合本" : SHORT[id]) + '</b><span lang="' + (l === "zh" ? "zh-Hans" : l) + '">' + out + esc(x.text.slice(from)) + "</span>";
  }).join("");
  return h && '<button type="button" data-verse="' + r.join("-") + '">' + h + "</button>";
}
function seekPart(p, i) {
  return (p.head ? '<div class="lab">' + esc(p.head) + "</div>" : "") + p.list.slice(0, p.n).map(function (r) { return seekRow(p, r); }).join("") + seekMore(p, i) + (p.by.indexOf("ms") >= 0 && p.list.length ? "<p>" + esc(t.srcAvb) + "</p>" : "");
}
function seekMore(p, i) { return p.list.length > p.n ? '<button type="button" class="go" data-more="' + i + '">' + esc(t.seekMore) + "</button>" : ""; }
function many(n) { return n === 1 ? t.findOne : fill(t.findMany, { n: much(n) }); }
/* the parts for these words, and what to say of them; null: too little was typed */
function seekFor(q) {
  var han = /[㐀-鿿]/.test(q), latin = /[a-z]/i.test(q), first = function (i) { return KNOWN[i]; }, sp = lang === "zh" ? "" : " ", X = {}, on, cross, best;
  function look(l) { var x = l === "ms" ? SEEK.find(l, q, AVBTEXT, function () { return true; }) : SEEK.find(l, q, TEXT[FILE[l]], first); return x && { by: [l], list: x.list.map(l === "ms" ? function (i) { return AVBAT[i]; } : lineAt), n: 20, spots: x.spots, most: x.most, best: x.best, share: x.list.length / (l === "ms" ? AVBAT.length : 31102) }; }
  function told(p) { return t.seekBy[p.by[0]] + many(p.list.length) + (p.by[0] === "ms" ? (lang === "zh" ? "。" : ". ") + fill(t.seekAvb, { n: AVBAT.length }) : ""); }
  function mixed() {
    var ms = new Array(31102), zh = TEXT.cuv; AVBAT.forEach(function (r, i) { ms[index(r[0], r[1], r[2])] = AVBTEXT[i]; }); for (var i = 0; i < 31102; i++) if (!ms[i]) ms[i] = "";
    var x = SEEK.cross(q, TEXT.kjv, zh, ms, first); return x.list.length ? { by: [lang].concat(["zh", "en", "ms"].filter(function (l) { return l !== lang; })), list: x.list.map(lineAt), n: 20, spots: x.spots } : null;
  }
  (han ? ["zh"] : []).concat(latin ? ["en", "ms"] : []).forEach(function (l) { X[l] = look(l); });
  if (!Object.keys(X).some(function (l) { return X[l]; })) return null;
  if (han && latin) { cross = mixed(); if (cross) return { says: fill(t.seekMix, { n: many(cross.list.length) }), parts: [cross] }; }
  on = Object.keys(X).map(function (l) { return X[l]; }).filter(function (p) { return p && p.list.length && !p.most; });
  /* a language that has only longer words beginning so gives way to one that has the word itself: dia is Malay, and not the diadem */
  best = Math.min.apply(null, on.map(function (p) { return p.best; })); if (!han && on.length > 1 && best < 3) on = on.filter(function (p) { return p.best < 3; });
  on.sort(function (a, b) { return (b.by[0] === lang) - (a.by[0] === lang) || b.share - a.share; });
  if (on.length > 1) { on.forEach(function (p) { p.n = 10; p.head = told(p); }); return { says: han ? t.seekMost : t.seekTwo, parts: on }; }
  if (on.length) return { says: (han && latin ? t.seekMost + sp : "") + told(on[0]), parts: on };
  if (!han && (cross = mixed())) return { says: fill(t.seekMix, { n: many(cross.list.length) }), parts: [cross] };
  on = Object.keys(X).map(function (l) { return X[l]; }).filter(function (p) { return p && p.list.length; }).sort(function (a, b) { return (b.by[0] === lang) - (a.by[0] === lang); }).slice(0, 1);
  return on.length ? { says: t.seekMost, parts: on } : { says: "", parts: [] };
}
function seekShow() {
  if (!$("#seek").open) return;
  var q = $("#seekIn").value, all = fill(t.seekIn, { n: much(31102), m: AVBAT.length }), says = all, r = named(q), x, h = "", lost;
  SEEN = null; HAN = r ? r[3] === "zh" : /[㐀-鿿]/.test(q); lost = (HAN ? ["cuv"] : []).concat((r ? !HAN : /[a-z]/i.test(q)) ? ["kjv"] : []).filter(function (id) { return !TEXT[id]; });
  if (lost.length) { ensureText(); says = lost.some(function (id) { return failed[id]; }) ? t.textFail : t.loading; h = says === t.textFail ? '<button type="button" data-again="1"><b>' + esc(t.again) + "</b></button>" : ""; }
  else if (r) { x = r[3] === "ms" && !AVB[r.slice(0, 3).join("-")] ? lang === "zh" && TEXT.cuv ? "zh" : "en" : r[3]; SEEN = [{ by: [x], list: [r.slice(0, 3)], n: 20, spots: function () { return []; } }]; says = t.seekBy[x] + t.findOne; }
  else if ((x = seekFor(q))) { SEEN = x.parts; says = x.says || t.seekNo + (lang === "zh" ? "" : " ") + all; }
  else if (q.trim().length > 1) says = t.seekNo + (lang === "zh" ? "" : " ") + all;
  $("#seekSays").textContent = says; $("#seekList").innerHTML = SEEN ? SEEN.map(seekPart).join("") : h;
}
$("#seekIn").addEventListener("input", function (e) { if (e.isComposing) return; clearTimeout(seekClock); seekClock = setTimeout(seekShow, 180); });
$("#seekIn").addEventListener("compositionend", function () { clearTimeout(seekClock); seekClock = setTimeout(seekShow, 30); });
$("#seekIn").addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) { clearTimeout(seekClock); seekShow(); e.target.blur(); } });     /* the keyboard goes, the verses stay */
/* the bar at the foot gives way while the keyboard is up, and comes back with it gone, however it goes */
function typing() { var v = window.visualViewport; document.documentElement.classList.toggle("typing", !!v && document.activeElement === $("#seekIn") && v.height < window.innerHeight - 120); }
if (window.visualViewport) window.visualViewport.addEventListener("resize", typing);
["focus", "blur"].forEach(function (n) { $("#seekIn").addEventListener(n, function () { setTimeout(typing, 0); }); });
/* the words and the verses found stay in the closed row, for the next look */
$("#seekList").onclick = function (e) {
  var x = e.target.closest("button"), p, a; if (!x) return; if (x.dataset.again) { retryNow(); seekShow(); return; }
  if (x.dataset.more) { p = SEEN[x.dataset.more]; a = p.n; p.n += 20; x.insertAdjacentHTML("beforebegin", p.list.slice(a, p.n).map(function (r) { return seekRow(p, r); }).join("")); if (p.list.length <= p.n) x.remove(); return; }
  var r = x.dataset.verse.split("-").map(Number); $("#seek").open = false; go(r[0], r[1], r[2]); up();
};
/* a verse for this moment (MATCH.MOMENTS): praise, a Christian's day, church life, those who suffer, hard times, a family in mourning. mom is the thing being looked at,
   as "group/thing". A verse opens with the tile of its thing where the tile fits it; for a family in mourning, in quiet colours */
var mom = null;
function momOf(x) { var a = x.split("/"), g = MATCH.MOMENTS.filter(function (q) { return q[0] === a[0]; })[0][1][a[1]]; return { group: a[0], key: a[1], tile: g.tile, at: g.at }; }
function momShow() {
  var g = mom && momOf(mom), pics = function (group, id) { return inTone(group === "mourn", function () { return pic(id); }); };
  $("#lifeList").innerHTML = g ? '<div class="nowval">' + pics(g.group, g.tile) + "<p><b>" + esc(t.mm[g.key][0]) + "</b>" + esc(t.mm[g.key][1]) + "</p></div>" + (g.group === "mourn" ? "<p>" + esc(t.momQuiet) + "</p>" : t.wish[g.key] ? "<p>" + esc(t.momWish) + "</p>" : "") + '<div class="grid2 wide2">' + g.at.map(function (r) { return '<button type="button" class="b" data-go="' + r.join("-") + '">' + esc(soft(refName(r[0], r[1], r[2]))) + "</button>"; }).join("") + '</div><button type="button" class="go alt" data-mom="">' + esc(t.momBack) + "</button>" :
    "<p>" + esc(t.momPick) + "</p>" + MATCH.MOMENTS.map(function (q) { return '<div class="lab">' + esc(t.mg[q[0]]) + "</div>" + (q[0] === "mourn" ? "<p>" + esc(t.momQuiet) + "</p>" : "") + '<div class="vals">' + Object.keys(q[1]).map(function (k) { return '<button type="button" data-mom="' + q[0] + "/" + k + '">' + pics(q[0], q[1][k].tile) + esc(soft(t.mm[k][0])) + "</button>"; }).join("") + "</div>"; }).join("");
}
$("#lifeList").onclick = function (e) {
  var x = e.target.closest("button"); if (!x) return;
  if (x.dataset.mom !== undefined) { var from = mom; mom = x.dataset.mom || null; momShow(); (from && !mom && $('#lifeList [data-mom="' + from + '"]') || $("#life")).scrollIntoView({ block: mom ? "start" : "center" }); return; }
  var r = x.dataset.go.split("-").map(Number), g = momOf(mom), k = g.tile.slice(2); $("#life").open = false; mom = null; $("#lifeList").innerHTML = "";
  go(r[0], r[1], r[2]); S.quiet = g.group === "mourn"; S.wish = t.wish[g.key] ? g.key : null;
  if (g.tile[0] === "d") laid(g.tile); else if (!TEXT.kjv || fitsValue(k, autoValue(r[0], r[1], r[2]))) S.value = k;
  drawMake(); up();
};
/* the great days in the order of the Gospel; day is the one being looked at. A verse opens with the tile of its day in the set */
var day = null;
function greatShow() {
  var g = day && MATCH.GREAT[day];
  $("#greatList").innerHTML = g ? '<div class="nowval">' + pic(g.tile) + "<p><b>" + esc(t.gd[day][0]) + "</b>" + esc(t.gd[day][1]) + '</p></div><div class="grid2 wide2">' + g.at.map(function (r) { return '<button type="button" class="b" data-go="' + r.join("-") + '">' + esc(soft(refName(r[0], r[1], r[2]))) + "</button>"; }).join("") + '</div><button type="button" class="go alt" data-day="">' + esc(t.greatBack) + "</button>" :
    "<p>" + esc(t.greatPick) + "</p>" + t.greatRow.map(function (row, i) { return '<div class="lab">' + esc(row) + '</div><div class="vals">' + Object.keys(MATCH.GREAT).slice(i * 3, i * 3 + 3).map(function (k, j) { return '<button type="button" data-day="' + k + '">' + pic(MATCH.GREAT[k].tile) + "<b>" + (i * 3 + j + 1) + "</b>" + esc(soft(t.gd[k][0])) + "</button>"; }).join("") + "</div>"; }).join("");
}
$("#greatList").onclick = function (e) {
  var x = e.target.closest("button"); if (!x) return;
  if (x.dataset.day !== undefined) { day = x.dataset.day || null; greatShow(); $("#great").scrollIntoView({ block: "start" }); return; }
  var r = x.dataset.go.split("-"), q = MATCH.GREAT[day].tile; $("#great").open = false; day = null; $("#greatList").innerHTML = "";
  go(+r[0], +r[1], +r[2]); layTile(q); up();
};
/* a list lays its own tile with the verse it opens: a word tile among the words, any other in the heart of the set */
function layTile(id) { var k = id.slice(2); if (id[0] === "d") { if (wordsNow().indexOf(k) < 0) toggleWord(k); } else { S.value = k; drawMake(); } }
/* the Apostles' Creed: every line with its tile and its verse; a tap opens the verse with that tile in the set */
var creedNow = "";
function drawCreed() {
  if (page !== "creed") return;
  var L = CREED[lang || "en"], old = lang === "zh" ? "zh-Hans" : t.html;
  var h = CREED.PARTS.map(function (from, p) {
    var to = CREED.PARTS[p + 1] || L.length, out = "";
    for (var i = from; i < to; i++) { var q = CREED.LINES[i], x = verseText(q[1], q[2], q[3]);
      out += '<li><button type="button" data-line="' + i + '">' + pic(q[0]) + '<span><b lang="' + old + '">' + esc(L[i]) + '</b><span class="at">' + esc(held(q[1], q[2], q[3], x)) + (x.avb ? " · AVB" : "") + '</span><span lang="' + vLang(x) + '">' + esc(x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading) + "</span></span></button>" + (q[0][0] === "v" ? hopeBox(q[0].slice(2)) : "") + (i === CREED.HELL ? "<p>" + esc(t.creedHell) + "</p>" : i === CREED.CHURCH ? "<p>" + esc(t.creedCath) + "</p>" : "") + "</li>"; }
    return "<h3>" + esc(t.creedParts[p]) + '</h3><ul class="creed">' + out + "</ul>";
  }).join("") + (lang === "ms" ? "<p>" + esc(t.srcAvb) + "</p>" : "");
  if (h !== creedNow) $("#creed").innerHTML = creedNow = h;     /* unchanged: the page keeps its pictures and its place */
}
/* the way back on a verse that another screen opened; null: none */
var fromCreed = null;
function wayBack(x) { var k = wayOf(x); fromCreed = x; $("#backTo").textContent = k === "find" ? t.findBack : k === "creed" ? t.creedBack : words(k).back; $("#creedBack").hidden = x === null; }
/* the screen it leads to: a number is a line of the Creed, "prayer-3" a line of the Lord's Prayer, "gather" the steps to read together */
function wayOf(x) { return typeof x === "string" ? x.split("-")[0] : "creed"; }
$("#creed").onclick = function (e) {
  var x = e.target.closest("[data-line]"); if (!x) return; var i = +x.dataset.line, q = CREED.LINES[i];
  visit("make"); go(q[1], q[2], q[3]);
  layTile(q[0]); wayBack(i);
};
$("#creedBack").onclick = function () { var i = fromCreed, k = wayOf(i); if (at && STEPS[at - 1] && STEPS[at - 1].p === k) { goBack(); return; } if (k === "find") { findOpen(FIND.id); return; } turn(k); var x = $("#" + k + ' [data-line="' + (k === "creed" ? i : i.split("-")[1]) + '"]'); if (x) x.scrollIntoView({ block: "center" }); };
/* ---------- the Lord's Prayer, "Gather round this verse" and the good news (src/pages.js, src/news.js) ----------
   Each is a page with an address of its own, opened from Make like the Creed. */
var SIDE = { creed: 1, prayer: 1, gather: 1, news: 1 }, themeNow = {}; Object.keys(THEMES).forEach(function (k) { SIDE[k] = 1; });     /* none of the four screens of the bar */
/* verses side by side, joined: their words, where they stand, and the Bible they come from */
function joined(list) {
  var xs = list.map(function (r) { return verseText(r[0], r[1], r[2]); }), a = list[0], z = list[list.length - 1], bad = xs.filter(function (x) { return x.state !== "ok"; })[0];
  return { ref: refName(a[0], a[1], a[2]) + (list.length > 1 ? "-" + z[2] : ""), avb: xs[0].avb, lang: vLang(xs[0]), text: bad ? bad.state === "failed" ? t.textFail : t.loading : xs.map(function (x) { return x.text; }).join(lang === "zh" ? "" : " ") };
}
/* a page of src/themes.js: a line has its tile, its name, one line on it, and its verses in full */
/* the passage of the New Testament under a line: its words, and its place, which opens it in tiles */
function newWord(l) { var x = joined(l); return '<blockquote class="aloud"><p lang="' + x.lang + '">' + esc(x.text) + '</p><div class="pass"><button type="button" data-rest="' + l[0].join("-") + '">' + esc(x.ref) + (x.avb ? " · AVB" : "") + "</button></div></blockquote>"; }
/* every line of a page of src/themes.js that opens: its lines, then its days */
function opens(o) { return o.AT.concat(o.DAYS || []); }
/* the day of December, 1 to 24, or 0 */
function adventDay() { var d = new Date(); return d.getMonth() === 11 && d.getDate() < 25 ? d.getDate() : 0; }
function dayTiles(o, w) {
  var now = adventDay();
  return "<h3>" + esc(w.daysT) + "</h3><p>" + esc(w.daysNote) + '</p><div class="vals dayset">' + o.DAYS.map(function (q, n) { var r = q[1], is = now === n + 1;
    return '<button type="button" data-line="' + (o.AT.length + n) + '"' + (is ? ' class="today" aria-current="date"' : "") + ">" + pic(q[0]) + "<b>" + (n + 1) + (is ? " <span>" + esc(w.today) + "</span>" : "") + "</b>" + esc(soft(refName(r[0], r[1], r[2]))) + "</button>"; }).join("") + "</div>";
}
function drawTheme(k) {
  var o = THEMES[k], w = words(k), quote = function (l) { var x = joined(l); return '<blockquote class="aloud"><p lang="' + x.lang + '">' + esc(x.text) + '</p><p class="at">' + esc(x.ref) + (x.avb ? " · AVB" : "") + "</p></blockquote>"; };
  var h = (o.open ? quote(o.open) : "") + o.parts.map(function (from, p) { var to = o.parts[p + 1] || o.AT.length;
    return "<h3>" + esc(w.parts[p]) + '</h3><ul class="creed">' + o.AT.slice(from, to).map(function (q, n) { var i = from + n, x = joined(q.slice(1));
      return '<li><button type="button" data-line="' + i + '">' + pic(q[0]) + '<span class="by"><b lang="' + t.html + '">' + (o.count ? i + 1 + ". " : "") + esc(soft(t.v[q[0].slice(2)])) + "</b><span>" + esc(w.say[i]).replace(/\S+-(?:Nya|Mu|Ku)\b/g, "<one-line>$&</one-line>") + '</span></span><span class="under"><span class="at">' + esc(x.ref) + (x.avb ? " · AVB" : "") + '</span><span lang="' + x.lang + '">' + esc(x.text) + "</span></span></button>" + (o.WITH ? "<p>" + esc(w.nt[i]) + "</p>" + newWord(o.WITH[i]) : "") + passages(o.REST[i]) + "</li>"; }).join("") + "</ul>" + (o.DAYS && !p ? dayTiles(o, w) : ""); }).join("") +
    "<h3>" + esc(w.endT) + "</h3>" + quote(o.end) + "<div><p>" + esc(w.after) + "</p>" + passages(o.after) + '</div><button type="button" class="go" data-news="1">' + esc(w.news) + "</button><p>" + esc(w.note) + "</p>" + (lang === "ms" ? "<p>" + esc(t.srcAvb) + "</p>" : "");
  if (h !== themeNow[k]) $("#" + k).innerHTML = themeNow[k] = h;
}
var FORM = "home", prayerNow = "", newsNow = "", gatherNow = "";     /* FORM: the steps for home or for a group */
function words(k) { return (THEMES[k] || (k === "news" ? NEWS : PAGES[k.toUpperCase()]))[lang || "en"]; }
/* the passages that a step or a line rests on; a tap opens one */
function passages(list) { return list && list.length ? '<div class="pass">' + list.map(function (r) { return '<button type="button" data-rest="' + r.join("-") + '">' + esc(refName(r[0], r[1], r[2])) + "</button>"; }).join("") + "</div>" : ""; }
function buildPages() {
  var p = words("prayer"), g = words("gather"), row = function (k, id, w) { return '<button type="button" data-page="' + k + '">' + pic(id) + "<span><b>" + esc(w.title) + "</b>" + esc(w.row) + '</span><i class="ar" aria-hidden="true"></i></button>'; };
  $("#prayerGo").textContent = p.title; $("#newsGo").textContent = words("news").title;
  Object.keys(THEMES).forEach(function (k) { var w = words(k); $("#" + k + "Go").textContent = $("#" + k + "T").textContent = w.title; $("#" + k + "Goal").textContent = w.goal; });
  $("#prayerT").textContent = p.title; $("#prayerGoal").textContent = p.goal;
  $("#gatherT").textContent = g.title; $("#gatherGoal").textContent = g.goal; $("#gatherPrint").textContent = g.print; $("#gatherSend").textContent = g.send;
  $("#gatherCard").innerHTML = row("gather", "v-unity", g);
  $("#newsT").textContent = words("news").title; $("#newsGoal").textContent = words("news").goal; $("#newsSend").textContent = words("news").send;
}
/* a line with its tile, its words, one line on it and its verse */
function lineRow(i, q, head, own, say) {
  var x = verseText(q[1], q[2], q[3]);
  return '<button type="button" data-line="' + i + '">' + pic(q[0]) + '<span><b lang="' + (own && lang === "zh" ? "zh-Hans" : t.html) + '">' + esc(soft(head)) + "</b><span>" + esc(say) + '</span><span class="at">' + esc(held(q[1], q[2], q[3], x)) + (x.avb ? " · AVB" : "") + '</span><span lang="' + vLang(x) + '">' + esc(x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading) + "</span></span></button>";
}
function drawPages() {
  var P = PAGES.PRAYER, w, h, x, q, hard, G2;
  if (THEMES[page]) drawTheme(page);
  if (page === "prayer") { w = words("prayer");
    h = '<ul class="creed">' + w.L.map(function (s, i) { return "<li>" + lineRow(i, P.AT[i], s, true, w.how[i]) + (w.notes[i] ? "<p>" + esc(w.notes[i]) + "</p>" : "") + passages(P.REST[i]) + "</li>"; }).join("") + "</ul><p>" + esc(w.from) + "</p>" + (lang === "ms" ? "<p>" + esc(t.srcAvb) + "</p>" : "");
    if (h !== prayerNow) $("#prayer").innerHTML = prayerNow = h; }
  if (page === "news") { w = words("news");
    h = '<ul class="creed">' + w.L.map(function (s, i) { return "<li>" + lineRow(i, NEWS.AT[i], s[0], false, s[1]) + hopeBox(NEWS.AT[i][0].slice(2)) + passages(NEWS.REST.L[i]) + "</li>"; }).join("") + "</ul><h3>" + esc(w.endT) + '</h3><ol class="doing">' + w.end.map(function (s, i) { return "<li><p>" + esc(s) + "</p>" + (w.end[i + 1] ? "" : '<blockquote class="aloud">' + w.pray.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</blockquote>") + passages(NEWS.REST.end[i]) + "</li>"; }).join("") + '</ol><button type="button" class="go" data-pray="1">' + esc(words("gather").toPrayer) + "</button>" + (lang === "ms" ? "<p>" + esc(t.srcAvb) + "</p>" : "") + "<div><p>" + esc(w.sendNote) + "</p>" + passages(NEWS.REST.sendNote) + "</div>";
    if (h !== newsNow) $("#news").innerHTML = newsNow = h; }
  if (page === "gather") { w = words("gather"); G2 = PAGES.GATHER.REST; x = verseText(S.b, S.c, S.v); hard = !!TEXT.kjv && !may(S.b, S.c, S.v);
    $("#gatherForm").innerHTML = ["home", "group"].map(function (k) { return '<button type="button" class="b" data-form="' + k + '" aria-pressed="' + (FORM === k) + '">' + esc(w[k]) + "</button>"; }).join("");
    $("#gatherHard").hidden = !hard; $("#gatherHard").innerHTML = hard ? '<div class="card"><p>' + esc(w.hard) + "</p>" + passages(G2.hard) + "</div>" : "";
    q = inTone(S.quiet, function () { return setPic(rows(), null, refName(S.b, S.c, S.v)); });
    h = "<h3>" + esc(held(S.b, S.c, S.v, x)) + '</h3><p class="vtext" lang="' + vLang(x) + '">' + esc(x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading) + "</p><p>" + esc(vSrc(x)) + "</p>" + hopeBox(current().value);
    $("#gatherVerse").innerHTML = h; $("#gatherPic").innerHTML = q;
    h = "<div><h3>" + esc(w[FORM]) + "</h3>" + passages(G2[FORM]) + "</div><p>" + esc(w.restT) + '</p><ol class="doing">' + stepsNow().map(function (s, i, a) { return "<li><b>" + esc(s.t) + "</b><p>" + esc(s.s) + "</p>" + passages(s.at) + (FORM === "group" && i === a.length - 1 ? '<button type="button" class="b" data-pray="1">' + esc(w.toPrayer) + "</button>" : "") + "</li>"; }).join("") + '</ol><div class="card stack words2">' + ["free"].concat(FORM === "group" ? "safe" : [], "tiles").map(function (k) { return "<div><p>" + esc(w[k]) + "</p>" + passages(G2[k]) + "</div>"; }).join("") + "</div>";
    if (h !== gatherNow) $("#gather").innerHTML = gatherNow = h;
    $("#gatherSend").href = "https://wa.me/?text=" + encodeURIComponent(gatherCaption()); }
}
/* the steps of the open form, as { t: title, s: what to do, at: the passages }. A hard verse carries no word tiles, so nobody is asked to choose one */
function stepsNow() {
  var w = words("gather"), k = FORM === "group" ? "G" : "H", pick = FORM === "group" ? 3 : 2, hard = !!TEXT.kjv && !may(S.b, S.c, S.v);
  return w[k].map(function (s, i) { return { t: s[0], s: s[1].replace("{A}", w.pray), at: PAGES.GATHER.REST[k][i] }; }).filter(function (s, i) { return !hard || i !== pick; });
}
function refsIn(list) { return " (" + list.map(function (r) { return refName(r[0], r[1], r[2]); }).join(lang === "zh" ? "；" : "; ") + ")"; }
/* what goes to WhatsApp from this page: the verse as always, then the steps of the open form, and the link that opens them */
function gatherCaption() {
  var w = words("gather"), x = verseText(S.b, S.c, S.v), h = hopeFor(), hard = !!TEXT.kjv && !may(S.b, S.c, S.v), R = PAGES.GATHER.REST;
  return w.title + "\n\n" + held(S.b, S.c, S.v, x) + (x.state === "ok" ? "\n" + x.text + "\n" + within(credit(x)) : "") + (h ? hopeWords(h) : "") + (hard ? "\n\n" + w.hard + refsIn(R.hard) : "") +
    "\n\n" + stepsNow().map(function (s, i) { return i + 1 + ". " + s.t + (lang === "zh" ? "：" : ": ") + s.s + refsIn(s.at); }).join("\n") + (FORM === "group" ? "\n\n" + w.safe + refsIn(R.safe) : "") + "\n\n" + APP_URL + "#" + gatherHash();
}
function gatherHash() { return FORM + "-" + hash(current().value); }
function gatherAsked() { var m = /^#(home|group)-([vm]-.+)$/.exec(location.hash); if (!m || !fromHash(m[2])) return false; FORM = m[1]; return true; }
/* the screen that the address asks for, other than a verse; null: none */
function asks(f) { var h = location.hash.slice(1); return h === "creed" || h === "prayer" || h === "news" || h === "read" || THEMES[h] ? h : tileAsked(f) ? "find" : gatherAsked() ? "gather" : null; }
["prayer", "news", "gather"].concat(Object.keys(THEMES)).forEach(function (k) {
  $("#p-" + k).addEventListener("click", function (e) {
    var x = e.target.closest("[data-line],[data-rest],[data-form],[data-pray],[data-news]"), d = x && x.dataset, r, i; if (!x) return;
    if (d.form) { FORM = d.form; drawPages(); getReady(); mark("replaceState"); return; }
    if (d.pray || d.news) { visit(d.pray ? "prayer" : "news"); return; }
    if (d.rest) { r = d.rest.split("-"); i = x.closest("li") && x.closest("li").querySelector("[data-line]"); visit("make"); go(+r[0], +r[1], +r[2]); wayBack(k + (k === "gather" ? "" : "-" + (i ? i.dataset.line : 0))); return; }
    r = (THEMES[k] ? opens(THEMES[k]) : (k === "news" ? NEWS : PAGES.PRAYER).AT)[+d.line]; if (THEMES[k]) r = [r[0]].concat(r[1]); visit("make"); go(r[1], r[2], r[3]); layTile(r[0]); wayBack(k + "-" + d.line);
  });
});
$("#gatherPic").addEventListener("click", function (e) { var i = e.target.closest("img"); if (i) knowTile(tileAt(i, e.clientX, e.clientY), null); });
/* to print: the sheet with the tiles, as from Make, and a second page with the steps */
$("#gatherPrint").onclick = function () {
  var r = rows(), svg = finestSet(), w = words("gather"), name = refName(S.b, S.c, S.v), R = PAGES.GATHER.REST, x = verseText(S.b, S.c, S.v), h = hopeFor(), hard = !!TEXT.kjv && !may(S.b, S.c, S.v);
  var more = [{ s: w.title + (lang === "zh" ? "：" : ": ") + w[FORM], big: 1 }, { s: w.goal }, { s: held(S.b, S.c, S.v, x), head: 1 }].concat(x.state === "ok" ? [{ s: x.text }, { s: credit(x), small: 1 }] : [], h ? [{ s: h.label + (lang === "zh" ? "：" : ": ") + h.ref + (h.text ? " " + h.text : ""), small: 1 }] : [], hard ? [{ s: w.hard + refsIn(R.hard) }] : [],
    stepsNow().map(function (s, i) { return { s: i + 1 + ". " + s.t, head: 1, then: { s: s.s + refsIn(s.at) } }; }), ["free"].concat(FORM === "group" ? "safe" : [], "tiles").map(function (k, i) { return { s: w[k] + refsIn(R[k]), small: 1, gap: !i }; }), [{ s: w.cut, small: 1 }]);
  var one = prints(svg, r[0].length, r.length, fileName() + "-" + FORM, name, fill(t.inTiles, { r: name }), [].concat.apply([], r), S.quiet)[0];
  one.say = function (apple) { return fill(w.sheet, { mm: PDF.plan(r[0].length, r.length).mm }) + (apple ? (lang === "zh" ? "" : " ") + t.pdfIos : ""); };
  one.make = function () { return PDF.sheet({ svg: svg, across: r[0].length, down: r.length, name: name, note: function (mm) { return [name, fill(t.pdfNote, { mm: mm })]; }, more: more }); };
  save([one], this, 0, w.title);
};
/* the good news goes out as its seven tiles in one row of pictures, with the verses named in the words */
function newsCaption() { var w = words("news"); return w.first + "\n\n" + w.L.map(function (s, i) { var r = NEWS.AT[i]; return s[0] + (lang === "zh" ? "：" : ": ") + refName(r[1], r[2], r[3]); }).join("\n") + "\n\n" + w.endT + "\n" + w.end.map(function (s, i) { return (i + 1) + ". " + s; }).join("\n") + "\n\n" + w.pray.join("\n") + "\n\n" + APP_URL + "#news"; }
/* The picture is the same in every language, so it is drawn once. The page has no Save picture button: where the phone does not take the
   picture, the next tap opens WhatsApp with the words alone */
var newsFile = null, newsBare = false;
function newsSay(k) { var x = $("#p-news .sendnote"); x.textContent = t[k]; x.hidden = false; }
$("#newsSend").onclick = function (e) {
  var say = newsCaption(), had = newsFile, a, q; if (!canSend() || newsBare) { newsBare = false; this.href = "https://wa.me/?text=" + encodeURIComponent(say); return; } e.preventDefault();
  function go(f) {
    newsFile = f; if (isApple()) { newsSay("newsCopied"); try { navigator.clipboard.writeText(say).catch(function () { newsSay("waPick"); }); } catch (e) { newsSay("waPick"); } }
    return navigator.share({ files: [f], text: say });
  }
  function wrong(e) { if (e && e.name === "AbortError") return; console.warn(e); if (e && e.name === "NotAllowedError" && !had && newsFile) { newsSay("waAgain"); return; } newsBare = true; newsSay("newsFail"); }
  if (had) { try { go(had).catch(wrong); } catch (e) { wrong(e); } return; }
  a = NEWS.AT.map(function (r) { return r[0]; }); q = sized(finest(function () { return VT.setSVG([[a[0], a[1], a[2]], [a[3], "ps", a[4]], [a[5], "ps", a[6]]]); }), 1600);
  toPicture(q.svg, q.w, q.h, q.h, "image/jpeg").then(function (b) { return go(new File([b], "good-news.jpg", { type: "image/jpeg" })); }).catch(wrong);
};
/* ---------- every verse with one tile, book by book ----------
   A word tile: every verse whose King James words hold it, also where the app laid other tiles, or none because the verse is hard.
   A value, a promise or a great day: the verses it fits, the same ones that offer it on Make. */
var FIND = { id: "d-water", open: [] }, FOUND = {};
function inVerse(id, k, b, c, v) {
  var s = sense(b, c, v); if (id[0] === "d") return !off("d", k, b, c, v) && WORDLIST.spots(s, k).length > 0;
  if ((MATCH.HAND[[b, c, v].join("-")] || []).indexOf(k) < 0 && !promiseHere(k, b, c, v) && !(k === "spirit" && MATCH.spirit(s)) && !MATCH.may(s, k)) return false;
  var a = autoValue(b, c, v); return a.fits && a.list.indexOf(k) >= 0;     /* The Word only where the verse speaks of it, not where it fills an empty place */
}
/* per book the verses, as [chapter, verse] */
function versesOf(id) {
  var key = lang + id, k = id.slice(2); if (FOUND[key]) return FOUND[key];
  var out = COUNTS.map(function (chs, b) { var a = []; chs.forEach(function (n, c) { for (var v = 1; v <= n; v++) if (inVerse(id, k, b + 1, c + 1, v)) a.push([c + 1, v]); }); return a; });
  return FOUND[key] = out;
}
function canFind(id) { return /^[dvq]-/.test(id) && id !== "ps"; }
/* the words of a verse, with the words that chose the tile marked where they are the words on the screen */
function marked(id, x, b, c, v) {
  if ((x.avb || lang === "zh") && id[0] !== "d") return esc(x.text);
  var k = id.slice(2), a = [], w, i, out = "", from = 0;
  if (id[0] === "d") a = x.avb ? ZHWORDS.spotsMs(x.text, k) : (lang === "zh" ? ZHWORDS : WORDLIST).spots(x.text, k);
  else if (MATCH.may(x.text, k)) { w = MATCH.read(x.text).filter(function (y) { return y.value === k; })[0]; i = w ? x.text.toLowerCase().indexOf(w.word.toLowerCase()) : -1; if (i >= 0) a = [[i, w.word.length]]; }
  a.forEach(function (q) { out += esc(x.text.slice(from, q[0])) + "<mark>" + esc(x.text.slice(q[0], q[0] + q[1])) + "</mark>"; from = q[0] + q[1]; });
  return out + esc(x.text.slice(from));
}
function bookVerses(id, b) {
  var last = "";
  return versesOf(id)[b].map(function (r) {
    var x = verseText(b + 1, r[0], r[1]), at = held(b + 1, r[0], r[1], x); if (x.merged && at === last) return ""; last = at;     /* joined verses stand once */
    return '<button type="button" data-verse="' + [b + 1, r[0], r[1]].join("-") + '"><b>' + esc(at) + (x.avb ? " · AVB" : "") + '</b><span lang="' + vLang(x) + '">' + (x.state === "ok" ? marked(id, x, b + 1, r[0], r[1]) : esc(x.state === "failed" ? t.textFail : t.loading)) + "</span></button>";
  }).join("");
}
var findNow = "";
function drawFind() {
  if (page !== "find") return;
  var id = FIND.id, k = id.slice(2), byHand = VT.GROUPS.slice(6).some(function (g) { return g.indexOf(k) >= 0; }) || k === "trinity";
  var mean = id[0] === "d" ? t.ds[k] || "" : id[0] === "q" ? fill(t.promWho, { w: t.qw[k] }) : t.vd[k];
  var why = id[0] === "d" ? (UNFIT.ONLY[k] ? t.findO : t.findD) : byHand ? t.findH : id[0] === "q" && k !== "spirit" ? t.findQ : t.findV, sum = "", h = "";
  if (!TEXT.kjv) h = '<div class="card stack"><p role="status">' + esc(failed.kjv ? t.findNo : t.loading) + "</p>" + (failed.kjv ? '<button type="button" class="go" data-again="1">' + esc(t.again) + "</button>" : "") + "</div>";
  else {
    var all = versesOf(id), n = 0, books = 0; all.forEach(function (a) { n += a.length; if (a.length) books++; });
    var v = n === 1 ? t.findOne : fill(t.findMany, { n: much(n) }); sum = fill(books === 1 ? t.findIn : t.findIns, { v: v, b: books });
    if (FIND.open === null) FIND.open = n <= 12 || books === 1 ? all.map(function (a, i) { return a.length ? i : -1; }).filter(function (i) { return i >= 0; }) : [];
    h = [[t.ot, 0, 39], [t.nt, 39, 66]].map(function (g) {
      var s = ""; for (var b = g[1]; b < g[2]; b++) if (all[b].length) { var on = FIND.open.indexOf(b) >= 0; s += '<details data-book="' + b + '"' + (on ? " open" : "") + "><summary><b>" + esc(names[b]) + "</b>" + all[b].length + '</summary><div class="in">' + (on ? bookVerses(id, b) : "") + "</div></details>"; }
      return s ? "<h3>" + esc(g[0]) + "</h3>" + s : "";
    }).join("") + (lang === "ms" ? "<p>" + esc(t.srcAvb) + "</p>" : "");
  }
  $("#findTile").innerHTML = '<div class="nowval">' + pic(id) + "<p><b>" + esc(soft(tileName(id))) + "</b>" + seen(mean) + (sum ? '<span class="sum" role="status">' + esc(sum) + "</span>" : "") + "</p></div><p>" + esc(why) + '</p><button type="button" class="go alt" id="findPrint">' + esc(t.findPrint) + "</button>";
  if (h !== findNow) $("#find").innerHTML = findNow = h;     /* unchanged: the page keeps its place */
}
/* a book is written only when it is opened, so the page comes at once however many verses there are */
$("#find").addEventListener("toggle", function (e) {
  var x = e.target, b = +x.dataset.book, i = FIND.open.indexOf(b), box = x.querySelector(".in");
  if (x.open) { if (i < 0) FIND.open.push(b); if (!box.firstChild) box.innerHTML = bookVerses(FIND.id, b); }
  else { if (i >= 0) FIND.open.splice(i, 1); if (x.getBoundingClientRect().top < 0) x.scrollIntoView({ block: "center" }); }
  findNow = "";
}, true);
$("#find").addEventListener("click", function (e) {
  var x = e.target.closest("button"); if (!x) return; if (x.dataset.again) { retryNow(); drawFind(); return; }
  var r = x.dataset.verse.split("-").map(Number), id = FIND.id;
  visit("make"); go(r[0], r[1], r[2]); laid(id); wayBack("find");
});
/* the verse opens with the tile in its set. A verse of killing or idols stays without word tiles, as everywhere; where six words are
   laid already, the tile takes the place of the most common one */
function laid(id) {
  var k = id.slice(2), w = wordsNow(); if (id[0] !== "d") { layTile(id); return; }
  if (w.indexOf(k) >= 0 || !may(S.b, S.c, S.v) || TEXT.kjv && wordsHere().indexOf(k) < 0) return;
  if (w.length === 6) toggleWord(w.slice().sort(function (a, b) { return WORDLIST.MANY[b] - WORDLIST.MANY[a]; })[0]);
  toggleWord(k);
}
/* There is one list of verses among the steps, not a chain of them: opened again from one of its verses, it takes its own step
   again with the new tile, and the verse seen last stands on the Make screen before it */
function findOpen(id) {
  closeAll(); var next = { id: id, open: null };
  for (var j = at - 1; j >= 0; j--) if (STEPS[j] && STEPS[j].p === "find") {
    for (var i = j - 1; i >= 0; i--) if (STEPS[i].p === "make") { STEPS[i] = { p: "make", y: window.scrollY || 0, s: verseNow(), line: null }; break; }
    STEPS[j] = { p: "find", y: 0, s: null, line: null, f: next }; leap(j); return;
  }
  if (page === "find") { FIND = next; findNow = ""; drawFind(); return; }
  FIND = next; findNow = ""; visit("find");
}
document.addEventListener("click", function (e) { var x = e.target.closest("[data-find]"); if (x) findOpen(x.dataset.find); });
$("#findTile").onclick = function (e) { var x = e.target.closest("#findPrint"); if (x) oneTile(FIND.id, x); };
function lists() {
  if ($("#proms").open && !$("#promList").firstChild) promShow();
  if ($("#life").open && !$("#lifeList").firstChild) momShow();
  if ($("#great").open && !$("#greatList").firstChild) greatShow();
  if (page === "key" && !$("#qlist").firstChild) {
    $("#qlist").innerHTML = PROMISEART.GROUPS.map(function (g, i) { return "<h4>" + esc(t.qg[i]) + "</h4>" + g.map(function (k) { var r = PROMISEART.AT[k][0]; return "<div>" + rowTo("q-" + k, "<b>" + esc(t.q[k]) + "</b>" + esc(t.qw[k]) + ' <span class="kv">' + esc(fill(t.keyVerse, { r: refName(r[0], r[1], r[2]) })) + "</span>") + "</div>"; }).join(""); }).join("");
    $("#dlist").innerHTML = WORDLIST.GROUPS.map(function (g, i) { return '<div class="lab">' + esc(t.dg[i]) + '</div><div class="vals">' + g.map(function (k) { return '<button type="button" data-find="d-' + k + '">' + pic("d-" + k) + esc(t.d[k]) + "<small>" + much(manyOf("d-" + k)) + "</small>" + (t.ds[k] ? "<small>" + esc(t.ds[k]) + "</small>" : "") + "</button>"; }).join("") + "</div>"; }).join("");
  }
  if (page === "key" && !$("#vlist").firstChild) { $("#tlist").innerHTML = valueLine("trinity"); $("#vlist").innerHTML = VT.GROUPS.slice(1).map(function (g, i) { return "<h4>" + esc(t.g[i + 1]) + "</h4>" + g.map(valueLine).join(""); }).join(""); }
  if ($("#ready").open && !$("#readyList").firstChild) readyShow();
  if (page === "key" && !$("#blist").firstChild) $("#blist").innerHTML = names.map(function (n, i) { return "<li>" + bookPic(i + 1) + "<p><b>" + (i + 1) + ". " + esc(n) + "</b>" + esc(meaning(i + 1)) + "</p></li>"; }).join("");
  /* what the tiles without a number are for, kind by kind */
  if ($("#kindPick").open && !$("#kinds").firstChild) $("#kinds").innerHTML = [["v", VT.VALUES.map(function (k) { return "v-" + k; })], ["d", ["d-water", "d-bread", "d-light", "d-shepherd"]], ["q", ["q-withthee", "q-guide", "q-rest", "q-life"]], ["w", VT.WEAR.map(function (k) { return "w-" + k; }).concat("ps")]].map(function (x) {
    return "<div><h4>" + esc(t.kinds[x[0]][0]) + "</h4><p>" + esc(t.kinds[x[0]][1]) + '</p><div class="kinds">' + x[1].map(pic).join("") + "</div></div>"; }).join("");
  if ($("#bookPick").open) $("#bookGrid").innerHTML = bookButtons(1, 66, 0, function (n) { return can("b", READ.b, n); });
}
["#bookPick", "#kindPick", "#ready", "#proms", "#life", "#great"].forEach(function (x) { $(x).addEventListener("toggle", lists); });
$("#seek").addEventListener("toggle", function () { retry(); if (!SEEN) seekShow(); });
function redraw() { warn = ""; buildStatic(); if (open) openPick(open); lists(); drawMake(); drawRead(); drawCreed(); drawPages(); drawFind(); SEEN = null; seekShow(); wayBack($("#creedBack").hidden ? null : fromCreed); if (G) drawPlay(); }
function drawTexts() { drawKept(); drawTitle(); drawRead(); drawCreed(); drawPages(); drawFind(); seekShow(); if (G) drawPlay(); }
/* both files at once, and each is shown as it comes */
function ensureText() { need().forEach(function (id) { if (!TEXT[id]) load(id).then(drawTexts); }); }
window.addEventListener("online", retryNow);
document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") retryNow(); });
$("#again").onclick = retryNow;
function setLang(l) { lang = l; store.set("lang", l); redraw(); ensureText(); }
$$("[data-lang]").forEach(function (x) { x.onclick = function () { $("#first").hidden = true; closeAll(); setLang(x.dataset.lang); offerOnce(); }; });
$("#prevV").onclick = function () { step(-1, true); }; $("#nextV").onclick = function () { step(1, true); };
var swiped = 0;
/* a sideways swipe on the picture. It never blocks scrolling, starts away from the screen's edge (the phone's own swipe back) and moves one verse at a time */
(function () {
  var f = $("#setpic"), a = null, dx = 0;     /* swiped: when a finger last moved the picture sideways */
  function shift(x) { var i = f.querySelector("img"); if (i) { i.style.transform = x ? "translateX(" + x + "px)" : ""; i.style.opacity = x ? .75 : ""; } }
  function end(e) {
    if (!a) return; var s = a, x = dx, n = e.type === "touchend" && s.side && Math.abs(x) > 45 ? (x < 0 ? 1 : -1) : 0; a = null; dx = 0; if (s.side) swiped = Date.now();
    if (n && step(n)) { store.set("swiped", "1"); $("#swipeNote").hidden = learnt(); return; }
    f.classList.add("back"); shift(0); setTimeout(function () { f.classList.remove("back"); }, 200);
  }
  f.addEventListener("touchstart", function (e) { var p = e.touches[0]; if (e.touches.length > 1) { a = null; dx = 0; shift(0); return; } a = p.clientX < 24 || p.clientX > innerWidth - 24 ? null : { x: p.clientX, y: p.clientY, side: 0 }; dx = 0; }, { passive: true });
  f.addEventListener("touchmove", function (e) {
    if (!a) return; var p = e.touches[0], x = p.clientX - a.x, y = p.clientY - a.y;
    if (!a.side) { if (Math.abs(y) > 10 && Math.abs(y) > Math.abs(x) * .7) { a = null; return; } if (Math.abs(x) < 10) return; a.side = 1; }
    dx = x; shift(beside(x < 0 ? 1 : -1) ? x * .6 : x * .15);
  }, { passive: true });
  f.addEventListener("touchend", end); f.addEventListener("touchcancel", end);
})();
/* ---------- a tap on a tile in the picture: the tile large, its name, what it says in this verse, and what its sign means ---------- */
var one = null;     /* the tile in that window */
/* which tile lies under the finger: a tile is 200 wide, a joint 8, the edge 16 (VT.setSVG). On a joint: the nearest tile */
function tileAt(img, x, y) {
  var r = rows(), b = img.getBoundingClientRect(), k = (r[0].length * 208 + 24) / b.width, n = function (p, m) { return Math.max(0, Math.min(m - 1, Math.floor((p * k - 12) / 208))); };
  return r[n(y - b.top, r.length)][n(x - b.left, r[0].length)];
}
function number(id, digits, line, name) { var n = +id[1]; return "<p><b>" + esc(fill(t.onePet[Math.min(n, 2)], { n: n })) + "</b></p><p>" + esc(line) + (name ? "<b class=\"ln\">" + esc(name) + "</b>" : "") + "</p><p>" + esc(fill(t.oneMorse, { n: n })) + morse(n) + "</p>"; }
function tileSays(id) {
  var k = id.slice(2), join = lang === "zh" ? "、" : ", ", cur, x, d;
  if (/^[bce]\d$/.test(id)) { d = id[0] === "b" ? (S.b < 10 ? "0" : "") + S.b : String(id[0] === "c" ? S.c : S.v);
    return number(id, d, id[0] === "b" ? fill(said2("rBook"), { d: d.split("").join(join), n: S.b }) : fill(id[0] === "c" ? said2(d.length < 2 ? "rCh" : "oneC") : t[d.length < 2 ? "rVs" : "oneE"], { d: d.split("").join(join), n: +d }), id[0] === "b" ? names[S.b - 1] : ""); }
  if (id[0] === "k") return "<p>" + esc(fill(t.oneBook, { m: meaning(+id.slice(1)) })) + "</p>";
  if (id === "ps") return "<p>" + esc(t.plains) + "</p>";
  if (id[0] === "w") return "<p>" + esc(wearSays(k)) + "</p><p>" + esc(t.wearNote) + "</p>";
  if (id[0] === "d") { x = verseText(S.b, S.c, S.v); return (t.ds[k] ? "<p>" + esc(t.ds[k]) + "</p>" : "") + '<p>' + esc(t.oneWord) + '</p><blockquote class="vtext" lang="' + vLang(x) + '">' + (x.state === "ok" ? marked(id, x, S.b, S.c, S.v) : esc(x.state === "failed" ? t.textFail : t.loading)) + '</blockquote><p class="at">' + esc(held(S.b, S.c, S.v, x)) + "</p>"; }
  cur = current(); return "<p><b>" + esc(cur.why) + "</b></p><p>" + seen(id === "q-spirit" ? t.spiritD : t.vd[k] || fill(t.promWho, { w: t.qw[k] })) + "</p>" + hopeBox(k);
}
function drawTile() { if (!one) return; $("#oneName").textContent = tileName(one); $("#oneBig").innerHTML = inTone(S.quiet, function () { return pic(one); }); $("#oneSays").innerHTML = tileSays(one); $("#oneFind").hidden = !canFind(one); $("#oneFind").dataset.find = one; }
function knowTile(id, from) { one = id; retry(); drawTile(); openD($("#tileDlg"), from); $("#tileDlg .sheet-card").scrollTop = 0; }
$("#setpic").addEventListener("click", function (e) {
  var i = e.target.closest("img"); if (!i || Date.now() - swiped < 400) return;     /* the finger that swiped is not a tap */
  store.set("tapped", "1"); $("#swipeNote").hidden = learnt(); knowTile(tileAt(i, e.clientX, e.clientY), null);
});
$("#onePrint").onclick = function () { var from = back; closeAll(); oneTile(one, from, S.quiet); };
$("#vals").onclick = function (e) { var x = e.target.closest("button"); if (x) { S.value = x.dataset.v; drawMake(); } };
$("#words").onclick = function (e) { var x = e.target.closest("[data-w]"); if (x) toggleWord(x.dataset.w); };
$("#lays").onclick = function (e) { var x = e.target.closest("button"); if (x) { S.layout = x.dataset.l; drawMake(); } };
$("#tones").onclick = function (e) { var x = e.target.closest("button"); if (x) { S.quiet = x.dataset.tone === "1" && mourns(); drawMake(); } };
$("#readyList").onclick = function (e) { var x = e.target.closest("button"); if (!x) return; if (x.dataset.fam !== undefined) { fam = x.dataset.fam || null; readyShow(); $("#ready").scrollIntoView({ block: "start" }); } else { var r = x.dataset.go.split("-"); $("#ready").open = false; fam = null; $("#readyList").innerHTML = ""; go(+r[0], +r[1], +r[2]); up(); } };

/* ---------- reading tiles back ---------- */
/* One question at a time: the two gold tiles, then the red ones, then the blue ones.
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
  $("#bookPick").open = $("#kindPick").open = false;
}
function why(p, s) {
  if (p === "b") return t.badB;
  if (s === "0") return t.zero;
  return p === "c" ? fill(t.badC, { name: names[READ.b - 1], m: most("c") }) : fill(t.badE, { ref: refName(+READ.b, +READ.c), m: most("e") });
}
function drawRead() {
  var some = !!(READ.b || READ.c || READ.e), more = !!(part && part !== "b" && READ[part] && another(part));
  $("#slots").innerHTML = '<p class="cap">' + esc(t.yours) + "</p>" + ORDER.map(function (p) {
    /* the row as it hangs: one number sits in the middle, two leave the middle free, and the place now asked for is marked */
    var on = p === part, d = READ[p].split("").filter(String), t3 = d.map(function (x) { return pic(p + x); }), now = '<i class="hole now"></i>', later = '<i class="hole"></i>', free = '<i class="rest"></i>', q = on && !(p === "b" && d.length === 2), s, val;
    if (p === "b") s = [t3[0] || (q ? now : later), d.length === 2 ? bookPic(+READ.b) : free, t3[1] || (q && d.length ? now : later)];
    else if (!d.length) s = on ? [now, later, later] : [later, later, later];
    else if (on && more) s = d.length === 1 ? [t3[0], free, now] : [t3[0], t3[1], now];
    else s = d.length === 1 ? [free, t3[0], free] : d.length === 2 ? [t3[0], free, t3[1]] : t3;
    val = p === "b" ? (d.length === 2 ? soft(names[READ.b - 1]) : "") : READ[p];
    return '<button type="button" class="slot s-' + p + '" data-part="' + p + '"' + (on ? ' aria-current="step"' : "") + (READ[p] && !(part && ORDER.indexOf(p) > ORDER.indexOf(part)) ? "" : " disabled") + '><span class="got">' + s.join("") + '</span><span class="is"><span>' + esc(p === "b" ? t.book : p === "c" ? t.chapter : t.verse) + "</span><b>" + esc(val) + "</b></span></button>";
  }).join("");
  $("#readHow").hidden = some; $("#scanCard").hidden = some || PREVIEW;
  $("#undo").disabled = !PAST.length; $("#clear").disabled = !some;
  $("#ask").hidden = $("#keys").hidden = $("#kindPick").hidden = !part; $("#answer").hidden = !!part;
  $("#bookPick").hidden = part !== "b"; $("#enough").hidden = !more;
  if (part) {
    $("#askNow").textContent = part === "b" ? (READ.b ? t.askB2 : t.askB1) : READ[part] ? (part === "c" ? t.askC2 : t.askE2) : part === "c" ? t.askC1 : (COUNTS[READ.b - 1].length === 1 ? fill(t.oneCh, { name: names[READ.b - 1] }) + (lang === "zh" ? "" : " ") : "") + t.askE1;
    $("#askNote").textContent = warn || (part === "b" ? "" : t.tapRule); $("#askNote").className = warn ? "warn" : "";
    if (more) $("#enough").textContent = part === "c" ? t.endC : t.endE;
    var k = $("#keys"); if (k.dataset.p !== part) { k.dataset.p = part; k.innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return '<button type="button" data-d="' + d + '">' + pic(part + d) + d + "</button>"; }).join(""); }
    $$("#keys [data-d]").forEach(function (x) { x.setAttribute("aria-disabled", !can(part, READ[part] + x.dataset.d)); });
    lists(); return;
  }
  var b = +READ.b, c = +READ.c, v = +READ.e, x = verseText(b, c, v), a = $("#answer");
  a.innerHTML = '<h2></h2><p class="vtext"></p><p></p><button type="button" class="go"></button><p></p>';
  a.children[0].textContent = held(b, c, v, x); a.children[1].textContent = x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading;
  a.children[1].lang = vLang(x); a.children[2].textContent = vSrc(x);
  a.children[3].textContent = t.openSet; a.children[3].onclick = function () { visit("make"); go(b, c, v); };
  a.children[4].textContent = t.fix;
}
function up() { try { scrollTo(0, 0); } catch (e) { } }
/* The scan keeps itself for use without internet once it has been opened. Before that, and offline, the phone would show an error
   page, and the installed app has no way back from one: so the card says what is missing and stays here. */
$("#scanGo").onclick = function (e) {
  $("#scanSay").textContent = t.scanSay;
  if (navigator.onLine !== false || !window.caches) return;
  var a = this.href; e.preventDefault();
  caches.match(a).catch(function () { }).then(function (kept) { if (kept) location.href = a; else $("#scanSay").textContent = t.scanNet; });
};
$("#keys").onclick = function (e) {
  var x = e.target.closest("[data-d]"); if (!x || !part) return;
  var s = READ[part] + x.dataset.d;
  if (!can(part, s)) { warn = why(part, s); drawRead(); return; }
  keep(); READ[part] = s; if (!another(part)) next(); drawRead(); if (!part) up();
};
$("#enough").onclick = function () { keep(); next(); drawRead(); up(); };
/* tap a row above to read it again; the other rows stay as long as they still fit */
$("#slots").onclick = function (e) { var x = e.target.closest("[data-part]"); if (x) { keep(); READ[x.dataset.part] = ""; if (part && part !== x.dataset.part && ORDER.indexOf(part) > ORDER.indexOf(x.dataset.part)) READ[part] = ""; part = x.dataset.part; drawRead(); } };
$("#bookGrid").onclick = function (e) { var x = e.target.closest("[data-b]"); if (!x) return; keep(); READ.b = VT.bookId(+x.dataset.b).slice(1); next(); drawRead(); up(); };
$("#undo").onclick = function () { var o = PAST.pop(); if (!o) return; READ = o.r; part = o.p; warn = ""; drawRead(); };
$("#clear").onclick = function () { keep(); READ = { b: "", c: "", e: "" }; part = "b"; drawRead(); up(); };

/* ---------- the game: find the hidden verse ---------- */
/* It has to explain itself. Level 0 shows the whole set and says a verse is hidden in it, then one tile at a time: count the
   petals, tap one of three numbers, and watch Book, Chapter and Verse fill up. A wrong tap numbers the petals and says what to
   tap. Levels 1 and 2 show the whole set, then the whole wall, and ask which of three verses it hides; a wrong choice says
   what the tiles say. Level 1 fades the tiles that are not numbers; level 2 leaves them, as on a real wall. One screen holds one question, and everything on it fits a small phone without scrolling. */
var ROUNDS = [
  /* the first verse of levels 0 and 1 has no 0, 1 or 2, whose drawings need a word of help */
  [[45, 5, 8], [59, 4, 8], [47, 5, 7], [62, 4, 8], [50, 4, 7], [40, 5, 9], [49, 2, 8], [60, 5, 7], [43, 1, 1], [33, 6, 8], [6, 1, 9], [40, 7, 7], [62, 1, 9], [20, 3, 5], [1, 1, 1]],
  [[45, 8, 39], [43, 3, 16], [50, 4, 13], [19, 23, 1], [24, 29, 11], [23, 40, 31], [43, 14, 6], [46, 13, 13], [40, 11, 28], [58, 11, 1], [48, 5, 22], [43, 8, 12]],
  [[45, 12, 12], [19, 119, 105], [58, 13, 8], [19, 118, 24], [24, 31, 3], [19, 139, 14], [23, 53, 5], [19, 100, 5], [66, 21, 4], [19, 147, 3], [42, 2, 11], [19, 121, 2]]
];
/* kept on the phone: the level, all verses found so far, and how many at each level */
var SCORE = { lv: 0, all: 0, done: [0, 0, 0] }, G = null;
(function (a) { if (a.length === 5 && a.every(function (n) { return n >= 0; }) && a[0] < 3) SCORE = { lv: a[0], all: a[1], done: a.slice(2) }; })((store.get("game") || "").split(".").map(Number));
function saveGame() { store.set("game", [SCORE.lv, SCORE.all].concat(SCORE.done).join(".")); }
/* the nearest real verse that differs only in one part (0 book, 1 chapter, 2 verse) */
function near(r, p) { for (var k = 1; k < 80; k++) for (var s = 1; s > -2; s -= 2) { var q = r.slice(); q[p] += k * s; if (valid(q[0], q[1], q[2])) return q; } }
function round(fresh) {
  if (G) clearTimeout(G.timer);
  var lv = SCORE.lv, n = SCORE.done[lv], r = ROUNDS[lv][n % ROUNDS[lv].length], v = autoValue(r[0], r[1], r[2]).value;
  var grid = VT.lay(VT.encode(r[0], r[1], r[2], v), lv === 2 ? "wall" : "square", v), ids = [].concat.apply([], grid), seq = [];
  ORDER.forEach(function (p) { ids.forEach(function (id, i) { if (id[0] === p && /^.\d$/.test(id)) seq.push({ p: p, d: +id[1], i: i }); }); });
  G = { lv: lv, r: r, v: v, ids: ids, cols: grid[0].length, seq: seq, at: 0, mode: lv ? "pick" : fresh ? "start" : "count", wrong: [], look: null, show: null };
  if (lv) {
    var two = lv === 2 ? [1, 2] : [[0, 1], [1, 2], [0, 2]][n % 3];
    G.opts = two.concat(2, 1, 0).map(function (p) { return near(r, p); }).concat([near(near(r, 2), 2)]).filter(function (q, i, a) { return q && a.findIndex(function (o) { return o && o.join() === q.join(); }) === i; }).slice(0, 2); G.opts.splice((n * 2 + 1) % 3, 0, r);
  }
  drawPlay(); up();
}
/* three numbers in a row that hold the right one */
function three(s) { var a = Math.min(7, Math.max(0, s.d - (s.d * 7 + G.at + G.r[2]) % 3)); return [a, a + 1, a + 2]; }
function found() { G.mode = "end"; SCORE.all++; SCORE.done[G.lv]++; saveGame(); }
function answer(d) {
  var s = G.seq[G.at]; if (G.mode !== "count") return;
  if (d !== s.d) { if (G.wrong.indexOf(d) < 0) G.wrong.push(d); drawPlay(); return; }
  G.mode = "yes"; drawPlay();
  G.timer = setTimeout(function () { var was = s.p, n = G.seq[++G.at]; G.wrong = []; if (!n) found(); else G.mode = was === "b" && n.p !== "b" ? "book" : "count"; drawPlay(); if (!n) up(); }, 1100);
}
function choose(k) {
  var q = G.opts[k], r = G.r, p = q[0] !== r[0] ? 0 : q[1] !== r[1] ? 1 : q[2] !== r[2] ? 2 : -1;
  G.look = null; if (p < 0) { found(); drawPlay(); up(); return; }
  if (G.wrong.indexOf(k) < 0) G.wrong.push(k); G.show = { p: p, a: r[p], b: q[p] }; drawPlay();
}
/* a flower with its petals numbered */
function counted(d) {
  var s = "", n = +d, a, r;
  for (var i = 0; i < n; i++) { a = i * 360 / n * Math.PI / 180; r = 43; var x = r * Math.sin(a), y = -r * Math.cos(a); s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11.500" fill="#2B1118" stroke="#EED27E" stroke-width="1.6"/><text x="' + x.toFixed(1) + '" y="' + (y + 5.6).toFixed(1) + '" font-family="system-ui,-apple-system,Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#fff">' + (i + 1) + "</text>"; }
  return '<img class="bt" alt="" data-count="' + d + '" src="' + dataURI(VT.flowerSVG(d).replace("</svg>", s + "</svg>"), 264) + '">';
}
/* the whole set; shown: the numbers already read, by place */
function wall(tap, shown) {
  var tags = tap ? '<div class="tags" aria-hidden="true">' + [t.book, t.chapter, t.verse].map(function (x, i) { return '<span class="bg-' + ORDER[i] + '">' + esc(x) + "</span>"; }).join("") + "</div>" : "";
  return (tap ? '<div class="tagged">' + tags : "") + '<div class="hang' + (G.mode === "end" ? " pop" : "") + (tap && G.lv === 1 ? " quiet" : "") + '" style="grid-template-columns:repeat(' + G.cols + ',1fr)">' + G.ids.map(function (id, j) {
    var n = shown[j] === undefined ? "" : ' data-n="' + shown[j] + '"', at = ' data-i="' + j + '" style="--i:' + j + '"' + n;
    return tap ? '<button type="button" aria-label="' + esc(fill(t.gTile, { n: j + 1 })) + '"' + (/^[bce]\d$/.test(id) ? "" : ' class="deco"') + at + ">" + pic(id) + "</button>" : "<div" + at + ">" + pic(id) + "</div>";
  }).join("") + "</div>" + (tap ? "</div>" : "");
}
/* Book, Chapter, Verse filling up */
function filling() {
  var now = G.seq[G.at], on = G.mode === "book" ? "" : now.p, k = G.at + (G.mode === "yes" ? 1 : 0);
  return '<div class="prog">' + ORDER.map(function (p, x) {
    var all = G.seq.filter(function (s) { return s.p === p; }), got = G.seq.slice(0, k).filter(function (s) { return s.p === p; }), full = got.length === all.length && (p !== "b" || G.mode !== "yes" || on !== "b");
    var lab = [full ? t.book : t.pBookNo, t.chapter, t.verse][x], val = full ? "<b>" + esc(p === "b" ? soft(names[G.r[0] - 1]) : G.r[x]) + "</b>" : "<b>" + all.map(function (s, j) { return "<i" + (j < got.length ? ' class="in"' : "") + ">" + (j < got.length ? s.d : "?") + "</i>"; }).join("") + "</b>";
    return '<div class="s-' + p + (p === on ? " on" : "") + '"><span>' + esc(lab) + (full && p === "b" ? " " + G.r[0] : "") + "</span>" + val + "</div>";
  }).join("") + "</div>";
}
function drawPlay() {
  var h = "", s = G.seq[G.at], m = G.mode, head = function (x) { return "<h2>" + esc(x) + "</h2>"; }, art = function (x, c) { return '<div class="art' + (c || "") + '">' + x + "</div>"; }, go = function (a, x, alt) { return '<button type="button" class="go' + (alt ? " alt" : "") + '" data-do="' + a + '">' + esc(x) + "</button>"; };
  var said = function (x, c) { return '<p class="say' + (c || "") + '" role="status">' + esc(x) + "</p>"; };
  if (m === "start") h = head(t.pStart) + art(wall(false, {})) + said(t.pHow) + go("start", t.pGo);
  else if (m === "count" || m === "yes") {
    var bad = m === "count" && G.wrong.length, d = s.d, one = "123456789".slice(0, d).split("").join(lang === "zh" ? "、" : ", ");
    var first = !G.at ? t.pTap : t["p" + s.p.toUpperCase()], say = m === "yes" ? fill(t.pYes, { n: d }) : bad ? (d < 2 ? t["pNo" + d] : fill(t.pNo, { n: one, d: d })) : d < 3 ? t["p" + d] : first;
    h = head(t.pTitle) + filling() + art('<div class="one">' + (bad || m === "yes" ? counted(d) : pic(G.ids[s.i])) + "</div>", " f-" + s.p) + '<div class="q"><b>' + esc(t.pAsk) + "</b>" + said(say, m === "yes" ? " yes" : bad ? " tell" : "") + "</div>" +
      '<div class="three">' + three(s).map(function (n) { return '<button type="button" data-d="' + n + '"' + (m === "yes" && n === d ? ' class="ok"' : "") + (G.wrong.indexOf(n) >= 0 || (m === "yes" && n !== d) ? " disabled" : "") + ">" + n + "</button>"; }).join("") + "</div>";
  } else if (m === "book") h = head(t.pTitle) + filling() + art('<div class="hang join">' + G.ids.slice(0, 3).map(function (q, j) { return "<div" + (j === 1 ? "" : ' data-n="' + q[1] + '"') + ">" + pic(q) + "</div>"; }).join("") + "</div>") + '<div class="q" role="status"><p class="say">' + esc(fill(t.pJoin, { a: G.seq[0].d, b: G.seq[1].d, n: G.r[0] })) + "</p><b>" + esc(fill(t.pBook, { n: G.r[0], name: names[G.r[0] - 1] })) + "</b></div>" + go("on", t.pNext);
  else if (m === "pick") {
    var shown = {}, id = G.look === null ? "" : G.ids[G.look], P = G.show && ORDER[G.show.p]; if (P) G.seq.forEach(function (x) { if (x.p === P) shown[x.i] = x.d; });
    h = head(t.pWhich) + art(id ? '<button type="button" class="one" data-back="1">' + pic(id) + "</button>" : wall(true, shown)) +
      said(id ? (/^[bce]\d$/.test(id) ? (id[1] < 3 ? t["p" + id[1]] : t.pCount) : t.pDeco) + (lang === "zh" ? "" : " ") + t.pBack : P ? fill(t["pNot" + P.toUpperCase()], { a: G.show.a, b: G.show.b }) : G.lv === 1 ? [t.pMatch].concat([0, 1, 2].filter(function (d) { return G.seq.some(function (q) { return q.d === d; }); }).map(function (d) { return t["p" + d]; })).join(lang === "zh" ? "" : " ") : t.pFrame, P && !id ? " tell" : "") +
      '<div class="opts">' + G.opts.map(function (q, k) { return '<button type="button" data-o="' + k + '"' + (G.wrong.indexOf(k) >= 0 ? " disabled" : "") + "><b>" + esc(refName(q[0], q[1], q[2])) + "</b><span>" + esc(fill(t.pBk, { n: q[0] })) + "</span></button>"; }).join("") + "</div>";
  } else {
    var r = G.r, x = verseText(r[0], r[1], r[2]), all = {}; G.seq.forEach(function (q) { all[q.i] = q.d; });
    /* the tiles first, as wide as the screen allows; the verse with its reference right under them; then what its main tile
       stands for, with the verse of hope where one belongs. The buttons stay in sight at the foot, whatever the length */
    var v = G.v, prom = promiseHere(v, r[0], r[1], r[2]), inSet = G.ids.indexOf(VT.heart(v)) >= 0;
    h = '<div class="won">' + head(t.pWon) + "<p>" + esc(fill(t.pTally, { n: SCORE.all })) + "</p></div>" + art(wall(false, all)) +
      '<div class="end" role="status"><div class="at"><h3>' + esc(held(r[0], r[1], r[2], x)) + "</h3>" + (x.state === "ok" ? "<p>" + esc(vSrc(x)) + "</p>" : "") + '</div><p class="vtext" lang="' + vLang(x) + '">' + esc(x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading) + "</p></div>" +
      (inSet ? '<div class="about">' + pic(VT.heart(v)) + "<p><b>" + esc(nm(v)) + (lang === "zh" ? "：</b>" : ":</b> ") + (prom ? esc(t.qw[v]) : /\n/.test(t.vd[v]) ? seen(t.vd[v]) : esc((t.vd[v] || t.spiritD) + (lang === "zh" ? "。" : "."))) + "</p></div>" : "") + hopeBox(v) +
      '<div class="act2">' + go("next", t.pMore) + (G.lv < 2 ? go("hard", t.pHard, 1) : "") + (G.lv ? go("easy", t.pEasy, 1) : "") + "</div>";
  }
  $("#p-play").innerHTML = h; $("#p-play").className = "page play m-" + m + (G.lv === 2 ? " big" : "");
  fitEnd();
}
/* The found verse on one screen: the tiles take the width that the verse leaves them. A long verse, or large text, first lets
   the line about the main tile slip below, then takes some of the tiles' width, never more than two fifths; after that the page scrolls under the buttons. */
function fitEnd() {
  var P = $("#p-play"), A = P.querySelector(".art"), full = A && A.clientWidth; if (!G || G.mode !== "end" || !full) return;
  var nav = document.querySelector(".nav").offsetHeight - 4, high = function (q) { var e = P.querySelector(q); return e ? e.offsetHeight + 10 : 0; };
  P.style.setProperty("--nav", nav + "px");
  var room = window.innerHeight - nav - (A.getBoundingClientRect().top + window.scrollY) - high(".end") - high(".act2") - 10, all = room - high(".about") - high(".hope");
  A.style.setProperty("--set", Math.floor(all >= full * .66 ? Math.min(full, all) : Math.max(full * (G.lv === 2 ? .7 : .6), Math.min(full, room))) + "px");
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitEnd);
$("#p-play").onclick = function (e) {
  var x = e.target.closest("button"); if (!x) return; var d = x.dataset;
  if (d.d) answer(+d.d);
  else if (d.o) choose(+d.o);
  else if (d.i) { G.look = +d.i; drawPlay(); }
  else if (d.back) { G.look = null; drawPlay(); }
  else if (d.do === "start" || d.do === "on") { G.mode = "count"; drawPlay(); up(); }
  else if (d.do) { if (d.do !== "next") { SCORE.lv += d.do === "hard" ? 1 : -1; saveGame(); } round(SCORE.lv === 0 && d.do === "easy"); }
};

/* ---------- pages, text size, dialogs ---------- */
/* the Creed and the other pages in SIDE are none of the four screens of the bar, so none is marked there: every one of them leads out */
function show(p) { if (p !== page) turned = Date.now(); page = p; retry(); document.documentElement.dataset.page = p; if (p === "play") { if (G) drawPlay(); else round(true); } drawCreed(); drawPages(); drawFind(); lists(); $$(".page").forEach(function (x) { x.hidden = x.id !== "p-" + p; }); $$("[data-page]").forEach(function (x) { if (x.dataset.page === p) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current"); }); try { scrollTo(0, 0); } catch (e) { } offerOnce(); }
document.addEventListener("click", function (e) { var x = e.target.closest("button[data-page]"); if (x && (!SIDE[x.dataset.page] || !twice())) turn(x.dataset.page); });
/* Every screen the person opens is one step in the phone's own history, so the phone's back swipe and the app's Back button
   do the same. STEPS keeps, for each step, the screen, how far down it was, and the verse that stood on it.
   Leaving a screen leaves it for good. A button of the bar never adds a second step for a screen that already has one: it goes
   back to that step. From one of the other screens it takes that screen's step; only from Make does it add one. So Make, the
   Creed, Make is one step again, not three, and going round the four buttons never makes a chain to walk back through. */
var STEPS = [], at = 0, hist = true, turned = 0;
function verseNow() { return { b: S.b, c: S.c, v: S.v, value: S.value, layout: S.layout, words: S.words && S.words.slice(), quiet: S.quiet, wish: S.wish }; }
function note() { STEPS[at] = { p: page, y: window.scrollY || 0, s: page === "make" || page === "gather" ? verseNow() : null, form: FORM, line: $("#creedBack").hidden ? null : fromCreed, f: page === "find" ? { id: FIND.id, open: FIND.open && FIND.open.slice() } : null }; }
/* The screen changes at once; the phone's history follows, one move after the other, since it goes back only after a moment.
   So a quick second tap can never be undone by a move that was still on its way. */
var MOVES = [], waits = null, rescue = 0;
function pump() {
  while (MOVES.length && !waits && hist) { var m = MOVES.shift();
    try { if (m.go) { waits = m; history.go(m.go); rescue = setTimeout(late, 600); } else history[m.how](m.state, "", m.url); } catch (e) { hist = false; waits = null; } }
}
/* the phone's history did not answer: the step that stands there takes the name of the screen that is shown */
function late() { waits = null; MOVES.unshift({ how: "replaceState", state: stateNow(), url: urlNow() }); pump(); }
function stateNow(win) { var o = { vt: 1, n: at, p: page, way: STEPS.slice(0, at) }; if (page === "find") o.f = FIND; if (win) o.win = 1; return o; }
function urlNow() { return location.pathname + location.search + (page === "gather" ? "#" + gatherHash() : SIDE[page] ? "#" + page : page === "find" ? "#tile-" + FIND.id : ""); }
function mark(how, win) { MOVES.push({ how: how, state: stateNow(win), url: urlNow() }); pump(); }
/* An open window is a step of its own too, so the phone's Back closes it, on the first screen as well. Closed by its cross, its
   step is left over (top = 2): the next screen or window takes its place, and a Back that meets it goes one further. */
var top = 0;     /* 1: a window is open and has the last step; 2: that step is left over */
/* a verse opened from another screen is a new step, with that screen before it */
function visit(p) { if (p === page) { show(p); return; } note(); show(p); STEPS.length = ++at; mark(top ? "replaceState" : "pushState"); top = 0; }
/* a button of the bar, or the way to the Creed */
function turn(p) {
  if (p === page) { show(p); return; }
  for (var j = at - 1; j >= 0; j--) if (STEPS[j] && STEPS[j].p === p) {
    /* the verse seen last stays; only the Creed and its like give back the verse that stood there before them */
    if (p === "make" && !SIDE[page] && JSON.stringify(STEPS[j].s) !== JSON.stringify(verseNow())) STEPS[j] = { p: p, y: 0, s: verseNow(), line: null };
    leap(j); return;
  }
  if (page === "make") { visit(p); return; }
  show(p); STEPS.length = at;
  if (top) { MOVES.push({ go: -1, n: at }); top = 0; pump(); }
  mark("replaceState");
}
function land(n, p) {
  at = n; var o = STEPS[n]; if (!o) { show(p); return; }
  if (o.s) { S = o.s; S.quiet = S.quiet === true; openPick(null); drawMake(); wayBack(o.line === undefined ? null : o.line); }
  if (o.f) { FIND = o.f; findNow = ""; } if (o.form) FORM = o.form;
  show(o.p); fitMini(); fitRefs();
  var to = function () { if (at === n && page === o.p && Math.abs(window.scrollY - o.y) > 2) try { scrollTo(0, o.y); } catch (e) { } };
  to(); requestAnimationFrame(to);
}
function leap(j) { note(); var k = j - at - (top ? 1 : 0); top = 0; land(j, "make"); MOVES.push({ go: k, n: j }); pump(); }
/* one screen back; the first screen of all is Make */
function goBack() { if (at) leap(at - 1); else turn("make"); }
/* Back in the Creed and the Creed's row on Make lie at the same place: the second tap of a double tap must not lead in again */
function twice() { return Date.now() - turned < 400; }
$$(".back").forEach(function (x) { x.onclick = function () { if (!twice()) goBack(); }; });
window.addEventListener("popstate", function (e) {
  var o = e.state, w = waits; if (!o || !o.vt) return;     /* an address typed by hand: hashchange below */
  if (w) { clearTimeout(rescue); waits = null; if (o.n === w.n && !o.win) { pump(); return; } }
  if (top === 1) { top = 0; closeAll(); return; }     /* Back closes an open window and nothing else */
  if (o.win) { if (o.n !== at) { note(); land(o.n, o.p); } top = 2; return; }
  if (top && o.n === at) { top = 0; history.back(); return; }
  top = 0; note(); land(o.n, o.p);
});
/* closing a long list from far down: stay at its heading */
$$("details").forEach(function (x) { x.addEventListener("toggle", function () { if (!x.open && x.getBoundingClientRect().top < 0) x.scrollIntoView({ block: "start" }); }); });
function setSize() { document.documentElement.style.setProperty("--k", [1, 1.15, 1.32][size]); document.documentElement.dataset.z = size; fitMini(); fitRefs(); fitEnd(); }
$("#sizeBtn").onclick = function () { size = (size + 1) % 3; store.set("size", size); setSize(); };
/* back from the scan to a page that the phone kept as it was: the language and the text size may have been changed there */
window.addEventListener("pageshow", function (e) { if (!e.persisted || PREVIEW) return; var l = store.get("lang"), z = +store.get("size"); if ([1, 2, 0].indexOf(z) >= 0 && z !== size) { size = z; setSize(); } if (T[l] && l !== lang) setLang(l); });
var back = null;
/* while a window is open the page behind it stays still, on every phone: no scrolling there, and no finger in the window moves it */
function still() { var on = $$(".sheet,.first").some(function (x) { return !x.hidden; }); document.documentElement.classList.toggle("still", on); $$(".top,main,.nav,#toast,#once").forEach(function (x) { if (on) x.setAttribute("inert", ""); else x.removeAttribute("inert"); }); }
$$(".sheet,.first").forEach(function (x) { x.addEventListener("touchmove", function (e) { var c = e.target.closest(".sheet-card"); if (e.touches.length < 2 && e.cancelable && !(c && c.scrollHeight > c.clientHeight)) e.preventDefault(); }, { passive: false }); });
function openD(d, from) {
  back = from || null; d.hidden = false; still(); d.querySelector(".sheet-x").focus();
  if (hist && top !== 1) { mark(top ? "replaceState" : "pushState", 1); if (hist) top = 1; }
}
function closeAll() { if (top === 1) top = 2; $$(".sheet").forEach(function (x) { x.hidden = true; }); still(); if (back) back.focus(); back = null; }
$$("[data-close]").forEach(function (x) { x.onclick = closeAll; });
$$(".sheet").forEach(function (x) { x.addEventListener("click", function (e) { if (e.target === x) closeAll(); }); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
/* an iPhone counts the focus that openD gives as one from a keyboard, and drew a ring round the cross: so the ring waits for a real Tab or arrow key */
document.addEventListener("keydown", function (e) { if (e.key === "Tab" || /^Arrow/.test(e.key) && e.target.tagName !== "INPUT") document.documentElement.classList.add("keys"); }, true);
["pointerdown", "touchstart", "mousedown"].forEach(function (n) { document.addEventListener(n, function () { document.documentElement.classList.remove("keys"); }, { capture: true, passive: true }); });
$("#langBtn").onclick = function () { openD($("#langDlg"), this); };
/* the tile in the title: what it means, with its verse in full */
function drawTitle() {
  var x = verseText(62, 4, 19);
  $("#logoBig").innerHTML = pic("v-love"); $("#logoName").textContent = t.v.love; $("#logoMean").textContent = t.vd.love;
  $("#logoRef").textContent = held(62, 4, 19, x); $("#logoVerse").textContent = x.state === "ok" ? x.text : x.state === "failed" ? t.textFail : t.loading; $("#logoVerse").lang = vLang(x); $("#logoSrc").textContent = vSrc(x);
}
$("#titleBtn").onclick = function () { retry(); openD($("#titleDlg"), this); };

/* share box (Woo Brothers standard) */
$("#shareUrl").textContent = APP_URL.replace("https://", ""); $("#previewNote").hidden = !PREVIEW;
$("#shareBtn").onclick = function () { var n = false; try { n = !!navigator.share && window.top === window; } catch (e) { } $("#shareMore").hidden = !n; $("#shareStatus").textContent = "";
  $("#installNote").hidden = true; $("#install").open = false; drawInstall(); openD($("#shareDlg"), this); };
/* on the home screen: the button where the phone would ask now (src/install.js), and the steps: for this phone; for both kinds on a
   computer and in the installed app, where they are for a friend's phone */
function drawInstall() {
  var mine = INSTALL.inside() ? "" : isApple() ? "I" : /Android/.test(navigator.userAgent) ? "A" : "";
  $("#installBtn").hidden = !INSTALL.can();
  $("#installHow").innerHTML = ["I", "A"].filter(function (k) { return !mine || k === mine; }).map(function (k) { return (mine ? "" : "<b>" + (k === "I" ? "iPhone" : "Android") + "</b>") + "<ol>" + t["in" + k].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol><p>" + esc(t["in" + k + "x"]) + "</p>"; }).join("");
  if (INSTALL.done()) installSays("inOk");
}
function installSays(k) { $("#installNote").textContent = t[k]; $("#installNote").hidden = false; }
INSTALL.watch(function () { if (!$("#shareDlg").hidden) drawInstall(); offerOnce(); });
/* the card on an Android phone: once, the first time the browser would install the app, after the language is chosen. Whatever is
   answered, and also when nothing is, it does not come again; the button stays in Share */
var onceOff = 0;
function offerOnce() {
  if (!$("#once").hidden) { if (!INSTALL.can() && !$("#onceAsk").hidden && INSTALL.done()) onceSays("inOk"); return; }
  if (!lang || !INSTALL.can() || !INSTALL.first() || page === "play" || !$("#shareDlg").hidden) return;
  INSTALL.seen(); $("#oncePic").innerHTML = pic("v-love"); $("#onceAsk").hidden = false; $("#onceSays").textContent = ""; $("#once").hidden = false;
}
/* the answer in one line, which goes by itself; nothing to say: the card goes at once */
function onceSays(k) { $("#onceAsk").hidden = true; $("#onceSays").textContent = k ? t[k] : ""; $("#once").hidden = !k; clearTimeout(onceOff); if (k) onceOff = setTimeout(function () { $("#once").hidden = true; }, 9000); }
$("#onceNo").onclick = function () { onceSays("onceL"); };
$("#onceGo").onclick = function () { if (!INSTALL.can()) return; INSTALL.ask().then(function (r) { onceSays(r === "accepted" ? "inOk" : "onceL"); }, function () { onceSays("onceL"); }); };
$("#once").addEventListener("click", function (e) { if ($("#onceAsk").hidden && !e.target.closest("button")) $("#once").hidden = true; });
$("#installBtn").onclick = function () {
  this.hidden = true; $("#installNote").hidden = true; INSTALL.seen(); if (!$("#once").hidden) onceSays("");
  INSTALL.ask().then(function (r) { installSays(r === "accepted" ? "inOk" : "inNo"); if (r !== "accepted") $("#install").open = true; }, function () { $("#install").open = true; });
};
$("#shareCopy").onclick = function () {
  function bad() { $("#shareStatus").textContent = t.copyFail; }
  try { navigator.clipboard.writeText(APP_URL).then(function () { $("#shareStatus").textContent = t.copied; }, bad); } catch (e) { bad(); }
};
$("#shareMore").onclick = function () { navigator.share({ title: t.app, text: t.shareMsg, url: APP_URL }).catch(function () { }); };

/* ---------- saving ---------- */
var job = null;
function toPNG(svg, w, h) { return toPicture(svg, w, h, h, "image/png"); }
/* H: the height of the whole picture; more than h leaves paper-white above and below */
function toPicture(svg, w, h, H, type) {
  return new Promise(function (ok, no) {
    var im = new Image();
    im.onload = function () { try { var c = document.createElement("canvas"); c.width = w; c.height = H; var g = c.getContext("2d"); g.fillStyle = "#FFFAF0"; g.fillRect(0, 0, w, H); g.drawImage(im, 0, (H - h) / 2, w, h); c.toBlob(function (b) { b ? ok(b) : no(new Error("no picture")); }, type, .92); } catch (e) { no(e); } };
    im.onerror = function () { no(new Error("svg")); };
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}
function sized(svg, w) { var m = /viewBox="(\S+) (\S+) (\S+) (\S+)"/.exec(svg), h = Math.round(w * m[4] / m[3]); return { svg: svg.replace("<svg ", '<svg width="' + w + '" height="' + h + '" '), w: w, h: h }; }
/* The save window: first which one (the door or the tiles, a page to print or a line drawing), then the picture itself, then one button.
   list: [{ pick, name, say, look, make }]   make() gives a promise of { blob, look }; look is the picture to show, where the file itself is not one.
   On an iPhone a download link opens the phone's own file viewer over the app, and that offers whatever app it knows (a video editor, for an SVG).
   So wherever files can be shared, an iPhone gets only the share list (Save Image, Save to Files, Print), which closes back into the app. */
var picks = null;
function save(list, from, at, title) {
  picks = list; $("#savePick").hidden = list.length < 2;
  $("#savePick").className = list.length > 2 ? "grid3" : "grid2"; $("#savePick").innerHTML = list.length < 2 ? "" : list.map(function (o, i) { return '<button type="button" class="b" data-pick="' + i + '">' + esc(t[o.pick]) + "</button>"; }).join("");
  $("#saveTitle").textContent = title || (from && from.id === "savePrint" ? t.savePrint : t.saveTitle);     /* the window says what the button said */
  openD($("#saveDlg"), from);
  showPick(at || 0);
}
/* what the window is doing: on the button while it works, in a line of its own only when something has to be said */
function saveSay(s, busy) { $("#saveStatus").textContent = s; $("#saveStatus").className = s && !busy ? "" : "sr"; $("#saveGo").textContent = busy ? s : t.save; }
function showPick(i) {
  var o = picks[i], im = $("#saveImg"), mine = job = {}, apple = isApple();
  $$("#savePick button").forEach(function (x, k) { x.setAttribute("aria-pressed", k === i); });
  /* the line under the picture keeps the room it needs once the file is there, so the window stands still while it is made */
  var h = $("#saveHint"); h.style.minHeight = ""; h.textContent = o.say(apple, { mm: 150 }); h.style.minHeight = h.offsetHeight ? h.offsetHeight + "px" : "";
  h.textContent = o.say(false); saveSay(o.wait && o.wait() ? t.loading : t.making, true); im.alt = o.alt; $("#saveGo").disabled = true; $("#saveGo").hidden = false; $("#saveShare").hidden = true;
  $("#saveSize").hidden = !o.sizes; if (o.sizes) $("#saveSize").innerHTML = PDF.MAKER.sizes.map(function (n) { return '<button type="button" class="b" data-mm="' + n + '" aria-pressed="' + (n === mmNow()) + '">' + n + " mm</button>"; }).join("");
  if (o.look) im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o.look); im.hidden = !o.look;
  var box = /viewBox="\S+ \S+ (\S+) (\S+)"/.exec(o.look || ""); im.style.minHeight = box && box[1] > 2 * box[2] ? "0" : "";     /* one long row: no empty frame above and below it */
  o.make().then(function (r) {
    if (job !== mine) return;
    mine.blob = r.blob; mine.name = o.name + (r.ext || o.ext); $("#saveGo").disabled = false; saveSay(r.warn ? t[r.warn] : "");
    try { mine.file = new File([r.blob], mine.name, { type: r.blob.type }); if (navigator.canShare && navigator.canShare({ files: [mine.file] })) { $("#saveShare").hidden = false; $("#saveGo").hidden = apple; } } catch (e) { }
    var list = !$("#saveShare").hidden; $("#saveShare").textContent = apple ? t[o.print ? "sharePrint" : "shareSave"] : t.shareFile; $("#saveShare").className = apple ? "go" : "go alt"; $("#saveHint").textContent = o.say(apple && list, r);
    var pic = r.look || r.blob; if (o.keep || /svg/.test(pic.type)) return;
    var fr = new FileReader(); fr.onload = function () { if (job === mine) { im.src = fr.result; im.hidden = false; } }; fr.readAsDataURL(pic);
  }).catch(function (e) { console.warn(e); if (job === mine) saveSay(t.saveFail); });
}
$("#savePick").onclick = function (e) { var x = e.target.closest("[data-pick]"); if (x && picks) { showPick(+x.dataset.pick); if (picks[0].pick === "pickDoor") store.set("pic", x.dataset.pick); } };
/* the size of a tile in the tile maker's file; the choice stays */
function mmNow() { var n = +store.get("mm"); return PDF.MAKER.sizes.indexOf(n) < 0 ? PDF.MAKER.size : n; }
$("#saveSize").onclick = function (e) { var x = e.target.closest("[data-mm]"); if (x && picks) { store.set("mm", x.dataset.mm); showPick(+$('#savePick [aria-pressed="true"]').dataset.pick); } };
var host = null;                                  /* the private preview page saves through its host */
if (window.claude && window.claude.use) window.claude.use("downloads").then(function (d) { host = d; }, function () { });
$("#saveGo").onclick = function () {
  if (!job || !job.blob) return; 
  if (window.claude && window.claude.use) { if (!host) { saveSay(t.saveFail); return; } host.save({ filename: job.name, data: job.blob }).then(function () { saveSay(t.saved); }, function () { saveSay(t.saveFail); }); return; }
  try { var u = URL.createObjectURL(job.blob), a = document.createElement("a"); a.href = u; a.download = job.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); } catch (e) { saveSay(t.saveFail); }
};
$("#saveShare").onclick = function () { if (job && job.file) navigator.share({ files: [job.file] }).catch(function (e) { if (e && e.name !== "AbortError") saveSay(t.shareFail); }); };
function fileName() { return "verse-tiles-" + BOOKS.en[S.b - 1].toLowerCase().replace(/ /g, "-") + "-" + S.c + "-" + S.v; }
/* saved and printed tiles get the full glaze, with softer edges; the screen gets a lighter one */
function finest(draw) { GLAZE.fine(true); try { return draw(); } finally { GLAZE.fine(false); } }
function finestSet() { return inTone(S.quiet, function () { return finest(function () { return tone(VT.setSVG(rows())); }); }); }
/* ---------- Send on WhatsApp: the verse framed like a Peranakan door, with the verse as its caption ----------
   A phone lets a page hand over a picture only straight from the tap, so the picture is drawn beforehand, once the verse rests.
   1600 on the long side is what WhatsApp itself keeps. Some iPhones have dropped the words or the picture when both come
   together, so there the words are copied too, and the picture can be sent alone. A wa.me link can carry words only: that is
   the way through where a browser cannot hand over files. */
var sending = { key: "", file: null }, sendTimer = 0, waiting = false;     /* waiting: Send was tapped before the words were there */
function canSend() { try { return navigator.maxTouchPoints > 0 && !!navigator.canShare && navigator.canShare({ files: [new File(["x"], "x.jpg", { type: "image/jpeg" })] }); } catch (e) { return false; } }
function isApple() { return /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1; }
function sendSay(k, alone) { k = [].concat(k || []); var s = k.map(function (x) { return t[x]; }).join(lang === "zh" ? "" : " "); $$(".sendnote").forEach(function (x) { x.textContent = s; x.hidden = !s; }); $$(".sendalone").forEach(function (x) { x.hidden = !alone; }); }
/* the picture belongs to one verse, one language and the very tiles on the screen: word tiles and the verse of hope can come later than the verse, with the King James text */
function picKey() { return lang + " " + verseText(S.b, S.c, S.v).state + " " + hash(current().value) + " " + rows().join("|") + " " + ((hopeFor() || {}).text || ""); }
/* the door carries the verse too, so it needs the Bible text; without it, or if the phone cannot draw the door, the tiles go alone */
function doorPicture() {
  return new Promise(function (ok, no) {
    var x = verseText(S.b, S.c, S.v); if (x.state !== "ok") { no(new Error("no text yet")); return; }
    finest(function () { return DOOR.picture({ rows: rows(), ref: held(S.b, S.c, S.v, x), text: x.text, version: credit(x), hope: hopeFor(), lang: lang, tone: S.quiet && QUIET }); }).then(function (r) { ok(r.blob); }, no);
  });
}
/* the tiles alone: 1600 on the long side, which is what WhatsApp itself keeps */
function flatNow() {
  var r = rows(), quiet = S.quiet; return function () { var svg = finest(function () { return VT.setSVG(r); }); if (quiet) svg = QUIET(svg); var m = /viewBox="(\S+) (\S+) (\S+) (\S+)"/.exec(svg), k = 1600 / Math.max(+m[3], +m[4]), q = sized(svg, Math.round(m[3] * k));
  return toPicture(q.svg, q.w, q.h, Math.max(q.h, Math.round(q.w / 2)), "image/jpeg"); };
}
function sendPicture() {
  var key = picKey(); if (sending.key === key) return sending.job;
  var mine = sending = { key: key, file: null }, name = fileName(), words = verseText(S.b, S.c, S.v).state === "ok", flat = flatNow();
  /* bare: the tiles went without the door, and why. The name and the tiles are those of this moment, whatever verse comes next */
  mine.job = doorPicture().catch(function (e) { console.warn(e); mine.bare = words ? "doorNo" : "doorNoText"; return flat(); }).then(function (b) { mine.file = new File([b], name + ".jpg", { type: "image/jpeg" }); return mine; });
  mine.job.catch(function (e) { console.warn(e); if (sending === mine) sending = { key: "", file: null }; });
  return mine.job;
}
function getReady() {
  var can = canSend(), is = onTheWay() ? "loading" : verseText(S.b, S.c, S.v).state; clearTimeout(sendTimer);
  if (is === "loading") { sendSay(waiting ? "waWait" : can ? "waPick" : ""); return; }
  var late = waiting; waiting = false;
  if (!can) { sendSay(late ? "waAgain" : is === "failed" ? "waNoWords" : ""); return; }
  sendSay(late ? "making" : is === "failed" ? ["waNoWords", "waPick"] : "waPick");
  sendTimer = setTimeout(function () { var job = sendPicture(); if (late) job.then(function (x) { if (x === sending) sendSay("waAgain"); }); }, late ? 0 : 600);
}
function send(alone) {
  var says = page === "gather" ? gatherCaption() : caption(), apple = isApple();
  function go(x) {
    var bare = verseText(S.b, S.c, S.v).state !== "ok", more = bare ? ["waNoWords"] : alone ? [] : ["waMissing"];
    if (apple) {
      sendSay((bare ? [] : ["waCopied"]).concat(more), !alone);
      try { navigator.clipboard.writeText(says).catch(function () { sendSay(more, !alone); }); } catch (e) { sendSay(more, !alone); }
    } else sendSay(bare ? ["waNoWords", "waPick"] : "waPick");
    return navigator.share(alone ? { files: [x.file] } : { files: [x.file], text: says });
  }
  function wrong(e) { if (e && e.name === "AbortError") return; console.warn(e); sendSay(e && e.name === "NotAllowedError" ? "waAgain" : "waFail"); }
  try { if (sending.key === picKey() && sending.file) go(sending).catch(wrong); else { sendSay("making"); sendPicture().then(go).catch(wrong); } } catch (e) { wrong(e); }
}
$$(".sendset").forEach(function (x) { x.onclick = function (e) {
  if (onTheWay()) { e.preventDefault(); waiting = true; sendSay("waWait"); return; }     /* never a verse without its words while they are on their way */
  if (canSend()) { e.preventDefault(); send(false); return; }
  if (window.claude && window.claude.use || isApple()) return;    /* the private preview cannot save by itself; on an old iPhone a download would cover the app */
  /* the link opens WhatsApp with the words; the picture is saved, to be attached there */
  sendSay("making"); sendPicture().then(function (x) { var u = URL.createObjectURL(x.file), a = document.createElement("a"); a.href = u; a.download = x.file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); sendSay(verseText(S.b, S.c, S.v).state === "ok" ? "waSaved" : ["waNoWords", "waSaved"]); }).catch(function () { sendSay("waFail"); });
}; });
$$(".sendalone").forEach(function (x) { x.onclick = function () { send(true); }; });
function said(k, ios) { return function (apple) { return t[apple ? ios : k]; }; }
/* old iPhones paint no picture above 16.7 million dots, so a long one is made narrower */
function picture(svg, w) { var m = /viewBox="(\S+) (\S+) (\S+) (\S+)"/.exec(svg); w = Math.min(w, Math.floor(Math.sqrt(14e6 * m[3] / m[4]))); var q = sized(svg, w); return function () { return toPNG(q.svg, q.w, q.h).then(function (b) { return { blob: b }; }); }; }
/* a program for drawings goes by the size written in the file: 150 mm a tile, the joints in step */
var MM = 150;
function drawing(svg) { var s = svg.replace(/viewBox="(\S+) (\S+) (\S+) (\S+)"/, function (m, x, y, w, h) { return m + ' width="' + w * MM / 200 + 'mm" height="' + h * MM / 200 + 'mm"'; }); return function () { return Promise.resolve({ blob: new Blob([s], { type: "image/svg+xml" }) }); }; }
/* a page to print, the file for a tile maker, and the line drawing. All show the tiles themselves, as large as the window allows (keep: not
   the page with its white margins); the line under the picture says the paper and the size */
/* the file for a tile maker (PDF.maker in src/pdf.js): every design of the set once, in the order of the wall, and how many of each */
function forMaker(svg, ids, across, down, title, quiet) {
  var many = {}, list = [], mm = mmNow(), cut = PDF.MAKER.cut, all = mm + 2 * cut; ids.forEach(function (id) { if (!many[id]) list.push(id); many[id] = (many[id] || 0) + 1; });
  return PDF.maker({ wall: svg, across: across, down: down, mm: mm, title: title, page: function (n) { return fill(t.mkPage, { n: n }); },
    tiles: list.map(function (id) { return { name: tileName(id), many: many[id], svg: function () { var one = finest(function () { return VT.tileSVG(id); }); return quiet ? QUIET(one) : one; } }; }),
    lines: [t.mkFor, fill(t.mkSum, { n: ids.length, d: list.length }), fill(t.mkTile, { mm: mm }), fill(t.mkCut, { all: all, cut: cut })].concat(ids.length > 1 ? fill(t.mkWall, { w: much(across * mm), h: much(down * mm) }) : [], t.mkTest) });
}
function prints(svg, across, down, name, title, alt, ids, quiet) {
  return [{ pick: "pickPdf", alt: alt, name: name, ext: ".pdf", look: svg, keep: true, print: true, say: function (apple, r) { return r ? fill(t.pdfHint, { mm: r.mm }) + (apple ? (lang === "zh" ? "" : " ") + t.pdfIos : "") : t.pdfWait; },
      make: function () { return PDF.sheet({ svg: svg, across: across, down: down, name: title, note: function (mm) { return [title, fill(t.pdfNote, { mm: mm })]; } }); } },
    { pick: "pickMaker", alt: alt, name: name + "-tile-maker", ext: ".pdf", look: svg, keep: true, sizes: true, say: function (apple, r) { return fill(t.mkHint, { mm: mmNow(), cut: PDF.MAKER.cut }) + (apple && r ? (lang === "zh" ? "" : " ") + t.mkIos : ""); }, make: function () { return forMaker(svg, ids, across, down, title, quiet); } },
    { pick: "pickSvg", alt: alt, name: name, ext: ".svg", look: svg, say: function (apple) { return fill(t[apple ? "svgIos" : "printHint"], { mm: MM }); }, make: drawing(svg) }];
}
$("#savePic").onclick = function () {
  var svg = finestSet(), name = fileName(), alt = fill(t.inTiles, { r: refName(S.b, S.c, S.v) }), late = onTheWay;
  save([{ pick: "pickDoor", alt: fill(t.inTiles, { r: held(S.b, S.c, S.v, verseText(S.b, S.c, S.v)) }), wait: late, name: name, ext: ".jpg", say: said("saveHint", "picIos"), make: function () { return (late() ? Promise.all(need().map(load)) : Promise.resolve()).then(sendPicture).then(function (x) { return { blob: x.file, warn: x.bare }; }); } },
    { pick: "pickTiles", alt: alt, name: name + "-tiles", ext: ".png", look: svg, say: said("saveHint", "picIos"), make: picture(svg, S.layout === "row" ? 2700 : 1800) }], this, store.get("pic") === "1" ? 1 : 0);
};
$("#savePrint").onclick = function () { var r = rows(); save(prints(finestSet(), r[0].length, r.length, fileName(), refName(S.b, S.c, S.v), fill(t.inTiles, { r: refName(S.b, S.c, S.v) }), [].concat.apply([], r), S.quiet), this); };
$("#order").onclick = function (e) { var x = e.target.closest("[data-tile]"); if (x) knowTile(x.dataset.tile, x); };
/* one tile: to print and to save */
function oneTile(id, from, quiet) { save(prints(inTone(quiet, function () { return finest(function () { return tone(VT.tileSVG(id)); }); }), 1, 1, "tile-" + VT.fileName(id), t.oneTile, tileName(id), [id], quiet), from, 0, tileName(id)); }
$("#saveKey").onclick = function () { var svg = KEYPIC(t, names, VT); save([{ pick: "", alt: t.keyTitle, name: "verse-tiles-key-" + (lang || "en"), ext: ".png", look: svg, say: said("saveHint", "picIos"), make: picture(svg, 1800) }], this); };

/* the address of a tile's verses, such as #tile-d-water */
function tileAsked(f) { var m = /^#tile-([dvq]-[a-z]+)$/.exec(location.hash); if (!m || VT.allIds().indexOf(m[1]) < 0) return false; FIND = f && f.id === m[1] ? f : { id: m[1], open: null }; findNow = ""; return true; }
/* ---------- start ---------- */
if (T[lang] === undefined) lang = null;
WHOLE.keep(document.body, function () { return names; }, soft);
LINES.keep($$(".sheet-card,.once,.change,#news,#gather,#creed,#prayer,#ten,#miracles,#feasts,#advent,#gifts"), function () { return !!lang; });
setSize();
if (!fromHash(location.hash) && !gatherAsked()) fromHash(store.get("last"));
try { history.scrollRestoration = "manual"; } catch (e) { }
/* loaded again, for a new version too: the same screen, with the same steps behind it */
var was = history.state && history.state.vt ? history.state : null; if (was) { at = was.n; STEPS = was.way || []; top = was.win ? 2 : 0; }
var asked = asks(was && was.f); redraw(); show(asked || (was && !SIDE[was.p] && $("#p-" + was.p) ? was.p : "make")); if (!top) mark("replaceState"); ensureText();
if (!lang) { $("#firstPic").innerHTML = setPic(VT.encode(43, 3, 16, "love"), { pad: 14 }); $("#first").hidden = false; still(); }
window.addEventListener("hashchange", function () {
  if (history.state && history.state.vt) return;     /* one of the app's own steps */
  note(); var to = asks(); if (to) { if (to === "gather") drawMake(); show(to); } else if (fromHash(location.hash)) { $("#creedBack").hidden = true; openPick(null); drawMake(); show("make"); }
  STEPS.length = ++at; mark("replaceState"); top = 0;
});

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
window.__vt = { state: function () { return S; }, text: verseText, auto: autoValue, list: versesOf, valid: valid, counts: COUNTS };
})();
