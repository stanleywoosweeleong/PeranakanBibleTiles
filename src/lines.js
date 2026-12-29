/* Chinese lines in a window: they break between words and never inside one, first after a stop; and the full stop at the end, which is
   half empty, does not push a centred line to the left. The words stay as they are: only <wbr> and empty-handed boxes are set
   between them, so what is copied is plain text. A phone that cannot find words (no Intl.Segmenter) is left as it was.
   In every language the last line holds more than one short word.
   LINES.words(s)  -> the pieces of a line that stay whole
   LINES.keep(roots, on) -> sees to the text in these parts of the page, now and whenever it changes, while on() is true */
var LINES = (function () {
  var cutter = null, HAN = /[㐀-鿿]/, STOP = /[，。；：！？、”’」』）》…]/, STOPS = /[，。；：！？、”’」』）》…]/g, OPEN = /[“‘「『（《]$/, TAIL = /^[的了着过们地得吗呢吧里上下中]$/, done = typeof WeakSet === "undefined" ? null : new WeakSet();
  /* words that the phone's own list cuts wrongly, or does not know */
  var KNOWN = /属灵的福气|成了贫穷|所需充足|受教的心|彼此负责|成为富足|娘惹耳环|智慧人|铁磨铁|绑索|木碗|山竹|劝戒|交账|撒玛利亚人?|甘心乐意|十分之一|两个小钱|怜悯贫穷|牛膝草|逾越节|亚劳拿|撒母耳|寡妇|香膏|玉瓶|哪哒|铜钱|小钱|花蕾|禾场|麦穗|摩尔斯电码|哥林多前书|三位一体|身边的人|另一个人|马六甲|老排屋|可巴雅|大红花|主的话|神的话|以色列|耶和华|主祷文|和合本|空圆圈|主耶稣|基督徒|两个人|有问题|一个人|个人的|彩叶芋|十字架|排屋|娘惹|峇峇|珠绣|珠鞋|花砖|花瓣|短条|珠子|磐石|经文|主的|神的|耶稣|基督|圣灵|圣经|信经|读完|整段|看见|说说|罪人|救主|天平|泉源|开花|数字|[A-Za-z][A-Za-z’'-]*(?: [A-Za-z][A-Za-z’'-]*)*/g;
  try { cutter = new Intl.Segmenter("zh", { granularity: "word" }); } catch (e) { }
  function words(s) {
    var out = [], small = false, list = [], at = 0;     /* small: the last piece is one single sign, and may take one more */
    if (!cutter) return [s];
    function cut(x) { if (x) Array.from(cutter.segment(x), function (y) { list.push(y.segment); }); }
    s.replace(KNOWN, function (m, i) { cut(s.slice(at, i)); list.push(m); at = i + m.length; }); cut(s.slice(at));
    list.forEach(function (w) {
      var l = out.length - 1, last = out[l] || "", single = w.length === 1 && HAN.test(w);
      if (l >= 0 && (STOP.test(w[0]) || /^\s/.test(w) || OPEN.test(last))) { out[l] += w; small = false; return; }
      if (l >= 0 && !STOP.test(last.slice(-1)) && !/\s$/.test(last)) {
        if (TAIL.test(w)) { out[l] += w; small = false; return; }
        if (single && small) { out[l] += w; small = false; return; }
        if (/\d$/.test(last) || /^\d/.test(w) && last.length === 1) { out[l] += w; small = false; return; }     /* 第10节, 是1的 */
      }
      out.push(w); small = single;
    });
    return out;
  }
  /* the last line holds more than one or two signs: the last pieces are joined until they are three signs long */
  function tail(a) { while (a.length > 2 && a[a.length - 1].replace(STOPS, "").length < 3 && (a[a.length - 2] + a[a.length - 1]).length < 10) a.splice(-2, 2, a[a.length - 2] + a[a.length - 1]); return a; }
  function pieces(box, s) { tail(words(s)).forEach(function (w, i) { if (i) box.append(document.createElement("wbr")); var n = document.createTextNode(w); done.add(n); box.append(n); }); }
  function set(n) {
    var s = n.nodeValue, p = n.parentElement, box, parts, end, mid; if (done.has(n) || !p || s.length < 4 || p.closest("one-line,one-part,script,style,svg,button,a")) return;
    if (!HAN.test(s)) { parts = /^([^]*\S\s+\S+\s+)(\S+\s\S+)$/.exec(s); if (!parts || n.nextSibling || parts[2].length > 20 || !p.closest("p,small,.lab")) return; box = document.createElement("one-line"); end = document.createTextNode(parts[2]); done.add(end); done.add(n); box.append(end); n.nodeValue = parts[1]; n.after(box); return; }
    if (!cutter) return; box = document.createDocumentFragment(); mid = !p.closest(".hope") && p.closest(".sheet-card,.once,.aloud"); end = mid && !mid.matches(".aloud") && !n.nextSibling && /。$/.test(s); if (end) s = s.slice(0, -1);
    parts = s.length < 46 && mid ? s.match(/[^，；：。！？]+[，；：。！？”’」』）》]*|[，；：。！？”’」』）》]+/g) : [s];
    parts.forEach(function (x, i) { var b = parts.length > 1 || end ? document.createElement("one-part") : box, z; pieces(b, x); if (end && i === parts.length - 1) { z = document.createTextNode("。"); done.add(z); b.append(z); b.className = "ends"; } if (b !== box) box.append(b); });
    p.classList.add("phrased"); if (end) p.classList.add("hung"); n.replaceWith(box);
  }
  function walk(el) { if (el.nodeType === 3) return set(el); if (el.nodeType !== 1) return; var w = document.createTreeWalker(el, 4), list = [], n; while ((n = w.nextNode())) list.push(n); list.forEach(set); }
  function keep(roots, on) {
    if (!done) return;
    var eye = new MutationObserver(function (all) { if (on()) all.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.isConnected) walk(n); }); }); eye.takeRecords(); });
    roots.forEach(function (r) { if (on()) walk(r); eye.observe(r, { childList: true, subtree: true }); });
  }
  return { words: words, keep: keep };
})();
if (typeof module !== "undefined" && module.exports) module.exports = LINES;
