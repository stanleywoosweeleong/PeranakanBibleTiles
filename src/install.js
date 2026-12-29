/* Keeping the app on a phone's home screen. Nothing on the web may install itself: Android always asks the owner first, and only after a tap.
   Chrome and its relations (Samsung Internet, Edge) hand the page an event when the app may be installed; it is kept here from the
   first moment, for the button "Install this app" in the window Share. The event is good for one question; the browser sends another when
   it may be asked again. preventDefault is left out on purpose: the small bar that Chrome itself may show at the first visit goes on showing.
   An iPhone, and a page that is open inside another app, send no event: there the written steps stand alone.
   INSTALL.can()    the browser would ask now        INSTALL.inside()   this is the installed app
   INSTALL.ask()    puts the question -> "accepted" or "dismissed"; fails where the browser will not ask
   INSTALL.watch(f) f() when any of this changes     INSTALL.done()     it was installed while this page was open */
var INSTALL = (function () {
  var offer = null, done = false, tell = function () { };
  window.addEventListener("beforeinstallprompt", function (e) { offer = e; tell(); });
  window.addEventListener("appinstalled", function () { offer = null; done = true; tell(); });
  function inside() { try { return navigator.standalone === true || ["standalone", "fullscreen", "minimal-ui"].some(function (m) { return window.matchMedia("(display-mode: " + m + ")").matches; }); } catch (e) { return false; } }
  return {
    can: function () { return !!offer && !done && !inside(); }, inside: inside, done: function () { return done; }, watch: function (f) { tell = f; },
    ask: function () { var e = offer; offer = null; return new Promise(function (ok) { ok(e.prompt()); }).then(function (r) { return e.userChoice || r; }).then(function (r) { return r.outcome; }); }
  };
})();
