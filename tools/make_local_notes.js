/* Writes notes/localising.md: what each tile shows, how it is built, and what stays as Scripture has it.  node tools/make_local_notes.js */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),{T,BOOKS}=require('../src/i18n.js'),ME=require('../src/meanings.js'),W=require('../src/wordlist.js'),P=require('../src/promises.js'),VT=require('../src/tiles.js');require('../src/i18n-more.js');
const E=T.en;
/* the tiles that keep one centre, and why; tools/check_symmetry.js finds the same ones */
const ONE={'v-trinity':'three equal rings, so it turns by thirds','v-sacrifice':'the cross stands upright','v-faith':'the cross stands upright','d-cross':'the cross stands upright','k45':'the cross stands upright','v-mission':'the cross stands upright','k29':'the dove comes down','q-spirit':'the dove comes down','v-judgment':'one throne','k66':'one Alpha and Omega','v-sin':'broken on purpose','v-unity':'a true weave turns but cannot mirror',...Object.fromEntries('nogods noidol holyname keepday parents nokill noadult nosteal nolie nocovet'.split(' ').map(k=>['v-'+k,'the two tables of stone stand upright, the rest is even'+(k==='noidol'||k==='keepday'?' as it turns':'')]))};
const how=id=>ONE[id]?'one centre: '+ONE[id]:'even on four sides',H='| Tile | What it is | How it is built |\n|---|---|---|\n',row=(id,n,s)=>`| ${n} | ${s} | ${how(id)} |\n`;
let t='\n## The 66 books\n\n'+H;BOOKS.en.forEach((b,i)=>t+=row('k'+String(i+1).padStart(2,'0'),b,ME.MEAN.en[i]));
t+='\n## The values, the Trinity, the way of salvation, the great days and the moments of life\n\n'+H;VT.GROUPS.forEach(g=>g.forEach(k=>t+=row('v-'+k,E.v[k],E.vd[k].replace(/\n/g,'; '))));
t+='\n## The 98 words\n\n'+H;W.GROUPS.flat().forEach(k=>t+=row('d-'+k,E.d[k],E.ds[k]||'the thing itself'));
t+='\n## The 30 promises\n\n'+H;P.ids.forEach(k=>t+=row('q-'+k,E.q[k],'its sign in the field, the bow of Genesis 9:13 in the corners'));
fs.writeFileSync(path.join(root,'notes/localising.md'),`# What makes each tile Peranakan, and what stays as Scripture has it

The rule: every tile is localised to Peranakan life, Malacca first, unless Scripture itself fixes the sign. A tile is a true pattern that a Peranakan home could have had, never a drawing set on a tile.

Made by \`tools/make_local_notes.js\`. Drawings: \`src/pattern.js\`, \`src/parts.js\`, \`src/weave-*.js\`. Sources: \`notes/peranakan-research.md\`. How a pattern is built: \`notes/church-design-standard.md\`, "Pattern, not picture".

## The rules
1. **The build is Peranakan.** One small piece is drawn, mirrored and turned, so the tile is even on all four sides, and a quarter jasmine in each corner closes into a flower when four tiles meet.
2. **Stays**: the object Scripture itself fixes: the cross, the crown of thorns, the ark, the tables of stone, the altar, the lampstand, the horn of oil, the vine, the olive, the fig.
3. **Local object**: Scripture names a kind of thing every home has, so it is drawn as a Baba Nyonya home has it: the town house by its fanlights, shutters and roof tile ends, the half doors, the covered jar, the kendi, the Nyonya cup and plate, the kerosang, rice.
4. Plants: bunga raya, jasmine, mangosteen, rice, semalu and others that grow here, beside the plants a book of the Bible names.
5. Number tiles keep their petals, beads and bars.
6. Never used, however Peranakan: dragon, phoenix, qilin, lion knob, lotus, bat, ribbons and coins, double happiness, altar piece, peony.
7. Only what a source shows is called Peranakan in the app. Cempaka, bunga telang, bunga kantan, semalu, mangosteen and rice are called local plants, no more.

${Object.keys(ONE).length} tiles are not even on all four sides; the last column says why.
`+t);console.log('notes/localising.md written');
