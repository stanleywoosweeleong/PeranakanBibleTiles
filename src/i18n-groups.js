/* Words of the groups that came after: giving and offering. Added to T like i18n-life.js: g the heading in the Key, v the name of a tile,
   vd what one sees in it and what that stands for, a line for each part, mg the group in "A verse for this moment", mm a name and one line there.
   Nothing here says that a gift brings a return, and nothing presses anyone to give; Malachi 3:10 and Proverbs 19:17 stand as they are written. */
var GROUPWORDS = function (T) {
var ADD = { en: {
  g: ["Giving and offering"],
  v: { cheer: "A cheerful giver", tithe: "The tithe", mites: "The widow’s two mites", secret: "Giving in secret", pity: "Kindness to the poor", cost: "Sacrificial giving", perfume: "Mary’s perfume", yourself: "Giving yourself" },
  vd: { cheer: "Gift baskets: drawn like the ones that Nyonya families carry to a celebration\nFlowers over the brim: a glad heart", tithe: "Nine grains, and a tenth lifted above them: all the tithe of the land is the LORD’s", mites: "Two small copper coins: all that she had\nEmpty space round them: so little to look at\nHearts in the middle: she gave more than they all",
    secret: "Bud between two leaves: the gift that no one is told of\nLight above it: your Father sees in secret", pity: "Open door with bread: deal thy bread to the hungry\nWheat in the corners: the corners of the field, left for the poor", cost: "Winnowing trays and sheaves: the threshing floor of Araunah, which David bought at its price",
    perfume: "Flask of alabaster: opened for Jesus\nPink flowers: spikenard, very costly\nCurling lines: its scent filled the house", yourself: "Heart with a growing shoot: a living sacrifice\nCross in the middle: by the mercies of God" },
  mg: { give: "Giving and offering" },
  mm: { cheer: ["A cheerful giver", "As each one purposes in the heart, and not because he must."], tithe: ["The tithe", "Israel brought the tenth part into the house of God."], mites: ["The widow’s two mites", "It was very small, and Jesus said she gave more than all."], secret: ["Giving in secret", "It is enough that the Father sees."],
    pity: ["Kindness to the poor", "Open your hand wide to your brother in need."], cost: ["Sacrificial giving", "David would not offer to God what cost him nothing."], perfume: ["Mary’s perfume", "Very costly, and she gave it to Jesus."], yourself: ["Giving yourself", "They first gave their own selves to the Lord."] } },
zh: {
  g: ["捐献与奉献"],
  v: { cheer: "甘心乐意", tithe: "十分之一", mites: "寡妇的两个小钱", secret: "暗中施舍", pity: "怜悯贫穷", cost: "牺牲的奉献", perfume: "马利亚的香膏", yourself: "献上自己" },
  vd: { cheer: "礼篮：娘惹人家办喜事时提的礼篮\n满出来的花：欢喜的心", tithe: "九粒谷子，第十粒举在上面：地上所有的，十分之一是耶和华的", mites: "两个小铜钱：她一切养生的\n四周的空白：看起来很少\n中间的心：她所投的，比众人还多",
    secret: "两片叶子里的花蕾：不叫人知道的施舍\n上面的光：你父在暗中察看", pity: "敞开的门和饼：把你的饼分给饥饿的人\n四角的麦穗：田角的庄稼，留给穷人", cost: "簸箕和禾捆：亚劳拿的禾场，大卫按着价值买下来",
    perfume: "玉瓶：为耶稣打开\n粉红的花：哪哒，极贵的香膏\n卷起的线：屋里满了膏的香气", yourself: "长出新芽的心：活祭\n中间的十字架：神的慈悲" },
  mg: { give: "捐献与奉献" },
  mm: { cheer: ["甘心乐意", "各人随本心所酌定的，不要勉强。"], tithe: ["十分之一", "以色列人把十分之一送进神的殿。"], mites: ["寡妇的两个小钱", "钱很小，耶稣却说她投的比众人还多。"], secret: ["暗中施舍", "有天父看见，就够了。"],
    pity: ["怜悯贫穷", "向有需要的弟兄松开手。"], cost: ["牺牲的奉献", "大卫不肯用白得之物献给神。"], perfume: ["马利亚的香膏", "极贵的香膏，她献给了耶稣。"], yourself: ["献上自己", "他们先把自己献给主。"] } },
ms: {
  g: ["Pemberian dan persembahan"],
  v: { cheer: "Memberi dengan gembira", tithe: "Persembahan sepersepuluh", mites: "Dua keping wang balu miskin", secret: "Memberi secara tersembunyi", pity: "Mengasihani orang miskin", cost: "Memberi dengan pengorbanan", perfume: "Minyak wangi Maria", yourself: "Menyerahkan diri" },
  vd: { cheer: "Bakul hadiah: seperti bakul siah yang dibawa keluarga Nyonya ke majlis\nBunga yang melimpah: hati yang gembira", tithe: "Sembilan butir, dan yang kesepuluh diangkat di atasnya: sepersepuluh daripada hasil tanah ialah milik TUHAN", mites: "Dua keping wang tembaga: semua yang ada padanya\nRuang kosong di sekelilingnya: nampak sedikit sahaja\nHati di tengah: dia memberi lebih daripada semua orang",
    secret: "Kuntum di antara dua daun: pemberian yang tidak diberitahukan\nCahaya di atasnya: Bapamu melihat yang tersembunyi", pity: "Pintu terbuka dan roti: berilah rotimu kepada orang yang lapar\nGandum di empat penjuru: tepi ladang yang ditinggalkan untuk orang miskin", cost: "Nyiru dan berkas gandum: tempat pembantingan bijirin Arauna, yang dibeli Daud dengan harga yang layak",
    perfume: "Botol pualam: dibuka untuk Yesus\nBunga merah jambu: narwastu, sangat mahal\nGaris berliku: keharumannya memenuhi rumah", yourself: "Hati yang bertunas: korban yang hidup\nSalib di tengah: demi belas kasihan Tuhan" },
  mg: { give: "Pemberian dan persembahan" },
  mm: { cheer: ["Memberi dengan gembira", "Setiap orang mengikut kerelaan hatinya, bukan kerana terpaksa."], tithe: ["Persembahan sepersepuluh", "Umat Israel membawa sepersepuluh ke rumah Tuhan."], mites: ["Dua keping wang balu miskin", "Nilainya sangat kecil, tetapi Yesus berkata dia memberi lebih daripada semua."], secret: ["Memberi secara tersembunyi", "Cukuplah Bapa yang melihatnya."],
    pity: ["Mengasihani orang miskin", "Bukalah tanganmu lebar-lebar bagi saudara yang memerlukan."], cost: ["Memberi dengan pengorbanan", "Daud tidak mahu memberi kepada Tuhan sesuatu yang percuma."], perfume: ["Minyak wangi Maria", "Sangat mahal, dan dia memberikannya kepada Yesus."], yourself: ["Menyerahkan diri", "Mereka mempersembahkan diri pertama-tama kepada Tuhan."] } } };
["en", "zh", "ms"].forEach(function (l) { var a = ADD[l], o = T[l]; Object.keys(a).forEach(function (k) { if (Array.isArray(a[k])) o[k] = o[k].concat(a[k]); else Object.keys(a[k]).forEach(function (x) { o[k][x] = a[k][x]; }); }); });
};
if (typeof module !== "undefined" && module.exports) module.exports = GROUPWORDS; else GROUPWORDS(T);
