/* Tile scan test page: keeps this page's own small files for use without internet.
   It answers only for this folder, touches no other app's store, and never handles the big files:
   the page fetches those itself, once, and keeps them in "tile-scan-files". */
"use strict";
var CACHE = "tile-scan-shell", SHELL = ["./", "./worker.js", "./core.js", "./data.json", "./engine/ort.wasm.min.js", "./tiles.bin", "./tiles-big.bin", "./tiles-small.bin", "./tiles-twins.bin"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(u); return c.put(u, r); }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var u = new URL(e.request.url), root = new URL("./", self.location.href);
  if (u.origin !== root.origin || u.pathname.indexOf(root.pathname) !== 0) return;
  var name = "./" + u.pathname.slice(root.pathname.length); if (name === "./index.html") name = "./";
  if (SHELL.indexOf(name) < 0) return;
  /* newest first, the kept copy when there is no internet or it is slow */
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(name).then(function (old) {
      var net = fetch(name, { cache: "no-cache" }).then(function (r) { if (r.ok) c.put(name, r.clone()); else if (old) return old.clone(); return r; });
      if (!old) return net;
      return Promise.race([net, new Promise(function (go) { setTimeout(function () { go(old.clone()); }, 4000); })]).catch(function () { return old.clone(); });
    });
  }));
});
