/* One picture of the five great-day tiles, for someone to check: name and meaning in three languages, where the
   sign comes from, the verses that start with it, how many verses take it.  node tools/make_days_sheet.js <out.png> */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),{Resvg}=require('@resvg/resvg-js'),VT=require('../src/tiles.js'),M=require('../src/match.js'),UF=require('../src/unfit.js'),{T,BOOKS}=require('../src/i18n.js'),C=require('../src/counts.json'),P=require('../src/promises.js');require('../src/i18n-more.js');
const L=fs.readFileSync(path.join(root,'text/kjv-1.txt'),'utf8').split('\n'),at=(b,c,v)=>{let i=0;for(let a=0;a<b-1;a++)i+=C[a].reduce((x,y)=>x+y);for(let a=0;a<c-1;a++)i+=C[b-1][a];return L[i+v-1]};
const ref=r=>(r[0]===19?'Psalm':BOOKS.en[r[0]-1])+' '+r[1]+':'+r[2],esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),W=1400,X=420,F='Noto Serif CJK SC,Noto Sans CJK SC,DejaVu Serif,serif';
const wide=ch=>/[\u3000-\u9fff\uff00-\uffef]/.test(ch)?1:/[A-Zmw]/.test(ch)?.86:/[iljt.,;:'’ ]/.test(ch)?.4:.63;
const wrap=(s,z,w)=>{const o=[];let l='',n=0;(s.match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+\s*|\s+/g)||[]).forEach(t=>{const q=[...t].reduce((a,c)=>a+wide(c),0)*z;if(n+q>w&&l&&!/^[，。；：、）”]/.test(t)){o.push(l);l='';n=0}l+=t;n+=q});if(l)o.push(l);return o};
const took={};{let i=0;C.forEach((B,b)=>B.forEach((n,c)=>{for(let v=1;v<=n;v++){const h=M.HAND[[b+1,c+1,v].join('-')]||[],promise=P.ids.some(k=>P.AT[k].some(q=>q.join()===[b+1,c+1,v].join())),k=h[0]||(promise?'promise':(M.read(L[i]).filter(x=>!UF.off('v',x.value,b+1,c+1,v))[0]||{}).value);i++;(took[k]=took[k]||[]).push([b+1,c+1,v])}}))}
/* fourteen verses spread evenly over all that take the tile */
const some=k=>{const a=(took[k]||[]).filter(r=>!M.READY[k].some(q=>q.join()===r.join()));return a.length<15?a:Array.from({length:14},(_,i)=>a[Math.floor((i+.5)*a.length/14)])};
let y=78,b='';const tx=(s,z,c,o='')=>{wrap(s,z,W-X-50).forEach(l=>{b+=`<text x="${X}" y="${y}" font-size="${z}" fill="${c||'#2B1118'}" ${o}>${esc(l)}</text>`;y+=z*1.42})};
b+=`<text x="40" y="${y}" font-size="46" font-weight="bold" fill="#6B1220">The great days: five tiles to check</text>`;y+=44;b+=`<text x="40" y="${y}" font-size="25" fill="#2B1118">Meanings and verses chosen for this app. Bible text: King James Version.</text>`;y+=30;
VT.GROUPS[6].forEach(k=>{const top=y;y+=48;b+=`<rect x="24" y="${top}" width="${W-48}" height="@@" rx="10" fill="#FFFDF8" stroke="#C9B48A" stroke-width="2"/>`;
 b+=`<image x="48" y="${top+26}" width="330" height="330" href="data:image/png;base64,${new Resvg(VT.tileSVG('v-'+k),{fitTo:{mode:'width',value:660}}).render().asPng().toString('base64')}"/>`;
 tx(`${T.en.v[k]} · ${T.zh.v[k]} · ${T.ms.v[k]}`,34,'#6B1220','font-weight="bold"');y+=2;tx(T.en.vd[k],25);tx(T.zh.vd[k],25);tx(T.ms.vd[k],25);y+=8;
 const R=M.READY[k];tx('Sign from: '+ref(M.SIGN[k]?M.SIGN[k][0]:R[0]),24,'#1C5141');tx(ref(R[0])+': '+at(...R[0]),24);tx('Offered first with it: '+R.slice(1).map(ref).join(', ')+'.',24);tx(`${took[k].length} verses take this tile. Some of them: ${some(k).map(ref).join(', ')}.`,24);
 
 y=Math.max(y,top+376)+4;b=b.replace('@@',Math.round(y-top));y+=22});
const nm=k=>{const q=M.GREAT[k].tile,l=q.slice(2),of=X=>({v:X.v,d:X.d,q:X.q})[q[0]][l];return `${T.en.gd[k][0]} · ${T.zh.gd[k][0]} · ${T.ms.gd[k][0]}: the tile ${of(T.en)} (${M.GREAT[k].at.map(ref).join(', ')})`};
y+=26;b+=`<text x="40" y="${y}" font-size="28" font-weight="bold" fill="#6B1220">Four more days in the same list, on tiles that were there before</text>`;y+=42;['baptism','friday','easter','again'].forEach(k=>{wrap(nm(k),24,1640).forEach(l=>{b+=`<text x="40" y="${y}" font-size="24" fill="#2B1118">${esc(l)}</text>`;y+=34})});y+=16;
fs.writeFileSync(process.argv[2],new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${Math.round(y+10)}" font-family="${F}"><rect width="${W}" height="${Math.round(y+10)}" fill="#FBF6EA"/>${b}</svg>`,{fitTo:{mode:'width',value:W}}).render().asPng());console.log(VT.GROUPS[6].map(k=>k+' '+(took[k]||[]).length).join(', '));
