/* The key as one upright picture, to print and hang beside the wall. */
function KEYPIC(t, names, VT) {
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  var SERIF = 'font-family="Georgia,\'Songti SC\',\'Noto Serif SC\',serif"', SANS = 'font-family="system-ui,-apple-system,\'PingFang SC\',\'Noto Sans SC\',\'Microsoft YaHei\',Roboto,sans-serif"';
  function text(x, y, s, size, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" ' + (o.serif ? SERIF : SANS) + ' font-weight="' + (o.w || 600) + '" fill="' + (o.c || "#2B1118") + '"' + (o.mid ? ' text-anchor="middle"' : "") + ">" + esc(s) + "</text>"; }
  /* wrap by estimated width: a Chinese character is one em, a Latin letter about half */
  function wrap(s, max, size) {
    var out = [], line = "", w = 0;
    (s.match(/[\u2e80-\uffef][，。：；、？”]*|[^\s\u2e80-\uffef]+\s*|\s+/g) || []).forEach(function (p) {
      var l = 0; for (var i = 0; i < p.length; i++) l += p.charCodeAt(i) > 0x2e7f ? size : size * .56;
      if (w + l > max && line) { out.push(line.trim()); line = ""; w = 0; } line += p; w += l;
    });
    if (line.trim()) out.push(line.trim()); return out;
  }
  function tile(id, x, y, s) { return '<g transform="translate(' + (x + s / 2) + " " + (y + s / 2) + ") scale(" + s / 200 + ')">' + VT.art(id) + "</g>"; }
  function morse(d, cx, y) { var w = 0, s = ""; VT.MORSE[d].split("").forEach(function (m) { s += m === "." ? '<circle cx="' + (w + 5) + '" cy="5" r="4.5"/>' : '<rect x="' + w + '" y="1.5" width="17" height="7" rx="3.5"/>'; w += m === "." ? 14 : 21; }); return '<g fill="#7B1831" transform="translate(' + (cx - (w - 4) * .31) + " " + y + ') scale(.62)">' + s + "</g>"; }
  var y = 92, b = "";
  b += text(450, y, t.app, 52, { serif: 1, w: 700, mid: 1, c: "#7B1831" }); y += 40;
  b += text(450, y, t.tag, 23, { mid: 1 }); y += 38;
  [[["b1", "c1", "e1"], t.s1], [["c5"], t.s2], [["b4", "k43", "b3"], t.s3 + " 43 = " + names[42]]].forEach(function (q) {
    q[0].forEach(function (id, i) { b += tile(id, 60 + i * 84, y, 78); });
    var l = wrap(q[1], 500, 23), y0 = y + 47 - (l.length - 1) * 15; l.forEach(function (s, i) { b += text(330, y0 + i * 30, s, 23); }); y += Math.max(96, l.length * 30 + 12);
  });
  y += 14;
  for (var d = 0; d < 10; d++) { var cx = 60 + 78 * (d + .5); b += '<g transform="translate(' + cx + " " + (y + 36) + ') scale(.58)">' + VT.flower(d) + "</g>" + text(cx, y + 104, d, 30, { mid: 1, w: 700 }) + morse(d, cx, y + 116); }
  y += 160;
  b += text(60, y, t.books, 27, { serif: 1, w: 700, c: "#7B1831" }); y += 32;
  wrap(t.series, 780, 21).forEach(function (s) { b += text(60, y, s, 21); y += 28; }); y -= 8;
  names.forEach(function (n, i) {
    var x = 54 + (i % 6) * 132, yy = y + Math.floor(i / 6) * 178, two = /^\D{13,}$/.test(n) && / /.test(n) ? [n.slice(0, n.lastIndexOf(" ")), n.slice(n.lastIndexOf(" ") + 1)] : [n];
    b += tile(VT.bookId(i + 1), x + 6, yy, 120) + text(x + 66, yy + 139, i + 1, 17, { mid: 1, w: 700, c: "#7B1831" });
    two.forEach(function (q, j) { b += text(x + 66, yy + 157 + j * 17, q, Math.min(17, 124 / (q.length * (q.charCodeAt(q.length - 1) > 0x2e7f ? 1 : .6))), { mid: 1, w: 700 }); });
  });
  y += 11 * 178 + 24;
  [[t.trinTitle, VT.GROUPS[0]], [t.values, [].concat.apply([], VT.GROUPS.slice(1))]].forEach(function (q) {
    b += text(60, y, q[0], 27, { serif: 1, w: 700, c: "#7B1831" }); y += 24;
    q[1].forEach(function (k, i) { var x = 54 + (i % 6) * 132, yy = y + Math.floor(i / 6) * 156, n = t.v[k]; b += tile("v-" + k, x + 6, yy, 120) + text(x + 66, yy + 141, n, Math.min(18, 126 / (n.length * (n.charCodeAt(0) > 0x2e7f ? 1 : 0.67))), { mid: 1, w: 700 }); });
    y += Math.ceil(q[1].length / 6) * 156 + 28;
  });
  b += text(60, y, t.clothes, 27, { serif: 1, w: 700, c: "#7B1831" }); y += 32;
  wrap(t.skip, 780, 21).forEach(function (s) { b += text(60, y, s, 21); y += 28; }); y -= 8;
  ["kebaya", "kerosang", "pending", "sarong", "manek"].forEach(function (k, i) { b += tile("w-" + k, 60 + i * 158, y, 140) + text(130 + i * 158, y + 164, t.w[k], Math.min(18, 150 / (t.w[k].length * (t.w[k].charCodeAt(0) > 0x2e7f ? 1 : .6))), { mid: 1, w: 700 }); });
  y += 196;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 ' + y + '"><defs>' + VT.defs(b) + '</defs><rect width="900" height="' + y + '" fill="#FFFAF0"/><rect x="16" y="16" width="868" height="' + (y - 32) + '" fill="none" stroke="#7B1831" stroke-width="5"/><rect x="25" y="25" width="850" height="' + (y - 50) + '" fill="none" stroke="#EDC234" stroke-width="3"/>' + b + "</svg>";
}
if (typeof module !== "undefined" && module.exports) module.exports = KEYPIC;
