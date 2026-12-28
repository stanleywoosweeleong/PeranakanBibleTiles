/* Verse Tiles: self-updating service worker.

   No version number to bump. The app opens instantly from the cache, then the
   page sends "check": every shell file is re-fetched, the cache is refreshed,
   and if index.html came back different every open window is sent "updated"
   so it can show its "new version" toast.

   The app (words, pictures and logic) is inside index.html. The Bible text is
   in text/*.txt, kept in a cache of its own: it is fetched once and never
   again, however often the app is updated. To correct the text, give the files
   a new number (kjv-2.txt) in src/app.js (FILES) and in tools/make_text.py:
   this worker reads the names in the page. */
"use strict";

var CACHE_PREFIX = "verse-tiles-";         /* unique to THIS app — see activate */
var CACHE = "verse-tiles-shell";           /* fixed name; never changes between deploys */
var INDEX = "./index.html";
var SCOPE = new URL("./", self.location.href).pathname;   /* e.g. /PeranakanBibleTiles/ */

var SHELL = [
  INDEX,
  "./manifest.webmanifest",
  "./icons/verse-tiles-icon-192.png",
  "./icons/verse-tiles-icon-512.png",
  "./icons/verse-tiles-icon-maskable-512.png",
  "./icons/verse-tiles-apple-touch-icon.png",
  "./icons/verse-tiles-favicon-64.png"
];

var TEXT_CACHE = "verse-tiles-text", LINES = 31102;
/* a fetch that gives up: one file that never arrives must not hold back the others */
function timed(url, how, ms){
  return new Promise(function(ok, no){
    var t = setTimeout(function(){ no(new Error("too slow")); }, ms);
    fetch(url, how).then(function(r){ clearTimeout(t); ok(r); }, function(e){ clearTimeout(t); no(e); });
  });
}
/* the Bible texts that a page asks for, by the names that stand in it */
function named(html){
  var out = []; (html.match(/text\/(?:kjv|cuv)-\d+\.txt/g) || []).forEach(function(n){ var u = new URL("./" + n, self.location.href).href; if (out.indexOf(u) < 0) out.push(u); });
  return out;
}
/* one Bible text, stored only when every verse is in it: a cut file or a wrong page would otherwise stay for good */
function fetchText(u){
  return fetch(u).then(function(res){
    if (!res || !res.ok) throw new Error("no text");
    return res.text().then(function(s){
      if (s.replace(/\n$/, "").split("\n").length !== LINES) throw new Error("incomplete text");
      var r = new Response(s, { headers: { "Content-Type": "text/plain; charset=utf-8" } }), copy = r.clone();
      return caches.open(TEXT_CACHE).then(function(c){ return c.put(u, copy); }).catch(function(){ }).then(function(){ return r; });
    });
  });
}
function haveTexts(want){
  return caches.open(TEXT_CACHE).then(function(c){
    return Promise.all(want.map(function(u){ return c.match(u).then(function(hit){ return hit ? null : fetchText(u); }); }));
  });
}
/* fetch any verse text that the kept page needs, and drop text files from older numbers */
function keepText(){
  return caches.open(CACHE).then(function(c){ return c.match(INDEX); }).then(function(r){ return r ? r.text() : ""; }).then(function(html){
    var want = named(html); if (!want.length) return null;
    return haveTexts(want).then(function(){ return caches.open(TEXT_CACHE); }).then(function(c){
      return c.keys().then(function(ks){ return Promise.all(ks.map(function(k){ return want.indexOf(k.url) < 0 ? c.delete(k) : null; })); });
    });
  }).catch(function(){ });
}

function sameBytes(a, b){
  if (a.byteLength !== b.byteLength) return false;
  var x = new Uint8Array(a), y = new Uint8Array(b);
  for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
  return true;
}

/* is this the whole app, and not some other page that came in its place? */
function isPage(html){ return html.indexOf('id="p-make"') > 0 && /<\/html>/.test(html); }

/* Fetch one file past the HTTP cache and store it. Resolves true only when a
   copy was already cached and the new one differs. Errors, non-200 responses
   and pages that are not this app leave the cache alone, so neither a 404/503
   nor a login page of some Wi-Fi can ever replace the app. A new index.html
   that needs another Bible text waits until that text is kept: after the
   "new version" notice the app must open without internet as before. */
function refresh(url){
  return timed(url, { cache: "no-cache" }, url === INDEX ? 60000 : 20000).then(function(res){
    if (!res || !res.ok) return false;
    return caches.open(CACHE).then(function(c){
      return c.match(url).then(function(old){
        return Promise.all([
          old ? old.arrayBuffer() : null,
          res.clone().arrayBuffer(),
          url === INDEX ? res.clone().text() : null
        ]).then(function(b){
          var html = b[2];
          if (url === INDEX ? !isPage(html) : /text\/html/.test(res.headers.get("content-type") || "")) return false;
          var changed = !!b[0] && !sameBytes(b[0], b[1]);
          return (changed && html ? haveTexts(named(html)) : Promise.resolve()).then(function(){ return c.put(url, res); }).then(function(){ return changed; });
        });
      });
    });
  }).catch(function(){ return false; });
}

