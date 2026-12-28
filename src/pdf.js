/* A page to print, made on the phone, offline, with nothing from outside.
   PDF.sheet({ svg, across, down, name, note, fill })  -> Promise of { blob, look, mm, wide }
     svg     the set, or one tile, as an <img> can show it      across, down   how many tiles it holds
     max     the largest a tile may come out, in mm (150)       note(mm)       the line under the tiles, given the size a tile comes out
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
function wrap(jpeg, w, h, wide, title) {
  var pt = function (mm) { return (mm * 72 / 25.4).toFixed(2); }, PW = pt(wide ? LONG : SHORT), PH = pt(wide ? SHORT : LONG), parts = [], at = [], n = 0;
  function put(x) { x = typeof x === "string" ? bytes(x) : x; parts.push(x); n += x.length; }
  function obj(s) { at.push(n); put(at.length + " 0 obj\n" + s + "\nendobj\n"); }
  var draw = "q " + PW + " 0 0 " + PH + " 0 0 cm /P Do Q";
  put("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  obj("<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None /DisplayDocTitle true >> >>");
  obj("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  obj("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PW + " " + PH + "] /Resources << /XObject << /P 5 0 R >> >> /Contents 4 0 R >>");
  obj("<< /Length " + draw.length + " >>\nstream\n" + draw + "\nendstream");
  at.push(n); put("5 0 obj\n<< /Type /XObject /Subtype /Image /Width " + w + " /Height " + h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpeg.length + " >>\nstream\n"); put(jpeg); put("\nendstream\nendobj\n");
  obj("<< /Title " + hex(title) + " /Creator (Verse Tiles) >>");
  var x = n; put("xref\n0 " + (at.length + 1) + "\n0000000000 65535 f \n" + at.map(function (a) { return ("000000000" + a).slice(-10) + " 00000 n \n"; }).join("") + "trailer\n<< /Size " + (at.length + 1) + " /Root 1 0 R /Info 6 0 R >>\nstartxref\n" + x + "\n%%EOF\n");
  return parts;
}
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
        lines.forEach(function (s, i) { g.font = (i ? "500 " : "700 ") + (i ? px(3.8) : size) + "px " + (i ? "system-ui,-apple-system,sans-serif" : 'Georgia,"Songti SC","Noto Serif SC",serif'); g.fillText(s, W / 2, px(p.y + p.h + 9 + i * 6.5), W - 2 * px(EDGE)); });
        c.toBlob(function (b) { c.width = c.height = 1; b ? ok(b) : no(new Error("no picture")); }, "image/jpeg", .93);
      } catch (e) { no(e); }
    };
    im.onerror = function () { no(new Error("svg")); };
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o.svg.replace("<svg ", '<svg width="' + w + '" height="' + h + '" '));
  }).then(function (jpeg) { return read(jpeg).then(function (b) { return { blob: new Blob(wrap(b, W, H, p.wide, o.name), { type: "application/pdf" }), look: jpeg, mm: p.mm, wide: p.wide }; }); });
}
var PDF = { plan: plan, wrap: wrap, sheet: sheet };
if (typeof module !== "undefined" && module.exports) module.exports = PDF; else root.PDF = PDF;
})(typeof self !== "undefined" ? self : this);
