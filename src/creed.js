/* The Apostles' Creed, line by line: [tile, book, chapter, verse]. The tile stands in the set that opens when the line is tapped.
   The words are copied, never translated or changed here:
   en  Book of Common Prayer (1662), The Order for Morning Prayer, churchofengland.org
   zh  the text used by the China Christian Council (中国基督教协会), zh.wikipedia.org 使徒信經 (simplified characters throughout)
   ms  Peratoran Sembahyang, Diosis Anglikan Sabah, 1969, in its own spelling, ibadat.wikidot.com
   tests/creed-test.js puts the lines together again and compares them with the whole text. */
var CREED = {
  LINES: [["d-heaven", 1, 1, 1], ["v-love", 43, 3, 16], ["v-holy", 42, 1, 35], ["v-christmas", 40, 1, 23], ["v-sacrifice", 41, 15, 15], ["d-cross", 46, 15, 3], ["v-death", 44, 2, 31], ["d-tomb", 46, 15, 4], ["v-ascension", 44, 1, 9], ["d-throne", 58, 10, 12], ["v-judgment", 55, 4, 1], ["q-spirit", 43, 14, 26], ["v-unity", 46, 12, 13], ["d-house", 49, 2, 19], ["v-forgive", 49, 1, 7], ["q-risen", 45, 8, 11], ["q-life", 43, 10, 28]],
  /* the first line of each part, and the two lines that carry a note */
  PARTS: [0, 1, 11], HELL: 6, CHURCH: 12,
  en: ["I believe in God the Father Almighty, Maker of heaven and earth:", "And in Jesus Christ his only Son our Lord,", "Who was conceived by the Holy Ghost,", "Born of the Virgin Mary,", "Suffered under Pontius Pilate,", "Was crucified, dead, and buried:", "He descended into hell;", "The third day he rose again from the dead;", "He ascended into heaven,", "And sitteth on the right hand of God the Father Almighty;", "From thence he shall come to judge the quick and the dead.", "I believe in the Holy Ghost;", "The holy Catholick Church;", "The Communion of Saints;", "The Forgiveness of sins;", "The Resurrection of the body,", "And the Life everlasting. Amen."],
  zh: ["我信上帝，全能的父，创造天地的主；", "我信我主耶稣基督，上帝独生的子；", "因圣灵成孕，", "由童贞女马利亚所生；", "在本丢彼拉多手下受难，", "被钉于十字架，受死，埋葬；", "降在阴间，", "第三天从死人中复活；", "升天，", "坐在全能父上帝的右边；", "将来必从那里降临，审判活人死人。", "我信圣灵；", "我信圣而公之教会；", "我信圣徒相通；", "我信罪得赦免；", "我信身体复活；", "我信永生。阿们。"],
  ms: ["Aku perchaya akan Allah Bapa maha berkuasa, yang menjadikan langit dan bumi.", "Dan aku perchaya akan Isa Almaseh, Anak-nya yang tunggal, ia-itu Tuhan kita:", "yang sudah dikandong daripada Roh Alkudus,", "dan di-peranakkan oleh Anak Dara yang bernama Mariam;", "ia kena seksa di-bawah perentah Pontius Pilatus,", "dan di-salibkan sampai mati, lalu di-kuborkan:", "ia turun ka-alam berzakh:", "dan ia berbangkit pula pada hari yang ketiga,", "lalu naik ka-shorga,", "dan ia dudok di-sa-belah kanan Allah:", "dari sana ia akan datang kembali, hendak putuskan bichara atas orang, baik yang lagi hidup, baik yang sudah mati.", "Dan aku perchaya akan Roh Alkudus:", "dan Eklisia katolika yang kudus,", "dan akan persahabatan semua orang yang kudus,", "dan akan keampunan dosa,", "dan akan kebangkitan tuboh manusia,", "dan akan hidup yang kekal. Amin."]
};
if (typeof module !== "undefined" && module.exports) module.exports = CREED;
