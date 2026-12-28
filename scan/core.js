/* Turns a picture into the three looks the recogniser wants, and its answers into a name and a verse.
   No page code here, so the same file runs in the phone's worker and in the tests. */
"use strict";
var ScanCore = (function () {
  var SIZE = 224, MEAN = [0.48145466, 0.4578275, 0.40821073], STD = [0.26862954, 0.26130258, 0.27577711];
  function cubic(x) { x = Math.abs(x); return x < 1 ? (1.5 * x - 2.5) * x * x + 1 : x < 2 ? ((-0.5 * x + 2.5) * x - 4) * x + 2 : 0; }
  /* weights for shrinking or stretching n pixels (from a to b) into SIZE, smoothing as it shrinks */
  function weights(a, b, n) {
    var scale = (b - a) / SIZE, f = Math.max(scale, 1), r = 2 * f, out = [];
    for (var i = 0; i < SIZE; i++) {
      var c = a + (i + 0.5) * scale, lo = Math.max(a, Math.floor(c - r + 0.5)), hi = Math.min(b, Math.floor(c + r + 0.5)), w = [], s = 0;
      for (var x = lo; x < hi; x++) { var v = cubic((x + 0.5 - c) / f); w.push(v); s += v; }
      for (var k = 0; k < w.length; k++) w[k] /= s;
      out.push([lo, w]);
    }
    return out;
  }
  function look(px, W, H, x0, y0, x1, y1, out, at) {
    var wx = weights(x0, x1, W), wy = weights(y0, y1, H), rows = y1 - y0, tmp = new Float32Array(rows * SIZE * 3), y, i, k, c;
    for (y = 0; y < rows; y++) for (i = 0; i < SIZE; i++) {
      var lo = wx[i][0], w = wx[i][1], r = 0, g = 0, b = 0, p = ((y + y0) * W + lo) * 4;
      for (k = 0; k < w.length; k++, p += 4) { r += w[k] * px[p]; g += w[k] * px[p + 1]; b += w[k] * px[p + 2]; }
      p = (y * SIZE + i) * 3; tmp[p] = r; tmp[p + 1] = g; tmp[p + 2] = b;
    }
    for (y = 0; y < SIZE; y++) {
      var l = wy[y][0] - y0, v = wy[y][1];
      for (i = 0; i < SIZE; i++) for (c = 0; c < 3; c++) {
        var s = 0; for (k = 0; k < v.length; k++) s += v[k] * tmp[((l + k) * SIZE + i) * 3 + c];
        out[at + c * SIZE * SIZE + y * SIZE + i] = (Math.min(255, Math.max(0, s)) / 255 - MEAN[c]) / STD[c];
      }
    }
  }
  /* centre square, the whole photo squeezed square, the middle of the square */
  function looks(px, W, H) {
    var s = Math.min(W, H), l = (W - s) >> 1, t = (H - s) >> 1, z = Math.floor(s * 0.15), n = 3 * SIZE * SIZE, o = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
    look(px, W, H, l, t, l + s, t + s, o[0], 0); look(px, W, H, 0, 0, W, H, o[1], 0); look(px, W, H, l + z, t + z, l + s - z, t + s - z, o[2], 0);
    return o;
  }
  function unit(v) { var s = 0, i; for (i = 0; i < v.length; i++) s += v[i] * v[i]; s = Math.sqrt(s) || 1; var o = new Float32Array(v.length); for (i = 0; i < v.length; i++) o[i] = v[i] / s; return o; }
  function mean(a) { var o = new Float32Array(a[0].length); a.forEach(function (v) { for (var i = 0; i < o.length; i++) o[i] += v[i]; }); return unit(o); }
  function dot(a, b, at) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i] * b[at + i]; return s; }

  /* the main colour, for a tile with no picture on it */
  function colour(px, W, H) {
    var r = 0, g = 0, b = 0, n = 0, x, y, p;
    for (y = Math.floor(H * .2); y < H * .8; y += 3) for (x = Math.floor(W * .2); x < W * .8; x += 3) { p = (y * W + x) * 4; r += px[p]; g += px[p + 1]; b += px[p + 2]; n++; }
    r /= n * 255; g /= n * 255; b /= n * 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, s = mx ? d / mx : 0, h = !d ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60;
    if (mx < .2) return "dark";
    if (s < .13) return mx > .72 ? "white" : mx < .45 ? "dark" : "plain";
    if (h < 14 || h >= 325) return "red";
    if (h < 45) return mx < .72 || s < .45 ? "earth" : "gold";
    if (h < 68) return "gold";
    if (h < 170) return "green";
    if (h < 265) return "blue";
    return "plain";
  }

