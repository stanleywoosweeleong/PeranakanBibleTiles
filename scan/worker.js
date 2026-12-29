/* Runs the recogniser away from the page. One thread and an ordinary memory, because an iPhone refuses the shared kind. */
"use strict";
importScripts("engine/ort.wasm.min.js", "core.js");
var session = null, V = null;
function read(cacheName, urls, size) {
  return caches.open(cacheName).then(function (c) {
    var out = new Uint8Array(size), at = 0;
    return urls.reduce(function (p, u) {
      return p.then(function () { return c.match(u); }).then(function (r) { if (!r) throw new Error("missing " + u); return r.arrayBuffer(); }).then(function (b) { out.set(new Uint8Array(b), at); at += b.byteLength; });
    }, Promise.resolve()).then(function () { if (at !== size) throw new Error("size " + at + " not " + size); return out; });
  });
}
/* what the app's own tiles look like: small files that come fresh with the page. Without them the scan still works. */
function tiles(m) {
  function get(u, d, n) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) {
    var q = new Int8Array(b), o = new Float32Array(q.length); if (q.length !== n * d) throw 0;
    for (var i = 0; i < q.length; i += d) o.set(ScanCore.unit(q.subarray(i, i + d)), i); return o; }); }
  if (!m.tiles) return Promise.resolve();
  return Promise.all([get(m.tiles.vec, V.dim, m.tiles.looks), get(m.tiles.lay, 1200, m.tiles.looks)]).then(function (a) { V.appVec = a[0]; V.appLay = a[1]; V.appN = m.tiles.n;
    var t = m.tiles.twins; return t && get(t.look, 3 * t.size * t.size, Object.keys(t.at).length).then(function (l) { V.twins = { size: t.size, at: t.at, groups: t.groups, look: l }; });
  }).catch(function () { });
}
function start(m) {
  var t = Date.now();
  return read(m.cache, m.engine.urls, m.engine.size).then(function (w) {
    ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
    ort.env.wasm.wasmPaths = { "ort-wasm-simd.wasm": URL.createObjectURL(new Blob([w], { type: "application/wasm" })) };
    return read(m.cache, m.vec.urls, m.vec.size);
  }).then(function (b) {
    var q = new Int16Array(b.buffer), o = 0, f = function (n) { var a = new Float32Array(n); for (var i = 0; i < n; i++) a[i] = q[o++] / 32767; return a; };
    V = m.V; V.t = f(V.looks.length * V.dim); V.n = f(V.nots * V.dim); V.k = f(V.known.length * V.dim); V.h = f(V.known.length * 27);
    return tiles(m);
  }).then(function () { return read(m.cache, m.model.urls, m.model.size); }).then(function (b) {
    return ort.InferenceSession.create(b, { executionProviders: ["wasm"], enableCpuMemArena: false, enableMemPattern: false });
  }).then(function (s) { session = s; postMessage({ type: "ready", ms: Date.now() - t }); });
}
function look(m) {
  var t = Date.now(), px = new Uint8Array(m.px), L = ScanCore.looks(px, m.w, m.h), E = [];
  return L.reduce(function (p, l) {
    return p.then(function () { return session.run({ x: new ort.Tensor("float32", l, [1, 3, 224, 224]) }); }).then(function (r) { E.push(r.e.data.slice()); });
  }, Promise.resolve()).then(function () { var r = ScanCore.judge(ScanCore.mean(E), V, px, m.w, m.h); postMessage({ type: "seen", ms: Date.now() - t, r: r }); });
}
var chain = Promise.resolve();
onmessage = function (e) {
  chain = chain.then(function () { return e.data.type === "start" ? start(e.data) : look(e.data); })
    .catch(function (x) { postMessage({ type: "error", text: String(x && x.message || x).slice(0, 300) }); });
};
