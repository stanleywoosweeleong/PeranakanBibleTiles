/* Keeping the app on a phone's home screen. Nothing on the web may install itself: Android always asks the owner first, and only after a tap.
   Chrome and its relations (Samsung Internet, Edge) hand the page an event when the app may be installed; it is kept here from the
   first moment, for the button "Install this app" in the window Share and on the card. The event is good for one question; the browser sends another when
   it may be asked again. On an Android phone that has not yet seen the app's own card (once, see src/app.js) Chrome's small bar is held back, so
   that two questions never stand on one screen; after that the bar is left to Chrome.
   An iPhone, and a page that is open inside another app, send no event: there the written steps stand alone.
   INSTALL.can()    the browser would ask now        INSTALL.inside()   this is the installed app
   INSTALL.ask()    puts the question -> "accepted" or "dismissed"; fails where the browser will not ask
   INSTALL.first()  an Android phone that has not seen the card      INSTALL.seen()     it has now
   INSTALL.watch(f) f() when any of this changes     INSTALL.done()     it was installed while this page was open */
var INSTALL = (function () {
  var offer = null, done = false, tell = function () { };
  window.addEventListener("beforeinstallprompt", function (e) { if (first()) e.preventDefault(); offer = e; tell(); });
  window.addEventListener("appinstalled", function () { offer = null; done = true; tell(); });
  function first() { try { return /Android/.test(navigator.userAgent) && !localStorage.getItem("versetiles.card"); } catch (e) { return false; } }     /* nothing can be kept: never, rather than every time */
  function inside() { try { return navigator.standalone === true || ["standalone", "fullscreen", "minimal-ui"].some(function (m) { return window.matchMedia("(display-mode: " + m + ")").matches; }); } catch (e) { return false; } }
  return {
    can: function () { return !!offer && !done && !inside(); }, inside: inside, first: first, seen: function () { try { localStorage.setItem("versetiles.card", "1"); } catch (e) { } }, done: function () { return done; }, watch: function (f) { tell = f; },
    ask: function () { var e = offer; offer = null; return new Promise(function (ok) { ok(e.prompt()); }).then(function (r) { return e.userChoice || r; }).then(function (r) { return r.outcome; }); }
  };
})();
