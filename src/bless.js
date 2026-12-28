/* The blessings. Three verses in four have no value tile of their own and carry The Word: the open Bible for faith, the gold buds
   for hope, the heart-shaped leaves for love (1 Corinthians 13:13). Under such a verse stands one short blessing from Scripture,
   under a heading of its own, because it is a gift to the reader and not the meaning of the verse.
   Only the references stand here. The words come from the Bible texts of the app (text/, src/avb.js), so they cannot differ.
   Each was read in its chapter in all three Bibles, is a whole sentence in each, and says the same standing alone.
   Six for faith, six for hope, six for love, laid in turn, so neighbouring verses differ. The same verse always gets the same one. */
var BLESS = (function () {
  var faith = [[4, 6, 24], [19, 55, 22], [23, 26, 3], [24, 17, 7], [34, 1, 7], [53, 3, 3]],
    hope = [[45, 15, 13], [19, 27, 14], [19, 121, 8], [25, 3, 25], [53, 3, 16], [19, 33, 22]],
    love = [[47, 13, 14], [43, 15, 9], [65, 1, 2], [19, 103, 8], [53, 3, 5], [63, 1, 3]], all = [];
  for (var i = 0; i < 6; i++) all.push(faith[i], hope[i], love[i]);
  /* n: the place of the verse in the whole Bible. A verse never blesses itself */
  function pick(n, ref) { var r = all[n % all.length]; return r.join() === ref.join() ? all[(n + 1) % all.length] : r; }
  return { faith: faith, hope: hope, love: love, all: all, pick: pick };
})();
if (typeof module !== "undefined" && module.exports) module.exports = BLESS;
