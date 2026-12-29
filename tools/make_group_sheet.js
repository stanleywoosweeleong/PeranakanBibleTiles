/* One picture of a whole group of new tiles for someone to check: name and sign in three languages, the verses, and what was kept out.
   node tools/make_group_sheet.js give <out.png>            the sheet
   node tools/make_group_sheet.js give <out.png> picture    only the tiles with their names, Chinese and English
   SHEETS holds the words of each sheet; the names, signs and verses come from the source. */
const fs=require('fs'),path=require('path'),{Resvg}=require('@resvg/resvg-js'),VT=require('../src/tiles.js'),M=require('../src/match.js'),{T,BOOKS}=require('../src/i18n.js');
const ref=r=>(r[0]===19?'Psalm':BOOKS.en[r[0]-1])+' '+r[1]+':'+r[2],L=['en','zh','ms'],E=T.en;
const SHEETS={
 give:{ids:['cheer','tithe','mites','secret','pity','cost','perfume','yourself'],title:'Giving and offering: 8 new tiles, to check',
  out:{cheer:'2 Corinthians 9:6 and 9:8 and other verses read as a promise of a return for a gift',tithe:'verses that accuse, such as Malachi 3:8. Churches differ on the tithe today; the app says only what Israel brought, and shows Malachi 3:10 as it is written',mites:'any word that presses people who have little to give more',secret:'Proverbs 21:14, a gift given to turn away anger',pity:'the English word “charity”, which in the King James Bible means love. Proverbs 19:17 stands as it is written, with no promise added',
   cost:'an altar or fire in the drawing. Genesis 22 keeps its own tiles',perfume:'Luke 7, which tells of another woman in another house',yourself:'an altar or burning in the drawing'},
  end:['No payment, link, organisation or amount stands beside these verses, and nothing says that giving makes anyone rich.','Two small copper coins, the widow’s, are the only coins drawn.','To ask: is what the app says on the tithe right for your church?']},
 free:{ids:['free','bonds','spiritual','rich','supplied'],title:'Freedom and blessing in Christ: 5 new tiles, to check',
  out:{free:'verses where “free” means only not a slave, or a free gift. Addiction keeps its own tile, Set free (John 8:36)',bonds:'any person in chains; bonds that mean marriage, a treaty or a prison in a story of guilt',spiritual:'any promise of money or success',rich:'gold, coins and treasure in the drawing, and any word that faith makes anyone wealthy; 1 Timothy 6:9 warns of it',supplied:'the word “riches” alone. The promise tile Daily needs still leads on Matthew 6:33'},
  end:['The app says of being rich in Christ: “He became poor for us. These riches are his grace, not money.”','To ask: do these five say it the way your church teaches it?']},
 disciple:{ids:['obey','teach','account','answer'],title:'Growing as a disciple: 3 new tiles beside Obedience, to check',
  out:{obey:'nothing new: this tile was there before',teach:'Proverbs 12:1 and 13:18, which shame the person',account:'any verse where one person rules another, such as Hebrews 13:17, and any drawing like a weapon; the iron is two farm hoes',answer:'verses that threaten, such as Matthew 12:36 and Luke 12:47-48. Judgment keeps its own tile. A verse of hope, 1 John 2:1, always stands beside this one'},
  end:['To ask: is a verse of hope beside “Accountable to God” right?']}
};
const [,,key,out,picture]=process.argv,G=SHEETS[key];if(!G||!out){console.error('node tools/make_group_sheet.js '+Object.keys(SHEETS).join('|')+' <out.png> [picture]');process.exit(1)}
const id=k=>/^[vqd]-/.test(k)?k:'v-'+k,name=(l,k)=>{const i=id(k);return T[l][i[0]][i.slice(2)]},says=(l,k)=>{const i=id(k),x=i.slice(2);return (i[0]==='v'?T[l].vd[x]:i[0]==='d'?T[l].ds[x]:T[l].qw[x]).split('\n')};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),F='Noto Serif CJK SC,Noto Sans CJK SC,DejaVu Serif,serif',big='font-weight="bold"',HAN=/[\u3000-\u9fff\uff00-\uffef]/;
const wide=ch=>HAN.test(ch)?1:/[A-Zmw]/.test(ch)?.86:/[iljt.,;:'’ ]/.test(ch)?.4:.63;
const wrap=(s,z,w)=>{const o=[];let l='',n=0;(s.match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+\s*|\s+/g)||[]).forEach(t=>{const q=[...t].reduce((a,c)=>a+wide(c),0)*z;if(n+q>w&&l&&!/^[，。；：、）”]/.test(t)){o.push(l);l='';n=0}l+=t;n+=q});if(l)o.push(l);return o};
const png=(i,w)=>'data:image/png;base64,'+new Resvg(VT.tileSVG(i),{fitTo:{mode:'width',value:w}}).render().asPng().toString('base64');
const save=(W,H,b)=>fs.writeFileSync(out,new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="${F}"><rect width="${W}" height="${H}" fill="#FBF6EA"/>${b}</svg>`,{fitTo:{mode:'width',value:W}}).render().asPng());
if(picture){const n=G.ids.length,c=G.cols||(n<=4?2:n%4===0?4:n<=6?3:n<=10?5:4),S=c>3?330:420,g=26,W=c*(S+g)+g,rows=Math.ceil(n/c);let b='';G.ids.forEach((k,i)=>{const r=Math.floor(i/c),inRow=r===rows-1?n-r*c:c,x=g+(i%c)*(S+g)+(c-inRow)*(S+g)/2,y=g+r*(S+116);
  b+=`<image x="${x}" y="${y}" width="${S}" height="${S}" href="${png(id(k),S*1.5)}"/><text x="${x+S/2}" y="${y+S+42}" font-size="32" text-anchor="middle" ${big} fill="#6B1220">${esc(name('zh',k))}</text>`+wrap(name('en',k),23,S+10).slice(0,2).map((s,j)=>`<text x="${x+S/2}" y="${y+S+74+j*26}" font-size="23" text-anchor="middle" fill="#2B1118">${esc(s)}</text>`).join('')});save(W,g+rows*(S+116),b);process.exit()}
const W=1400,X=330;let y=78,b='';const tx=(s,z,c,o='',x=X)=>{wrap(s,z,W-x-50).forEach(l=>{b+=`<text x="${x}" y="${y}" font-size="${z}" fill="${c||'#2B1118'}" ${o}>${esc(l)}</text>`;y+=z*1.4})};
tx(G.title,46,'#6B1220',big,40);tx('Signs and verses chosen for this app, not by the church. King James Version.',25,'','',40);
G.ids.forEach(k=>{const top=y;y+=44;b+=`<rect x="24" y="${top}" width="${W-48}" height="@@" rx="10" fill="#FFFDF8" stroke="#C9B48A" stroke-width="2"/><image x="44" y="${top+20}" width="256" height="256" href="${png(id(k),512)}"/>`;
 {const nm=L.map(l=>name(l,k)).join(' · ');let z=32;while(z>27&&wrap(nm,z,W-X-50).length>1)z--;tx(nm.replace(/ /g,'\u00a0'),z,'#6B1220',big)}L.forEach(l=>tx(says(l,k).join(l==='zh'?'；':'; '),23));const at=(G.at&&G.at[k])||M.READY[k].map(ref).join(', ')+'. In all '+Object.values(M.HAND).filter(a=>a.includes(k)).length+' verses';tx('Verses: '+at+'.',23,'#1C5141');tx('Kept out: '+G.out[k]+'.',23);
 y=Math.max(y-10,top+296)+2;b=b.replace('@@',Math.round(y-top));y+=18});
y+=26;(G.end||[]).forEach(s=>tx(s,25,'',/^To ask/.test(s)?big:'',40));save(W,Math.round(y+10),b);
