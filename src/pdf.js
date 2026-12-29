/* A page to print, made on the phone, offline, with nothing from outside.
   PDF.sheet({ svg, across, down, name, note, more })  -> Promise of { blob, look, mm, wide }
     svg     the set, or one tile, as an <img> can show it      across, down   how many tiles it holds
     max     the largest a tile may come out, in mm (150)       note(mm)       the line under the tiles, given the size a tile comes out
     more    a second page, of words (written, below)
   PDF.plan(across, down, max)  -> where the picture stands on A4, in mm, with the tile in whole steps of 5 mm
   PDF.wrap(jpegBytes, w, h, wide, title)  -> the PDF itself: one A4 page that holds one picture, at 100% (PrintScaling None)
   The sheet is painted at 300 dots an inch: 2480 x 3508, about half of what an iPhone's canvas can hold. The words are painted
   with the phone's own fonts, so Chinese needs no font inside the file. */
(function (root) {
"use strict";
var DPI = 300, EDGE = 12, FOOT = 16, SHORT = 210, LONG = 297;
/* the set's own drawing: a tile is 200 wide, the joint 8, the edge 16 (VT.setSVG); a single tile has neither joint nor edge */
function plan(across, down, max) {
  var one = across === 1 && down === 1, W = one ? 200 : across * 208 + 24, H = one ? 200 : down * 208 + 24, best = null;
  [false, true].forEach(function (wide) {
    var pw = wide ? LONG : SHORT, ph = wide ? SHORT : LONG, k = Math.min((pw - 2 * EDGE) / W, (ph - 2 * EDGE - FOOT) / H), mm = Math.min(max || 150, Math.floor(k * 200 / 5) * 5) || Math.floor(k * 200);
    if (!best || mm > best.mm) { var w = W * mm / 200, h = H * mm / 200; best = { wide: wide, pw: pw, ph: ph, mm: mm, w: w, h: h, x: (pw - w) / 2, y: (ph - FOOT - h) / 2 }; }
  });
  return best;
}
function bytes(s) { var a = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 255; return a; }
function hex(s) { var o = "FEFF", i; for (i = 0; i < s.length; i++) o += ("000" + s.charCodeAt(i).toString(16)).slice(-4); return "<" + o.toUpperCase() + ">"; }
/* a PDF of pictures: one page for each, at its own real size. pages: { jpeg (bytes), w, h (dots), wide, tall (mm), cut (mm to cut
   off on every side; the page then names its finished size as TrimBox, which programs of printers read) } */
function book(pages, title) {
  var pt = function (mm) { return (mm * 72 / 25.4).toFixed(2); }, parts = [], at = [], n = 0, info = 3 + pages.length * 3;
  function put(x) { x = typeof x === "string" ? bytes(x) : x; parts.push(x); n += x.length; }
  function obj(s) { at.push(n); put(at.length + " 0 obj\n" + s + "\nendobj\n"); }
  put("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  obj("<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None /DisplayDocTitle true >> >>");
  obj("<< /Type /Pages /Kids [" + pages.map(function (p, i) { return 3 + i * 3 + " 0 R"; }).join(" ") + "] /Count " + pages.length + " >>");
  pages.forEach(function (p, i) {
    var PW = pt(p.wide), PH = pt(p.tall), k = 3 + i * 3, draw = "q " + PW + " 0 0 " + PH + " 0 0 cm /P Do Q", c = p.cut;
    obj("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PW + " " + PH + "]" + (c ? " /BleedBox [0 0 " + PW + " " + PH + "] /TrimBox [" + [c, c, p.wide - c, p.tall - c].map(pt).join(" ") + "]" : "") + " /Resources << /XObject << /P " + (k + 2) + " 0 R >> >> /Contents " + (k + 1) + " 0 R >>");
    obj("<< /Length " + draw.length + " >>\nstream\n" + draw + "\nendstream");
    at.push(n); put(k + 2 + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + p.w + " /Height " + p.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + p.jpeg.length + " >>\nstream\n"); put(p.jpeg); put("\nendstream\nendobj\n");
  });
  obj("<< /Title " + hex(title) + " /Creator (Verse Tiles) >>");
  var x = n; put("xref\n0 " + (at.length + 1) + "\n0000000000 65535 f \n" + at.map(function (a) { return ("000000000" + a).slice(-10) + " 00000 n \n"; }).join("") + "trailer\n<< /Size " + (at.length + 1) + " /Root 1 0 R /Info " + info + " 0 R >>\nstartxref\n" + x + "\n%%EOF\n");
  return parts;
}
function wrap(jpeg, w, h, wide, title) { return book([{ jpeg: jpeg, w: w, h: h, wide: wide ? LONG : SHORT, tall: wide ? SHORT : LONG }], title); }
function read(blob) { return new Promise(function (ok, no) { var f = new FileReader(); f.onload = function () { ok(new Uint8Array(f.result)); }; f.onerror = no; f.readAsArrayBuffer(blob); }); }
function sheet(o) {
  var p = plan(o.across, o.down, o.max), px = function (mm) { return Math.round(mm * DPI / 25.4); }, W = px(p.pw), H = px(p.ph), w = px(p.w), h = px(p.h);
  return new Promise(function (ok, no) {
    var im = new Image();
    im.onload = function () {
      try {
        var c = document.createElement("canvas"); c.width = W; c.height = H; var g = c.getContext("2d");
        g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H); g.drawImage(im, px(p.x), px(p.y), w, h);
        var lines = o.note(p.mm), size = px(5); g.fillStyle = "#2B1118"; g.textAlign = "center"; g.textBaseline = "alphabetic";
        lines.forEach(function (s, i) { g.font = (i ? "500 " : "700 ") + (i ? px(3.8) : size) + "px " + (i ? "system-ui,-apple-system,sans-serif" : TITLES); g.fillText(s, W / 2, px(p.y + p.h + 9 + i * 6.5), W - 2 * px(EDGE)); });
        c.toBlob(function (b) { c.width = c.height = 1; b ? ok(b) : no(new Error("no picture")); }, "image/jpeg", .93);
      } catch (e) { no(e); }
    };
    im.onerror = function () { no(new Error("svg")); };
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o.svg.replace("<svg ", '<svg width="' + w + '" height="' + h + '" '));
  }).then(function (jpeg) { return read(jpeg).then(function (b) {
    var pages = [{ jpeg: b, w: W, h: H, wide: p.wide ? LONG : SHORT, tall: p.wide ? SHORT : LONG }];
    return (o.more ? written(o.more).then(function (q) { pages.push(q); }) : Promise.resolve()).then(function () { return { blob: new Blob(book(pages, o.name), { type: "application/pdf" }), look: jpeg, mm: p.mm, wide: p.wide }; });
  }); });
}
/* the pieces of a line that may stand on a line of their own: a word, a Chinese character, and a book's name or a verse's address, whole */
function pieces(s) {
  var out = [], at = 0, cut = function (q) { out = out.concat(q.match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+\s*|\s+/g) || []); };
  (typeof WHOLE === "undefined" ? [] : WHOLE.find(s, BOOKS[/[\u4e00-\u9fff]/.test(s) ? "zh" : typeof document !== "undefined" && document.documentElement.lang === "ms" ? "ms" : "en"])).forEach(function (q) { var to = q[1]; while (s[to] === " ") to++; cut(s.slice(at, q[0])); out.push(s.slice(q[0], to)); at = to; });
  cut(s.slice(at)); return out;
}
/* a page of words, A4. list: { s: words, big | head | small, gap: some room above it, then: words that stay with it }. They are set as
   large as the page allows, all alike, to be read across a table */
