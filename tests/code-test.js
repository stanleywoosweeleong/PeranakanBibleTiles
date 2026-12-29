/* The tile code, checked on every verse in the Bible.  node tests/code-test.js */
const WL=require('../src/wordlist.js'),UF=require('../src/unfit.js'),PA=require('../src/promises.js'),KJV=require('fs').readFileSync(require('path').join(__dirname,'../text/kjv-1.txt'),'utf8').split('\n');
const VT=require('../src/tiles.js'),C=require('../src/counts.json');const many={},laid={},plain=VT.VALUES.concat(VT.PROMISES);let hard=0;let n=0,sets=new Set(),used=new Set(),min=9,max=0;
let hidden=0;const worn={};const die=m=>{console.error('FAIL',m);process.exit(1)};
C.forEach((bk,b)=>bk.forEach((vs,c)=>{for(let v=1;v<=vs;v++){const val=plain[n%plain.length],g=VT.encode(b+1,c+1,v,val);
  if(g.length!==3||g.some(r=>r.length!==3))die('not nine tiles');
  const bare=g.flat().filter(t=>!/^[vwq]-/.test(t)).join();if(sets.has(bare))die('two verses share a set '+bare);sets.add(bare);
  for(const l of ['square','row','wall']){const t=VT.lay(g,l,val).flat(),d=VT.decode(t);if(!d||d.b!==b+1||d.c!==c+1||d.v!==v||(VT.hasValue(c+1,v)||l==='wall'?d.value!==val:d.value!==null))die(`${b+1} ${c+1}:${v} ${l}`);t.forEach(x=>used.add(x))}
  /* the word tiles above the code: up to six, in the order of the verse, in full rows, and the code still reads the same */
  {const off=k=>UF.off('d',k,b+1,c+1,v),said=WL.read(KJV[n],off),ws=WL.pick(KJV[n],off,UF.allows(b+1,c+1,v)),at=ws.map(w=>said.find(x=>x.id===w).at);said.forEach(x=>many[x.id]=(many[x.id]||0)+1);if(WL.hard(KJV[n])&&!UF.allows(b+1,c+1,v)){hard++;if(ws.length)die('words in a hard verse')}if(at.some((x,i)=>i&&x<at[i-1])||new Set(ws).size!==ws.length||![0,1,2,3,6].includes(ws.length))die('words '+ws);ws.forEach(w=>laid[w]=(laid[w]||0)+1);
   for(const l of ['square','row','wall']){const r=VT.lay(g,l,val,ws,VT.wearOf(b+1,c+1,v)),t=r.flat(),d=VT.decode(t);if(r.some(x=>x.length!==r[0].length)||!d||d.b!==b+1||d.c!==c+1||d.v!==v||t.filter(x=>/^d-/.test(x)).join()!==ws.map(w=>'d-'+w).join())die('words change the code '+l);t.forEach(x=>used.add(x))}}
  if(!VT.hasValue(c+1,v)){hidden++;if(b!==18||c!==118||v<100)die('value missing')}else if(!g[1].concat(g[2]).includes(VT.heart(val)))die('no value tile');
  if(g[0][1]!==VT.bookId(b+1))die('book tile');
  const k=g.flat().filter(t=>/^[bce]\d$/.test(t)).length;min=Math.min(min,k);max=Math.max(max,k);
  if(g.some(r=>(r[0][0]==='w'||r[2][0]==='w')&&r[0]!==r[2]))die('row not balanced');
  /* clothing fills every free place and only free places, and changes nothing when it is taken away */
  const w=g.flat().filter(t=>t[0]==='w');if(g.flat().some(t=>t[0]==='p'))die('plain tile in the nine');if(new Set(w).size>1||(c+1<100)!==w.length>0)die('clothing '+w);w.forEach(t=>worn[t]=(worn[t]||0)+1);
  if(JSON.stringify(VT.decode(g.flat().filter(t=>t[0]!=='w')))!==JSON.stringify(VT.decode(g.flat())))die('clothing was read');
  if(JSON.stringify(VT.encode(b+1,c+1,v,val))!==JSON.stringify(g))die('not the same twice');n++}}));
