/* The name of a book and a verse's address stay whole: 1 Corinthians, Song of Solomon and Psalm 23:5 never break at the end of a line,
   on any screen and in every language. This is the one place that sees to it; nothing else needs a thought for it.
   WHOLE.find(text, names)  -> [[from, to], ...], the parts of a line that belong together, with the mark that follows them
   WHOLE.keep(root, names, soft) -> sets each of them in <one-line>, now and whenever the page changes. The words stay as they are, with
                               ordinary spaces, so what is copied or shared is plain text. Where even a whole line is too short for
                               one, it breaks inside itself (one-line is an inline block): before the chapter first, and inside the name, at the
                               syllable that soft() marks, only where the name alone is too wide. A number never leaves its name */
var WHOLE = (function () {
  var made = {}, soft = null;
  function rule(names) {
    var key = names.join(); if (made[key]) return made[key];
    var all = names.concat(names[18] === "Psalms" ? ["Psalm"] : []); if (soft) all = all.concat(all.map(soft).filter(function (n) { return n.indexOf("\u00ad") > 0; }));
    all = all.sort(function (a, b) { return b.length - a.length; }).join("|").replace(/[ \u00a0]/g, "[ \\u00a0]");
    return (made[key] = new RegExp("([(\\[（“]*)(" + all + ")([ \\u00a0]?\\d+(?::\\d+(?: ?[-–] ?\\d+(?::\\d+)?)?)?)?(?![A-Za-z\\d])[.,;:!?)\\]”。，、；：！？）》]*", "g"));
  }
  function find(s, names) {
    var out = [], m, r = rule(names); r.lastIndex = 0;
    while ((m = r.exec(s))) { if (m.index && /[A-Za-z\d]/.test(s[m.index - 1])) { r.lastIndex = m.index + 1; continue; } if (m[3] || /[ \-\u3000-\u9fff]/.test(m[2])) out.push([m.index, m.index + m[0].length, m.index + m[1].length + m[2].length]); }
    return out;
  }
  function set(node, names) {
    var s = node.nodeValue, all, box, at = 0, b, n; if (s.length < 2 || !(all = find(s, names)).length) return; box = document.createElement("one-text");
    all.forEach(function (q) { if (q[0] > at) box.append(s.slice(at, q[0])); var x = document.createElement("one-line"); n = s.slice(q[0], q[2]); if (/\d/.test(s.slice(q[2], q[1]))) { b = document.createElement("one-name"); b.textContent = n; x.append(b, s.slice(q[2], q[1])); } else x.textContent = s.slice(q[0], q[1]); box.append(x); at = q[1]; });
    if (at < s.length) box.append(s.slice(at)); node.replaceWith(box.childNodes.length === 1 ? box.firstChild : box);
  }
  /* the verse itself is left alone, and so are the row of book, chapter and verse, which fits its own words, and the rows of books */
  var OUT = "one-line,script,style,svg,textarea,.vtext,#valB,.books";
  function walk(el, names) {
    if (el.nodeType === 3) { if (el.parentElement && !el.parentElement.closest(OUT)) set(el, names); return; }
    if (el.nodeType !== 1 || el.closest(OUT)) return;
    var w = document.createTreeWalker(el, 4), list = [], n; while ((n = w.nextNode())) if (n.nodeValue.length > 1 && !n.parentElement.closest(OUT)) list.push(n); list.forEach(function (x) { set(x, names); });
  }
  function keep(root, names, softly) {
    soft = softly;
    var eye = new MutationObserver(function (all) { all.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.isConnected) walk(n, names()); }); }); eye.takeRecords(); });
    walk(root, names()); eye.observe(root, { childList: true, subtree: true });
  }
  return { find: find, keep: keep };
})();
if (typeof module !== "undefined" && module.exports) module.exports = WHOLE;