function written(list) {
  var dot = function (mm) { return Math.round(mm * DPI / 25.4); }, c = document.createElement("canvas"), g = c.getContext("2d"), M = 18, all = [];
  list.forEach(function (x) { all.push(x); if (x.then) all.push(x.then); }); c.width = dot(SHORT); c.height = dot(LONG);
  function lay(k, paint) {
    var y = 16;
    all.forEach(function (x) {
      var mm = (x.big ? 8 : x.head ? 5.6 : x.small ? 4.2 : 4.9) * k, line = "", out = [];
      g.font = (x.big || x.head ? "700 " : "500 ") + dot(mm) + "px " + (x.big || x.head ? TITLES : "system-ui,-apple-system,sans-serif"); g.fillStyle = x.big || x.head ? "#6B1220" : "#2B1118";
      pieces(x.s).forEach(function (w) { if (line && g.measureText((line + w).replace(/\s+$/, "")).width > dot(SHORT - 2 * M) && !/^[，。；：、）”？！]/.test(w)) { out.push(line); line = ""; } line += w; });
      if (line) out.push(line); y += (x.big ? 2 : x.head ? 3.4 : x.gap ? 4 : 1) * k;
      out.forEach(function (s) { y += mm * 1.38; if (paint) g.fillText(s, dot(M), dot(y)); });
    });
    return y;
  }
  var k = 1.5; while (k > .5 && lay(k) > LONG - 16) k -= .04;
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, c.width, c.height); g.textAlign = "left"; g.textBaseline = "alphabetic"; lay(k, true);
  return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(new Error("no picture")); }, "image/jpeg", .93); }).then(read).then(function (b) { var q = { jpeg: b, w: c.width, h: c.height, wide: SHORT, tall: LONG }; c.width = c.height = 1; return q; });
}
/* ---------- the file for a tile maker ----------
   One PDF: a first page (A4) with the wall, the sizes and how many of each tile, then every design once, on a page of its own at real
   size. The four numbers below are all there is to change: the sizes to choose from and the one chosen at first, in mm; the edge that
   is cut off on every side; the dots an inch. The edge is the tile's own rim, mirrored outwards, so a cut a little off shows no white.
   No tile maker has been asked yet: 150 mm, 3 mm and 300 are the usual ones for printed work, not a maker's own. */