function hist(px,W,H){ /* colours of the photo, evened for the light it was taken in */
  var s=Math.min(W,H),l=(W-s)>>1,t=(H-s)>>1,st=Math.max(1,s>>7),m=[1,1,1],n=0,x,y,p,c,a=[]; 
  for(y=t;y<t+s;y+=st)for(x=l;x<l+s;x+=st){p=(y*W+x)*4;a.push(px[p],px[p+1],px[p+2]);}
  for(c=0;c<3;c++){var v=[];for(p=c;p<a.length;p+=3)v.push(a[p]);v.sort(function(i,j){return i-j});m[c]=Math.max(40,v[Math.floor(v.length*.95)]);}
  var h=new Array(27).fill(0);
  for(p=0;p<a.length;p+=3){var r=Math.min(1,a[p]/m[0]),g=Math.min(1,a[p+1]/m[1]),b=Math.min(1,a[p+2]/m[2]),mx=Math.max(r,g,b),d=mx-Math.min(r,g,b),S=mx?d/mx:0;
    if(S<.22||mx<.12){h[24+(mx<.35?0:mx<.75?1:2)]++;continue;} var k=(mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4)/6*12,i=Math.floor(k),f=k-i,o=mx<.55?12:0; h[o+i%12]+=1-Math.abs(f-.5);h[o+(f>.5?i+1:i+11)%12]+=Math.abs(f-.5);}
  s=0;for(p=0;p<27;p++){h[p]=Math.sqrt(h[p]);s+=h[p]*h[p];}s=Math.sqrt(s)||1;return h.map(function(q){return q/s;});}

  /* V: {dim, looks:[{id, general:bool}...] with vectors in V.t, everyday pictures in V.n, known tiles in V.k} */
  function judge(e, V, px, W, H) {
    var best = {}, fine = {}, i, d = V.dim, s;
    V.looks.forEach(function (q, j) {
      s = dot(e, V.t, j * d);
      if (!(best[q.id] >= s)) best[q.id] = s;
      if (!fine[q.id]) fine[q.id] = {}; var f = q.fine || ""; if (!(fine[q.id][f] >= s)) fine[q.id][f] = s;
    });
    var order = Object.keys(best).sort(function (a, b) { return best[b] - best[a]; }), not = -1, known = null;
    for (i = 0; i < V.n.length / d; i++) not = Math.max(not, dot(e, V.n, i * d));
    var hh = hist(px, W, H), pick = {}, kb = 0, ks = 0;
    /* a tile it has met before: shape and colours together must agree */
    V.known.forEach(function (k, j) { var a = dot(e, V.k, j * d), b = dot(hh, V.h, j * 27); kb = Math.max(kb, a + b); if (!(pick[k] >= a + 3 * b)) pick[k] = a + 3 * b; });
    Object.keys(pick).forEach(function (k) { if (pick[k] > ks) { ks = pick[k]; known = { id: k, score: kb }; } });
    var top = order[0], name = top, F = fine[top], fs = Object.keys(F).sort(function (a, b) { return F[b] - F[a]; });
    if (fs[0] && F[fs[0]] - (F[fs[1]] || 0) >= V.fineLead) name = fs[0];
    if (top === "plain") name = colour(px, W, H);
    var r = { top: top, name: name, next: order.slice(1, 3), sure: best[top] - not, known: known && known.score >= V.knownAt ? known.id : null, knownScore: known ? known.score : 0 };
    if (r.sure <= 0 && !r.known) r.name = "any";
    return r;
  }
  return { looks: looks, mean: mean, unit: unit, judge: judge, hist: hist, colour: colour, SIZE: SIZE };
})();
if (typeof module !== "undefined" && module.exports) module.exports = ScanCore;