if(n!==31102)die('verses '+n);if(hidden!==77)die('hidden '+hidden);const all=VT.allIds();if(all.some(x=>!used.has(x)&&x!=='b7'))die('never used: '+all.filter(x=>!used.has(x)).join());
if([...used].some(x=>!all.includes(x)))die('unknown tile');
if(new Set(Object.values(VT.MORSE)).size!==10)die('morse');
for(const bad of [['b4'],['b4','b3','c3'],['b4','b3','e3','c3'],['b4','b3','c0','e1'],[],['b4','k42','b3','c1','e1'],['k67','c1'],['c3','e1']])if(VT.decode(bad))die('accepted '+bad);
/* the four sides of a numeral tile carry the same beads, so quarter turns read the same */
/* the marks along all four edges, read back from the finished picture: any way up, each edge spells the numeral */
const {Resvg}=require('@resvg/resvg-js');
const edges=(id,W)=>{const r=new Resvg(VT.tileSVG(id),{fitTo:{mode:'width',value:W}}).render(),px=r.pixels,k=W/200,at=(x,y)=>{const i=(Math.round(y*k)*W+Math.round(x*k))*4;return[px[i],px[i+1],px[i+2]]},out=[];
  for(let side=0;side<4;side++){const turn=(x,y)=>{for(let q=0;q<side;q++)[x,y]=[-y,x];return at(100+x,100+y)},back=turn(0,-97);let run=0,m='';for(let u=-67;u<=67;u+=.25){const c=turn(u,-90.4),on=Math.abs(c[0]-back[0])+Math.abs(c[1]-back[1])+Math.abs(c[2]-back[2])>150;if(on)run+=.25;else{if(run>3)m+=run<11?'.':'-';run=0}}out.push(m)}return out};
for(const p of 'bce')for(let d=0;d<10;d++)edges(p+d,800).forEach((m,i)=>{if(m!==VT.MORSE[d])die(p+d+' side '+i+' reads '+m)});
/* no other tile can be taken for a number: its edges spell nothing */
const spells=new Set(Object.values(VT.MORSE));for(const id of all)if(!/^[bce]\d$/.test(id)&&edges(id,400).every(m=>spells.has(m)))die(id+' reads as a number');
if(JSON.stringify(VT.decode(['k43','c3','e1','e6']))!=='{"b":43,"c":3,"v":16,"value":null}')die('book tile alone');
for(const k of WL.ids)if(many[k]!==WL.MANY[k])die('count of '+k+' is '+many[k]+', not '+WL.MANY[k]);if(WL.ids.length!==98||WL.GROUPS.flat().length!==98)die('word list');
/* Family: lines of descent count, a word that only looks like one does not */
{const F=(b,c,v)=>WL.read(KJV[C.slice(0,b-1).flat().concat(C[b-1].slice(0,c-1)).reduce((x,y)=>x+y,0)+v-1]).some(r=>r.id==='family');for(const r of ['40,1,3','1,5,12','13,1,5','42,3,24','15,2,3','9,1,20','13,6,52','42,1,57'])if(!F(...r.split(',').map(Number)))die('no family tile for '+r);
for(const r of ['42,4,22','43,3,16','19,2,7','62,5,1','5,32,18','15,10,21','24,27,7','4,26,9','1,19,37','9,2,12','2,1,7'])if(F(...r.split(',').map(Number)))die('family tile for '+r)}
if(PA.ids.length!==30||PA.GROUPS.flat().sort().join()!==PA.ids.slice().sort().join()||PA.ids.some(k=>!PA.AT[k]||PA.AT[k].some(r=>!(r[2]<=C[r[0]-1][r[1]-1]))))die('promises');{const f=Object.values(PA.AT).flat().map(String);if(new Set(f).size!==f.length)die('a verse with two promises')}
if([...VT.WORDS,...VT.PROMISES].some(k=>VT.VALUES.includes(k)&&VT.PROMISES.includes(k)))die('a promise named like a value');
const names=new Set();
for(const id of all){const x=VT.art(id),ids=[...x.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);if(/NaN|undefined/.test(x))die('drawing '+id);if(new Set(ids).size!==ids.length)die('a name twice in '+id);for(const m of x.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g))if(!ids.includes(m[1]||m[2]))die(id+' borrows '+(m[1]||m[2]));ids.forEach(q=>{if(names.has(q))die(q+' is used by two tiles');names.add(q)})}
/* the Key says how many designs there are, and its parts add up */
for(const l of ['en','zh','ms']){const w=require('../src/i18n.js').T[l].whyText,i=w.indexOf(String(all.length)),k=w.slice(i).match(/\d+/g).map(Number),sum=k.slice(1).reduce((a,b)=>a+b,l==='zh'?0:1);if(i<0||sum!==all.length){console.log('FAIL the count in the Key',l,sum);process.exit(1)}}
if(all.length!==343||new Set(all.map(VT.art)).size!==343||new Set(all.map(VT.fileName)).size!==343)die('designs '+all.length);
console.log(`words: ${Object.values(laid).reduce((a,b)=>a+b)} laid, ${hard} hard verses left without`);console.log(`PASS ${n} verses, 3 layouts each, all read back; ${sets.size} different sets; ${min} to ${max} numeral tiles each; ${used.size} of ${all.length} designs used; ${hidden} verses (Psalm 119:100 to 176) show their value tile only in the wall layout; clothing ${JSON.stringify(worn)}`);
