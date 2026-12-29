/* A verse from the words someone remembers of it. SEEK.find(lang, words, texts, first) looks through the lines of one Bible text:
   list   the lines that hold every word, best first: the words side by side, then whole words, then beginnings of words; within
          each, the verses this app knows best (first(i) is true), then the order of the Bible
   most   true when no line holds every word: then list has the few lines that hold most of them
   spots  where the words stand in a line, [from, length] each, to mark them
   best   0 the words side by side, 1 the same as beginnings, 2 whole words apart, 3 only beginnings of words (dia in diadem)
SEEK.cross(words, en, zh, ms) is for words of more than one language, "love 爱" or "Tuhan is my shepherd": the verses in which every
   word stands in one of the three texts. The lines have the same places in all; an empty line is a verse that a text does not have.
   spots(line, "en" or "zh" or "ms") marks what was found in that text.
   English is the King James Bible, so today's words find its words too: you finds thee, loves finds loveth, savior finds saviour. */
var SEEK = (function () {
  "use strict";
  var SAME = { you: "you|ye|thou|thee", your: "your|thy|thine", yours: "yours|thine", yourself: "thyself|yourself|yourselves", yourselves: "yourselves", are: "are|art", has: "has|hath|hast", have: "have|hath|hast", had: "had|hadst",
    does: "doth|doeth|does", do: "do|dost|doest|doeth|doth", did: "did|didst", will: "will|wilt|shall|shalt", shall: "shall|shalt|will|wilt", who: "who|whom|which|that", which: "which|that|who|whom", that: "that|which|who", my: "my|mine", said: "said|saith", says: "saith|sayeth|said",
    spirit: "spirit|ghost", ghost: "ghost|spirit", "in": "in|into", to: "to|unto", unto: "to|unto", until: "till|until", child: "child|children", children: "child|children", fulfill: "fulfil[a-z]*", show: "shew[a-z]*|show[a-z]*", brothers: "brethren|brothers", donkey: "ass|colt", toward: "towards?" };
  var SMALL = /^(a|an|the|and|of|to|in|is|be|it|i|he|his|him|for|that|which|who|with|not|you|your|my|me|we|us|our|they|them|their|are|was|were|will|shall|as|but|on|at|by|from|this|so|all|have|has|had|do|does|did|any|thing|things|every|about|yang|dan|di|ke|dari|itu|ini|akan|pada|untuk)$/;
  function words(s) {
    return s.toLowerCase().replace(/[‘'`]/g, "’").replace(/\b(can)’t\b/g, "cannot").replace(/\bwon’t\b/g, "will not").replace(/n’t\b/g, " not").replace(/\bforever\b/g, "for ever").replace(/\beveryone\b/g, "every one").replace(/\beverything\b/g, "all things").replace(/\banything\b/g, "any thing").replace(/\bwhoever\b/g, "whosoever")
      .replace(/[^a-z0-9’]+/g, " ").trim().split(" ").filter(Boolean).slice(0, 60);
  }
  /* one word as a pattern: whole is the word itself (Malay: also with -ku, -mu, -nya, -lah, -kah, gembala in gembalaku), wide also words that begin with it (Malay: that hold it, as kasih in mengasihi) */
  function term(w, lang, last) {
    var e = w.replace(/’/g, "’?"), whole = e, wide;
    if (lang === "ms") whole = w.length > 3 ? e + "(?:ku|mu|nya|lah|kah)?" : e, wide = w.length > 3 ? "[a-z]*" + e + "[a-z]*" : last && w.length > 2 ? e + "[a-z]*" : e;
    else if (SAME[w]) whole = wide = SAME[w];
    else {
      if (/[^aeiou]ors?$/.test(w)) whole = e.replace(/or(s?)$/, "ou?r$1");
      else if (w.length > 3 && /[^s]s$/.test(w)) whole = e.replace(/s$/, "(?:s|e?th)");
      else if (w.length > 5 && /[aeiou]([a-z])ed$/.test(w)) whole = e.replace(/ed$/, "") + "(?:" + w.slice(-3, -2) + ")?ed";     /* worshiped, traveled */
      wide = w.length > 3 || last && w.length > 2 ? whole + "[a-z]*" : whole + "s?";
    }
    return { w: w, whole: "(?:" + whole + ")", wide: "(?:" + wide + ")", big: !SMALL.test(w) };
  }
  function edge(s) { return new RegExp("(^|[^a-z])(" + s + ")(?![a-z])", "i"); }
  function join(marks) { marks.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; }); var out = []; marks.forEach(function (m) { var l = out[out.length - 1]; if (l && m[0] <= l[0] + l[1]) l[1] = Math.max(l[1], m[0] + m[1] - l[0]); else out.push(m.slice()); }); return out; }
  function everywhere(re, s) { var a = [], g = new RegExp(re.source, "gi"), m; while ((m = g.exec(s))) { a.push([m.index + m[1].length, m[2].length]); g.lastIndex = m.index + m[1].length + m[2].length; } return a; }
  function order(a, first) { return a.sort(function (x, y) { return x[1] - y[1] || (first(y[0]) ? 1 : 0) - (first(x[0]) ? 1 : 0) || x[0] - y[0]; }).map(function (x) { return x[0]; }); }
  /* the lines that hold most: a rare word weighs more, and the more of the typed words stand side by side, the better. run(line) is
     the longest such row of words, as a part of all of them. Lines far behind the best are left out. */
  function nearest(texts, res, run, need, first) {
    var N = texts.length, has = res.map(function (re) { return texts.map(function (s) { return re.test(s) ? 1 : 0; }); }), all = 0;
    var weight = has.map(function (h) { var n = h.reduce(function (a, b) { return a + b; }, 0), x = Math.max(0, Math.log(N / (n + 1)) + .1); all += x; return n ? x : 0; }), out = [], best = 0;
    for (var i = 0; i < N; i++) { var s = 0, k = 0; for (var j = 0; j < res.length; j++) if (has[j][i]) { s += weight[j]; k++; } if (k < 2 || s < .2 * all) continue; s += all * run(texts[i]); if (s >= need * all) { out.push([i, -s]); best = Math.max(best, s); } }
    return order(out.filter(function (x) { return -x[1] >= .6 * best; }), first).slice(0, 10);
  }
  function latin(lang, q, texts, first) {
    var w = words(q), T, wide, whole, near, close, hits = [];
    if (!w.join("").length || w.join("").length < 2) return null;
    T = w.map(function (x, i) { return term(x, lang, i === w.length - 1 && !/\s$/.test(q)); });
    var one = {}; T.forEach(function (x) { one[x.wide] = x; }); var U = Object.keys(one).map(function (k) { return one[k]; }).sort(function (a, b) { return b.w.length - a.w.length; });
    wide = U.map(function (x) { return edge(x.wide); }); whole = U.map(function (x) { return edge(x.whole); });
    close = edge(T.map(function (x) { return x.whole; }).join("[^a-z]+")); near = edge(T.map(function (x) { return x.wide; }).join("[^a-z]+"));
    texts.forEach(function (s, i) {
      for (var j = 0; j < wide.length; j++) if (!wide[j].test(s)) return;
      hits.push([i, close.test(s) ? 0 : T.length > 1 && near.test(s) ? 1 : whole.every(function (r) { return r.test(s); }) ? 2 : 3]);
    });
    /* where the words stand apart, the small ones (the, of, in) stay without a mark */
    function marks(s) { var by = whole.every(function (r) { return r.test(s); }) ? whole : wide, some = U.some(function (x) { return x.big; }); return join([].concat.apply([], by.filter(function (r, i) { return !some || U[i].big; }).map(function (r) { return everywhere(r, s); }))); }
    if (hits.length) { var side = T.length > 1; return { list: order(hits, first), most: false, best: hits.reduce(function (a, h) { return Math.min(a, h[1]); }, 3), spots: function (s) { return near.test(s) && side ? join(everywhere(near, s)) : marks(s); } }; }
    var big = U.filter(function (x) { return x.big; }); if (U.length < 3 || big.length < 2) return { list: [], most: false, spots: function () { return []; } };
    var bre = big.map(function (x) { return edge(x.wide); }), pairs = T.slice(1).map(function (x, i) { return edge(T[i].wide + "[^a-z]+" + x.wide); });
    hits = nearest(texts, bre, function (s) { var now = 0, top = 0; pairs.forEach(function (p) { now = p.test(s) ? now + 1 : 0; top = Math.max(top, now); }); return top / pairs.length; }, .5, first);
    return { list: hits, most: hits.length > 0, spots: function (s) { return join([].concat.apply([], bre.concat(pairs).map(function (r) { return everywhere(r, s); }))); } };
  }
  /* Chinese has no spaces: signs are left out of the words and of the text, so 神爱世人甚至将 finds 神爱世人，甚至将 */
  var NOT = /[^㐀-鿿]/g, BARE = null, FROM = null;
  function chinese(q, texts, first) {
    q = q.replace(/上帝/g, "神").replace(/您|祢/g, "你").replace(/祂/g, "他"); var parts = q.split(NOT).filter(Boolean).map(function (x) { return x.slice(0, 60); }); if (!parts.length) return null;
    if (FROM !== texts) { FROM = texts; BARE = texts.map(function (s) { return s.replace(NOT, ""); }); }
    function gaps(list) { return list.map(function (p) { return new RegExp("()(" + p.split("").join("[^㐀-鿿]*") + ")"); }); }
    function spots(re) { return function (s) { return join([].concat.apply([], re.map(function (r) { return everywhere(r, s); }))); }; }
    var hits = [], all = parts.join("");
    BARE.forEach(function (s, i) { for (var j = 0; j < parts.length; j++) if (s.indexOf(parts[j]) < 0) return; hits.push([i, s.indexOf(all) >= 0 ? 0 : 1]); });
    if (hits.length) return { list: order(hits, first), most: false, spots: spots(gaps(parts)) };
    /* a sign or two more in the verse than was typed: 神是爱 finds 神就是爱 */
    if (parts.length === 1 && all.length > 2 && all.length < 13) { var loose = new RegExp("()(" + all.split("").join("[^，。；：！？]{0,2}?") + ")"); BARE.forEach(function (s, i) { var m = loose.exec(s); if (m && loose.test(texts[i])) hits.push([i, m[0].length]); }); if (hits.length) return { list: order(hits, first), most: false, spots: spots([loose]) }; }
    var two = {}; parts.forEach(function (p) { for (var i = 0; i < p.length - 1; i++) two[p.slice(i, i + 2)] = 1; }); two = Object.keys(two); if (two.length < 2) return { list: [], most: false, spots: spots([]) };
    var re = two.map(function (x) { return new RegExp(x); });
    hits = nearest(BARE, re, function () { return 0; }, .4, first);
    return { list: hits, most: hits.length > 0, spots: spots(gaps(two)) };
  }
  function find(lang, q, texts, first) { return lang === "zh" ? chinese(q, texts, first) : latin(lang, q, texts, first); }
  /* a Latin word belongs to English where the King James text has it whole, and to Malay where the Malay verses have it; both may be true */
  function cross(q, en, zh, ms, first) {
    var T = [], good = true, marks = { en: [], zh: [], ms: [] }, han = q.replace(/上帝/g, "神").replace(/您|祢/g, "你").replace(/祂/g, "他").split(NOT).filter(Boolean).slice(0, 12), w = words(q.replace(/[㐀-鿿]+/g, " ")).slice(0, 24), one = {};
    if (w.some(function (x) { return !SMALL.test(x); })) w = w.filter(function (x) { return !SMALL.test(x); });
    w.forEach(function (x) {
      if (one[x]) return; one[x] = 1; var e = edge(term(x, "en").whole), m = edge(term(x, "ms").whole), m2 = edge(term(x, "ms").wide), has = function (re, a) { return a.some(function (s) { return s && re.test(s); }); }, o = {};
      if (has(e, en)) o.en = e; if (has(m, ms)) o.ms = m; else if (!o.en && has(m2, ms)) o.ms = m2;
      if (o.en) marks.en.push(o.en); if (o.ms) marks.ms.push(o.ms); if (!o.en && !o.ms) good = false; T.push(o);
    });
    han.forEach(function (p) { var re = new RegExp("()(" + p.split("").join("[^㐀-鿿]*") + ")"); marks.zh.push(re); T.push({ zh: re }); });
    if (!good || T.length < 2) return { list: [], spots: function () { return []; } };
    var hits = []; en.forEach(function (s, i) { for (var j = 0; j < T.length; j++) { var o = T[j]; if (!(o.en && o.en.test(s) || o.ms && ms[i] && o.ms.test(ms[i]) || o.zh && zh && zh[i] && o.zh.test(zh[i]))) return; } hits.push([i, 0]); });
    return { list: order(hits, first), spots: function (s, l) { return join([].concat.apply([], marks[l].map(function (r) { return everywhere(r, s); }))); } };
  }
  return { find: find, cross: cross };
})();
if (typeof module !== "undefined") module.exports = SEEK;
