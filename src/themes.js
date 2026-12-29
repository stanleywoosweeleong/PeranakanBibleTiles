/* Pages of the Bible that go line by line, each line a tile and its words: the Ten Commandments first. A verse is [book, chapter, verse].
   AT: the tile of a line, then its verses, shown whole and joined. open: the words that stand first; parts: the line each part starts with;
   REST: other passages under a line; end: the words that close the page, and the passages under the last sentence.
   The Ten Commandments: Exodus 20 in full, in the order most Protestant churches count them. The law never stands alone here: it closes with
   Matthew 22:37-40, and Romans 3:20 and Galatians 3:24 lead to the good news. */
var THEMES = {
  ten: {
    count: true, open: [[2, 20, 2]], parts: [0, 4],
    AT: [["v-nogods", [2, 20, 3]], ["v-noidol", [2, 20, 4], [2, 20, 5], [2, 20, 6]], ["v-holyname", [2, 20, 7]], ["v-keepday", [2, 20, 8], [2, 20, 9], [2, 20, 10], [2, 20, 11]], ["v-parents", [2, 20, 12]],
      ["v-nokill", [2, 20, 13]], ["v-noadult", [2, 20, 14]], ["v-nosteal", [2, 20, 15]], ["v-nolie", [2, 20, 16]], ["v-nocovet", [2, 20, 17]]],
    REST: { 9: [[58, 13, 5]] }, end: [[40, 22, 37], [40, 22, 38], [40, 22, 39], [40, 22, 40]], after: [[45, 3, 20], [48, 3, 24]],
    en: { title: "The Ten Commandments", goal: "God gave these words to his people after he brought them out of Egypt. Tap a line to see its verse in tiles.", parts: ["Toward God", "Toward one another"], say: [
        "Worship God alone.", "Nothing that hands have made is to be worshipped.", "Speak his name with reverence.", "God gave a day of rest, and made it holy.", "It comes with a promise.",
        "Life is God’s gift.", "Be faithful in marriage.", "Do not take what belongs to another.", "Speak the truth about one another.", "Be content with what you have."],
      endT: "Jesus said what they all rest on", after: "No one has kept them all. The law shows us our sin, and leads us to Christ.", news: "Open the good news", note: "Churches do not all number the ten in the same way. This is the order that most Protestant churches use.", back: "Back to the Ten Commandments" },
    zh: { title: "十诫", goal: "神领他的百姓出埃及以后，赐下这些话。点一条，就看见它的经文花砖。", parts: ["对神", "对人"], say: [
        "只敬拜独一的神。", "人手所造的，都不可敬拜。", "存敬畏的心称呼他的名。", "神赐下安息的日子，定为圣日。", "这一条带着应许。",
        "生命是神所赐的。", "在婚姻里要忠诚。", "别人的东西，不可拿取。", "说到别人，要说实话。", "要以自己所有的为足。"],
      endT: "耶稣说，这一切的总纲是", after: "没有人能完全守住。律法叫我们知罪，也引我们到基督那里。", news: "打开福音", note: "各教会对十条的分法不完全一样。这里用的是多数基督教（新教）教会的次序。", back: "回到十诫" },
    ms: { title: "Sepuluh Perintah Tuhan", goal: "Tuhan memberikan firman ini kepada umat-Nya selepas membawa mereka keluar dari Mesir. Ketik satu baris untuk melihat jubin ayatnya.", parts: ["Terhadap Tuhan", "Terhadap sesama"], say: [
        "Sembahlah Tuhan sahaja.", "Apa yang dibuat oleh tangan manusia tidak boleh disembah.", "Sebutlah nama-Nya dengan hormat.", "Tuhan memberi hari rehat dan menguduskannya.", "Perintah ini disertai janji.",
        "Nyawa ialah kurnia Tuhan.", "Setialah dalam perkahwinan.", "Jangan ambil apa yang dimiliki orang lain.", "Bercakaplah benar tentang orang lain.", "Berpuaslah dengan apa yang ada padamu."],
      endT: "Yesus menyatakan asas semuanya", after: "Tiada sesiapa yang dapat mematuhi semuanya. Hukum Taurat menunjukkan dosa kita dan membawa kita kepada Kristus.", news: "Buka khabar baik", note: "Tidak semua gereja menomborkan sepuluh perintah ini dengan cara yang sama. Inilah susunan yang digunakan oleh kebanyakan gereja Protestan.", back: "Kembali ke Sepuluh Perintah Tuhan" } } };
if (typeof module !== "undefined" && module.exports) module.exports = THEMES;
