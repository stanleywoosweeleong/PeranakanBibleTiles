# Scan a tile (test page)
Photograph any tile and get a Bible verse. A page of its own: the main app does not link to it, and nothing outside this folder belongs to it.

- `index.html` the page, `worker.js` runs the recogniser, `core.js` prepares the photo and picks the answer, `data.json` holds the verse collection, `sw.js` keeps the small files for use without internet.
- `engine/` ONNX Runtime Web 1.17.3 (MIT, Microsoft). Newer versions ask an iPhone for more memory than it allows, so do not update it without trying it on one.
- `model/` the picture half of TinyCLIP (MIT, Microsoft), shrunk to 8 bit: `big` ViT-45M/32, `small` ViT-22M/32. The `words` files hold what each entry looks like, and the tiles the page already knows.
- The large files are fetched only when the person agrees, and kept in the store `tile-scan-files`. A changed file needs a new number in its name.
- The photo never leaves the phone.
- Example tile: The Metropolitan Museum of Art, Open Access (CC0). Verse choices are a draft.