/* One refresh at a time: several open windows can all send "check" at once.
   They share the refresh already running instead of each downloading the shell.
   app: whether index.html changed, known without waiting for the icons. */
var running = null;
function refreshShell(){
  if (running) return running;
  var app = refresh(INDEX), rest = Promise.all(SHELL.map(function(u){ return u === INDEX ? app : refresh(u); }));
  var mine = running = { app: app, rest: rest }, done = function(){ if (running === mine) running = null; };
  rest.then(done, done);
  return running;
}

/* Look only in THIS app's cache. Cache Storage is shared by every app on the
   same github.io origin, so a global lookup could answer from another app. */
function fromCache(req){
  return caches.open(CACHE).then(function(c){ return c.match(req); });
}

/* A new worker can find a changed index.html while installing (when sw.js itself
   changed). That fact must outlive the install step, or the page's later "check"
   sees nothing new and never offers a reload. It is kept as a marker entry in the
   cache, announced once the worker is active, then removed. */
var PENDING = "./__update-pending";
function markPending(){ return caches.open(CACHE).then(function(c){ return c.put(PENDING, new Response("1")); }); }
function takePending(){
  return caches.open(CACHE).then(function(c){
    return c.match(PENDING).then(function(hit){ return hit ? c.delete(PENDING).then(function(){ return true; }) : false; });
  });
}
function tellWindows(){
  return self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function(list){
    list.forEach(function(c){ c.postMessage("updated"); });
  });
}

/* install: precache, then take over at once. Safe because the cache name is
   stable — a new worker never strands an open page on a deleted cache. */
self.addEventListener("install", function(e){
  var got = refreshShell(); e.waitUntil(got.app.then(function(changed){
    return changed ? markPending() : null;
  }).then(function(){
    // The app must be in the cache before this worker may take over: if index.html
    // could not be fetched (first visit cut off), fail the install so the browser
    // tries again on the next visit. An update that fails keeps the copy already cached.
    return fromCache(INDEX).then(function(hit){ if (!hit) throw new Error("app not cached"); });
  }).then(function(){ return self.skipWaiting(); }));
});

/* activate: delete only THIS app's other caches (e.g. old versioned ones).
   Cache Storage is shared by the whole origin — on <user>.github.io that is
   every project page — so never delete caches without our prefix. */
self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        return (k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE && k !== TEXT_CACHE) ? caches.delete(k) : null;
      }));
    }).then(function(){ return self.clients.claim(); })
      .then(takePending).then(function(pending){ return pending ? tellWindows() : null; })
  );
});

/* fetch:
   - the app      → the cached app, instantly; network only if nothing is cached
   - its icons, manifest and Bible text → cache first, then network, and kept
   - anything else in the folder → left alone and never stored
   - cross-origin → left alone (API calls etc. are the page's business)
   Freshness is handled by the "check" message, not here. */
self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET") return;

  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  // Every app on this github.io address shares the origin. Anything outside this
  // app's own folder (another app's page, icon or manifest) is left alone: never
  // answered from, or stored in, this app's cache.
  if (url.pathname.indexOf(SCOPE) !== 0) return;

  // Only the app's own address (the folder or index.html; the part after # never
  // reaches here) is answered with the cached app.
  // Chrome checks offline support by asking for the start address without it being a page
  // visit, so the app's own address is answered with the cached app for any kind of request.
  var isApp = url.pathname === SCOPE || url.pathname === SCOPE + "index.html";
  var isText = url.pathname.indexOf(SCOPE + "text/") === 0;
  // Anything else in this folder (a test page in a folder of its own, its large files,
  // the printer files) goes to the network as if this worker were not here, and is never stored.
  if (!isApp && !isText && !SHELL.some(function(u){ return new URL(u, self.location.href).pathname === url.pathname; })) return;

  if (isApp){
    e.respondWith(
      fromCache(INDEX).then(function(hit){
        if (hit) return hit;
        return fetch(req).then(function(res){
          if (res.ok){
            var copy = res.clone();
            res.clone().text().then(function(html){ return isPage(html) ? caches.open(CACHE).then(function(c){ return c.put(INDEX, copy); }) : null; }).catch(function(){ });
          }
          return res;
        });
      }).catch(function(){ return Response.error(); })
    );
    return;
  }

  /* verse text: from its own cache, else the network, and keep it */
  if (isText){
    e.respondWith(caches.open(TEXT_CACHE).then(function(c){
      return c.match(req).then(function(hit){
        return hit || fetchText(url.origin + url.pathname);
      });
    }).catch(function(){ return Response.error(); }));
    return;
  }

  e.respondWith(
    fromCache(req).then(function(hit){
      if (hit) return hit;
      return fetch(req).then(function(res){
        if (res && res.status === 200 && res.type === "basic"){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); });
        }
        return res;
      });
    }).catch(function(){ return Response.error(); })
  );
});

/* "check" from a page: refresh the shell and, if index.html changed, tell
   every open window so each can offer a reload. */
self.addEventListener("message", function(e){
  if (e.data !== "check") return;
  var got = refreshShell();
  e.waitUntil(
    Promise.all([
      Promise.all([got.app, takePending()]).then(function(r){ return r[0] || r[1] ? tellWindows() : null; }),
      got.app.then(keepText),
      got.rest
    ])
  );
});
