# Scan a tile (test page)
Photograph any tile and get a Bible verse. A page of its own: the main app does not link to it, and nothing outside this folder belongs to it.

- `index.html` the page, `worker.js` runs the recogniser, `core.js` prepares the photo and picks the answer, `data.json` holds the verse collection, `sw.js` keeps the small files for use without internet.
- `engine/` ONNX Runtime Web 1.17.3 (MIT, Microsoft). Newer versions ask an iPhone for more memory than it allows, so do not update it without trying it on one.
- `model/` the picture half of TinyCLIP (MIT, Microsoft), shrunk to 8 bit: `big` ViT-45M/32, `small` ViT-22M/32. The `words` files hold what each entry looks like, and the tiles the page already knows.
- `tiles.bin`, `tiles-big.bin`, `tiles-small.bin` and `tiles-twins.bin` hold what the app's own 374 tiles, each in its usual colours and in the colours of mourning (`src/quiet.js`), look like (all but the plain one), the last one the fine stones that tell First, Second and Third books apart. `app` in `data.json` is what the scan says about them, taken from `src/`. When the app's tiles are redrawn these must be made again with `teach.sh` (kept with the working files, not here), or the scan stops knowing them. They come fresh with the page, so the large download stays the same.
- A tile in blue, white and silver, or one whose colours can't be told, gets a verse of comfort only: no meaning that could weigh on a family, and Sin, Death, Judgment, Accountable to God and the eight things the Ten Commandments forbid (`HOPE` in `src/match.js`) are not named. First, Second and Third books that can't be told apart are named together. So are any two tiles that lie almost equally well on the photo (`CLOSE` in `index.html`): the page says it can't tell, shows a verse of each and lets the person tap the right one.
- The Word shows a blessing (the first "love" one in `src/bless.js`) under its verse. Those twelve always show the app's verse of hope under their own verse.
- Malay screens show the Alkitab Versi Borneo where `src/avb.js` has the verse, with its credit line, and otherwise the King James text marked as English.
- The large files are fetched only when the person agrees, and kept in the store `tile-scan-files`. A changed file needs a new number in its name.
- The photo never leaves the phone.
- Example tile: The Metropolitan Museum of Art, Open Access (CC0). Verse choices are a draft.
- The result box that asks for a screenshot is for testing only. Before the app links here, switch it off: in `index.html`, replace everything from `/* TESTING:` to `END TESTING */` with `var TESTING = null;` (or build with `PUBLIC=1`). Nothing else changes.
