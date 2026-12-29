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

  /* The app's own tiles. Each is kept as 20 x 20 colours; the photo is laid over it, shifted, sized and turned until they agree best. */
  function shrink(px, W, H, to) {
    var s = Math.max(1, Math.floor(Math.min(W, H) / (to || 64))), w = Math.floor(W / s), h = Math.floor(H / s), o = new Float32Array(w * h * 3), x, y, i, j, c, p;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) for (c = 0; c < 3; c++) { var t = 0; for (j = 0; j < s; j++) for (i = 0; i < s; i++) t += px[((y * s + j) * W + x * s + i) * 4 + c]; o[(y * w + x) * 3 + c] = t / (s * s); }
    return { o: o, w: w, h: h };
  }
  /* P: centre across and down, half the width (all in shorter sides), turn, stretch */
  function grid(q, P, out, n) {
    var N = n || 20, S = Math.min(q.w, q.h), X = q.w / 2 + P[0] * S, Y = q.h / 2 + P[1] * S, c = Math.cos(P[3]) * P[2] * S, d = Math.sin(P[3]) * P[2] * S, i, j, e, k, t = 0, M = N * N;
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
      var u = (j + .5) / N * 2 - 1, v = (i + .5) / N * 2 - 1, x = Math.max(0, Math.min(q.w - 1.001, X + (u * c - v * d) * P[4] - .5)), y = Math.max(0, Math.min(q.h - 1.001, Y + u * d + v * c - .5)), a = x | 0, b = y | 0, f = x - a, g = y - b, p = (b * q.w + a) * 3, r = q.w * 3;
      for (e = 0; e < 3; e++) out[e * M + i * N + j] = (q.o[p + e] * (1 - f) + q.o[p + 3 + e] * f) * (1 - g) + (q.o[p + r + e] * (1 - f) + q.o[p + r + 3 + e] * f) * g;
    }
    for (e = 0; e < 3; e++) { var m = 0; for (k = 0; k < M; k++) m += out[e * M + k]; m /= M; for (k = 0; k < M; k++) { out[e * M + k] -= m; t += out[e * M + k] * out[e * M + k]; } }
    t = Math.sqrt(t) || 1; for (k = 0; k < 3 * M; k++) out[k] /= t; return out;
  }
  function own(e, V, px, W, H) {
    var G = 1200, n = V.appLay.length / G, buf = new Float32Array(G), q = shrink(px, W, H), all = [], i, z = [-.05, 0, .05];
    for (i = 0; i < n; i++) all.push({ i: i, vec: dot(e, V.appVec, i * V.dim), lay: -1, P: null });
    all.sort(function (a, b) { return b.vec - a.vec; }); var near = all.slice(0, 5); all.forEach(function (b, j) { b.late = j >= 90; }); /* every tile is laid over the photo: the recogniser alone leaves some of the mourning ones out */
    [.34, .39, .44, .49].forEach(function (s) { z.forEach(function (x) { z.forEach(function (y) { var P = [x, y, s, 0, 1]; grid(q, P, buf); all.forEach(function (b) { var g = dot(buf, V.appLay, b.i * G); if (g > b.lay) { b.lay = g; b.P = P; } }); }); }); });
    all.sort(function (a, b) { return b.lay - a.lay; }); var top = all.slice(0, 6); all.filter(function (b) { return !b.late; }).slice(0, 6).concat(near).forEach(function (b) { if (top.indexOf(b) < 0) top.push(b); });
    function climb(b) {
      /* the tile may lie on another side */
      for (var u = 1; u < 4; u++) { var T = b.P.slice(); T[3] += u * Math.PI / 2; var h = dot(grid(q, T, buf), V.appLay, b.i * G); if (h > b.lay + .02) { b.lay = h; b.P = T; } }
      /* climb from the best place, and again from a smaller and a larger one, because a pattern also half fits itself at a wrong size */
      var start = b.P; [1, .88, 1.13].forEach(function (z, i) {
        if (i && b.lay > .85) return;
        var p = start.slice(), st = [.03, .03, .03, .06, .06], best; p[2] *= z; best = i ? dot(grid(q, p, buf), V.appLay, b.i * G) : b.lay;
        for (var r = 0; r < 7; r++) { var up = false; for (var k = 0; k < 5; k++) for (var d = -1; d < 2; d += 2) { var P = p.slice(); P[k] += d * st[k]; var g = dot(grid(q, P, buf), V.appLay, b.i * G); if (g > best) { best = g; p = P; up = true; } } if (!up) st = st.map(function (x) { return x / 2; }); }
        if (best > b.lay) { b.lay = best; b.P = p; }
      });
    }
    top.forEach(climb);
    /* nothing lies well on the photo yet: the right tile may have started badly, so look at the next ones too */
    if (!top.some(function (b) { return b.lay > .87; })) { var more = all.filter(function (b) { return top.indexOf(b) < 0; }).slice(0, 14); more.forEach(climb); top = top.concat(more); }
    /* a tile the recogniser itself did not think of must lie well on the photo */
    top = top.filter(function (b) { return !b.late || b.lay >= .7; });
    top.sort(function (a, b) { return b.lay + b.vec - a.lay - a.vec; });
    top = V.twins ? twin(top, V, px, W, H) : top;
    /* usual colours or the colours of mourning? Lay both pictures of the winner over the photo at its best place */
    var N = V.appN || n; if (n > N && top[0]) { grid(q, top[0].P, buf); var w = top[0].i % N; top[0].tone = dot(buf, V.appLay, (w + N) * G) - dot(buf, V.appLay, w * G); }
    return top;
  }
  /* First, Second and Third books share a pattern and differ only in small stones: lay a finer picture over the photo and look at just those places */
  function twin(top, V, px, W, H) {
    var F = V.twins, M = F.size, G = 3 * M * M, g = F.groups.find(function (x) { return x.ids.indexOf(top[0].i) >= 0; }); if (!g) return top;
    var q = shrink(px, W, H, 240), buf = new Float32Array(G), P = top[0].P, at = g.ids.map(function (i) { return F.at[i] * G; }), best = -1, st = [.012, .012, .012, .025, .025];
    function fit(p) { grid(q, p, buf, M); return Math.max.apply(null, at.map(function (o) { return dot(buf, F.look, o); })); }
    best = fit(P);
    for (var r = 0; r < 8; r++) { var up = false; for (var k = 0; k < 5; k++) for (var d = -1; d < 2; d += 2) { var p = P.slice(); p[k] += d * st[k]; var v = fit(p); if (v > best) { best = v; P = p; up = true; } } if (!up) st = st.map(function (x) { return x / 2; }); }
    grid(q, P, buf, M);
    /* only where the books of this series differ, and by the pattern there, not its strength: a blurred photo is pale everywhere */
    function bare(a, o) { var v = g.spots.map(function (c) { return a[o + c]; }); [0, 1, 2].forEach(function (e) { var t = 0, n = 0; g.spots.forEach(function (c, k) { if (Math.floor(c / (M * M)) === e) { t += v[k]; n++; } }); g.spots.forEach(function (c, k) { if (Math.floor(c / (M * M)) === e) v[k] -= t / n; }); }); return unit(v); }
    var x = bare(buf, 0), score = g.ids.map(function (i, j) { return { i: i, e: -dot(x, bare(F.look, at[j]), 0) }; }).sort(function (a, b) { return a.e - b.e; });
    var lead = top[0], rest = top.slice(1).filter(function (b) { return g.ids.indexOf(b.i) < 0; });
    var out = score.map(function (x) { return { i: x.i, vec: lead.vec, lay: lead.lay, P: P, e: x.e }; }).concat(rest); out[0].gap = score[1].e - score[0].e; return out;
  }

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
    if (V.appLay && V.appLay.length) {
      var N = V.appN || V.appVec.length / d, a = own(e, V, px, W, H), b = a[0], sum = b.lay + b.vec, ahead = a.every(function (x) { return x === b || x.lay === b.lay || x.i % N === b.i % N || x.lay < b.lay - .12; }); r.fit = b.lay; r.sum = sum;
      if (b.lay >= .75 && sum >= 1.4 || !r.known && (b.lay >= .66 && sum >= 1.42 || sum >= 1.48 || b.lay >= .58 && sum >= 1.4 && ahead)) { r.app = b.i % N; r.tone = b.tone; if (b.gap !== undefined) { r.gap = b.gap; r.series = V.twins.groups.find(function (x) { return x.ids.indexOf(b.i) >= 0; }).ids.map(function (i) { return i % N; }); } var o = a.find(function (x) { return x.i % N !== r.app && !(r.series && r.series.indexOf(x.i % N) >= 0); }); if (o) { r.rival = o.i % N; r.lead = sum - o.lay - o.vec; } /* the closest other tile, and by how much it was beaten */ r.known = null; r.near = a.slice(1).filter(function (x) { return x.lay + x.vec > sum - .06; }).map(function (x) { return x.i % N; }).filter(function (x, i, l) { return x !== r.app && l.indexOf(x) === i; }).slice(0, 2); }
    }
    return r;
  }
  return { own: own, looks: looks, mean: mean, unit: unit, judge: judge, hist: hist, colour: colour, shrink: shrink, grid: grid, SIZE: SIZE };
})();
if (typeof module !== "undefined" && module.exports) module.exports = ScanCore;
