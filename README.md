# Verse Tiles · 经文花砖 · Jubin Ayat
https://stanleywoosweeleong.github.io/PeranakanBibleTiles/

Turns any Bible verse into nine Peranakan-style tiles, and reads the tiles back.

**The code.** Row 1, gold: the book number (01 to 66), one numeral each side of the book's own tile. Row 2, maroon frames: chapter. Row 3, blue frames: verse. On a numeral tile the number of petals is the numeral, and the beads and bars on every side are the same numeral in International Morse. The value tile (love, justice, grace...) takes the free places of the chapter row; when the chapter has three numerals (Psalms 100 to 150) it takes those of the verse row. Psalm 119:100 to 176 fill all nine places, so there the value shows only in the wall layout, and the app says so. Places still free take a clothing tile. 136 designs (30 numerals, 66 books, 33 values, the Trinity, 5 pieces of clothing, 1 plain) cover all 31,102 verses.

**The book tiles.** `src/books.js` draws them. Each repeats one sign of the book round a flower, as Peranakan tiles do; see `notes/peranakan-research.md` for the sources and `notes/book-symbols.md` for the signs and verses. Books in a series share a sign, and the red roses on each diagonal count first, second, third. The signs are this app's own choice, not the church's.

**The value tiles.** 33 values in four groups (`GROUPS` in `src/tiles.js`): the fruit of the Spirit in the order of Galatians 5:22-23, what God gives, becoming like Christ, living with God and one another. The Trinity is not a value, so it stands by itself: three equal linked rings and one light, never a figure of a person. The three-cornered knot was left out because it is also used outside the church. The first eight are drawn in `src/tiles.js`, the others in `src/values.js`; names and one line on each sign are in `src/i18n.js`, signs and verses in `notes/value-symbols.md`. They share a plain band and never have beads, so they are not mistaken for numerals.

**Which value a verse gets** is in `src/match.js` and changes nothing in the code of the tiles. About 1,080 verses are matched by hand. The rest go by the words of the King James text, after phrases that mean something else are taken out ("held his peace", "burnt offering", "love of money"). A verse full of killing or idols needs a stronger match. When nothing fits, the verse gets the open Bible. The Trinity is never chosen by words, only for the verses listed by hand; 1 John 5:7 is left out because its King James wording is disputed. A link that is sent names its value, so later changes to the matching do not change a set already shared.

**The clothing tiles.** Kebaya, kerosang, silver belt, sarong and beaded slippers, drawn at the end of `src/books.js` from museum pieces (see `notes/peranakan-research.md`). They are ornament and carry no meaning: no frame, no beads along the sides, no single flower in the middle, so they are not mistaken for a numeral, and `decode` skips them. Which piece a verse gets is (book + chapter + verse) modulo 5, so a verse always looks the same. Psalms 100 to 150 have no free place in the nine and get none. The wall layout is dressed from top to bottom and keeps four plain green tiles as rests.

**The Read screen** asks one question at a time: the two gold tiles, the maroon ones, the blue ones. It takes only a tile that can still lead to a real verse and says why when it refuses one. A row ends by itself when nothing more could follow; otherwise the reader says so with the "No more" button, because only the wall can tell verse 1 from verse 16.

**The Play screen** says its goal first: a whole set, "A Bible verse is hidden in these tiles", and one button. Then it shows one tile at a time with three numbers to choose from, and Book, Chapter and Verse fill in after each right answer. A wrong tap numbers the petals and says which number to tap. After the two gold tiles it shows 4 and 5 side by side as 45, book 45, Romans. When a verse is found, the player can ask for a harder one: the whole set and three verses to choose from (level 1, with the tiles that carry no number faded), then the whole wall (level 2). The 39 verses are in `ROUNDS` in `src/app.js`; level and count stay on the phone. Every screen of it fits a 390 x 664 view without scrolling at the normal text size; `tests/phone.html?390x664` shows the app at that size on a computer.

**Drawing on the screen:** every tile is an `img` that holds its own colours. Never put a tile into the page as inline SVG: gradients are looked up by name across the whole page, and an iPhone paints nothing when the drawing that holds the name is on a hidden screen (seen 28 Dec 2026). `tests/app-test.js` checks this.

**Build:** `python3 build.py` (needs `segno`). `tools/make_text.py` rebuilds `text/`, `tools/make_art.js` the icons and the 136 printer files in `tiles/`, `tools/make_samples.js` the pictures in `samples/`.
**Test:** `node tests/code-test.js`, `node tests/offline-test.js`, `node tests/app-test.js` (needs `jsdom`).
**Publish:** push to `main` with GitHub Pages on. The address stands in `build.py` (`APP_URL`), `manifest.webmanifest` (`id`) and nowhere else. `preview/` and `samples/` are made by the build and the tools and are not kept in the repository.

- Bible text: King James Version from github.com/aruljohn/Bible-kjv; Chinese Union Version (1919, simplified) from github.com/seven1m/open-bibles, listed there as public domain. Translators' notes in 〔〕 are left out. Verse numbers follow the King James.
- Malay: no whole Malay Bible free to reuse was found, so the Malay screens show the King James text and say so.
- All artwork is newly drawn. Do not trace the church's own tiles.
- The manifest id, icon names and cache names carry this app's own name; never share them with another app.
- To correct the Bible text, give the files a new number (see sw.js).
