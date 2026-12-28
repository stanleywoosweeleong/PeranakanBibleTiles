# The design guide for every tile

The tiles are inspired by the Peranakan art deco installation in the church. The owner, 28 December 2026: "I proposed we design our own tiles close to the design principles. There is no limitations of we must comply to them." So this page is a guide, and the set must read as one family.

He added: "Many of your designs are excellent, hopefully you will be able to get them 'merge' into the new directive." So today's signs stay, with their verses, their raised ivory lines and soft glaze, on a light ground and in the church's clear colours. A sign that works only once (Nehemiah's wall, the cross with the crown of thorns, the lamp) keeps the centre, and the church's frame, scrolls and corners carry the pattern; the others stand four times round a centre.

Read from his photos of the four tiles, the stairs, the wall and the doors, at full size. New tiles should sit beside them as one family. They are new drawings: never trace or copy the church's four.

1. **Four times round a centre.** The sign stands four times, on the sides or on the corners, turned a quarter each time, always pointing outward from a small centre. A single flower may take the centre itself. Nothing seems to spin, and no ring of many equal rays.
2. **White or cream ground.** No dark discs, no gold metal, no black.
3. **Colours.** Yellow F6DB3C, maroon 6B2231 to red CF3A52, sage 94A78C, deep green 235C4E, slate green 50685F, cream F8E3C3, white FBF8F3, navy 27356C with periwinkle 8E99DD, pale celery C9DBAF. Sky blue 6CCFDB only as a small touch or a thin line. Two or three strong colours to a tile.
4. **The whole square is used.** A broad coloured border or four coloured corners, then a shaped field inside: hollow corners, a quatrefoil with small steps, a cut-corner square, or one circle. One thin line runs inside the edge of the field.
5. **Corners** hold a small thing of their own: three drops in green, a leaf pair with a yellow bead, or a fan of thin rays.
6. **Soft light in flat shapes.** Each shape is flat with a clean edge and glows from its own middle: bright red to maroon, light green to deep green. A thin raised ivory line goes round the main shapes, as in today's tiles. No bevels and no cast shadows.
7. **Fillers** are scrolls with a rolled head, small round beads, single drops and leaves. They keep clear of the sign.
8. **Plain tiles belong to the pattern.** On the church's wall about half the places are plain maroon or plain sage, on a white joint, stepping down in diagonals. A whole verse is laid the same way: number and sign tiles together, plain tiles round them and in the free places.
9. **The code stays readable.** Petals count the number. The beads and bars stand in the border on all four sides: maroon on yellow for the book, cream on maroon for the chapter, white on navy for the verse.
10. **His other rules hold:** solemn, no cartoon, true to the Christian faith and the Apostles' Creed, no cult imagery, no lotus, no animals but the church's doves, no faces.

The door panels use another hand: flowers with a fine gold line round every petal on maroon or dark green. That suits the clothing tiles, not the signs.

## Flowers with Christian names

The names were given by people, not by Scripture, and the app must say so.

| Flower | Christian name | Source | Tile it could serve |
|---|---|---|---|
| Caladium bicolor, keladi | Heart of Jesus | NParks Flora & Fauna Web. The heart is the leaf; the flower is small and rarely seen | The Word (his choice) |
| Passiflora | Passion flower: the corona is the crown of thorns, three stigmas the nails, five anthers the wounds, ten petals and sepals the faithful apostles | Kew Science blog | Sacrifice |
| Kaempferia rotunda and K. galanga (cekur, 沙姜) | Resurrection lily. K. rotunda flowers straight from the ground while it has no leaves | NParks Flora & Fauna Web | The promise Resurrection |
| Peristeria elata | Holy Ghost orchid, dove orchid | NParks Flora & Fauna Web | The promise The Holy Spirit |
| Euphorbia milii | Crown of thorns, Christ plant | NParks Flora & Fauna Web | The word Thorns |

Left out: names of devotion to a saint, and Rose of Sharon as a fixed plant, because no one is sure which flower Song of Solomon 2:1 means.

## Peranakan, since 28 December 2026
The owner asked for every tile to be localised, Malacca first. The composition above stays; the plants, the things of the home and the borders became Peranakan. See `localising.md`.

## Pattern, not picture (28 December 2026)
The owner, after the Peranakan set went live: "I thought many of the Peranakan tiles are in Symmetric but the grape is clearly now. We are trying to avoid  simply putting some drawings on the tile and call it a day. Real Peranakan descendants will know it." ("now" read as "not".)

Measured with `tools/check_symmetry.js`: besides the numbers only about 20 of the tiles were even on all four sides. The rest were one picture in a ring.

How the real ones are built (Malacca-made tiles in Garland Magazine; Science Centre Singapore on mirror and turning symmetry; the church's own four tiles):
1. One small piece is drawn, mirrored, and turned four times. The tile looks the same from every side.
2. The sign is the pattern. It fills the field up to the frame. No picture in a ring, no scene, no ground line or sky.
3. Stems, scrolls and leaves join sign to sign, so nothing floats alone.
4. A corner carries a quarter flower that closes when four tiles are laid together.
5. Petals lie evenly, every second one on top, so nothing seems to spin.
6. A thing that Scripture makes one (the cross, the Trinity) keeps the centre, and the pattern grows round it.
Drawn in `src/pattern.js`, `src/parts.js` and `src/weave-*.js`. The owner answered the samples on 28 December 2026: "Yes, redraw them all". All 252 tiles are drawn this way and the app shows them; `PATTERNS=0` shows the set before.
7. Four pictures turned round a centre are still pictures. Take a thing by its parts: the house by its fanlights, shutters and roof tile ends; the cups by one shared rim; the ship by sails on one keel with waves curling between.
8. Few shapes, drawn large, with air round them. Look at the whole verse at phone size before calling a tile done.
9. Every tile carries the same quarter jasmine in its corners, slim petals lying apart, seen from above. No cupped, layered petals in a corner: laid together they look like a lotus.
