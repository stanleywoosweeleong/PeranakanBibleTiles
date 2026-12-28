/* The tile code, checked on every verse in the Bible.  node tests/code-test.js */
const VT=require('../src/tiles.js'),C=require('../src/counts.json');let n=0,sets=new Set(),used=new Set(),min=9,max=0;
let hidden=0;const worn={};const die=m=>{console.error('FAIL',m);process.exit(1)};
C.forEach((bk,b)=>bk.forEach((vs,c)=>{for(let v=1;v<=vs;v++){const val=VT.VALUES[n%VT.VALUES.length],g=VT.encode(b+1,c+1,v,val);
  if(g.length!==3||g.some(r=>r.length!==3))die('not nine tiles');
  const bare=g.flat().filter(t=>!/^[vw]-/.test(t)).join();if(sets.has(bare))die('two verses share a set '+bare);sets.add(bare);
  for(const l of ['square','row','wall']){const t=VT.lay(g,l,val).flat(),d=VT.decode(t);if(!d||d.b!==b+1||d.c!==c+1||d.v!==v||(VT.hasValue(c+1,v)||l==='wall'?d.value!==val:d.value!==null))die(`${b+1} ${c+1}:${v} ${l}`);t.forEach(x=>used.add(x))}
  if(!VT.hasValue(c+1,v)){hidden++;if(b!==18||c!==118||v<100)die('value missing')}else if(!g[1].concat(g[2]).includes('v-'+val))die('no value tile');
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
const {Resvg}=require('@resvg/resvg-js');for(const p of 'bce')for(let d=0;d<10;d++){const r=new Resvg(VT.tileSVG(p+d),{fitTo:{mode:'width',value:800}}).render(),px=r.pixels,at=(x,y)=>{const i=(Math.round(y*4)*800+Math.round(x*4))*4;return px[i]+px[i+1]+px[i+2]};
  for(let side=0;side<4;side++){let run=0,out='';const g=at(100,8),spot=u=>{let x=u-100,y=-86.2;for(let k=0;k<side;k++)[x,y]=[-y,x];return at(100+x,100+y)};const back=(()=>{let x=0,y=-95;for(let k=0;k<side;k++)[x,y]=[-y,x];return at(100+x,100+y)})();
    for(let u=33;u<=167;u+=.25){const on=p==='b'?spot(u)<back-85:spot(u)>back+200;if(on)run+=.25;else{if(run>3)out+=run<11?'.':'-';run=0}}if(out!==VT.MORSE[d])die(p+d+' side '+side+' reads '+out)}}
if(JSON.stringify(VT.decode(['k43','c3','e1','e6']))!=='{"b":43,"c":3,"v":16,"value":null}')die('book tile alone');
for(const w of VT.WEAR)if(/#(AF7A1E|8F1B29|27448C)/.test(VT.art('w-'+w).split('</linearGradient>')[0].slice(0,900)))die('clothing looks like a number '+w);
const names=new Set();
for(const id of all){const x=VT.art(id),ids=[...x.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);if(/NaN|undefined/.test(x))die('drawing '+id);if(new Set(ids).size!==ids.length)die('a name twice in '+id);for(const m of x.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g))if(!ids.includes(m[1]||m[2]))die(id+' borrows '+(m[1]||m[2]));ids.forEach(q=>{if(names.has(q))die(q+' is used by two tiles');names.add(q)})}
if(all.length!==136||new Set(all.map(VT.art)).size!==136||new Set(all.map(VT.fileName)).size!==136)die('designs '+all.length);
console.log(`PASS ${n} verses, 3 layouts each, all read back; ${sets.size} different sets; ${min} to ${max} numeral tiles each; ${used.size} of ${all.length} designs used; ${hidden} verses (Psalm 119:100 to 176) show their value tile only in the wall layout; clothing ${JSON.stringify(worn)}`);
