/* The words of the 98 word tiles in the Chinese Union Version. The list of a tile is found through the King James words
   (src/wordlist.js) and is the same in every language; this only marks the word in the Chinese verse where it stands there.
   Taken from what the verses of each list really say, not from the tile's name. Each: [words, places where they mean something else, words to
   mark only when none of the first stand in the verse]. See them with tools/zh_marks.js, tested in tests/marks-test.js.
   No lookbehind here: older iPhones do not know it. */
(function (root) {
"use strict";
var Z = {
  heaven: ["穹苍|苍天|天空|空中|诸天|天上|天", "天使|天军的使|[今昨明白每当那这前后头两几数一二三四五六七八九十百千整终冬夏春秋多半隔全]天|天[数气性]", "空气"],
  sun: ["日头|太阳|日光|日出|日落|清晨|早晨|晨|清早|昼夜|白昼|黎明|天一?亮|日月|早晚", "", "日间|日夜|早上|早起|白日|天明|天色|日影|日晷|烈日|天日|早"],
  moon: ["月亮|月", "[正元一二三四五六七八九十个几数每本闰满腊]月|月[朔份间初底]"],
  star: ["众星|晨星|星宿|明星|昴星|参星|北斗|星|昴|参"],
  light: ["光明|亮光|光辉|光照|光|照亮|照耀|照|亮|明亮", "光[景阴着脚身秃滑]|剥光|眼光|照[样常旧例]|按照|依照|照(?=[他你我耶摩神这所])|月亮", "点灯|点着|所点|更明|黎明|明处|灯"],
  night: ["黑暗|幽暗|昏暗|黑夜|夜间|半夜|夜里|昼夜|夜|晚上|晚|黄昏|暗", "暗地|晚祭|晚年", "住宿|天黑|乌黑|宿|黑"],
  cloud: ["密云|云彩|云|穹苍", "", "天空|雾气"], wind: ["旋风|暴风|狂风|大风|风", "风[声俗闻]|威风", "四方|口气|气"], rain: ["甘霖|大雨|雨|露水|甘露|露|雪", "[显暴赤裸]露|露[出体天在宿]|洗雪|昭雪", "冰雹|雹|降"],
  fire: ["火焰|烈火|火|焰", "火[祭石把]"],
  water: ["众水|水", "水银|口水|泪水", "浇灌|灌溉|滋润|浇"], river: ["约但河|江河|河|溪水|溪|江|洪水|大水|约但", "", "水|谷"],
  fountain: ["泉源|水泉|活泉|泉|水井|井|池子|池|源头|源"], sea: ["大海|海|波浪|波涛|浪", "海绒"], ship: ["方舟|船"], net: ["网罗|网|鱼"],
  mountain: ["大山|小山|众山|山冈|山岭|山|锡安|西乃|何烈|迦密|利巴嫩|黎巴嫩|冈", "山羊|山谷"], rock: ["磐石|岩石|石头|石", "石榴|雹石|石斑|石膏", "玛瑙"],
  desert: ["旷野|野地|沙漠|尘土|灰尘|尘埃|尘|海沙|沙土|沙", "约沙|沙仑|押沙|以沙|沙[法密番龙得玛斐基]", "荒场|荒野|荒地|灰|土"], valley: ["山谷|平原|高原|平地|谷", "五谷|谷[物类]|哈巴谷|新谷|打谷", "亚拉巴"],
  way: ["道路|大道|正路|直路|路径|路途|路程|道|路|行径|行为", "知道|难道|道[理说]|公道|传道|厚道|人道|耶路|路得|路加|基路|路西弗|霸道|味道", "所行的?|作为|行事|动作|同行|行走|行在|遵行|言行|而行|去行|行善|谬行|游行|走"],
  field: ["田地|田间|田野|田|耕地|耕种|耕|农夫|园户|犁|好土|野地", "", "郊野|荒地|那地|将地|地中|战场|布地|畦|野草|地里|麦地|块地|连地|卖地|分地|好地"], pasture: ["草场|青草|草"], garden: ["园子|园|伊甸|乐园", "葡萄园|园户|橄榄园"],
  seed: ["后裔|后代|子孙|种子|撒种|栽种|种|根|撒在", "[各这那一两三何几某百]种|种[种类]|根[据本基]", "宗室|本族|全族|代族|孙|儿女|孩子|撒罪|撒稗|播散|枝子|芫荽子"],
  tree: ["香柏木|香柏|柏木|柏树|橡树|树木|树枝|枝子|苗裔|树|枝|橡|苗", "树立", "木头|桑林|栽子"], vine: ["葡萄园|葡萄树|葡萄|新酒", "葡萄酒"],
  olive: ["橄榄油|橄榄|膏油|香膏|膏油|受膏|膏|油|抹", "脂油|膏药"], fig: ["无花果|桑树"],
  fruit: ["果子|果树|果实|初熟|果|石榴|苹果|生养众多|出产|土产|结实", "如果|果[然真]|无花果", "生养|所产|所生|所得|收成|繁多|昌盛|肥田|肥地|肥美|茂盛|子粒|谷|吐穗"],
  flower: ["百合花|玫瑰花|花朵|花|青草|草|菜蔬|菜", "无花果|花费|苦菜|雪花", ""], harvest: ["收割|庄稼|收成|麦子|大麦|小麦|麦|五谷|禾稼|禾捆|禾场|禾|谷|粮|初熟", "山谷|[在各众的]谷中|溺谷", "子粒|穗子"],
  leaf: ["叶子|叶"], thorn: ["荆棘|蒺藜|棘|荆|刺", "刺[透杀死了入]|行刺"],
  bread: ["无酵饼|无酵|除酵|饼|粮食|食物|饮食|吗哪|饭|粮|饥饿|饥渴|饥|饿", "饥荒", "食|吃"], cup: ["杯|碗|盆|干渴|饥渴|口渴|渴|宝血|血", "血气|流血|血肉|血脉", "瓶|爵"],
  honey: ["蜂房|蜜|奶子|奶", "奶母|吃奶"], salt: ["盐", "盐[海谷]"], feast: ["筵席|逾越节|节期|坐席|晚饭|晚餐|席|筵|桌子|桌|节|宴", "节制|[关骨枝季时]节|石版|席子"],
  temple: ["圣殿|殿宇|殿|会幕|帐幕|圣所|圣地|圣处|圣幕|帐棚|院子|院宇|院|幕", "", "庙|神的家|棚"], altar: ["祭坛|香坛|坛|燔祭|素祭|平安祭|赎罪祭|赎愆祭|火祭|奠祭|献祭|祭物|祭牲|祭|供物|香炉|烧香|香", "祭司|香[柏膏草木料气]|乳香|馨香", "献|礼物"],
  ark: ["约柜|法柜|施恩座|基路伯|柜"], lamp: ["灯台|灯盏|灯光|灯|火把"], trumpet: ["号筒|吹号|角声|号|角", "记号|名号|称号|号[令叫]|哀号|旗号|呼号|[四房拐墙]角|角落|坛的?[四]?角"],
  harp: ["歌唱|歌颂|唱歌|诗歌|诗篇|歌|琴|瑟|唱|鼓|钹|诗", "歌珊|歌罗西", "欢呼|乐器|啼叫|鸣叫|欢乐"],
  book: ["律法书|律法|经上|圣经|记载|书卷|书信|书|经|写|所记|录|训诲", "约书亚|耶书亚|书亚|书珊|书记|秘书|巴录|照例|已经|曾经|经[过历营常手]|例外", "法则|[律条]例|册|案卷|史记|历史|记(?=[在载着下名])|法度"],
  priest: ["大祭司|祭司长|祭司|利未人|利未|以弗得"], veil: ["衣服|外衣|里衣|衣裳|衣袍|圣衣|礼服|外袍|袍子|幔子|帕子|细麻布|细麻衣|细麻|麻布|衣|袍|披戴|披|穿|帐子|幔", "麻衣|穿[过透越]"],
  crown: ["冠冕|冠|君王|王后|女王|国度|王|国|作王", "[外列万各邦诸]国|国中"], throne: ["宝座|王位|国位|座位|座|审判台|公堂|圭|杖|位", "[一二两三四五六七八九十几数各这那]位|位分|地位|手杖", "坐堂|台前"],
  sword: ["刀剑|刀|剑|枪|箭|争战|打仗|战|阵|仗", "战兢|战抖|[倚依仰]仗|仗着|剃?头?刀子|阵营"], shield: ["盾牌|盾|避难所|头盔|盔|军装|军器|高台|山寨|保障|藤牌|护心镜|藏身之处", "", "投靠|兵器|器械|逃城|胸牌|战衣|居所|避所|籐牌|军械|藏处|避难|逃避|逃到"],
  strength: ["能力|力量|大能|全能|权能|权柄|气力|大力|尽力|力|坚固|刚强|强壮|坚强|强|勇士|勇力|壮", "强盗|强暴|勉强|强[辩迫]|劳力|巴力|亚力", "异能|雄能|至能|有能|权[势贵]|掌权|大权|政权|稳固|勇|英雄|保障|尊大"],
  yoke: ["轭|锁链|捆锁|锁|绑绳|绳索|捆绑", "", "绑索|约束|对牛|一对|铜炼|脚镣|绳|该绑|捆拘"], gold: ["金子|金|银子|银|财宝|财物|财|丰富|富足|富|宝物|宝贝|府库|库", "便雅悯金|水银"],
  jewel: ["红宝石|蓝宝石|宝石|珍珠|珠子|珠|水晶|碧玉|玉|首饰|妆饰|玛瑙|耳环|鼻环", "", "宝|环|金器|器皿|金物"], seal: ["打印的戒指|印|戒指|环子|环|封", "印[度象]|循环", "图书|签名|轮辋"],
  city: ["城墙|城邑|城|墙|高楼|楼|宫殿|宫|保障|坚垒|台", "灯台|得台那", "山寨|院"], gate: ["城门|门户|门|钥匙", "所罗门|门徒|门训|示门|亚门|临门|门生|门[亚拿]", "城里"],
  house: ["建造|建立|建筑|房屋|房子|房角石|房|根基|基址|立定|家眷|全家|盖|筑|造|修|家", "国家|大家|人家|自家|家畜|创造|作家|造[就反]|制造|遮盖|覆盖|盖[住章]", "眷属|殿"], tent: ["帐棚|帐幕|帐|客旅|寄居的|寄居|外人", "", "外邦|外女|安居|暂居|罩棚|会幕|亭子|客人|各家|家里|营|住"],
  shepherd: ["牧羊人|牧人|牧者|牧放|牧养|羊群|群羊|羊羔|羔羊|绵羊|羊圈|羊|牧|群畜|杖", "山羊|公羊羔的脂"],
  father: ["列祖|祖宗|始祖|先祖|父母|父亲|祖|父", "天父|父神|岳父|[义伯叔]父", "族长|家长|宗族"], child: ["小孩子|孩子|孩童|婴孩|婴儿|儿女|幼童|小子|子孙|吃奶的|孩|年幼|少年人", "", "儿子|众子|子女|长子|孤儿|童子|多子|丧子|杀子|生子|无子|无儿|之子|男女|子民|男胎|怀的胎|后裔|及子|男子"],
  brethren: ["弟兄|兄弟|哥哥|兄长|兄|弟|姊妹|姐妹|妹子|妹|姐姐|姐|姊|邻舍|朋友|彼此|相交|交通|肢体|百体|友|邻", "徒弟|子弟", "相爱|互相|相(?=[亲敬安劝恨接])"],
  people: ["百姓|子民|国民|万民|众民|民|众人|会众|全会|大会|外邦人|外邦|万国|列国|列邦|各国|邦国|邦|群众|许多人", "民数", "军兵|兵丁|众军|会中|繁多|众多|会幕|各族|本族|宗族|同族|多族|大族|一族|几族|族|众(?![子军星海将弟兵妇门])|国|的人|多人"],
  servant: ["仆人|臣仆|奴仆|仆|婢女|使女|婢|用人|执事|差役|雇工|臣仆|奴", "", "臣|服事|事奉|供职|帮手|壮丁"],
  name: ["名字|圣名|大名|名|称为", "[0-9一二三四五六七八九十百千万]名", "称(?!颂)|叫"], word: ["话语|言语|话|言词|言|声音|声|信息", "说话|预言|名声|诺言|知道|难道|道路", "道|诫命|命令|吩咐|王命|应许|回答|默示|所说|报信|回报"],
  news: ["福音|好信息|佳音|信息|见证|作证|证据|传扬|传道|宣传|传说|传讲|传|法度|宣告|报告|证", "传[给递位]|遗传|假见证", "法柜|法版|宣讲|宣扬|讲"],
  heart: ["心意|心里|心中|心肠|心志|心", "中心|小心|当心|手心|心腹", "胆"],
  life: ["永生|生命|性命|复活|存活|活着|活|终身|一生|今生|苏醒|寿", "诫命|遗命|命[令定]", "命|得生|同生|复生|众生|平生|生气|生死|养生|活动|万岁|在世|或生|将生"],
  rest: ["安息日|安息|安歇|歇息|歇|安静|安稳|安逸|睡觉|睡|太平|享平安", "", "平安|安然|安坐|安居|安宁|安乐|不安|安靖|安设|安营|平静|落脚|停|息"], work: ["工作|工程|工价|作工|工人|工匠|工|劳碌|劳苦|劳力|劳|作为|手艺|手所[作做造]的?|所[作做造]的|行为|善事|善行", "", "所行|当行|行奇事|行恶|行事|奇事|的事|切事|诸事|大事|办事|美事|恶事|事务|所作|作恶|作孽|作成|作法|异能|供职|差役|好事|造法|这些事|行毁灭|修治|手工"],
  tear: ["眼泪|泪|哀哭|哭泣|哭|悲哀|悲伤|悲|哀|忧愁|忧伤|忧|愁|痛苦", "苦[工害待]|刻苦", "丧|痛|苦"], healing: ["医治|医好|医生|医|治好|治病|痊愈|痊|治|乳香", "[统政]治|治理|治[死服]", "好了"],
  washing: ["施洗|受洗|洗礼|洗净|洗濯|洗澡|洗|洁净|沐浴|干净|清洁|清净|净", "不洁净|不洁|不净|净[尽光]", "自洁|除掉"], wings: ["翅膀|翎毛|鹰|雕|鸽子|雏鸽|斑鸠|鸽|翅", "", "飞鸟|羽毛"],
  tomb: ["坟墓|坟茔|坟|墓|阴间|从死里复活|从死里|复活", "", "起来"], cross: ["十字架|钉"],
  earth: ["天地|大地|全地|遍地|地上|地极|地的|普天下|天下|世界|世上|世人|尘世|万物|受造", "[这那境田土]地上|地[方步]|旷野地|暗地|特地|建造|制造|盖造|造[就反]|世代|去世", "创造|地|世|尘土|造"],
  covenant: ["盟约|立约|永约|圣约|新约|前约|旧约|约书|遗命|起誓|誓|的约|此约|之约|背约|守约|违约|约", "约书亚|约柜|约[翰瑟但旦珥伯拿兰沙哈押阿坦各甸帕亚念基巴西雅示他设叶尼拔有]|大约|[^，。；：、”“立背守违废弃]约(?=[翰瑟但])", "结盟|同盟|中保"],
  prophet: ["女先知|先知|预言|先见", "假先知"], disciple: ["门徒|使徒|学生|十二个门徒", "假使徒", "十二"], angel: ["天使长|天使|使者|撒拉弗"],
  glory: ["荣耀|荣光|荣华|荣美|尊荣|威荣|威严|荣", "", "夸口|夸|尊贵|尊"], blessing: ["祝福|赐福|降福|福气|福|称颂|颂赞|祝谢", "福音|祸福", "赞美|祝|称赞"],
  inherit: ["产业|基业|地业|承受|后嗣|继承|承继|业", "[事作职]业"], save: ["救主|拯救|搭救|救恩|得救|救赎|救|脱离|保全", "救济", "交出|释放|得胜|存留|留(?![名后])"],
  soul: ["灵魂|心灵|心|性命|魂", "中心|小心|当心|诫命|命[令定]", "命|自己|灵|人口"], mouth: ["嘴唇|舌头|方言|口|嘴|舌|唇|上膛", "口[袋粮]|[井洞门河坑谷路山海人户家炉袋城]口|伤口|出口|入口", "话|言"],
  family: ["妻子|妻|母亲|母|父母|丈夫|宗族|家族|家眷|家室|全家|亲属|亲族|世代|历代|后代|万代|代|族|子孙|子是|的儿子", "[父外]族人|代[替求]|基母利|交代|撒母耳|母[示平利沙]|[哈耶尼示底]母|[乳羔羊]母|母[驴羊牛]|[玛雅希]代", "生|家|儿子|的子|来历"],
  sabbath: ["安息日|安息年|安息圣日|安歇|安息", "", "第七日|第七天|歇"], dance: ["跳舞|舞蹈|踊跃|舞", "", "跳"], shofar: ["角声|号角|羊角|吹角|吹号|号筒|号声|角|号", "记号|名号|称号|号[令叫]|哀号|旗号|呼号|[四房拐墙]角|角落"],
  timbrel: ["手鼓|鼓", "鼓瑟"], cymbal: ["铜钹|大响的钹|高声的钹|钹", "", "锣"], strings: ["丝弦的?乐器|丝弦|弦乐器|乐器|十弦瑟|瑟|箫|笛|弦", "", "琴|歌唱|作乐|奏乐|唱|鼓"]
};
/* the same for the verses the app has from Alkitab Versi Borneo; the words were read in those verses, and a few more wait for the next ones */
var MS = {
  trumpet: "nafiri|sangkakala",
  heaven: "syurga|langit|cakerawala", sun: "matahari|pagi|siang", star: "bintang", light: "cahaya|bercahaya|terang|bersinar|menerangi", night: "malam|kegelapan|gelap", cloud: "awan|awang-awangan", wind: "angin", rain: "hujan|embun|salji", fire: "api",
  water: "air", river: "sungai", fountain: "mata air|perigi", sea: "laut|lautan", ship: "perahu|kapal|bahtera", net: "ikan|pukat|jala", mountain: "gunung|bukit|Sion", rock: "batu", desert: "gurun|debu", valley: "lembah", way: "jalan|berjalan|lorong|hiduplah", field: "padang|ladang|tanah", pasture: "padang|rumput", garden: "taman", seed: "benih|keturunan|akar|biji", tree: "pohon|pokok|ranting|kayu", vine: "anggur", olive: "minyak|zaitun|mengurapi|diurapi|minyakilah", fruit: "buah|berbuah|hasil", flower: "bunga|rumput",
  harvest: "menuai|penuai|tuaian|gandum|hasil pertama", leaf: "daun|daun-daun", bread: "roti|makanan|lapar", cup: "cawan|piala|darah|dahaga", honey: "madu|susu", feast: "Paskah|perayaan|hidangan|meja|jamuan", temple: "Bait Suci|Bait|rumah TUHAN|rumah Allah|tempat suci|pekarangan|Tempat Yang Maha Suci", altar: "korban|mazbah|persembahan", lamp: "lampu|pelita", harp: "menyanyi|nyanyian|bernyanyi|nyanyikan|mazmur|kidung|kecapi|gambus|lagu|muzik", book: "Kitab Suci|kitab|tertulis|tersurat|menulis|hukum|Taurat|ditulis", priest: "imam|efod",
  veil: "pakaian|jubah|lampin|kain|tirai|membedung", crown: "raja|kerajaan|mahkota", throne: "takhta", sword: "pedang|panah|perang|lembing", shield: "perisai|perlindungan|senjata|kelengkapan", strength: "kekuatan|kuat|kuasa|perkasa|berkuasa|kekuasaan|menguatkan|kuatkan|teguhkan|kesateria|hebat|kebesaran|hak|mengukuhkan", yoke: "kuk|belenggu|terpenjara|terantai", gold: "emas|perak|harta|kekayaan|kaya", jewel: "mutiara|permata", seal: "meterai|dimeteraikan|cincin", city: "kota|bandar|benteng", gate: "pintu gerbang|pintu|gerbang|kunci", house: "rumah|membina|dibina|asas|keluarga", tent: "khemah|orang asing|pendatang",
  shepherd: "gembala|domba|kawanan|gada|tongkat", father: "nenek moyang|bapa|ayah", child: "anak|anak-anak|bayi|kanak-kanak", brethren: "saudara|saudara-saudara|sahabat|sesama|jiran|satu sama lain|saling|orang sekampung|persaudaraan|anggota", people: "umat manusia|umat|bangsa|bangsa-bangsa|rakyat|orang ramai|orang Yunani", servant: "hamba|hamba-hamba|pelayan", name: "nama", word: "firman|kata|kata-kata|perkataan|suara|berkata|sabda", news: "Injil|berita|memberitakan|bersaksi|kesaksian|saksi|khabar baik|perkhabaran", heart: "hati", life: "hidup|kehidupan|kebangkitan|membangkitkan|hayat", rest: "rehat|kerehatan|Sabat|tidur|kelegaan|tenang|ketenteraman",
  work: "pekerjaan|perbuatan|bekerja|kerja|ciptaan|jerih lelah|pekerja|tugas", tear: "menangis|tangisan|air mata|dukacita|kesedihan|perkabungan|ratapan|bersedih|derita|tangis", healing: "menyembuhkan|sembuh|disembuhkan", washing: "membasuh|dibaptis|baptis|menyucikan|bersih|disucikan|basuhlah|baptisan", wings: "sayap|burung merpati|merpati|helang|rajawali", tomb: "kubur|bangkit|dibangkitkan|membangkitkan|kebangkitan", cross: "salib|disalib|menyalib", earth: "bumi|dunia|ciptaan|akhir zaman",
  covenant: "perjanjian|bersumpah", prophet: "nabi|bernubuat|nubuat|nabiah", disciple: "murid|murid-murid|rasul|rasul-rasul", angel: "malaikat", glory: "kemuliaan|mulia|dimuliakan|memuliakan|termulia", blessing: "memberkati|diberkati|berkat|pujilah|memuji|terpuji|berkatilah|mengucap syukur|segala puji", inherit: "warisan|mewarisi|pusaka", save: "selamat|diselamatkan|menyelamatkan|keselamatan|penyelamat|juruselamat|melepaskan|menebus|kemenangan|penyelamatan", soul: "jiwa|roh", mouth: "mulut|bibir|lidah|lidah-lidah|bahasa", family: "ibu|isteri|suami|keluarga|kaum|turun-temurun|keturunan|melahirkan",
  sabbath: "hari sabat|sabat|hari ketujuh|peristirahatan", dance: "tarian|menari-nari|menari", shofar: "sangkakala|nafiri|trompet", timbrel: "rebana|tamborin|gendang", cymbal: "simbal|ceracap|gembereng",
  strings: "alat bertali|alat muzik|kecapi|gambus|seruling|dawai|lira|harpa"
};
var R = {}, L = {}, API;
/* a "的" at either end belongs to the sentence, not to the word */
function find(s, re) {
  var out = [], m, w, i; re.lastIndex = 0;
  while ((m = re.exec(s))) { w = m[0]; i = m.index; if (w.length > 1 && /^[的之此]/.test(w)) { i++; w = w.slice(1); } if (w.length > 1) w = w.replace(/的$/, ""); out.push([i, w.length]); }
  return out;
}
/* where the words of a tile stand in a Chinese verse: [start, length] of each */
function spots(text, k) {
  var z = Z[k], r = R[k] || (R[k] = [new RegExp(z[0], "g"), z[1] ? new RegExp(z[1], "g") : null, z[2] ? new RegExp(z[2], "g") : null]), s = text;
  if (r[1]) s = s.replace(r[1], function (m) { return " ".repeat(m.length); });
  var a = find(s, r[0]); return a.length || !r[2] ? a : find(s, r[2]);
}
/* in Malay a whole word, with the small endings it may carry */
function spotsMs(text, k) {
  if (!MS[k]) return [];
  var r = L[k] || (L[k] = new RegExp("(^|[^a-z-])((?:" + MS[k].split("|").sort(function (a, b) { return b.length - a.length; }).join("|") + ")(?:kan|nya|mu|ku|lah)*)(?![a-z])", "gi")), out = [], m;
  r.lastIndex = 0; while ((m = r.exec(text))) out.push([m.index + m[1].length, m[2].length]); return out;
}
API = { Z: Z, MS: MS, spots: spots, spotsMs: spotsMs };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.ZHWORDS = API;
})(typeof self !== "undefined" ? self : this);
