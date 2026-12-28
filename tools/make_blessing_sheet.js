/* One picture of all the blessings (src/bless.js), in three languages with their references, grouped by faith, hope and love,
   for someone to check.  node tools/make_blessing_sheet.js <out.png> */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),{Resvg}=require('@resvg/resvg-js'),VT=require('../src/tiles.js'),B=require('../src/bless.js'),AVB=require('../src/avb.js'),{T,BOOKS}=require('../src/i18n.js'),C=require('../src/counts.json');require('../src/i18n-more.js');
const file=k=>fs.readFileSync(path.join(root,'text',k+'-1.txt'),'utf8').split('\n'),K=file('kjv'),Z=file('cuv'),at=(b,c,v)=>{let i=0;for(let a=0;a<b-1;a++)i+=C[a].reduce((x,y)=>x+y);for(let a=0;a<c-1;a++)i+=C[b-1][a];return i+v-1};
const W=1860,M=44,G=36,CW=(W-2*M-2*G)/3,Q=[['en','English','King James Version'],['zh','中文','和合本'],['ms','Malay','AVB']],esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),F={en:'DejaVu Serif,serif',zh:'Noto Serif CJK SC,Noto Sans CJK SC',ms:'DejaVu Serif,serif'};
const wide=ch=>/[\u3000-\u9fff\uff00-\uffef]/.test(ch)?1:/[A-Zmw]/.test(ch)?.87:/[iljt.,;:'’ ]/.test(ch)?.4:.63;
const wrap=(s,z,w)=>{const o=[];let l='',n=0;(s.match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+\s*|\s+/g)||[]).forEach(t=>{const q=[...t].reduce((a,c)=>a+wide(c),0)*z;if(n+q>w&&l&&!/^[，。；：、！）”’]/.test(t)){o.push(l);l='';n=0}l+=t;n+=q});if(l)o.push(l);return o};
const word=(r,l)=>l==='en'?K[at(...r)]:l==='zh'?Z[at(...r)]:AVB[r.join('-')],ref=(r,l)=>(l==='en'&&r[0]===19?'Psalm':BOOKS[l][r[0]-1])+' '+r[1]+':'+r[2];
let y=56,b='';const tx=(x,z,s,l,o='')=>{b+=`<text x="${x}" y="${y}" font-size="${z}" font-family="${F[l]}" ${o}>${esc(s)}</text>`};
b+=`<image x="${M}" y="${y-10}" width="200" height="200" href="data:image/png;base64,${new Resvg(VT.tileSVG('v-word'),{fitTo:{mode:'width',value:400}}).render().asPng().toString('base64')}"/>`;
y+=36;tx(M+232,44,'A blessing for you  ·  给您的祝福  ·  Berkat untuk anda','zh','font-weight="bold" fill="#6B1220"');y+=52;
for(const s of ['18 verses that the app gives as a blessing, under a verse that has no tile of its own.','They stand under this heading, apart from the verse, so that nobody takes them for its meaning.','The tile stands for faith, hope and love, 1 Corinthians 13:13.']){tx(M+232,25,s,'en','fill="#2B1118"');y+=38}
y+=36;Q.forEach(([l,n,v],i)=>tx(M+i*(CW+G),25,n+', '+v,'zh','font-weight="bold" fill="#1C5141"'));y+=26;
for(const [k,names] of [['faith',['Faith','信','Iman']],['hope',['Hope','望','Harapan']],['love',['Love','爱','Kasih']]]){
  b+=`<rect x="${M-16}" y="${y}" width="${W-2*M+32}" height="54" rx="6" fill="#6B1220"/>`;y+=38;names.forEach((s,i)=>tx(M+i*(CW+G),31,s,'zh','font-weight="bold" fill="#FFF8E6"'));y+=46;
  B[k].forEach((r,n)=>{const top=y;let end=y;Q.forEach(([l],i)=>{y=top+10;tx(M+i*(CW+G),25,ref(r,l),'zh','font-weight="bold" fill="#8A2434"');y+=35;for(const s of wrap(word(r,l),l==='zh'?27:24.5,CW)){tx(M+i*(CW+G),l==='zh'?27:24.5,s,l,'fill="#2B1118"');y+=36}end=Math.max(end,y)});y=end+2;if(n<5)b+=`<rect x="${M}" y="${y-18}" width="${W-2*M}" height="1.5" fill="#D8C7A0"/>`;y+=n<5?20:-6})}
y+=30;tx(M,22,'King James Version. 和合本。 '+T.ms.srcAvb+'. Each verse stands as printed; the quotation marks of Numbers 6:24 open there and close in 6:26.','zh','fill="#2B1118"');y+=36;
fs.writeFileSync(process.argv[2],new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${Math.round(y)}"><rect width="${W}" height="${Math.round(y)}" fill="#FBF6EA"/>${b}</svg>`,{fitTo:{mode:'width',value:W}}).render().asPng());console.log(W+' x '+Math.round(y));