var MAKER = { sizes: [100, 150, 200], size: 150, cut: 3, dpi: 300 };
function px(mm) { return Math.round(mm * MAKER.dpi / 25.4); }
function painted(svg, w, h) { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { no(new Error("svg")); }; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", '<svg width="' + w + '" height="' + h + '" ')); }); }
/* o: { tiles: [{ svg, name, many }], wall (svg), across, down, mm, title, lines (words under the wall), page(n) }. One canvas serves
   every page, and only the finished JPEG of a page is kept, so an old iPhone never holds two pages at once */
var turn = 0;     /* another size chosen meanwhile: the file that was being made stops at its next page */
function maker(o) {
  var mine = ++turn, c = document.createElement("canvas"), g = c.getContext("2d"), pages = [], cut = MAKER.cut, serif = TITLES, sans = "system-ui,-apple-system,sans-serif";
  function size(w, h) { c.width = w; c.height = h; g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, w, h); }
  function keep(wide, tall, edge) { return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(new Error("no picture")); }, "image/jpeg", .95); }).then(read).then(function (b) { pages.push({ jpeg: b, w: c.width, h: c.height, wide: wide, tall: tall, cut: edge }); }); }
  function one(x) {
    var T = px(o.mm), e = px(cut), W = T + 2 * e;
    return painted(x.svg(), T, T).then(function (im) {
      size(W, W); g.drawImage(im, e, e, T, T);
      /* the rim, mirrored: left and right first, then above and below over the whole width */
      [[0, 1], [W, -1]].forEach(function (q) { g.save(); if (q[0]) { g.translate(2 * W - 2 * e, 0); g.scale(-1, 1); g.drawImage(c, W - 2 * e, 0, e, W, W - 2 * e, 0, e, W); } else { g.translate(2 * e, 0); g.scale(-1, 1); g.drawImage(c, e, 0, e, W, e, 0, e, W); } g.restore(); });
      [0, 1].forEach(function (q) { g.save(); if (q) { g.translate(0, 2 * W - 2 * e); g.scale(1, -1); g.drawImage(c, 0, W - 2 * e, W, e, 0, W - 2 * e, W, e); } else { g.translate(0, 2 * e); g.scale(1, -1); g.drawImage(c, 0, e, W, e, 0, e, W, e); } g.restore(); });
      return keep(o.mm + 2 * cut, o.mm + 2 * cut, cut);
    });
  }
  function text(s, x, y, mm, bold, face, room) { g.font = (bold ? "700 " : "500 ") + px(mm) + "px " + (face || sans); g.fillText(s, px(x), px(y), room ? px(room) : undefined); }
  function first() {
    var M = 14, W = SHORT - 2 * M, box = /viewBox="(\S+) (\S+) (\S+) (\S+)"/.exec(o.wall), k = Math.min(W / box[3], 104 / box[4]), w = box[3] * k, h = box[4] * k, y = 34 + h + 9;
    size(px(SHORT), px(LONG));
    return painted(o.wall, px(w), px(h)).then(function (im) {
      g.drawImage(im, px((SHORT - w) / 2), px(34), px(w), px(h)); g.fillStyle = "#2B1118"; g.textBaseline = "alphabetic"; g.textAlign = "left";
      text(o.title, M, 20, 7, true, serif, W); text(o.lines[0], M, 28, 4, false, null, W);
      o.lines.slice(1).forEach(function (s, i) { text(s, M, y + i * 6.4, 4, !i, null, W); }); y += (o.lines.length - 1) * 6.4 + 1;
      var col = W / 3; return o.tiles.reduce(function (job, x, i) { return job.then(function () { return painted(x.svg(), px(14), px(14)); }).then(function (im) {
        var X = M + i % 3 * col, Y = y + Math.floor(i / 3) * 17.5; g.drawImage(im, px(X), px(Y), px(14), px(14)); text(x.many + " × " + x.name, X + 16.5, Y + 6, 3.8, true, null, col - 18); text(o.page(i + 2), X + 16.5, Y + 11.5, 3.6, false, null, col - 18);
      }); }, Promise.resolve());
    }).then(function () { return keep(SHORT, LONG, 0); });
  }
  return o.tiles.reduce(function (job, x) { return job.then(function () { if (mine !== turn) { c.width = c.height = 1; throw new Error("another file is wanted"); } return one(x); }); }, first()).then(function () { c.width = c.height = 1; return { blob: new Blob(book(pages, o.title), { type: "application/pdf" }), mm: o.mm, pages: pages.length }; });
}
/* the face of the titles, with its own figures (src/template.html); a canvas needs it to be there before it writes */
var TITLES = 'Figures,Georgia,"Songti SC","Noto Serif SC",serif'; try { document.fonts.load("700 20px Figures", "0123456789"); } catch (e) { }
var PDF = { plan: plan, wrap: wrap, book: book, sheet: sheet, written: written, maker: maker, MAKER: MAKER };
if (typeof module !== "undefined" && module.exports) module.exports = PDF; else root.PDF = PDF;
})(typeof self !== "undefined" ? self : this);
