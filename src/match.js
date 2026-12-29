/* Which value tile goes with a verse. Verses are written book.chapter.verse, King James numbering.
   1. READY and MORE: verses matched by hand. READY holds the key verse of each value first; the app offers these to start from.
   2. WORDS: every other verse goes by the words of the King James text, after SKIP has taken out words that mean something else.
   Nothing here touches the code: the tiles read the same whichever value is chosen. */
var MATCH = (function () {
"use strict";
var READY = {
  trinity: "40.28.19 47.13.14 43.14.26 40.3.16", 
  love: "62.4.19 43.3.16 46.13.13 24.31.3", joy: "50.4.4 23.35.1 16.8.10 42.2.10", peace: "43.14.27 50.4.7 23.26.3 1.8.11",
  patience: "42.8.15 59.1.4 45.8.25 19.40.1", kindness: "49.4.32 42.10.34 20.31.26 51.3.12", goodness: "19.34.8 19.23.6 45.12.21 48.6.10",
  faithful: "5.7.9 1.9.16 46.1.9 52.5.24", gentle: "40.11.29 23.42.3 40.5.5 20.15.1", control: "20.16.32 19.141.3 46.9.25 61.1.6",
  grace: "49.2.8 47.12.9 43.1.16 66.21.6", mercy: "25.3.22 25.3.23 42.6.36 19.103.8", forgive: "62.1.9 23.1.18 51.3.13 19.103.12",
  hope: "58.6.19 45.15.13 24.29.11 66.22.16", healing: "66.22.2 19.147.3 23.53.5 28.14.5", light: "43.8.12 20.6.23 40.5.14 43.1.5",
  truth: "43.8.32 54.3.15 49.4.25 64.1.4", word: "55.3.16 43.1.1 6.1.8 23.40.8",
  holy: "60.1.16 19.24.3 23.6.3 58.12.14", justice: "30.5.24 33.6.8 23.1.17 40.5.6", humble: "50.2.3 50.2.8 40.18.4 59.4.10",
  service: "43.13.14 41.10.45 48.5.13 6.24.15", sacrifice: "49.5.2 43.19.2 43.15.13 42.9.23", obey: "43.14.15 19.119.35 9.15.22 40.7.24",
  courage: "6.1.9 19.28.7 23.41.10 55.1.7", wisdom: "59.1.5 20.3.15 20.9.10 20.2.6",
  faith: "58.11.1 20.3.5 41.11.22 46.16.13", prayer: "50.4.6 19.141.2 40.7.7 52.5.17", worship: "19.95.6 66.7.9 43.4.24 19.150.6",
  thanks: "52.5.18 5.26.10 19.100.4 19.107.1", caring: "60.5.7 19.91.4 48.6.2 42.10.34", giving: "42.6.38 47.9.6 44.20.35 20.11.25",
  unity: "19.133.1 51.2.2 49.4.3 43.17.21", mission: "44.1.8 40.4.19 23.52.7 23.6.8",
  sin: "45.3.23 62.1.8 19.51.3 21.7.20", death: "45.5.12 23.40.7 58.9.27 1.3.19", judgment: "66.20.12 47.5.10 44.17.31 21.12.14",
  atonement: "62.2.2 3.17.11 2.12.13 45.5.11", repentance: "44.3.19 42.15.18 40.4.17 29.2.13", redemption: "60.1.18 19.107.2 48.3.13 49.1.7",
  christmas: "42.2.7 42.2.11 40.1.23 23.7.14", tempted: "40.4.4 40.4.10 58.4.15 41.1.13", transfig: "40.17.2 40.17.5 61.1.17 42.9.29", gethsemane: "40.26.39 42.22.42 58.5.7 41.14.36",
  palms: "43.12.13 40.21.9 42.19.38 38.9.9", supper: "42.22.19 40.26.26 46.11.26 46.10.16",
  ascension: "44.1.9 42.24.51 41.16.19 60.3.22", pentecost: "44.2.3 44.2.4 44.2.17 29.2.28"
};
/* The eight tiles of the great days go by hand only, never by a word: the day's own passages in the Gospels and Acts, the prophecies that the New
   Testament itself ties to it, and 1 Corinthians 10 and 11 for the Supper. In DAYS the day comes first, since the verse tells of it.
   In ALSO another tile keeps the first place (joy, peace, worship, a promise) and the day can be chosen beside it. */
var DAYS = {
  tempted: "40.4.1 40.4.3 40.4.7 40.4.8 40.4.9 40.4.11 41.1.12 42.4.1 42.4.4 42.4.8 42.4.12 42.4.13 42.4.14 58.2.18",
  transfig: "40.17.1 40.17.3 40.17.4 40.17.6 40.17.7 40.17.8 41.9.2 41.9.3 41.9.4 41.9.7 41.9.8 42.9.28 42.9.30 42.9.31 42.9.32 42.9.34 42.9.35 61.1.16 61.1.18",
  gethsemane: "40.26.36 40.26.37 40.26.38 40.26.40 40.26.42 40.26.44 40.26.46 41.14.32 41.14.33 41.14.34 41.14.35 42.22.39 42.22.41 42.22.43 42.22.44 43.18.1 43.18.11 43.12.27 58.5.8",
  christmas: "40.1.18 40.1.20 40.1.22 40.2.1 40.2.2 40.2.5 40.2.6 40.2.9 40.2.10 42.1.26 42.1.27 42.1.28 42.1.31 42.1.32 42.1.35 42.2.4 42.2.5 42.2.6 42.2.8 42.2.9 42.2.12 42.2.13 42.2.15 42.2.16 42.2.17 42.2.18 42.2.19 42.2.20 33.5.2 48.4.4",
  palms: "40.21.2 40.21.3 40.21.4 40.21.7 40.21.8 40.21.10 40.21.11 40.21.15 40.21.16 41.11.2 41.11.3 41.11.7 41.11.8 41.11.9 41.11.10 42.19.30 42.19.31 42.19.34 42.19.35 42.19.36 42.19.37 42.19.39 42.19.40 43.12.12 43.12.14 43.12.15 43.12.16 19.118.25 19.118.26",
  supper: "42.22.20 40.26.27 40.26.28 40.26.29 41.14.22 41.14.23 41.14.24 41.14.25 42.22.14 42.22.15 42.22.16 42.22.17 42.22.18 46.11.23 46.11.24 46.11.25 46.11.27 46.11.28 44.20.7",
  ascension: "44.1.2 44.1.10 44.1.12 42.24.50 42.24.52 19.68.18 49.4.8 49.4.10 49.1.20 19.110.1 44.2.34 44.3.21 44.7.55 44.7.56 58.4.14 58.8.1 58.9.24 43.3.13 43.6.62 43.16.28 43.20.17",
  pentecost: "44.2.1 44.2.2 44.2.5 44.2.6 44.2.11 44.2.16 44.2.18 44.2.33 44.2.39 44.1.4 44.1.5 29.2.29 42.24.49 40.3.11 41.1.8 42.3.16 43.7.39 43.16.7 44.11.15 44.11.16"
};
var ALSO = {
  tempted: "40.4.2 58.4.16", transfig: "43.1.14 47.3.18", gethsemane: "40.26.41 42.22.40 42.22.46",
  christmas: "42.2.10 42.2.14 40.1.21 40.2.11 43.1.14 50.2.7 23.9.6", palms: "40.21.5", supper: "46.10.17 44.2.42",
  ascension: "44.1.11 58.10.12 58.1.3", pentecost: "44.1.8 44.2.38"
};
/* The love of Christ, eternity, and the tiles for a Christian's day and for hard times. By hand only, never by a word, each verse read in its
   chapter. The last eleven are for the life of a church and for Christians who suffer for their faith. Marriage leaves out divorce and the faults of wives and husbands; Child dedication makes no
   promise of how a child will turn out; Baptism has only verses that name it or tell of it, and none is used to say how or at what age.
   Giving: the tithe leaves out the verses that accuse (Malachi 3:8, Amos 4:4), Secret leaves out Proverbs 21:14, a gift to turn away anger, and
   Mary's perfume keeps to Bethany (not Luke 7). No verse is here to promise a return; Malachi 3:10 and Proverbs 19:17 speak for themselves.
   Freedom and blessing: no verse is here to say that faith makes anyone wealthy (1 Timothy 6:9 warns of it); Set free keeps the verses for addiction.
   A disciple: nothing on one person ruling another (not Hebrews 13:17), and no verse that threatens (not Matthew 12:36, Luke 12:47-48).
   The ten commandments: Exodus 20 and Deuteronomy 5, and passages that say the same; no punishment, and nothing that mocks what others worship.
   Miracles and parables: each its own passage and the places in the Bible that tell the same; no other healing or story borrows the tile.
   Christian mission: the verses themselves and a few that say the same; no country, people or organisation is named.
   The feasts of Israel: the places in the law that set them, and New Testament verses that name them; no date and no reading of the times.
   Advent and Christmas: what the prophets said, and Luke 1-2 and Matthew 1-2; no number of the wise men, no verse on Herod.
   The gifts of the Spirit: the verses that name them and those that say how they are used; none that promises healing to everyone who asks (Mark 16:17-18, James 5:15), and no soothsaying.
   For Christians who suffer: no verse that lays blame on a people or asks for revenge, and none that promises a return for a gift (2 Corinthians 9:6 and
   9:8, Proverbs 19:17).
   In LIFE the tile comes first; in LATE another tile keeps the first place and this one can be chosen beside it. */
var LIFE = {
  christ: "49.3.19 45.8.35 48.2.20 47.5.14 49.3.18 49.3.17 66.1.5 43.13.1",
  eternity: "19.90.2 43.17.3 66.22.13 66.1.8 58.13.8 19.90.4 21.3.11 21.3.14 19.102.12 19.102.27 19.93.2 23.57.15 54.1.17 61.3.8 19.103.17 23.40.28 19.145.13 25.5.19 43.8.58 43.6.68 62.2.17",
  encourage: "52.5.11 58.12.12 58.3.13 58.10.25 23.35.3 9.23.16 44.14.22 44.15.32 44.11.23 45.1.12 45.15.2 49.4.29 23.50.4 18.4.4 20.12.25 14.32.8",
  bold: "44.4.31 20.28.1 49.6.19 49.6.20 44.4.29 44.4.13 58.10.19 49.3.12 50.1.20 50.1.14 44.9.27 44.13.46 44.14.3 44.18.26 44.19.8 44.28.31 52.2.2 24.23.29",
  journey: "2.33.14 2.13.21 19.139.9 19.139.10 1.28.15 1.28.20 1.24.56 1.46.4 2.23.20 4.10.33 5.1.31 5.1.33 5.2.7 15.8.31 19.107.7 19.107.30 23.52.12 45.15.24 64.1.6",
  meal: "54.4.4 46.10.31 19.145.15 43.6.11 54.4.5 42.24.30 44.27.35 45.14.6 5.8.10 19.104.14 19.104.15 19.104.28 19.136.25",
  fasting: "40.6.17 40.6.18 29.2.12 44.13.3 40.6.16 44.14.23 15.8.21 15.8.23 16.1.4 27.9.3 14.20.3 17.4.16 19.35.13 29.1.14 32.3.5 40.4.2 40.9.15 40.17.21 42.2.37",
  gospel: "47.4.7 47.4.5 41.5.19 42.8.39 43.1.45 43.4.29 43.4.39 44.4.20 44.5.42 44.8.35 46.1.17 46.2.2 46.9.23 52.2.4 52.2.8 57.1.6 40.10.32",
  born: "43.3.3 43.3.5 47.5.17 60.1.23 43.1.13 43.3.6 43.3.7 43.3.8 48.6.15 49.4.24 51.3.10 59.1.18 60.1.3 62.5.1",
  setfree: "43.8.36 45.6.14 45.6.18 45.6.22 45.8.2 19.124.7 19.118.5 19.119.45 19.142.7 19.18.19",
  pure: "40.5.8 19.51.10 20.22.11 19.73.1 54.1.5 54.4.12 55.2.22 60.1.22 62.3.3",
  near: "19.34.18 43.11.35 43.11.33 42.7.13 19.56.8 25.3.32 44.8.2 45.12.15",
  marriage: "1.2.24 43.2.2 40.19.5 49.5.31 43.2.1 41.10.8 49.5.28 49.5.32 49.5.33 1.24.67 22.2.16 28.2.19 66.19.7 66.19.9",
  dedicate: "9.1.27 9.1.28 41.10.14 42.18.16 9.2.19 9.2.18 9.2.26 40.19.14 40.19.15 40.18.5 42.2.22 42.2.27 42.2.28 42.2.40 5.6.7 49.6.4 55.3.15",
  baptism: "45.6.4 40.3.13 48.3.27 49.4.5 45.6.3 41.1.9 42.3.21 43.1.33 44.2.41 44.8.12 44.8.36 44.8.38 44.9.18 44.10.47 44.10.48 44.16.15 44.16.33 44.18.8 44.19.5 51.2.12",
  fellowship: "44.2.42 44.2.46 45.15.7 46.1.9 50.1.5 50.2.1 60.4.9 64.1.5 39.3.16 19.119.63 20.17.17",
  together: "19.122.1 40.18.20 60.2.5 19.122.4 19.22.22 19.22.25 19.26.8 19.26.12 19.27.4 19.34.3 19.35.18 19.65.4 19.68.26 19.84.4 19.107.32 19.111.1 23.2.3 33.4.2 38.8.21 16.8.6 44.11.26 44.13.44 46.14.26 49.2.22 54.3.15 58.2.12",
  remember: "58.13.3 51.4.18 55.1.8 58.10.34 58.10.33 58.10.32 55.1.16 60.5.9 19.69.33 50.1.7",
  intercede: "44.12.5 47.1.11 19.79.11 50.1.19 57.1.22 44.12.12 53.3.1 58.13.18 19.102.20",
  firm: "47.4.9 40.5.10 60.4.16 60.5.10 40.5.11 40.5.12 50.1.29 60.4.12 60.4.13 60.4.14 60.3.14 60.1.7 44.5.41 43.15.20 55.3.12 55.2.9 55.4.17 55.4.18 53.1.4 50.1.12 66.7.14",
  enemies: "40.5.44 40.5.45 45.12.14 42.6.28 42.6.27 42.6.35 44.7.60 46.4.12 60.3.9 60.2.23 20.25.21",
  relief: "44.11.29 45.15.26 47.8.4 47.9.12 44.11.30 47.8.3 47.8.14 45.15.25 48.2.10 50.4.14 50.4.16",
  gather: "46.16.1 46.16.2 47.8.21 14.24.10 46.16.3 47.8.19 47.8.20 47.8.11 47.9.5 44.4.35 2.35.21 2.36.5",
  cheer: "47.9.7 2.35.29 47.8.12 13.29.17 2.35.22 13.29.14",
  tithe: "39.3.10 3.27.30 1.28.22 5.14.22 14.31.5 14.31.6 14.31.12 16.10.38 16.13.12 1.14.20 16.12.44",
  mites: "41.12.43 41.12.44 41.12.42 42.21.3 42.21.2 42.21.4",
  secret: "40.6.3 40.6.4 40.6.1 40.6.2",
  pity: "20.19.17 5.15.11 20.31.20 20.22.9 5.15.8 3.23.22 3.19.10 5.24.19 44.9.36 44.10.2 44.10.4 44.10.31 42.14.13 19.112.9 47.9.9",
  cost: "10.24.24 47.8.2 13.21.24 44.4.37",
  perfume: "43.12.3 41.14.8 41.14.9 41.14.3 43.12.7 43.11.2 41.14.6 40.26.7 40.26.10 40.26.12 40.26.13",
  yourself: "45.12.1 47.8.5 45.14.8 45.6.13 14.17.16 14.30.8",
  free: "48.5.1 47.3.17 48.5.13 48.4.7 48.4.31 45.8.21 60.2.16 45.8.15",
  bonds: "19.107.14 19.116.16 44.16.26 19.107.16 19.146.7 24.30.8 34.1.13 26.34.27 3.26.13 44.12.7",
  spiritual: "49.1.3 43.1.16 61.1.3 45.15.29 48.3.14 48.3.9",
  rich: "47.8.9 49.3.8 47.6.10 59.2.5 46.1.5 45.10.12 51.2.3",
  supplied: "50.4.19 40.6.32 19.34.10 42.12.30 40.6.8 42.22.35 2.16.18 5.2.7 16.9.21",
  teach: "20.9.9 19.25.4 20.25.12 19.25.5 19.25.9 19.86.11 19.143.10 19.27.11 19.119.66 20.1.5 20.1.8 20.4.13 20.8.33 20.15.31 23.50.4 23.50.5 42.10.39 44.17.11 59.1.21",
  account: "20.27.17 59.5.16 48.6.1 20.27.6 20.27.5 20.27.9 40.18.15 45.15.14 49.5.21",
  answer: "45.14.12 58.4.13 19.139.23 19.139.24 45.14.11 24.17.10 20.24.12 46.4.5",
  nogods: "2.20.3 5.5.7 40.4.10 46.8.6 23.45.22 5.6.4 23.45.5 5.6.13",
  noidol: "2.20.4 2.20.5 62.5.21 44.17.29 5.5.8 5.5.9 52.1.9 23.40.18 3.26.1",
  holyname: "2.20.7 3.22.32 19.111.9 2.28.36 5.5.11 3.19.12 19.99.3",
  keepday: "2.20.8 2.20.9 2.20.10 2.20.11 41.2.27 23.58.13 5.5.12 5.5.13 5.5.14 5.5.15 2.31.16 2.31.17 2.23.12",
  parents: "2.20.12 49.6.2 20.23.22 5.5.16 49.6.1 51.3.20 20.6.20 3.19.3 20.23.25 42.2.51",
  nokill: "2.20.13 40.5.21 3.19.17 40.5.24 5.5.17 59.1.20 45.13.9",
  noadult: "2.20.14 58.13.4 39.2.15 40.5.27 5.5.18 40.5.28 39.2.14 20.6.32",
  nosteal: "2.20.15 49.4.28 3.19.11 20.11.1 5.5.19 3.19.13 3.19.35 56.2.10",
  nolie: "2.20.16 49.4.25 20.25.18 51.3.9 5.5.20 2.23.1 20.14.5 20.12.17 20.14.25",
  nocovet: "2.20.17 42.12.15 45.7.7 58.13.5 5.5.21 21.4.6 20.14.30",
  seadry: "2.14.21 2.14.22 2.14.29 2.14.16 19.78.13 58.11.29 19.106.9 16.9.11 19.66.6",
  manna: "2.16.15 2.16.4 2.16.14 2.16.31 2.16.35 2.16.32 19.78.24 43.6.31 5.8.3 5.8.16 6.5.12 16.9.20",
  oilstay: "11.17.16 11.17.14 11.17.15 11.17.13",
  cana: "43.2.9 43.2.11 43.2.7 43.2.10 43.2.6 43.2.8 43.4.46",
  loaves: "40.14.19 40.14.20 42.9.17 43.6.9 41.6.41 41.6.42 41.6.43 42.9.16 43.6.12 43.6.13 40.15.36 41.8.6",
  calm: "41.4.39 40.8.26 42.8.24 40.8.27 41.4.41 42.8.25 40.8.24 41.4.38",
  sight: "43.9.7 43.9.25 43.9.11 43.9.15 43.9.10 43.9.30",
  lazarus: "43.11.43 43.11.44 43.11.41 43.11.40 43.11.23 43.12.17 43.12.9 43.11.45",
  sower: "40.13.23 41.4.20 42.8.15 40.13.8 40.13.3 41.4.3 41.4.8 41.4.14 42.8.5 42.8.8 42.8.11",
  samaritan: "42.10.33 42.10.34 42.10.37 42.10.36 42.10.35",
  lostsheep: "42.15.4 42.15.5 42.15.6 42.15.7 40.18.12 40.18.13 40.18.14",
  prodigal: "42.15.20 42.15.24 42.15.22 42.15.32 42.15.23 42.15.17",
  mustard: "40.13.31 40.13.32 41.4.31 41.4.32 42.13.19 41.4.30 42.13.18",
  onepearl: "40.13.45 40.13.46",
  lamps: "40.25.1 40.25.4 40.25.13 40.25.10 40.25.6 40.25.7 40.25.2 40.25.3 40.25.8",
  talents: "40.25.21 40.25.23 40.25.14 40.25.15 40.25.16 40.25.17 40.25.20 40.25.22",
  commission: "40.28.19 40.28.20 40.28.18",
  sendme: "23.6.8 9.3.4 9.3.10 24.1.7",
  reapers: "40.9.38 40.9.37 42.10.2 43.4.35 43.4.36",
  setapart: "44.13.2 44.13.4 44.14.26 45.1.1",
  comeover: "44.16.9 44.16.10",
  goodfeet: "45.10.15 23.52.7 34.1.15",
  helpers: "64.1.8 64.1.7 46.3.9 50.4.3 47.8.23 45.16.3 40.10.40",
  everynation: "66.7.9 66.7.10 19.22.27 19.67.3 19.86.9 66.15.4 19.117.1",
  passover: "3.23.5 2.12.5 2.12.11 2.12.14 2.12.27 5.16.1 4.9.2",
  unleavened: "3.23.6 2.12.17 2.12.39 2.13.7 46.5.8 5.16.3",
  firstfruits: "3.23.10 3.23.11 46.15.23 2.23.19",
  weeks: "3.23.16 3.23.17 3.23.15 5.16.10 2.34.22",
  trumpets: "3.23.24 4.29.1 4.10.10 4.10.2",
  atoneday: "3.23.27 3.23.28 3.16.34 3.16.30 58.9.7",
  booths: "3.23.34 3.23.40 3.23.42 3.23.43 5.16.13 16.8.15 16.8.17 43.7.2",
  hopeweek: "23.9.2 45.15.12 45.15.13 19.130.5",
  peaceweek: "23.9.6 42.1.79 42.2.14 23.9.7",
  joyweek: "42.2.10 42.1.14 23.35.10 50.4.4",
  loveweek: "62.4.9 62.4.10 43.3.17 45.5.8",
  marysyes: "42.1.38 42.1.45 42.1.30 42.1.35",
  immanuel: "40.1.23 23.7.14 23.8.10 43.1.14",
  shepherds: "42.2.8 42.2.13 42.2.15 42.2.20 42.2.9 42.2.16 42.2.17 42.2.18",
  magi: "40.2.2 40.2.10 40.2.1 40.2.9",
  wiseword: "46.2.13 46.12.8 42.21.15 46.2.7",
  knowword: "46.2.12 46.12.8 46.1.5 20.20.15",
  giftfaith: "46.12.9 46.13.2 44.6.5 44.11.24",
  giftheal: "59.5.14 46.12.9 44.3.6 46.12.28",
  mighty: "58.2.4 46.12.10 44.19.11 48.3.5 46.12.29",
  prophecy: "46.14.3 46.12.10 46.14.4 46.14.29 61.1.21 52.5.20 44.11.28",
  discern: "62.4.1 46.12.10 52.5.21 58.5.14 62.4.2",
  tongues: "46.14.2 46.12.10 46.14.10 46.14.39 46.14.28 44.10.46 44.19.6",
  interpret: "46.14.13 46.12.10 46.14.27 46.14.5 46.14.26"
};
var LATE = {
  christ: "43.15.13 43.15.9 43.13.34 43.10.11 45.5.8 45.8.37 45.8.39 49.5.2 62.3.16 54.1.14 62.4.9 62.4.10",
  eternity: "43.10.28 47.4.18 5.33.27 23.9.6 23.26.4 33.5.2 2.3.14 42.1.33 61.1.11 19.41.13 19.48.14",
  encourage: "58.10.24 52.5.14 45.14.19 45.15.4 45.15.5 47.1.4 53.2.17 20.27.17 21.4.10 9.30.6 48.6.9",
  bold: "58.4.16 55.1.7 45.1.16 58.13.6 19.138.3 47.3.12 54.3.13 62.4.17",
  journey: "19.121.8 19.121.3 5.31.8 6.1.9 1.24.27",
  meal: "40.6.11 44.2.46 29.2.26 46.10.30 40.14.19 41.6.41 42.9.16 40.15.36 41.8.6",
  fasting: "29.2.13 23.58.6 40.4.4 44.13.2",
  gospel: "41.16.15 40.28.19 44.1.8 45.1.16 45.10.14 45.10.15 46.9.16 60.3.15 62.1.3 20.11.30 23.52.7 19.96.2 19.107.2 44.20.24",
  born: "43.1.12 56.3.5 45.6.4 49.2.5 51.2.13 26.36.26",
  setfree: "43.8.32 23.61.1 42.4.18 46.10.13 48.5.1 48.5.13 45.7.25 19.40.2 19.107.14 47.3.17 19.116.16 19.146.7",
  pure: "19.24.4 19.119.9 50.4.8 59.4.8 59.3.17 47.7.1 54.5.22 46.6.19 46.6.20 20.4.23 45.13.14 52.4.3 52.4.7",
  near: "19.147.3 40.5.4 43.16.20 43.16.22 23.53.4 19.31.9 19.73.26 52.4.13 47.1.3",
  marriage: "21.4.9 21.4.12 49.5.25 51.3.14 46.13.4 46.13.7 46.13.8 46.13.13 22.2.4 22.8.7 23.62.5 23.61.10 66.21.2 6.24.15 43.2.11",
  dedicate: "41.10.16 40.18.10 42.2.52 55.1.5 5.6.6 19.78.4 19.139.13 19.139.14 19.22.10 19.71.6 23.40.11",
  baptism: "40.28.19 40.3.16 41.1.10 40.3.6 40.3.11 40.3.15 41.1.4 41.1.8 42.3.16 44.2.38 44.22.16 46.12.13",
  fellowship: "19.133.1 62.1.7 62.1.3 44.2.44 58.10.24 58.10.25 58.13.1 45.12.5 45.12.10 45.12.13 48.6.2 48.6.10 49.4.3 46.12.26 43.13.35 52.5.11 20.27.17 57.1.7 60.4.8",
  together: "19.84.1 19.84.2 19.84.10 19.95.6 19.100.4 19.149.1 45.15.6 49.2.21 49.5.19 14.5.13 15.3.11 44.20.7 23.56.7 58.10.25 66.7.9",
  remember: "46.12.26 45.12.15 40.25.36",
  intercede: "49.6.18 51.4.3 44.4.29 45.15.30",
  firm: "47.4.8 45.8.35 45.8.37 45.12.12 43.16.33 66.2.10 47.12.10 45.8.18 44.16.25",
  enemies: "42.23.34 45.12.21",
  relief: "48.6.10 62.3.17 62.3.18 47.8.2 47.9.7 58.13.16 40.25.35 40.25.40 50.4.18 44.20.35 20.3.27",
  gather: "2.35.5 13.29.9",
  cheer: "2.35.5 2.35.21 13.29.9 47.8.3", tithe: "20.3.9 5.26.10", secret: "45.12.8", pity: "42.12.33 20.14.21 20.14.31 23.58.7 59.1.27 42.19.8 62.3.17 48.2.10",
  cost: "47.8.3 41.12.44 58.13.16 42.19.8", yourself: "46.6.20 46.6.19 23.6.8 14.29.31", free: "45.8.2 45.6.18 45.6.22 43.8.36", spiritual: "45.8.32 49.2.6 61.1.4 19.103.2", rich: "51.1.27 49.1.18 49.2.7 66.2.9 54.6.18", supplied: "40.6.33 11.17.16",
  teach: "40.11.29 19.32.8 20.19.20", account: "21.4.9 21.4.10 48.6.2 58.3.13 58.10.24 51.3.16 52.5.11", answer: "47.5.10 21.12.14", giving: "47.9.7", sacrifice: "45.12.1", manna: "43.6.32 2.16.16", oilstay: "42.4.26", calm: "19.107.29 19.65.7 19.89.9", sight: "43.9.3 43.9.5", prodigal: "42.15.18 42.15.21", lamps: "42.12.35", talents: "42.19.13 42.19.17", setapart: "44.13.3", goodfeet: "49.6.15", helpers: "64.1.6 64.1.5", passover: "46.5.7", firstfruits: "46.15.20 5.26.2", weeks: "44.2.1", atoneday: "58.9.12", booths: "43.7.37 38.14.16", shepherds: "42.2.14 42.2.10 42.2.11 42.2.12", magi: "40.2.11"
};
/* A verse for this moment: the groups of the card, each thing with its tile and its verses. A verse opens with that tile where the tile
   fits it, and with its own tile otherwise. The verses for a family in mourning open in the colours of mourning (src/quiet.js) */
var MOMENTS = [
  ["lead", { christ: ["v-christ", "49.3.19 45.8.35 48.2.20"], eternity: ["v-eternity", "19.90.2 43.17.3 58.13.8"] }],
  ["praise", { praise: ["v-worship", "19.150.1 19.150.6 19.95.6 43.4.24"], sabbath: ["d-sabbath", "2.20.8 41.2.27 58.4.9"], sing: ["d-harp", "19.33.2 51.3.16"], dance: ["d-dance", "19.149.3 19.30.11 10.6.14"],
    shofar: ["d-shofar", "19.150.3 3.25.9 19.98.6"], trumpet: ["d-trumpet", "46.15.52"], timbrel: ["d-timbrel", "19.150.4 19.81.2 2.15.20"], cymbal: ["d-cymbal", "19.150.5 13.16.5 15.3.10"], strings: ["d-strings", "19.150.4 19.33.2 23.38.20"] }],
  ["day", { pray: ["v-prayer", "50.4.6 40.7.7 52.5.17"], encourage: ["v-encourage", "52.5.11 58.12.12 58.10.24"], bold: ["v-bold", "44.4.31 20.28.1 49.6.19"], meal: ["v-meal", "54.4.4 46.10.31 19.145.15"],
    supper: ["v-supper", "42.22.19 40.26.26 46.11.26"], fasting: ["v-fasting", "40.6.17 40.6.18 29.2.12 44.13.3"], keep: ["q-keep", "19.121.7 19.121.8 19.91.4"], journey: ["v-journey", "2.33.14 2.13.21 19.139.9 19.139.10"],
    gospel: ["v-gospel", "47.4.7 47.4.5 41.5.19 41.16.15"], born: ["v-born", "43.3.3 43.3.5 47.5.17 60.1.23"], pure: ["v-pure", "40.5.8 19.51.10 50.4.8"] }],
  ["church", { marriage: ["v-marriage", "1.2.24 21.4.12 51.3.14 43.2.2"], dedicate: ["v-dedicate", "9.1.27 9.1.28 41.10.14"], baptism: ["v-baptism", "40.28.19 45.6.4 48.3.27 40.3.16"],
    fellowship: ["v-fellowship", "44.2.42 19.133.1 45.15.7"], together: ["v-together", "19.122.1 40.18.20 60.2.5"] }],
  ["disciple", { obey: ["v-obey", "43.14.15 59.1.22"], teach: ["v-teach", "20.9.9 19.25.4 20.25.12"], account: ["v-account", "20.27.17 59.5.16 21.4.10"], answer: ["v-answer", "45.14.12 58.4.13"] }],
  ["mission", { mission: ["v-mission", "44.1.8 41.16.15"], commission: ["v-commission", "40.28.19 40.28.20 40.28.18"], sendme: ["v-sendme", "23.6.8"], reapers: ["v-reapers", "40.9.38 40.9.37"], setapart: ["v-setapart", "44.13.2 44.13.3"], comeover: ["v-comeover", "44.16.9"], goodfeet: ["v-goodfeet", "45.10.15 23.52.7"], helpers: ["v-helpers", "64.1.8 64.1.7"], everynation: ["v-everynation", "66.7.9"] }],
  ["suffer", { remember: ["v-remember", "58.13.3 46.12.26 51.4.18"], intercede: ["v-intercede", "44.12.5 47.1.11 19.79.11"], firm: ["v-firm", "47.4.8 47.4.9 40.5.10 60.4.16"], enemies: ["v-enemies", "40.5.44 40.5.45 45.12.14"],
    relief: ["v-relief", "44.11.29 47.8.4 48.6.10"], gather: ["v-gather", "46.16.1 46.16.2 47.8.21"], never: ["q-never", "45.8.38 45.8.39"] }],
  ["give", { cheer: ["v-cheer", "47.9.7 2.35.29 47.8.12"], tithe: ["v-tithe", "39.3.10 3.27.30 1.28.22"], mites: ["v-mites", "41.12.43 41.12.44"], secret: ["v-secret", "40.6.3 40.6.4"], pity: ["v-pity", "20.19.17 5.15.11 20.31.20"],
    cost: ["v-cost", "10.24.24 47.8.2 47.8.3"], perfume: ["v-perfume", "43.12.3 41.14.8 41.14.9"], yourself: ["v-yourself", "45.12.1 47.8.5 45.14.8"] }],
  ["free", { free: ["v-free", "48.5.1 47.3.17 48.5.13"], bonds: ["v-bonds", "19.107.14 19.116.16 44.16.26"], spiritual: ["v-spiritual", "49.1.3 43.1.16 61.1.3"], rich: ["v-rich", "47.8.9 49.3.8 47.6.10"], supplied: ["v-supplied", "50.4.19 40.6.32 19.34.10"] }],
  ["hard", { loss: ["v-near", "19.34.18 19.147.3 43.11.35"], lonely: ["q-withthee", "58.13.5 23.41.10"], setfree: ["v-setfree", "43.8.36 48.5.1 46.10.13"], worry: ["v-peace", "50.4.7 43.14.27 60.5.7 23.26.3"],
    fear: ["v-courage", "19.23.4 55.1.7 6.1.9"], sick: ["v-healing", "19.41.3 24.17.14"], guilt: ["v-forgive", "62.1.9 23.1.18 19.103.12"] }],
  ["mourn", { grief: ["v-near", "19.34.18 40.5.4 43.11.35"], comfort: ["q-comfort", "47.1.3 47.1.4"], valley: ["d-shepherd", "19.23.4"], untroubled: ["v-peace", "43.14.27 43.14.1"], risen: ["q-risen", "43.11.25"],
    notears: ["q-notears", "66.21.4"], never: ["q-never", "45.8.38 45.8.39"], christ: ["v-christ", "45.8.35"], eternity: ["v-eternity", "19.90.2"] }]
];
/* The great days, in the order of the Gospel: the tile, then the verses to open. Four stand on tiles that were there before.
   Twelve days, three to a row: his birth and calling, the way to Jerusalem, the cross, the risen Lord */
var GREAT = { christmas: ["v-christmas", "42.2.7 42.2.11 23.7.14"], baptism: ["v-trinity", "40.3.16 41.1.10 42.3.22"], tempted: ["v-tempted", "40.4.4 40.4.10 58.4.15"],
  transfig: ["v-transfig", "40.17.2 40.17.5 61.1.17"], palms: ["v-palms", "43.12.13 40.21.9 38.9.9"], supper: ["v-supper", "42.22.19 40.26.26 46.11.26"],
  gethsemane: ["v-gethsemane", "40.26.39 42.22.42 58.5.7"], friday: ["v-sacrifice", "43.19.18 43.19.30 23.53.6"], easter: ["d-tomb", "40.28.6 42.24.6 46.15.20"], ascension: ["v-ascension", "44.1.9 42.24.51 41.16.19"], pentecost: ["v-pentecost", "44.2.3 44.2.4 29.2.28"], again: ["q-again", "44.1.11 43.14.3 66.22.20"] };
/* Sin, Death and Judgment never stand alone, and neither does Accountable to God: each names a verse of hope beside it */
var HOPE = { sin: [45, 6, 23], death: [46, 15, 57], judgment: [43, 5, 24], answer: [62, 2, 1] };
["nogods", "noidol", "holyname", "nokill", "noadult", "nosteal", "nolie", "nocovet"].forEach(function (k) { HOPE[k] = [62, 1, 9]; });     /* what the law forbids, and the forgiveness that follows a confession */
var MORE = {
  sin: "43.8.7 43.16.9 45.2.12 45.7.7 45.7.9 45.7.14 45.4.15 49.2.1 48.3.19 59.2.11 58.12.4 58.11.25 20.20.9 19.130.3 19.66.18 20.21.4 20.24.9 19.19.13 24.2.22 24.5.25 24.17.1 45.5.19 24.17.9 23.59.2 21.7.29 62.1.10", death: "19.90.10 19.103.15 60.1.24 21.12.7 46.15.26", repentance: "40.3.6 41.1.5 59.5.20 44.3.26 55.2.19 42.15.7 42.15.10 42.13.3 41.1.15 20.28.13 26.18.30 47.7.10", redemption: "45.6.7 45.6.11 62.3.8 45.8.2 45.6.18 45.6.22 43.8.36 19.107.14 2.6.6 41.10.45 40.20.28", atonement: "58.1.3 58.10.12 58.10.3 58.5.1 58.9.28 45.8.3 45.11.27 2.12.7 2.12.23 60.3.18 60.2.24 58.9.22 43.1.29", judgment: "60.4.18 40.13.41 61.2.4 58.2.2 45.2.16 45.14.10 45.14.12 40.12.36 65.1.14 66.20.13 66.20.15 66.20.14",
  trinity: "41.1.10 42.3.22 43.15.26 45.15.30 48.4.6 49.2.18 60.1.2",
  love: "43.13.34 43.13.35 43.15.9 43.15.12 45.5.5 45.8.35 45.8.38 45.8.39 46.13.1 46.13.2 46.13.8 46.16.14 48.2.20 49.3.17 49.3.18 51.3.14 5.6.5 40.22.37 40.22.39 41.12.30 41.12.31 42.10.27 62.3.1 62.4.7 62.4.8 62.4.9 62.4.10 62.4.11 62.4.16 62.4.18 60.4.8 36.3.17 22.8.7 22.2.4 19.63.3 8.1.16 48.5.22",
  joy: "19.16.11 19.30.5 19.51.12 19.118.24 19.126.5 20.17.22 23.55.12 23.61.10 35.3.18 42.15.7 42.15.10 43.15.11 43.16.22 43.16.24 45.12.12 58.12.2 59.1.2 60.1.8",
  peace: "4.6.26 19.4.8 19.29.11 19.46.10 19.122.6 23.9.6 23.32.17 23.48.18 40.5.9 40.11.28 41.4.39 42.2.14 43.16.33 43.20.21 45.5.1 45.12.18 45.14.19 49.2.14 51.3.15 53.3.16",
  patience: "19.27.14 19.37.7 23.40.31 41.4.28 45.5.3 45.5.4 48.6.9 58.6.12 58.10.36 58.12.1 59.1.3 59.1.12 59.5.7 59.5.8 59.5.11 61.3.9 66.3.10 21.3.1",
  kindness: "40.10.42 8.2.8 10.9.7 20.19.22 44.28.2 45.12.10 46.13.4 56.3.4",
  goodness: "1.1.31 19.27.13 19.107.9 19.145.9 34.1.7 40.7.12 44.10.38 45.8.28 49.2.10 58.13.16 59.1.17",
  faithful: "1.9.13 4.23.19 19.36.5 19.89.1 19.117.2 42.16.10 40.25.21 40.25.23 46.4.2 46.10.13 47.1.20 50.1.6 53.3.3 55.2.13 58.10.23 66.2.10 6.21.45 6.23.14",
  gentle: "23.40.11 23.42.3 40.12.20 47.10.1 48.6.1 52.2.7 55.2.24 56.3.2 60.3.4 59.3.17 10.22.36",
  control: "59.3.2 20.4.23 20.13.3 20.21.23 20.25.28 40.26.41 45.6.12 45.13.14 46.6.19 46.9.27 46.10.31 48.5.16 48.5.23 56.2.12 59.1.19 59.1.26 60.5.8 19.141.3 19.39.1 27.1.8 49.4.26",
  grace: "45.5.16 43.1.14 44.4.12 44.15.11 45.3.24 45.5.8 45.5.20 45.6.14 45.6.23 45.8.1 45.10.9 45.10.13 45.11.6 46.15.10 47.5.17 47.5.21 47.8.9 49.1.7 49.2.9 56.2.11 58.4.16 23.55.1 23.12.3 66.22.17 66.22.21 40.1.21 42.19.10 49.2.5 56.3.6",
  mercy: "19.103.10 2.34.6 19.51.1 19.86.5 19.136.1 23.30.18 23.54.10 28.6.6 32.4.2 33.7.18 40.5.7 40.9.13 42.1.50 42.18.13 45.9.16 45.12.8 60.1.3 65.1.21 59.2.13 49.2.4 56.3.5",
  forgive: "38.13.1 23.6.7 19.65.3 44.22.16 58.10.17 45.4.8 19.32.2 19.51.2 19.51.9 19.39.8 10.12.13 43.20.23 62.2.1 1.50.20 19.32.1 19.32.5 19.51.7 19.51.10 19.130.4 20.28.13 23.43.25 23.55.7 24.31.34 33.7.19 40.6.12 40.6.14 40.18.22 41.11.25 42.15.20 42.23.34 43.8.11 44.2.38 44.3.19 51.1.14 59.5.16",
  hope: "18.19.25 19.42.5 19.62.5 19.71.5 19.130.5 25.3.24 40.28.6 41.16.6 42.24.6 43.11.25 43.14.1 43.14.2 43.14.3 45.5.2 45.8.18 45.15.4 46.2.9 46.15.20 46.15.55 46.15.57 47.4.17 47.4.18 50.1.21 51.1.27 52.4.14 56.2.13 60.1.4 66.21.4 66.22.20",
  healing: "2.15.26 19.30.2 19.34.18 19.41.3 19.103.3 20.4.22 20.16.24 23.61.1 24.17.14 24.30.17 39.4.2 40.4.23 41.5.34 44.3.6 60.2.24 59.5.15",
  light: "1.1.3 4.6.25 19.18.28 19.27.1 19.36.9 20.4.18 23.9.2 23.60.1 40.5.16 43.1.4 43.12.46 47.4.6 49.5.8 60.2.9 62.1.5 62.1.7 66.21.23 50.2.15",
  truth: "43.14.6 19.15.2 19.25.5 19.51.6 19.119.160 20.12.22 20.23.23 20.3.3 2.20.16 38.8.16 43.1.17 43.16.13 43.17.17 43.18.37 49.4.15 49.6.14 50.4.8 51.3.9 55.2.15 62.3.18",
  word: "1.1.1 5.6.6 5.8.3 19.1.2 19.19.7 19.33.4 19.119.9 19.119.11 19.119.18 19.119.89 19.119.105 19.119.130 23.55.11 40.4.4 40.24.35 43.20.31 44.17.11 45.10.17 45.15.4 58.4.12 59.1.21 60.1.23 60.1.25 60.2.2 66.1.3",
  holy: "2.3.5 2.15.11 2.20.8 3.19.2 3.20.26 9.2.2 14.7.16 19.24.4 19.29.2 19.119.9 40.5.8 40.6.9 46.3.16 47.7.1 49.1.4 52.4.7 52.5.23 60.1.15 60.2.9 66.4.8",
  justice: "1.18.25 5.10.18 5.16.20 5.32.4 19.82.3 19.89.14 19.106.3 20.21.3 20.31.8 20.31.9 23.11.4 23.42.1 23.58.6 23.61.8 24.22.3 24.9.24 38.7.9 40.6.33 42.4.18 42.18.7 43.7.24 45.12.19 45.14.17",
  humble: "4.12.3 14.7.14 19.25.9 19.131.1 19.138.6 20.3.7 20.11.2 20.15.33 20.16.18 20.22.4 20.27.2 23.57.15 23.66.2 38.9.9 40.5.3 40.20.27 40.21.5 40.23.12 42.14.11 42.18.14 43.3.30 45.12.3 45.12.16 47.12.10 50.2.7 59.4.6 60.5.5 60.5.6",
  service: "5.10.12 9.12.24 19.100.2 27.3.17 40.4.10 40.6.24 40.20.26 40.20.28 40.25.40 41.9.35 42.22.26 42.22.27 43.12.26 43.13.5 45.12.7 45.12.11 46.15.58 51.3.23 51.3.24 60.4.10 58.6.10",
  sacrifice: "23.53.8 1.22.8 23.53.3 23.53.4 23.53.6 23.53.7 40.16.24 40.16.25 40.20.28 40.26.28 40.27.35 40.27.46 41.8.34 41.8.35 42.9.23 42.22.19 42.22.20 42.22.42 42.23.33 42.23.46 43.1.29 43.10.11 43.12.24 43.19.17 43.19.18 43.19.30 45.6.6 46.1.18 46.5.7 46.6.20 46.11.26 47.5.15 48.1.4 48.6.14 49.5.25 50.3.8 50.3.10 56.2.14 58.9.22 58.9.28 58.13.12 60.1.19 60.3.18 62.1.7 62.3.16 66.5.9 66.5.12",
  obey: "1.6.22 1.12.1 1.12.4 1.22.2 2.19.5 2.24.7 5.5.33 5.11.1 6.1.7 19.40.8 19.119.33 19.119.60 21.12.13 32.3.3 40.6.10 40.12.50 40.21.31 40.26.39 40.28.20 41.14.36 42.1.38 42.5.5 42.6.46 42.11.28 43.2.5 43.14.21 43.14.23 43.15.10 43.15.14 44.5.29 49.6.1 51.3.20 58.5.8 58.13.17 59.1.22 62.2.3 62.5.3 63.1.6",
  courage: "9.17.40 1.15.1 2.14.13 5.31.6 5.31.8 9.17.45 9.17.47 13.28.20 14.20.15 16.4.14 17.4.14 19.3.6 19.18.2 19.23.4 19.28.7 19.31.24 19.46.1 19.46.2 19.56.3 19.112.7 19.118.6 19.121.1 19.121.2 19.138.3 20.18.10 20.28.1 20.29.25 23.12.2 23.35.4 23.43.1 23.43.2 27.3.18 40.10.28 40.14.27 41.4.40 42.1.37 44.4.13 44.4.29 44.18.9 45.8.31 45.8.37 47.4.8 49.6.10 49.6.11 50.4.13 55.4.7 58.13.6",
  wisdom: "11.3.9 18.28.28 19.90.12 19.111.10 19.119.99 20.1.7 20.3.6 20.3.13 20.4.7 20.6.6 20.8.11 20.11.30 20.16.9 20.16.16 20.19.20 20.22.6 20.27.17 21.7.12 21.12.1 23.55.8 23.55.9 27.12.3 40.7.25 40.10.16 42.2.40 42.2.52 45.11.33 45.12.2 46.1.25 46.1.30 51.3.16 51.2.3 49.5.15 59.3.13",
  faith: "1.15.6 19.37.5 19.56.4 19.62.8 23.12.2 23.26.4 24.17.7 35.2.4 40.14.31 40.17.20 41.9.23 41.9.24 42.1.45 42.17.6 43.1.12 43.6.35 43.11.26 43.20.29 44.16.31 45.1.16 45.1.17 45.10.10 45.10.11 47.5.7 48.3.26 49.6.16 55.4.7 58.11.3 58.11.6 58.12.2 59.2.17 59.2.26 62.5.4 62.5.5",
  prayer: "27.6.10 9.1.27 13.4.10 13.16.11 14.7.14 19.5.3 19.17.6 19.34.4 19.55.17 19.55.22 19.66.19 19.91.15 19.119.58 19.141.2 19.143.1 19.145.18 23.55.6 23.65.24 24.29.12 24.33.3 40.6.6 40.6.7 40.6.8 40.6.9 40.6.11 40.6.13 40.7.8 40.7.11 40.18.19 40.18.20 40.21.22 41.1.35 41.11.24 42.6.12 42.11.1 42.11.9 42.18.1 43.14.13 43.14.14 43.15.7 43.17.20 44.1.14 44.12.5 45.8.26 49.6.18 51.4.2 54.2.1 59.5.13 59.5.16 62.5.14 66.3.20 65.1.20",
  worship: "2.15.2 2.20.3 13.16.29 14.5.13 15.3.11 18.1.21 19.8.1 19.9.1 19.19.1 19.19.14 19.22.3 19.29.2 19.34.1 19.40.3 19.42.1 19.47.1 19.63.4 19.84.1 19.84.2 19.84.10 19.95.1 19.96.1 19.96.9 19.98.1 19.98.4 19.100.1 19.103.1 19.103.2 19.104.33 19.113.3 19.145.1 19.145.3 19.146.1 19.148.1 19.149.1 19.150.1 23.6.1 23.25.1 23.43.21 35.3.17 40.2.11 40.21.9 42.1.46 42.19.38 43.4.23 43.12.13 44.16.25 49.5.19 50.2.10 50.2.11 58.13.15 60.2.9 66.4.11 66.5.13 66.15.4 65.1.25",
  thanks: "9.7.12 13.16.34 13.29.14 19.9.1 19.50.14 19.92.1 19.95.2 19.116.12 19.116.17 19.118.1 27.2.23 32.2.9 40.15.36 42.17.15 42.17.16 42.22.17 43.6.11 43.11.41 46.11.24 46.15.57 47.2.14 47.9.15 49.5.20 50.1.3 50.4.11 51.2.7 51.3.17 54.4.4 54.6.6 58.12.28",
  caring: "40.23.37 1.16.13 2.3.7 5.31.6 5.32.11 5.33.27 11.17.6 11.19.5 19.8.4 19.23.1 19.23.2 19.68.5 19.68.6 19.91.4 19.121.3 19.121.4 19.121.7 19.139.13 20.12.10 20.27.10 23.40.1 23.43.2 23.46.4 23.49.15 23.49.16 23.66.13 26.34.11 26.34.16 40.6.26 40.6.30 40.10.30 40.10.31 40.18.12 40.18.14 40.25.35 40.25.36 41.1.41 41.6.34 41.10.14 41.10.16 42.12.7 42.12.24 42.15.4 42.19.10 43.10.11 43.10.14 43.11.35 43.14.18 43.19.27 43.21.15 43.21.17 47.1.3 47.1.4 50.2.4 50.4.19 52.4.18 52.5.11 52.5.14 59.1.27 60.5.2",
  giving: "43.6.9 2.35.5 3.19.9 3.23.22 5.8.18 5.15.7 5.15.11 5.16.17 13.29.9 13.29.17 19.37.21 19.41.1 19.112.9 20.3.9 20.3.27 20.11.24 20.11.25 20.14.31 20.19.17 20.21.13 20.22.9 20.28.27 23.58.7 23.58.10 39.3.10 40.5.42 40.6.3 40.6.19 40.6.20 40.10.8 40.19.21 41.12.42 41.12.43 41.12.44 42.3.11 42.12.33 42.12.48 42.19.8 42.21.2 42.21.3 42.21.4 44.2.45 44.3.6 44.4.32 44.4.34 45.12.13 47.8.2 47.8.7 47.9.6 47.9.8 54.6.17 54.6.18 58.13.2 62.3.17 50.4.18",
  unity: "1.2.24 1.13.8 21.4.9 21.4.10 21.4.12 40.18.20 43.10.16 43.17.11 43.17.22 43.17.23 44.1.14 44.2.1 44.2.42 44.2.44 44.2.46 45.12.4 45.12.5 45.12.16 45.15.5 45.15.6 46.1.10 46.10.17 46.12.12 46.12.13 46.12.25 46.12.26 46.12.27 47.13.11 48.3.28 49.2.19 49.2.21 49.4.16 50.1.27 50.2.2 58.10.24 58.10.25 60.3.8 62.1.3 49.4.4",
  mission: "1.12.3 1.12.2 13.16.24 19.67.2 19.71.18 19.96.3 23.49.6 23.61.1 23.45.22 32.1.2 35.2.14 40.5.13 40.9.37 40.9.38 40.10.7 40.16.18 40.24.14 40.28.18 41.1.17 41.13.10 41.16.15 42.4.18 42.4.43 42.10.2 42.15.7 42.19.10 42.24.47 42.24.48 43.4.35 43.12.32 43.20.21 44.4.12 44.8.4 44.9.15 44.10.34 44.13.47 44.16.9 44.20.24 45.10.14 45.10.15 45.1.16 45.15.20 46.9.16 46.9.22 47.5.20 49.6.15 51.4.3 55.4.2 55.4.5 60.3.15 66.14.6"
};
var ORDER = "patience kindness gentle control forgive humble unity sacrifice courage thanks mission giving caring wisdom grace mercy holy truth prayer obey faithful healing hope justice goodness peace joy light faith love worship service word".split(" ");
/* The way of salvation goes by the sense, never by the single word. Each pattern is a thing Scripture teaches or prays.
   Left out on purpose: sin offerings in a list, a king who "made Israel to sin", people called sinners in a story, "sin not",
   deaths told as history, courts of men, land bought back, and God who "repented". A verse of forgiveness, mercy or the cross keeps its own tile. */
var WAY = [
  ["sin", .9, /\b(all have sinned|are all under sin|not a just man upon earth|(there is|for there is) no man that sinneth not|by one man sin entered|we have no sin|have not sinned|sin is the transgression|whosoever committeth sin|(the )?servants? of sin|wages of sin|law of sin|dead (in|to|unto) sin|sting of death is sin|deceitfulness of sin|motions of sins|knowledge of sin|body of sin|sin (hath|had) reigned|sin (shall|might|should) (not )?(have dominion|be destroyed|abound)|sin abounded|sin that dwelleth|sin, that it might appear|sin,? (taking|when it is|lieth at)|works of the flesh|out of the heart[^.]{0,20}proceed|reproof of sin|reprove the world of sin|sin is a reproach|bread of deceit|sin is not imputed|die in your sins|to him it is sin|not of faith is sin|unrighteousness is sin|sin unto death|fools make a mock at sin|imagination of the thoughts of his heart was only evil|imagination of man's heart is evil|heart is deceitful above|there is none (righteous|that doeth good)|all gone (aside|out of the way)|sinneth against me wrongeth|(own )?iniquities shall take the wicked|sins? (will|shall) find you out|separated between you and your God|crown is fallen from our head|every man is tempted|lust hath conceived)\b/gi],
  ["sin", .85, /\b((we|I) have (sinned|done (wickedly|perversely|iniquity)|transgressed|rebelled|committed iniquity)|(I|we) (sinned|transgressed) against|(have|had) I sinned|against thee, thee only|(my|our) (sins?|iniquit(y|ies)|transgressions?|backslidings?|trespass(es)?) (is|are|be|have|do|which|testify)|my (transgression|iniquity|sin)[^.;:]{0,18} (ever )?before me|shapen in iniquity|acknowledge(d)? my (transgressions?|sin)|declare mine iniquity|mine iniquit(y|ies)|our (secret sins|iniquities))\b/gi],
  ["death", .95, /\b(so death passed|wages of sin is death|by man came death|in Adam all die|death reigned|appointed unto men once to die|last enemy|O death, where|sting of death|snares of death|gates of death|sorrows of death|(the )?second death|(all )?flesh is (as )?grass|grass withereth|flower fadeth|flourisheth, and groweth up|like a flower|days are (like a shadow|as grass|swifter|as a shadow)|days of our years|unto dust (shalt|shall)|turn(ed)? (again )?to (their |our )?dust|return to the earth as it was|all turn to dust|a time to die|go the way of all the earth|must needs die|a vapour|what man is he that liveth|see death|death is swallowed|swallow up death|abolished death|over death|gain,? and to live|to die is gain|whether we live[^.]{0,30}or die|brought nothing into this world|as he came forth of his mother's womb|carry nothing away|dead which die in the Lord|death of his saints|perish everlastingly|body without the spirit is dead|numbering of our days|number our days|measure of my days|king of terrors|house appointed for all living|he fleeth also as a shadow|give up the ghost, and where)\b/gi],
  ["judgment", 1.05, /\b(day of judgment|judgment of the great day|judgment seat of (Christ|God)|before the judgment seat|judge the (world|earth|people righteously|people with|quick|living|secrets|ends of the earth)|judge the (righteous|righteous and the wicked)|judge the quick|judge of (all the earth|the earth|the quick|all)|God shall judge|God (is|be) (the )?judge|God judgeth|judgeth (the righteous|in the earth|according|righteously)|LORD shall judge|Lord shall judge|LORD standeth up to plead|the judge standeth|books were opened|great white throne|give (an )?account|after this the judgment|judgment must begin|bring (thee |every work )?into judgment|every work into judgment|eternal judgment|judgment to come|(day|great day) of (his|the|thy) wrath|day of wrath|wrath (to come|of God (is revealed|cometh|abideth|on))|(every|each) (man|one)[^.;:]{0,28}according (to|as) (his|their) (works?|deeds|ways|doings|own)|according to every man's work|reward (every|is with)|render to every man|day of the LORD|day of the Lord|judgment of God|judgments are a great deep|weighed in the balances|weeping and gnashing|gnashing of teeth|everlasting (punishment|destruction)|resurrection of damnation|lake of fire|depart from me, (ye cursed|ye that work iniquity)|hour of his judgment|committed all judgment|authority to execute judgment|separate them one from another|vengeance is mine|vengeance belongeth|hidden things of darkness|judgeth me is the Lord|fearful thing to fall|there shall be no more delay|great day of God|come to judge|cometh to judge|sit to judge|prepared his throne for judgment|judgment was set)\b/gi],
  ["atonement", 1.15, /\b(atonement|propitiation|reconciliation for the (sins|iniquity)|make reconciliation|blood shall be to you for a token|upon the lintel|the two side posts|LORD's passover|without shedding of blood|scapegoat|sprinkled with blood|sprinkling of (the )?blood|blood of sprinkling|made him to be sin|offered to bear the sins|put away sin|take away (our )?sins?|taketh away the sin|bare our sins|bear their iniquities|bare the sin of many|offering for sin|purge your conscience|cleanseth us from all sin)\b/gi],
  ["repentance", 1.1, /\b(repent ye|repent, and|that (they|men) (should|ought to) repent|except ye repent|repentance|that repenteth|(ye|I|thou|have) (therefore )?repent(ed)?(?! not)|repent in dust|be converted|and convert|turn (thou|you|ye) (us )?(unto|to|from|again)|turn(ed)? (yourselves|from your|from (their|his) (evil|wicked|sin)|unto the LORD|to the LORD|to God|again to the LORD)|turn away from all|return(ed)? (unto|to) (me|the LORD|thy rest|our God|your God)|return, (thou|ye) backsliding|let us return unto the LORD|rend your heart|will arise and go to my father|amend your ways|forsake his way|confesseth and forsaketh|cease to do evil|let him that stole|break up your fallow ground|godly sorrow|examine yourselves|search and try our ways|thought on my ways)\b/gi],
  ["redemption", .95, /\b(through fear of death|delivered us from the wrath to come|redeemed|redeemer|redeem(eth|ing)?|redemption|ransom(ed)?|bought with a price|purchased (with|possession)|with his own blood|brake their bands|break his yoke|bands of (your|my) yoke|broken the bars|loosed my bonds|burst thy bonds|out of the house of bondage|bondage of corruption|yoke of bondage|deliverance to the captives|liberty to the captives|turned again the captivity|make you free|made (us )?free from (the law of )?sin|delivered us from the power of darkness|deliver (them|you) (from|out of) (their|the) bondage|no more a servant)\b/gi]
];
var NOTWAY = {
  sin: /\b(sin offerings?|made Israel to sin|made Judah to sin|sins? of Jeroboam|kept myself from mine|what is mine iniquity|have not sinned against thee|What have I sinned|because I am innocent|I have sinned; for I knew|I have sinned: (for I have transgressed|return)|I have sinned in that I|servant doth know that I|free from the law of sin|sinners of the|men of Sodom|if a soul|if any one|Pharaoh|Shimei|Achan)\b/i,
  death: /\b(put to death|worthy of death|guilty of death|until the death|day of (his|her) death|and he died|condemned to death|savour of death|fountain of life|see death, before he|never see death|not be hurt)\b/i,
  judgment: /\b(sitting on the judgment seat|Pilate|Gallio|city clerk|judge you according to your law|account of (this concourse|thy stewardship)|Judges and officers|day of the Lord Jesus|came not to judge|saints shall judge|delivered us from the wrath)\b/i,
  repentance: /\b(LORD repented|God repented|it repent(ed|eth) (the LORD|me)|repented? (him )?(of|concerning) (the|this|that) evil|I will repent|LORD (will|hath|would)( not)? repent|not repent|repented not|neither repented|will repent me|the Strength of Israel|son of man, that he should repent|let it repent thee|repented (the LORD|him)|repentance shall be hid|thou (repentest|didst repent)|gifts and calling of God|Moses returned|understanding returned|reason returned|not return to me|I repent me|will I repent|neither will I|sea shall be converted|who can tell if God|who knoweth if he|weak and beggarly|strong hold)\b/i,
  redemption: /\b(redeem (it|that|the land|his|her|the field|ought|thou|for thyself|any)|(it|house|field|land) (shall )?(not )?be redeemed|not be redeemed|be not redeemed|redeem him(self)?|right of redemption|kinsman|kinsmen|his ransom|fifth part|firstling|cannot redeem|redeem unto|redeemed at all|may redeem|will not redeem|a redemption|redemption for all|those that are to be redeemed|money of the redemption|redemption money|were redeemed of the|that were redeemed|time agree|from off thy neck; and it|let her be redeemed|ransom of his life|a ransom for his soul|not at all redeemed|they may be redeemed|Levites redeem|price of his redemption|sold or redeemed|shall be redeemed; but|to be redeemed|concerning redeeming|regard any ransom|ransom of a man.s life|Buy my field|money perish|redeeming the time|dreamer of dreams|have the dominion)\b/i,
  atonement: /\bwherewith shall I make the atonement\b/i
};
/* where these stand first, that sense rules the verse: a verse of forgiveness or mercy is never called Sin, Death or Judgment */
var KIND = { forgive: 1, mercy: 1, grace: 1, sacrifice: 1, healing: 1, trinity: 1, love: 1, hope: 1 };
function way(s) {
  var out = [];
  WAY.forEach(function (w, i) { var m = s.match(w[2]); if (!m || NOTWAY[w[0]].test(s)) return; var had = out.filter(function (x) { return x.value === w[0]; })[0]; if (had) had.n += .4; else out.push({ value: w[0], n: w[1] * (1 + .3 * (m.length - 1)), word: m[0], i: 40 + i }); });
  return out;
}
/* Advent and the birth: a week of Advent never leads a verse; the tile that led it before stays first. The four of the story lead their own verses */
var WAIT = { light: "23.9.2", hope: "45.15.12 45.15.13 19.130.5", peace: "23.9.6 42.2.14 42.1.79 23.9.7", joy: "42.2.10 42.1.14 23.35.10 50.4.4", love: "62.4.9 62.4.10 43.3.17 46.13.2", healing: "44.3.6", rich: "46.1.5", grace: "45.5.8 43.1.14", faith: "42.1.45", christmas: "23.7.14 42.1.30 42.1.35", marysyes: "42.1.38", immanuel: "40.1.23", shepherds: "42.2.8 42.2.13 42.2.15 42.2.20 42.2.9 42.2.16 42.2.17 42.2.18", magi: "40.2.2 40.2.10 40.2.1 40.2.9" };
var HAND = {};     /* verse -> values, best first */
[{ commission: "40.28.20", everynation: "66.7.9", sendme: "23.6.8", goodfeet: "23.52.7" }, WAIT, READY, DAYS, LIFE, MORE, ALSO, LATE].forEach(function (S) { Object.keys(S).forEach(function (k) { S[k].trim().split(" ").forEach(function (r) { r = r.replace(/\./g, "-"); if (!HAND[r]) HAND[r] = []; if (HAND[r].indexOf(k) < 0) HAND[r].push(k); }); }); });

/* words that look like a value but are not one here */
var SKIP = [
  /\b(hold|held|holdeth|holdest|holding)\b[^.;:]{0,20}\bpeace\b/gi, /\bpeace offerings?\b/gi, /\b(no|not|taken away my|without) peace\b/gi, /\bPeace, peace\b/g,
  /\b(thank|praise|sacrifice of) offerings?\b/gi, /\bmercy ?seat\b/gi, /\bno (hope|joy|mercy|pity|faith|truth|light|healing|knowledge|understanding|wisdom|compassion)\b/gi, /\bwithout (hope|mercy|understanding|natural affection)\b/gi,
  /\b(hope|joy|trust|light|expectation|triumphing)( of| of the)? ?(the )?(wicked|hypocrites?|unjust|ungodly)\b/gi, /\bhope (is|was) (perished|lost|cut off)\b/gi, /\bshall not (rejoice|be healed|be forgiven|pity|have pity|have mercy|spare)\b/gi, /\b(neither|nor) (rejoice|pity|have (pity|mercy|compassion))\b/gi, /\bnot (pity|have (pity|mercy|compassion))\b/gi, /\brejoice not\b/gi,
  /\b(find|found|findeth) (grace|mercy|favour) in\b/gi, /\bin (no|any) wise\b/gi, /\b(on|in) (this|that|like) wise\b/gi, /\bwise men\b/gi, /\bwise hearted\b/gi,
  /\b(a )?light thing\b/gi, /\blight (bread|of foot|persons|on|upon)\b/gi, /\b(set|made|makes?) light (by|of)\b/gi, /\bburden is light\b/gi, /\blamps? thereof\b/gi, /\bmorning light\b/gi, /\buntil (the )?light\b/gi,
  /\blove of money\b/gi, /\bloved (darkness|the praise|cursing|the wages|strangers)\b/gi, /\blove (violence|vanity|simplicity|evil|sleep|death|a lie|lies)\b/gi, /\bloveth (violence|transgression|not|gifts|silver)\b/gi, /\bbeloved wife\b/gi,
  /\b(believed?|believeth) (it )?not\b/gi, /\bnot (believed?|trust(ed)?|believing)\b/gi, /\btrust(ed|eth|est)? (in|on|upon) (lying|vanity|chariots|oppression|their|his (own|riches)|thy (beauty|wickedness|works)|the (staff|shadow)|Egypt|the abundance|emptiness)\b/gi, /\bno faith\b/gi,
  /\b(obeyed not|not obey(ed)?|obeyedst not|not obeying|disobedien\w+|disobey\w*)\b/gi, /\b(not|neither|nor) (have ye )?(kept|keep|walked?|obeyed) (in )?(my|his|thy|the)\b/gi,
  /\b(I|we|let me)\b[^.;:?]{0,12}\bpray (thee|you|ye|him|them)\b/gi, /\bpray (thee|you|tell)\b/gi, /\bprayed (him|them|me|thee)\b/gi,
  /\b(worship(ped|ping)?|serve[d]?|praised?|sacrificed?)\b[^.;:]{0,16}\b(other gods|strange gods|them|the (golden |graven )?images?|the beast|devils|idols|Baal\w*|the host|the calf|the sun|the moon|the works|it)\b/gi, /\bpraise of men\b/gi, /\bsinging (men|women)\b/gi,
  /\bholy (place|garments|convocations?|ointment|oil|things?|Ghost|crown|perfume|gifts|flesh|chambers?|portion|oblation|vessels)\b/gi, /\bmost holy\b/gi, /\bHoly (Ones?|Ghost|Spirit)\b/g, /\bpure (gold|incense|frankincense|myrrh|wool|oil|candlestick|river|table)\b/gi,
  /\bhumbled (her|them|thy|ye her|his)\b/gi, /\brefused? to humble\b/gi, /\b(humbled|humble) not\b|\bnot humbled?\b/gi, /\bof a truth\b/gi, /\btruth is (perished|fallen|not)\b/gi,
  /\b(own|false) (righteousness|wisdom|understanding)\b/gi, /\brighteousness(es)? (of the wicked|are as filthy)\b/gi, /\bturneth away from his righteousness\b/gi, /\bwise in (his|their|your|thine) own\b/gi, /\b(destroy|perish|taken?|turneth)[^.;:]{0,18}\b(wisdom|wise|understanding)\b/gi,
  /\b(comforters are ye|not (be )?comforted|no comforters?|none to comfort|refused to be comforted)\b/gi, /\b(strong|mighty) (drink|men|man|hand|holds?|wind)\b/gi, /\bstrengthened (himself|themselves|the hands of (evil|the wicked))\b/gi,
  /\bgood(ness)? (is as|for nothing)\b/gi, /\b(not|none that|no|nor) (do(eth)?|doing) good\b/gi, /\bnot good\b/gi, /\bgo ye (not|out|away|up|to)\b/gi, /\bbewitched\b/gi, /\bone body with\b|\bbe one flesh with\b|\bone body[^.;:]{0,10}\bharlot\b/gi, /\bburnt sacrifices?\b/gi,
  /\blove to have it\b/gi, /\bfill of love\b/gi, /\bwith loves\b/gi, /\b(joy|gladness|mirth)\b[^.;:]{0,40}\b(taken|cease|ceased|withered|gone|darkened|cut off)\b/gi, /\brejoice over (her|them|me|thee)\b/gi, /\bmake merry\b/gi, /\bany (peace|resurrection)\b/gi, /\bno resurrection\b/gi,
  /\b(lie|lay|laid|liers|lieth|lying|layeth|lurk)[^.;:]{0,4} (in )?wait for\b/gi, /\bfaithful city\b/gi, /\bsalvation, but it is far\b/gi, /\bwho shall have pity\b/gi, /\bnot pardon(ed)?\b/gi, /\b(many|two great|great) lights\b/gi, /\blight was against light\b/gi, /\bholy gods\b/gi,
  /\bsanctif(y|ied) (the|it|them|him|his|her|unto|thee|a|every)\b/gi, /\b(go|stand|stood|standing|went) upright\b/gi, /\bnot (heal|cure)\b/gi, /\bhis blood be on\b/gi, /\b(trust not|trust to his)\b/gi, /\bsay, Peace\b/g, /\bseek peace, and there shall be none\b/gi, /\bbuy the poor\b/gi, /\bworship any\b/gi, /\bknees worshipped\b/gi, /\bpraise (you|not)\b|\bI praise (you )?in this\b/gi, /\b(are|to) be redeemed\b/gi, /\bno murderer hath eternal life\b/gi, /\b(not|nor|no more) (give |cause )?(her |his |their |its |thy )?(light|shine)\b/gi, /\bharlot is one body\b/gi, /\bwe are all one man\b/gi, /\bbe strong[^.;:]{0,40}Philistines\b/gi, /\bin his heart, I shall not be moved\b/gi, /\bfear not God\b/gi, /\bmy strength (is )?(faileth|fail|dried)\b/gi, /\bone mind, and shall give\b/gi, /\b(rushed|ran upon him|made insurrection)[^.;:]{0,20} with one accord\b/gi,
  /\b(oppress|rob|crush|grind|devour|sell|sold|swallow up|turn aside|despise|mock)\w*[^.;:]{0,24}\b(the )?(poor|needy)\b/gi, /\bin fellowship, or\b/gi, /\bthe LORD exalted him\b/gi
];
/* [pattern, weight]: a plain name of the value weighs 1, a looser sign of it less */
var WORDS = {
  love: [[/\b(love[ds]?|loveth|lovest|lovedst|lovingkindness(es)?|charity)\b/gi, 1], [/\bbeloved\b/gi, .55]],
  joy: [[/\b(joy|joyful|joyfully|joyous|rejoice[ds]?|rejoiceth|rejoicing|gladness)\b/gi, 1], [/\b(glad|delight|merry)\b/gi, .75]],
  peace: [[/\b(peace|peaceable|peaceably|peacemakers)\b/gi, 1], [/\b(reconciled|reconciliation|quietness|be still)\b/gi, .8]],
  patience: [[/\b(patience|patient|patiently|longsuffering|slow to anger)\b/gi, 1.3], [/\b(wait(ed|eth)?|waiteth) (for|on|upon) (the LORD|him|thee|God)\b/gi, .9], [/\bendure (unto|hardness|afflictions?|temptation|chastening)\b|\bendureth (temptation|to the end)\b/gi, 1]],
  kindness: [[/\b(kindness|kindly affectioned|be ye kind|is kind|shewed kindness)\b/gi, 1.15]],
  goodness: [[/\b(goodness)\b/gi, 1.1], [/\b(good works?|do(ing|eth)? good|(the LORD|God) is good|thou art good|well doing|do well)\b/gi, .85]],
  faithful: [[/\b(faithful|faithfully|faithfulness)\b/gi, 1.1], [/\b(remembered|remember|keep(eth|est)?|establish(ed)?) (his|my|thy) covenant\b/gi, .9]],
  gentle: [[/\b(meek|meekness|gentle|gentleness|gently)\b/gi, 1.3]],
  control: [[/\b(temperance|temperate|sober|soberly|sober minded)\b/gi, 1.3], [/\b(ruleth his spirit|bridleth not his tongue|with a bridle|keepeth his (mouth|tongue)|refraineth|refrain (my|thy|his) (tongue|lips|mouth))\b/gi, 1]],
  grace: [[/\bgrace\b/gi, 1.05], [/\bgracious\b/gi, .85], [/\b(salvation|saviour|justified)\b/gi, .75]],
  mercy: [[/\b(mercy|mercies|merciful|compassions?)\b/gi, 1], [/\b(pity|pitieth|pitied)\b/gi, .8]],
  forgive: [[/\b(forgive|forgiven|forgiveth|forgiveness|forgiving|forgave|remission of sins|pardon|pardoneth|pardoned)\b/gi, 1.3], [/\b(blot out my|blotteth out|blotted out as)\b/gi, .9]],
  hope: [[/\b(hope[ds]?|hopeth)\b/gi, 1.05], [/\b(eternal life|everlasting life|resurrection|(Christ|Lord|Jesus|Son of man)[^.;:]{0,16} risen|he is risen|risen with)\b/gi, .85]],
  healing: [[/\b(heal(ed|eth|ing|s)?|made (thee |him |her )?whole|bindeth up|cured)\b/gi, 1.1], [/\b(restoreth my soul|restore health)\b/gi, .9]],
  light: [[/\b(light|lights|shine|shined|shineth)\b/gi, .95], [/\b(lamp|lamps|candle)\b/gi, .7]],
  truth: [[/\b(truth)\b/gi, 1], [/\b(lie not|not lie|speak truth|uprightly|uprightness|integrity)\b/gi, .75]],
  word: [[/\b(thy (words?|law|testimonies|precepts|statutes|commandments|judgments)|scriptures?|word of God)\b/gi, .85], [/\bword of the LORD\b/g, .6]],
  holy: [[/\b(holiness|holy)\b/gi, .95], [/\b(sanctify|sanctified|sanctification|pure heart|pure in heart|undefiled|purify)\b/gi, .7]],
  justice: [[/\b(justice|judgment and righteousness|righteous judgment|the oppressed)\b/gi, 1.1], [/\brighteousness\b/gi, .8], [/\b(just weights?|just balance|do judgment|execute judgment|judge righteously)\b/gi, .9]],
  humble: [[/\b(humble[ds]?|humbleth|humbleness|humility|lowly|lowliness|contrite)\b/gi, 1.2]],
  service: [[/\b(serve (the LORD|God|one another)|serving the Lord|ministered unto|minister unto)\b/gi, .85], [/\b(servant of all|be your servant|good and faithful servant)\b/gi, 1.2]],
  sacrifice: [[/\b(living sacrifice|gave himself|given himself|la(y|id|yeth) down (his|my|our|their) li(fe|ves)|died for|offered (up )?himself|(his own|through his|by his|in his) blood|blood of (Jesus|Christ|the Lamb)|crucified|crucify|take up (his|the) cross|cross of|the Lamb of God|suffered for|made perfect through sufferings)\b/gi, 1.1]],
  obey: [[/\b(obey|obeyed|obeyeth|obedience|obedient)\b/gi, 1.1], [/\b(keep|kept|do|doeth|keepeth) (all )?(his|my|thy|the) (commandments?|statutes|will|sayings)\b/gi, .85], [/\bwalk(ed|eth)? in (his|my|thy|all his) (ways|statutes|law|commandments)\b/gi, .85]],
  courage: [[/\b(courage|courageous|boldness|boldly)\b/gi, 1.2], [/\b(fear (thou |ye )?not|(be|being) (thou |ye )?not (afraid|dismayed)|be strong|not (be afraid|fear)|not be (afraid|moved)|whom shall I fear|my strength|strengthen (thee|me|ye))\b/gi, 1]],
  wisdom: [[/\bwisdom\b/gi, 1.05], [/\b(wise|understanding|prudent|instruction|discretion)\b/gi, .75]],
  faith: [[/\b(faith|believe[ds]?|believeth|believing)\b/gi, 1], [/\b(trust|trusted|trusteth)\b/gi, .9]],
  prayer: [[/\b(pray|prayed|prayers?|prayeth|praying|supplications?|intercessions?)\b/gi, 1.1], [/\b(call(ed|eth)? (up)?on (the name|him|me|thee|the LORD|God)|cried unto (the LORD|thee|God)|cry unto thee|hear my (cry|voice))\b/gi, .85]],
  worship: [[/\b(worship|worshipped|worshippeth|praise[ds]?|praiseth|praising)\b/gi, 1], [/\b(sing|sang|bless(ed)? (be )?the LORD|glorif(y|ied|ying)|magnify the|exalt (thee|the LORD|his name)|alleluia|hosanna)\b/gi, .75]],
  thanks: [[/\b(thanks|thank|thankful|thanksgivings?|thanked)\b/gi, 1.2]],
  caring: [[/\b(careth|took care|care for|comforts?|comforted|comforteth|bear ye one another|my shepherd|good shepherd|feed (my|his) (sheep|lambs|flock)|visit(ed)? (me|the fatherless))\b/gi, 1], [/\b(refuge|nourish(ed)?|the poor|needy)\b/gi, .6]],
  giving: [[/\b(alms|liberal|liberally|bountiful|bountifully|giver|given to hospitality|given? (un)?to the poor|giveth (un)?to the poor|lend(eth)?|willingly offered|freely give)\b/gi, 1.1]],
  unity: [[/\b(unity|one mind|same mind|one heart|one body|one accord|knit together|fellowship|I and my Father are one|we are one|are all one|may be one|all be one)\b/gi, 1.1]],
  mission: [[/\b(gospel|good tidings|glad tidings|fishers of men)\b/gi, 1.15], [/\b(preach|preached|preaching|preacheth|witnesses unto|(teach|among|unto) all nations|ends of the earth|publish(ed|eth)? (peace|salvation|the name|good))\b/gi, .8]]
};
/* a verse full of killing, idols or shame gets a value only when the verse is plainly about it */
var DARK = /\b(slay|slain|slew|smite|smote|smitten|kill(ed|eth)?|sword|destroy(ed)?|destruction|curse[ds]?|wrath|fury|abominations?|harlots?|whoredoms?|idols?|graven|plagues?|pestilence|desolat\w+|wicked(ness)?|hate[ds]?|hateth|vengeance|burnt? (it )?with fire|burned|blood|adulter\w+|concubines?|devour(ed)?|perish(ed)?|woe|captiv\w+|bullocks?|rams?|burnt offerings?|lain|lie with|hanged|stoned|spoil(ed)?|perverse|liar|snare|enemies|hypocrites?|damnation|hell|died|die|torment\w*|lovers|bed|false\w*|robbers?)\b/gi;
/* every value the words of a verse point to, best first: [{value, n, word}] */
function read(s) {
  var whole = s;
  SKIP.forEach(function (x) { s = s.replace(x, " _ "); });
  var out = [], dark = (s.match(DARK) || []).length;
  ORDER.forEach(function (k, i) {
    var n = 0, best = 0, word = "";
    WORDS[k].forEach(function (p) { var m = s.match(p[0]); if (m) { n += p[1] * (1 + .5 * (m.length - 1)); if (p[1] > best) { best = p[1]; word = m[0].toLowerCase().replace(/\bgod\b/, "God").replace(/\blord\b/, "LORD").replace(/\bjesus\b/, "Jesus").replace(/\bchrist\b/, "Christ").replace(/\blamb\b/, "Lamb").replace(/\bi\b/, "I"); } } });
    if (n) out.push({ value: k, n: n, word: word, i: i });
  });
  var bar = dark > 1 ? 1.4 : dark ? .82 : .54;
  var kept = out.filter(function (x) { return x.n >= bar; }), kind = kept.some(function (x) { return KIND[x.value]; });
  way(whole).forEach(function (x) { if (kind && /^(sin|death|judgment)$/.test(x.value)) x.n = Math.min(x.n, .1); kept.push(x); });
  return kept.sort(function (a, b) { return b.n - a.n || a.i - b.i; });
}
/* a quick look before the full reading: could the words of this verse point to k at all? Taking phrases out never adds a word,
   so a verse that fails here would fail there too. The list of all verses for one tile needs this to be fast on an old phone */
function may(s, k) { return (WORDS[k] || []).some(function (p) { return s.search(p[0]) >= 0; }) || WAY.some(function (w) { return w[0] === k && s.search(w[2]) >= 0; }); }
/* where each sign comes from, when it is not in the key verse; the hearts, the cross, the lily, the bowed flowers and the rings are church signs, not verses */
var SIGN = { wiseword: "59.3.17", knowword: "20.20.15", giftfaith: "46.13.2", mighty: "19.114.8", prophecy: "46.14.4", discern: "52.5.21", tongues: "46.14.10", hopeweek: "23.9.2", peaceweek: "23.9.6", joyweek: "42.2.10", loveweek: "62.4.9", marysyes: "42.1.38", immanuel: "43.1.14", shepherds: "42.2.13", magi: "40.2.11", passover: "2.12.11", unleavened: "3.23.6", firstfruits: "46.15.20", weeks: "3.23.15", trumpets: "4.10.10", atoneday: "3.16.12", booths: "43.7.37", commission: "40.28.20", sendme: "23.6.6", setapart: "44.13.4", goodfeet: "23.52.7", helpers: "64.1.6", everynation: "66.7.9", seadry: "2.14.22", manna: "2.16.14", cana: "43.2.7", loaves: "40.14.20", lazarus: "43.11.44", samaritan: "42.10.34", prodigal: "42.15.22", mustard: "40.13.32", onepearl: "40.13.46", lamps: "40.25.4", talents: "40.25.14", nogods: "2.20.3", noidol: "2.20.4", holyname: "2.28.36", keepday: "2.20.10", parents: "2.20.12", nokill: "2.20.13", noadult: "2.20.14", nosteal: "2.20.15", nolie: "20.25.18", nocovet: "2.20.17", spiritual: "28.14.5", supplied: "54.6.8", teach: "20.25.12", answer: "45.14.11", tithe: "3.27.30", secret: "40.6.4", pity: "3.19.9", firm: "2.3.2", enemies: "40.5.45", gather: "14.24.10", marriage: "43.2.11", dedicate: "9.2.19", baptism: "45.6.4", fellowship: "44.2.46", together: "60.2.5", christ: "49.3.18", encourage: "52.5.11", bold: "24.23.29", journey: "2.13.21", meal: "43.6.11", gospel: "47.4.7", born: "43.3.8", setfree: "19.124.7", joy: "23.35.1", peace: "1.8.11", kindness: "42.10.34", faithful: "1.9.16", gentle: "23.42.3", control: "19.141.3", grace: "66.21.6", mercy: "25.3.23", forgive: "23.1.18", patience: "41.4.28", light: "40.5.15", truth: "54.3.15", service: "43.13.4", sacrifice: "43.19.2", obey: "40.7.24", courage: "19.28.7", wisdom: "20.3.15", prayer: "19.141.2", worship: "66.4.10", thanks: "5.26.2", caring: "19.91.4", giving: "42.6.38", unity: "51.2.2", mission: "44.1.8", death: "23.40.7", atonement: "2.12.13", repentance: "42.15.20", redemption: "19.107.14", christmas: "40.2.9", palms: "40.21.8", ascension: "44.1.12", pentecost: "44.2.2" };
function refs(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = o[k].trim().split(" ").map(function (x) { return x.split(".").map(Number); }); }); return r; }
/* does the verse name the Holy Spirit? The King James text writes the Spirit of God with a capital, and the Holy Ghost. Left alone:
   the few verses where he is resisted, blasphemed or taken away, and other spirits, which are written small */
var SPIRIT = /\bHoly Ghost\b|\bSpirit\b|\bholy spirit\b|\bspirit of (?:God|the LORD|the Lord)\b/, NOTSPIRIT = /God is a Spirit|departed from|blasphem|to lie to|to tempt the Spirit|resist the|done despite|vexed his|bear record in heaven|having not the Spirit|offered them money|[Ww]hich way went/;
function spirit(s) { return SPIRIT.test(s) && !NOTSPIRIT.test(s); }
var QUIET = {};     /* the verses for a family in mourning */
MOMENTS = MOMENTS.map(function (g) { var o = {}; Object.keys(g[1]).forEach(function (k) { o[k] = { tile: g[1][k][0], at: refs({ x: g[1][k][1] }).x }; if (g[0] === "mourn") o[k].at.forEach(function (q) { QUIET[q.join("-")] = 1; }); }); return [g[0], o]; });
Object.keys(LIFE).forEach(function (k) { READY[k] = LIFE[k].split(" ").slice(0, 4).join(" "); });
Object.keys(GREAT).forEach(function (k) { GREAT[k] = { tile: GREAT[k][0], at: refs({ x: GREAT[k][1] }).x }; });
return { HOPE: HOPE, GREAT: GREAT, MOMENTS: MOMENTS, QUIET: QUIET, spirit: spirit, READY: refs(READY), SIGN: refs(SIGN), HAND: HAND, read: read, may: may };
})();
if (typeof module !== "undefined" && module.exports) module.exports = MATCH;
