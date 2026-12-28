/* The word tiles: which words of the King James text each one stands for, and which of them the app lays with a verse.
   A pattern is a family of words; the second pattern is taken out first, because there the word means something else.
   Order: groups as the app shows them. Pictures: src/words.js. Names: src/i18n.js. */
(function (root) {
"use strict";
var L = {
  heaven: ["heavens?|firmament|sky|skies"],
  sun: ["sun|sunrising|mornings?|daytime|dayspring|day star|day and night|night and day|day which the lord"],
  moon: ["moon", "new moons?"], star: ["stars?|pleiades|orion|arcturus"],
  light: ["light|lights|lightened|lighten|shine|shined|shineth|shining|brightness", "light thing|light of foot|light bread|made light of|set light by|vain and light|light and treacherous|light esteemed|lighted (?:up)?on|too light|light upon him|light affliction|burden is light"],
  night: ["darkness|dark|nights?|midnight|evening", "dark sayings?|dark speeches|dark sentences|evening sacrifice|evening oblation|day and night|night and day"],
  cloud: ["clouds?|cloudy"], wind: ["winds?|whirlwinds?|tempest|storm|stormy", "wind about|winding"], rain: ["rain|rained|rains|showers?|dew|snow"],
  fire: ["fire|flames?|flaming", "strange fire|offerings? (?:made )?by fire|made by fire"],
  water: ["waters?|watered|watereth|watering", "water of (?:separation|jealousy)|bitter water"], river: ["rivers?|streams?|brooks?|floods?|jordan"],
  fountain: ["fountains?|springs? of|wells of|well of|the well|a well|a well's|wellspring|cisterns?|pools?|jacob's well|water ?springs?", "the well (?:favoured|beloved)|as well|mingled well"],
  sea: ["seas?|waves|billows", "molten sea|wave offerings?"], ship: ["ships?|boats?|sailed|mariners|shipmen|ark of gopher|(?:into|in|out of|of|make thee an) (?:the )?ark(?! of)"], net: ["nets?|fish|fishes|fishers|fishermen"],
  mountain: ["mountains?|mount|hills?|sinai|zion|horeb|carmel|lebanon", "mount up|cast a mount|cast up a mount|high hill"],
  rock: ["rocks?|stones?|stony", "stoned?r? him|with stones|stones? of stumbling|precious stones?|cast stones|hailstones|stones? and timber|stock"],
  desert: ["wilderness|deserts?|dust|sand"], valley: ["valleys?|vale|plains?"],
  way: ["ways?|paths?|highways?|walk in|walk before|walk not|walk by|walk with|walk after|walked with god|walk humbly|walk worthy", "by the way ?side|give way|any way|this way and that way|no way|(?:his|her|their|your|our|own|thy|my) ways? (?:to|unto|into|again|by|homeward|and wept|rejoicing)|(?:went|go|gone|goeth) (?:his|her|their|on his|on their|your|thy) ways?|alway|always|by the way|in the way|on the way|on his way|great way|way off|that way|which way|way of the (?:sea|wilderness|plain|red sea)|(?:evil|wicked|crooked) ways?"],
  field: ["fields?|plow|plowed|ploughed|plowing|plowman|furrows?|till the ground|tilled|tiller|tilleth|husbandman|husbandmen|good ground|fallow ground"],
  pasture: ["pastures?|tender grass|green herb"], garden: ["gardens?|eden|paradise"],
  seed: ["seeds?|sow|soweth|sown|sower|sowed|roots?"], tree: ["trees?|cedars?|branch|branches|oaks?", "hang(?:ed|eth)? (?:him )?(?:on|upon) a tree|hanged on a tree|green tree"],
  vine: ["vines?|vineyards?|grapes?|corn and (?:new )?wine|new wine", "vine of sodom|sour grapes?|wild grapes?"], olive: ["olives?|oil|anoint|anointed|anointing|ointment"], fig: ["figs?|sycomores?"],
  fruit: ["fruits?|fruitful|pomegranates?|apples?", "apple of (?:the|his|mine) eye|apple of thine"], flower: ["flowers?|lil(?:y|ies)|rose of|blossoms?|bloom|grass|herbs?", "bitter herbs|green herb"], harvest: ["wheat|barley|harvest|corn|sheaf|sheaves|reap|reaped|reapeth|reapers?|threshing|threshingfloor|firstfruits", "corn and (?:new )?wine"],
  leaf: ["leaf|leaves", "two leaves|leaves of the (?:one|other|gate|door)"], thorn: ["thorns?|briers?|thistles?|nettles"],
  bread: ["bread|loaves|loaf|manna|unleavened|hunger|hungry|food", "strange food"],
  cup: ["cups?|bowls?|bason|goblet|thirst|thirsty|thirsteth|blood of (?:the (?:everlasting )?covenant|christ|jesus|the lamb|his cross|jesus christ)|precious blood|his own blood|through his blood|by his blood|in his blood|blood of sprinkling|testament in my blood|my blood of|drinketh my blood|by thy blood", "cup of (?:his|my) (?:fury|wrath|indignation|trembling)|bloody"],
  honey: ["honey|honeycomb|milk", "milk of|a kid in"], salt: ["salt", "salt sea|valley of salt|pillar of salt"], feast: ["feasts?|tables?|supper|passover|banquet", "tables of stone|two tables|tables of testimony|table by themselves"],
  temple: ["temple|tabernacle|sanctuary|house of (?:the lord|god|my god|our god)|holy place|courts"], altar: ["altars?|sacrifices?|burnt offerings?|offerings?|incense", "high places|groves"],
  ark: ["ark of (?:the|god|his|thy)|mercy ?seat|cherubims?", "ark of gopher"],
  lamp: ["lamps?|candles?|candlesticks?"], trumpet: ["trumpets?|trump|cornets?"], harp: ["harps?|psalms?|songs?|sing|singing|sang|sung|psalter(?:y|ies)|cymbals|timbrels?|musicians?|singers?"],
  book: ["books?|scrolls?|written|write|scriptures?|law|epistle", "(?:father|mother|son|daughter|sister|brother|sons|daughters) in law"],
  priest: ["priests?|priesthood|ephod|levites?", "priests? of (?:baal|midian|the high places|on|jupiter)"],
  veil: ["garments?|robes?|raiment|clothes|clothed|clothing|vails?|veil|mantle|linen", "clothes rent|rent (?:his|their|my|your) (?:clothes|garments|mantle)|garments? spotted"],
  crown: ["crowns?|crowned|kings?|kingdoms?|reign|reigned|reigneth|queen", "kings? of (?:assyria|babylon|egypt|syria|moab|edom|sodom)"],
  throne: ["thrones?|judgment seat|scepters?|sceptres?"], sword: ["swords?|spears?|arrows?|battle"],
  shield: ["shields?|bucklers?|armour|helmet|refuge|fortress|high tower|breastplate of", "cit(?:y|ies) of refuge"], strength: ["strength|strengthen|strengthened|strengtheneth|strengthening|strong|power|powerful|mighty|(?:his|thy|her|my|their|our|your|all|of|in|and|with) might|stronger|almighty", "strong drink|strong holds?|strong meat|mighty (?:men|man)|strong man"],
  yoke: ["yokes?|bands of|bonds|fetters"], gold: ["gold|golden|silver|treasures?|riches", "gods of (?:gold|silver)|idols of"], jewel: ["jewels?|pearls?|rub(?:y|ies)|sapphires?|precious stones?|jasper|emerald|onyx|crystal"], seal: ["seals?|sealed|signet|rings?"],
  city: ["cit(?:y|ies)|walls?|towers?|strong holds?|palaces?", "high tower"], gate: ["gates?|doors?|keys?"], house: ["build|builded|built|buildeth|builders?|foundations?|household|houses|cornerstone"], tent: ["tents?|pilgrims?|strangers?|sojourn(?:ed|er|ers|eth)?", "strange women"],
  shepherd: ["shepherds?|sheep|flocks?|lambs?|rod and|sheepfolds?", "lambs? of the first year|ram lambs?|(?:sheep|lambs?|flocks?) for (?:a |the )?(?:burnt|sin|peace|trespass)|clean beasts"],
  father: ["fathers?|forefathers|Fathers", "fathers? in law|fatherless"],
  child: ["child|babes?|little ones|infants?|sucklings?|children of (?:god|light|promise|the promise|the kingdom|the day|the living god|zion)|children's children|children", "children of (?!(?:god|light|promise|the promise|the kingdom|the day|the living god|zion)\\b)[a-z]+|with child|children'?s? bread"],
  brethren: ["brethren|brothers?|sisters?|one another|fellowship|members|neighbours?|friends?", "(?:sister|brother|brethren) in law|to one another"],
  people: ["people|nations?|gentiles|congregation|multitudes?"], servant: ["servants?|handmaids?|handmaidens?|ministers?"],
  name: ["(?:my|thy|holy|good|new|great|glorious|excellent) name|name of (?:the lord|jesus|our|god|christ|the father|the son|the only)|name's sake|(?:his|their) names?|name of his", "(?:call|called|calleth)(?: \\w+)? (?:his|their|her) names?|whose names?|(?:his|their) names? (?:was|were|is)|by (?:his|their) names?|names of the"],
  word: ["words?|voice|tidings of the word", "vain words|lying words|rough words"],
  news: ["gospel|preach|preached|preaching|preacher|preacheth|glad tidings|good tidings|witness|witnesses|testimony|testimonies|proclaim|proclaimed|publish|published|publisheth", "tabernacle of witness|(?:tables?|ark|tabernacle) of (?:the )?testimony|false witness(?:es)?|vanity|bare? witness against|witness against"],
  heart: ["hearts?", "heart of (?:the sea|the earth|heaven)|hearts? (?:was|is) (?:hardened|deceitful|evil)|harden(?:ed)?(?: \\w+)? (?:pharaoh's |his |their |your )?hearts?|uncircumcised"],
  life: ["life|alive|quicken|quickened|quickeneth|quickening|living|lively|shall live|may live|might live|live by|live in|live unto|live with|live for|liveth", "living creatures?|cattle and living|(?:lord|god|soul|king) liveth|(?:seek|seeketh|sought|take|taketh|took)(?: away)? (?:\\w+ )?life|life for life|lose his life|life shall go"],
  rest: ["rest|rested|resteth|sabbaths?|sleep|slept|sleepeth", "(?:the|all the) rest(?! of (?:god|the holy))|slept with his fathers"], work: ["works?|labour|labours|laboured|labouring|labourers?|workmen|workman|workmanship", "work of witchcraft|works of the (?:flesh|devil|law)|(?:evil|dead|wicked|abominable) works?|works? (?:is|are|were) evil"],
  tear: ["tears|weep|weepeth|weeping|wept|mourn|mourned|mourning|sorrow|sorrows"], healing: ["healed|heal|healeth|healing|made whole|be whole|physician|balm", "whole (?:burnt)"], washing: ["wash|washed|washing|clean|cleanse|cleansed|cleanseth|baptized|baptism|baptize|baptizing", "unclean|not clean|clean (?:beasts?|fowls?|contrary)|clean (?:gone|escaped|passed)"],
  wings: ["wings?|feathers|eagles?|doves?"], tomb: ["graves?|sepulchres?|tombs?|resurrection|risen|raised (?:him )?(?:up )?from the dead|rise again|rose again", "sun (?:be|is|was|were) risen"], cross: ["cross|crucified|crucify", "cross over|crossed"]
};
/* the groups in which the app shows them */
var G = [["heaven", "sun", "moon", "star", "light", "night", "cloud", "wind", "rain", "fire"], ["water", "river", "fountain", "sea", "ship", "net", "mountain", "rock", "desert", "valley", "way"],
  ["field", "pasture", "garden", "seed", "tree", "vine", "olive", "fig", "fruit", "flower", "harvest", "leaf", "thorn"], ["bread", "cup", "honey", "salt", "feast"],
  ["temple", "altar", "ark", "priest", "lamp", "trumpet", "harp", "book", "veil"], ["crown", "throne", "sword", "shield", "strength", "yoke", "gold", "jewel", "seal"], ["city", "gate", "house", "tent", "shepherd"],
  ["father", "child", "brethren", "people", "servant", "name", "word", "news"], ["heart", "life", "rest", "work", "tear", "healing", "washing", "wings", "tomb", "cross"]];
/* In a verse of killing, uncleanness, idols or evil spirits the app lays no word tile by itself; a person still can. */
var HARD = /\b(?:slay\w*|slew|slain|kill\w*|murder\w*|smite\w*|smote|smitten|whor\w*|harlots?|fornicat\w*|adulter\w*|ravish\w*|defil\w*|nakedness|uncleanness|unclean|menstru\w*|dung|dunghill|piss\w*|carcas\w*|dead bod\w*|stoned|hanged|hang|idols?|graven|molten image\w*|images?|baal\w*|groves?|high places|devils?|abominat\w*|witch\w*|sorcer\w*|divin(?:ation|ers?)|hell|slaughter\w*|leper|leprosy|plagues?|cursed|curse|burned (?:his|her|their|him|them) |lie with|lay with|lieth with|circumcis\w*|eunuchs?|strangled|dogs|abhor\w*|vomit|worms?|satan|dragon|beast|castaway|fury|vengeance|concubines?|paramours?|(?:went|go|gone|came|come) in unto (?:his|her|my|thy|a|the) (?:wife|brother|daughter|maid|handmaid|concubine|father|woman|harlot)\w*|went in unto her|knew her|eat (?:the flesh|the fruit of thine own|her children)|flesh of (?:thy|their|his|her) (?:sons|daughters|arm|friend)|sodden|dasheth|dashed|privy|molech|milcom|chemosh|ashtaroth|dagon|other gods|strange gods?|gods of the|stolen|rape|between her feet|our fill of love|dances|snares and nets|wounded in|indignation|devour\w*|destroy\w*|desolat\w*|consumed?|perish\w*)\b/i;
var NOTHARD = /lamb that was slain|image of (?:god|his son|him|the invisible)|not perish|never perish|should not perish|passed? (?:away )?the curse|redeemed us from the curse|no more curse|abhor that which is evil|not consumed|swallowed up death|destroy(?:ed)? (?:the works|is death|death)|circumcised? (?:your|thine) hearts?|death .{0,20}destroyed/i;
var ids = [].concat.apply([], G), RE = {};
ids.forEach(function (k) { var f = k === "father" ? "g" : "gi"; RE[k] = [new RegExp("\\b(?:" + L[k][0] + ")\\b", f), L[k][1] ? new RegExp("\\b(?:" + L[k][1] + ")\\b", "gi") : null]; });
/* how many verses use each family. A rare word says more about a verse than a common one, so the rare ones are laid first. tests/code-test.js counts them again. */
var MANY = {"heaven":687,"night":493,"water":621,"light":283,"sun":417,"sea":383,"flower":127,"seed":387,"fruit":280,"tree":398,"star":66,"life":744,"net":104,"pasture":38,"work":707,"rest":393,"field":382,"rain":151,"desert":451,"garden":70,"bread":463,"river":498,"gold":680,"jewel":77,"rock":410,"father":1213,"fig":63,"leaf":23,"word":1596,"tear":346,"child":615,"thorn":59,"veil":497,"ark":185,"fire":453,"sword":641,"way":627,"brethren":1276,"shepherd":479,"altar":1117,"gate":559,"strength":990,"house":617,"city":1444,"name":536,"tent":385,"harp":262,"book":818,"heart":842,"ship":158,"fountain":132,"mountain":805,"wind":176,"wings":122,"olive":352,"harvest":284,"cloud":147,"vine":210,"servant":1038,"people":2907,"crown":2550,"valley":251,"priest":1021,"shield":151,"lamp":88,"washing":346,"honey":82,"feast":318,"healing":154,"news":474,"tomb":268,"yoke":96,"temple":942,"moon":41,"seal":102,"cup":179,"throne":186,"trumpet":108,"salt":20,"cross":75};
/* every family the verse uses, in the order of the verse: {id, word, at} */
function read(text) {
  var s = text.replace(/’/g, "'");
  return ids.map(function (k) { var r = RE[k], q = r[1] ? s.replace(r[1], function (m) { return " ".repeat(m.length); }) : s; r[0].lastIndex = 0; var m = r[0].exec(q); return m && { id: k, word: m[0], at: m.index }; }).filter(Boolean).sort(function (a, b) { return a.at - b.at; });
}
/* where one family stands in the verse: [start, length] of each word, for the list of verses and its marks */
function spots(text, k) {
  var s = text.replace(/’/g, "'"), r = RE[k], out = [], m; if (s.search(r[0]) < 0) return out;
  if (r[1]) s = s.replace(r[1], function (x) { return " ".repeat(x.length); });
  r[0].lastIndex = 0; while ((m = r[0].exec(s))) out.push([m.index, m[0].length]); return out;
}
/* the words the app lays by itself: three, or six when the verse is that rich, always in the order of the verse */
function pick(text) {
  var a = read(text); if (!a.length || API.hard(text)) return [];
  var n = a.length >= 6 ? 6 : 3;
  return a.slice().sort(function (x, y) { return MANY[x.id] - MANY[y.id]; }).slice(0, n).sort(function (x, y) { return x.at - y.at; }).map(function (x) { return x.id; });
}
var API = { ids: ids, GROUPS: G, read: read, spots: spots, pick: pick, HARD: HARD, hard: function (s) { return HARD.test(s.replace(NOTHARD, " ")); }, MANY: MANY };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.WORDLIST = API;
})(typeof self !== "undefined" ? self : this);
