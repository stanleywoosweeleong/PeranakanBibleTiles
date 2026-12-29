/* The colours of mourning: the same tiles in blue, white and silver. Nyonyas in mourning put red and gold away; they wore dark, white, blue and
   green, with pearls and silver. Red becomes dark blue, gold silver, green grows quiet; blue and white stay. The three rows still differ,
   silver, dark blue and blue, so the code can be read. Works on a finished drawing: every colour in it is written as #rrggbb or #rgb. */
var QUIET = (function () {
"use strict";
function hsl(r, g, b) { r /= 255; g /= 255; b /= 255; var M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m, h; if (!d) return [0, 0, l]; h = M === r ? (g - b) / d + (g < b ? 6 : 0) : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, l > .5 ? d / (2 - M - m) : d / (M + m), l]; }
function hex(h, s, l) { return "#" + [0, 8, 4].map(function (n) { var k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return ("0" + Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16)).slice(-2); }).join(""); }
var KNOWN = {};
function turn(x) {
  if (KNOWN[x]) return KNOWN[x];
  var q = x.length === 4 ? x.slice(1).replace(/./g, "$&$&") : x.slice(1), a = hsl(parseInt(q.slice(0, 2), 16), parseInt(q.slice(2, 4), 16), parseInt(q.slice(4), 16)), h = a[0], s = a[1], l = a[2];
  a = s < .12 ? [218, Math.min(s, .06), l] : h < 20 || h >= 325 ? (l < .36 ? [226, .42, l * .72] : l < .62 ? [222, .46, l * .8] : [216, .42, l]) :
    h < 78 ? (l < .45 ? [218, .1, l * .95] : [214, .13, Math.min(.95, l * 1.06 + .06)]) : h < 180 ? [172, s * .42, l * .95] : h < 215 ? [208, s * .62, l] : [222, s * .85, l];
  return KNOWN[x] = hex(a[0], a[1], a[2]);
}
/* a name such as url(#...) or href="#..." is no colour */
return function (svg) { return svg.replace(/(url\(|href=")?#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![\w-])/g, function (x, name) { return name ? x : turn(x); }); };
})();
if (typeof module !== "undefined" && module.exports) module.exports = QUIET;
