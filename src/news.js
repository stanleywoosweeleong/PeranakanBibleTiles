/* The good news in seven tiles (address #news, a row under "Need a verse?"). The words are settled: change none of them without the owner's word.
   AT: the tile of a line and its verse. REST: the passage behind what a line says beyond its own verse.
   pray: the prayer of the last step, one line for each breath. */
var NEWS = { 
  AT: [["v-love", 43, 3, 16], ["v-sin", 45, 3, 23], ["v-christ", 45, 5, 8], ["d-tomb", 40, 28, 6], ["v-repentance", 41, 1, 15], ["v-born", 47, 5, 17], ["q-life", 43, 10, 28]], 
  HOPE: [45, 6, 23], 
  REST: { 
    L: [[[1, 1, 27]], [[45, 3, 20]], [[60, 2, 24]], [[46, 15, 4]], [[49, 2, 8]], [[49, 1, 7]], []], 
    end: [[[45, 10, 13], [42, 18, 13]], [[41, 1, 1], [19, 1, 2]], [[44, 8, 31], [44, 2, 42]], [[44, 3, 19], [43, 1, 12], [45, 10, 9]]], 
    sendNote: [[60, 3, 15]] }, 
  en: { 
    title: "The good news in seven tiles", 
    row: "Who Jesus is, and what he has done", 
    goal: "Seven verses tell the good news of Jesus Christ. Read them from the top. Tap one to see its tiles.", 
    L: [
      ["God loves us", "God made us, and he loves us. He gave his own Son for us."],
      ["We have turned away", "Every one of us has sinned. We cannot put it right by ourselves."],
      ["Christ died for us", "Jesus died on the cross for our sins. That is how much God loves us."],
      ["He is risen", "On the third day the grave was empty. Jesus is alive."],
      ["Turn and believe", "Jesus calls us to turn from our sins and to trust him. It is a gift. We cannot earn it."],
      ["A new life", "Whoever is in Christ is made new. God forgives, and gives a new beginning."],
      ["Life for ever", "Jesus gives his people eternal life. Nobody can take them out of his hand."]], 
    endT: "What can I do now?", 
    end: [
      "Speak to God in your own words. He hears you.",
      "Read the Gospel of Mark, a little each day.",
      "Talk with a Christian friend, or visit a church near you. Bring your questions.", "Pray to receive Jesus as your own Lord and Saviour."],
    pray: ["Lord Jesus, I am a sinner. Please forgive me.", "I believe you died for my sins and rose again.", "I turn from my sins and invite you into my life.", "Be my Lord and my Saviour.", "Help me to follow you.", "Amen."], 
    sendNote: "Send this to someone who has asked, or who would be glad to read it.", 
    send: "Send on WhatsApp", 
    first: "Here is the good news of Jesus Christ, in seven verses.", 
    back: "Back to the good news" }, 
  zh: { 
    title: "七块花砖说福音", 
    row: "耶稣是谁，他作了什么", 
    goal: "七节经文，说出耶稣基督的福音。请从上面读起。点一节，就看见它的花砖。", 
    L: [
      ["神爱我们", "神造了我们，也爱我们，把自己的儿子赐给我们。"],
      ["我们离开了神", "我们每一个人都犯了罪，自己没有办法补救。"],
      ["基督为我们死", "耶稣为我们的罪死在十字架上。神就是这样爱我们。"],
      ["他复活了", "第三天，坟墓空了。耶稣活着。"],
      ["悔改，相信", "耶稣叫我们离开罪，信靠他。这是礼物，不是靠自己赚来的。"],
      ["新的生命", "在基督里的人，就是新造的人。神赦免我们，给我们新的开始。"],
      ["永远的生命", "耶稣把永生赐给属他的人，谁也不能从他手里把他们夺去。"]], 
    endT: "我现在可以作什么？", 
    end: ["用自己的话对神说，他听得见。", "读马可福音，每天读一点。", "找一位基督徒朋友谈谈，或到附近的教会看看。有问题就问。", "向主祷告，接受耶稣作你个人的主和救主。"],
    pray: ["主耶稣，我是个罪人，求你赦免我。", "我信你为我的罪死了，又复活了。", "我愿意离开罪，邀请你进入我的生命，作我个人的主和救主。", "求你帮助我跟随你。", "阿们。"], 
    sendNote: "请发给问过你的人，或乐意读的人。", 
    send: "用 WhatsApp 发送", 
    first: "这是耶稣基督的福音，一共七节经文。", 
    back: "回到七块花砖说福音" }, 
  ms: { 
    title: "Khabar baik dalam tujuh jubin", 
    row: "Siapa Yesus, dan apa yang telah Dia lakukan", 
    goal: "Tujuh ayat menceritakan khabar baik tentang Yesus Kristus. Bacalah dari atas. Ketik satu ayat untuk melihat jubinnya.", 
    L: [
      ["Tuhan mengasihi kita", "Tuhan mencipta kita dan mengasihi kita. Dia memberikan Anak-Nya sendiri untuk kita."],
      ["Kita telah berpaling", "Setiap orang daripada kita telah berdosa. Kita tidak dapat membetulkannya sendiri."],
      ["Kristus mati untuk kita", "Yesus mati di kayu salib kerana dosa kita. Begitulah besarnya kasih Tuhan kepada kita."],
      ["Dia telah bangkit", "Pada hari ketiga kubur itu kosong. Yesus hidup."],
      ["Bertaubat dan percaya", "Yesus memanggil kita meninggalkan dosa dan percaya kepada-Nya. Ini satu pemberian. Kita tidak dapat memperolehnya dengan usaha sendiri."],
      ["Hidup yang baharu", "Sesiapa yang ada dalam Kristus dijadikan baharu. Tuhan mengampuni dan memberikan permulaan yang baharu."],
      ["Hidup yang kekal", "Yesus memberikan hidup yang kekal kepada umat-Nya. Tiada siapa dapat merampas mereka daripada tangan-Nya."]], 
    endT: "Apakah yang boleh saya lakukan sekarang?", 
    end: [
      "Berbicaralah dengan Tuhan dengan kata-kata sendiri. Dia mendengar.",
      "Bacalah Injil Markus, sedikit demi sedikit setiap hari.",
      "Berbuallah dengan rakan Kristian, atau lawatilah gereja yang berdekatan. Bawalah soalan anda.", "Berdoalah untuk menerima Yesus sebagai Tuhan dan Penyelamat peribadi anda."],
    pray: ["Tuhan Yesus, aku orang berdosa. Ampunilah aku.", "Aku percaya Engkau telah mati kerana dosaku dan telah bangkit semula.", "Aku bertaubat daripada dosaku dan menjemput Engkau masuk ke dalam hidupku.", "Jadilah Tuhan dan Penyelamatku.", "Tolonglah aku mengikut Engkau.", "Amin."], 
    sendNote: "Hantarkan kepada orang yang pernah bertanya, atau yang gembira membacanya.", 
    send: "Hantar melalui WhatsApp", 
    first: "Inilah khabar baik tentang Yesus Kristus, dalam tujuh ayat.", 
    back: "Kembali ke khabar baik" } };
if (typeof module !== "undefined" && module.exports) module.exports = NEWS;
