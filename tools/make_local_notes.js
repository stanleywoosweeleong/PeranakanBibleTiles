/* Writes notes/localising.md: for every tile, what Scripture fixes and what is Peranakan.  node tools/make_local_notes.js */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'src/church.js'),'utf8'),{T,BOOKS}=require('../src/i18n.js'),ME=require('../src/meanings.js'),W=require('../src/wordlist.js'),P=require('../src/promises.js'),VT=require('../src/tiles.js');require('../src/i18n-more.js');
const E=T.en,loc=fs.readFileSync(path.join(root,'src/local.js'),'utf8'),keys=n=>{const m=new RegExp('\\n '+n+':\\{(.*)\\}[,}]').exec(loc)[1];return m.split(/,(?=\w+:|\w+,|\w+$)/).map(s=>s.split(':')[0])};
const OBJ={d:keys('word'),v:keys('value'),k:['27','56'],q:keys('promise')};OBJ.d.push('flower');OBJ.v.push('humble');
const LOCAL={hib:'bunga raya',cemp:'cempaka',mel:'jasmine',kan:'bunga kantan',tel:'bunga telang',pad:'rice in ear',mang:'mangosteen',sem:'semalu',rose:'rose of the kebaya',crose:'rose of the kebaya'},BIBLE={olive:'olive',wheat:'wheat',lily:'lily',pom:'pomegranate',palm:'palm',grape:'grapes',leaf:'leaf',flame:'flame',drop:'water drop'};
const plant=k=>LOCAL[k]?LOCAL[k]+' (local)':BIBLE[k]?BIBLE[k]+' (kept)':'';
const BK=Object.fromEntries([.../const BK=\{(.*?)\};/.exec(src)[1].matchAll(/(\d+):'(\w+)/g)].map(m=>[m[1],m[2]])),WD=Object.fromEntries([.../const WD=\{([\s\S]*?)\n(?=const jadeCorner)/.exec(src)[1].matchAll(/(\w+):\[(?:\{[^}]*\}|TI\.\w+),'[rma]',[\d.]+,'(\w+)'/g)].map(m=>[m[1],m[2]])),PR=Object.fromEntries([.../const PR=\{(.*?)\};/.exec(src)[1].matchAll(/(\w+):'\w+ (\w+)'/g)].map(m=>[m[1],m[2]]));
const CR=[[1,5,'carved timber screen'],[6,17,'porcelain sprays'],[18,22,'cross stitch and beadwork roses'],[23,39,'batik with a scalloped sarong border'],[40,44,'kebaya lace'],[45,65,'slanting bands of a sarong'],[66,66,'batik']],craft=n=>CR.find(c=>n>=c[0]&&n<=c[1])[2];
const n={l:0,s:0};const row=(name,local,sign,pl,cr)=>{n[local?'l':'s']++;return `| ${name} | ${local?'**local**':'stays'} | ${sign} | ${pl} | ${cr} |\n`};const H='| Tile | Sign | What it is | Plant round it | Border |\n|---|---|---|---|---|\n';
let t='\n## The 66 books\n\n'+H;BOOKS.en.forEach((b,i)=>{const k=String(i+1);t+=row(b,OBJ.k.includes(k),ME.MEAN.en[i],i===42?'grapes (kept)':plant(BK[k]),craft(i+1))});
t+='\n## The 33 values and the Trinity\n\n'+H;const vc=['none','cross stitch','porcelain sprays','batik with a scalloped border','kebaya lace'];VT.GROUPS.forEach((g,i)=>g.forEach(k=>{t+=row(E.v[k],OBJ.v.includes(k),E.vd[k],'',['faithful','justice','light','word','sacrifice','trinity'].includes(k)?'as before':vc[i])}));
t+='\n## The 80 words\n\n'+H;W.GROUPS.flat().forEach(k=>{t+=row(E.d[k],OBJ.d.includes(k),E.ds[k]||'the thing itself',plant(WD[k])||(k==='life'?'bunga telang (local)':k==='flower'?'bunga raya (local)':''),'batik bamboo shoots')});
t+='\n## The 30 promises\n\n'+H;P.ids.forEach(k=>{t+=row(E.q[k],OBJ.q.includes(k),({ask:'pintu pagar standing open',comfort:'balm in a covered Nyonya jar',child:'baju panjang, the long robe',reap:'a sheaf of rice',season:'rice fields under the sun',restore:'grapes and wheat in a Nyonya bowl'})[k]||'as Scripture has it',plant(PR[k]),'the bow, Genesis 9:13 (kept)')});
const head=`# What is Peranakan in each tile, and what stays as Scripture has it

The owner, 28 December 2026: "Since you have understood the concept, please proceed to do all if not most. Only those strictly should be the Scriptures that hard to be localised stays."

Made by \`tools/make_local_notes.js\`. Drawings: \`src/local.js\`. Sources: \`notes/peranakan-research.md\`, "Localising".

## The rules
1. **Stays**: the object Scripture itself fixes. The cross, the crown of thorns, the ark, the tables of stone, the altar, the temple, the priest's breastplate, the lampstand, the lamp, the horn of oil, Ruth's sheaf, the vine, the olive, the fig, Daniel's lions' story and the like.
2. **Local setting**: the object stays, the flowers and the border round it are local.
3. **Local object**: Scripture names a kind of thing every home has (table, cup, house, door, robe, field), so it is drawn as a Peranakan home has it.
4. Number tiles keep their petals, beads and bars. A quarter jasmine in every corner is the only change.
5. Plants that Scripture names in that book stay: palm (Exodus, Joshua), lily (Song of Solomon, Hosea, Matthew), pomegranate (temple and priest), grapes, olive and wheat.
6. Never used, however Peranakan: dragon, phoenix, qilin, lion knob, lotus, bat, ribbons and coins, double happiness, altar piece. Peony is left out as a sign because it stands for wealth and rank. The tight golden flower first drawn for cempaka, and an open torch ginger, looked like a lotus and were redrawn.
7. Only what a source shows is called Peranakan in the app. Cempaka, bunga telang, bunga kantan, semalu, mangosteen and rice are called local plants, no more.
`;
fs.writeFileSync(path.join(root,'notes/localising.md'),(head+`\n${n.l} signs are local objects; ${n.s} stay, nearly all in a local setting. The 30 numbers, 5 pieces of clothing and the plain tile make up the 246.\n`+t).replace(", Daniel's lions' story and the like",''));console.log(n);
