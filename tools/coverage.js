/* How much of the Bible gets a tile that speaks of the verse, beside its number tiles.
   node tools/coverage.js            the counts
   node tools/coverage.js bare 40    forty verses, evenly spread, that get neither a word tile nor a value (hard verses left out)
   node tools/coverage.js words 60   the commonest words in those verses */
"use strict";
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
const W = require(R + "/src/wordlist.js"), M = require(R + "/src/match.js"), C = require(R + "/src/counts.json"), U = require(R + "/src/unfit.js");
const K = fs.readFileSync(R + "/text/kjv-1.txt", "utf8").split("\n").filter(Boolean), refs = [];
C.forEach((ch, b) => (Array.isArray(ch) ? ch : ch.split(",")).forEach((v, c) => { for (let i = 1; i <= +v; i++) refs.push([b + 1, c + 1, i]); }));
let word = 0, value = 0, hard = 0, either = 0, tiles = 0; const bare = [];
refs.forEach((r, i) => {
  const s = K[i], w = W.pick(s, k => U.off("d", k, ...r), U.allows(...r)), h = (M.HAND[r.join("-")] || []).concat(M.read(s).map(x => x.value).filter(k => !U.off("v", k, ...r))), v = h.some(x => x !== "word"), hd = W.hard(s) && !U.allows(...r);
  if (w.length) word++; if (v) value++; if (w.length || v) either++; else if (hd) hard++; else bare.push([r.join("."), s]); tiles += w.length;
});
const pc = n => (100 * n / refs.length).toFixed(1) + "%", say = (t, n) => console.log(t.padEnd(66) + String(n).padStart(7) + pc(n).padStart(8));
say("verses", refs.length); say("get at least one word tile", word); say("get a value or a great day of their own", value); say("get a word tile or a value", either);
say("get neither", refs.length - either); say("  of these, hard verses (killing, idols, uncleanness), on purpose", hard); say("  of these, nothing found yet", bare.length);
console.log("word tiles laid in all: " + tiles);
const what = process.argv[2], n = +process.argv[3] || 40;
if (what === "bare") for (let i = 0; i < n; i++) console.log(bare[Math.floor(i * bare.length / n)].join("  "));
if (what === "words") { const N = {}, stop = new Set("the and of to that in he shall unto for i his a they be is him not them it with all thou thy was which my me said but ye their have thee as from are when this were by out you up then her there came one had on into if came your we also so upon no will at or went after now may did us before because o let hath am she what who an things therefore man men every any over our neither against more do saith come made make go took take these".split(" "));
  bare.forEach(b => new Set(b[1].toLowerCase().replace(/[^a-z' ]/g, " ").split(/\s+/)).forEach(x => { if (x && !stop.has(x)) N[x] = (N[x] || 0) + 1; }));
  console.log(Object.entries(N).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x.join(" ")).join(", ")); }
