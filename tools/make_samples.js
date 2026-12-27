/* The pictures in samples/.  RESVG=<path to @resvg/resvg-js> node tools/make_samples.js */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),VT=require('../src/tiles.js'),K=require('../src/keypic.js'),{T,BOOKS}=require('../src/i18n.js'),{MEAN}=require('../src/meanings.js'),C=require('../src/counts.json'),{Resvg}=require(process.env.RESVG||'@resvg/resvg-js');
const KJV=fs.readFileSync(path.join(root,'text/kjv-1.txt'),'utf8').split('\n'),verse=(b,c,v)=>KJV[C.slice(0,b-1).flat().concat(C[b-1].slice(0,c-1)).reduce((x,y)=>x+y,0)+v-1];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const save=(f,svg,w)=>fs.writeFileSync(path.join(root,'samples',f),new Resvg(svg,w?{fitTo:{mode:'width',value:w}}:{}).render().asPng());
const tile=(id,x,y,s)=>`<g transform="translate(${x+s/2} ${y+s/2}) scale(${s/200})">${VT.art(id)}</g>`;
const set=(b,c,v,val,x,y,s)=>VT.encode(b,c,v,val).map((r,j)=>r.map((id,i)=>tile(id,x+i*(s+8),y+j*(s+8),s)).join('')).join('');
const text=(x,y,s,size,o='')=>`<text x="${x}" y="${y}" font-size="${size}" font-family="DejaVu Serif" fill="#2B1118" text-anchor="middle" ${o}>${esc(s)}</text>`,B='font-weight="700"';
const wrap=(s,n)=>s.split(' ').reduce((a,w)=>{const l=a[a.length-1];if((l+' '+w).length>n)a.push(w);else a[a.length-1]=l?l+' '+w:w;return a},['']);
const page=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs>${VT.DEFS}</defs><rect width="${w}" height="${h}" fill="#FFFAF0"/>${b}</svg>`;
fs.mkdirSync(path.join(root,'samples'),{recursive:true});
/* all 66 book tiles, with names and what they stand for */
let b=text(900,74,'The 66 book tiles',46,B);BOOKS.en.forEach((n,i)=>{const x=24+(i%6)*294,y=104+Math.floor(i/6)*376;b+=tile(VT.bookId(i+1),x+12,y,270)+text(x+147,y+303,n,26,B)+wrap(MEAN.en[i],25).map((s,j)=>text(x+147,y+329+j*23,s,19.5)).join('')});
save('book-tiles-all-66.png',page(1800,104+11*376+4,b));
/* one verse with a word beside each row */
const row=(y,h,s)=>`<text x="748" y="${y}" font-size="38" font-weight="700" font-family="DejaVu Serif" fill="${h[1]}">${h[0]}</text>`+s.map((q,i)=>`<text x="748" y="${y+46+i*38}" font-size="27" font-family="DejaVu Serif" fill="#2B1118">${esc(q)}</text>`).join('');
const one=(f,title,b,c,v,val,rows)=>{const q=wrap('“'+verse(b,c,v)+'”',68),H=['#96640A','#7B1831','#26306B'];save(f,page(1360,870+q.length*44,text(680,78,title,56,B)+set(b,c,v,val,40,120,220)+rows.map((r,j)=>row(196+j*228,[r[0],H[j]],r.slice(1))).join('')+q.map((s,i)=>text(680,868+i*44,s,29)).join('')))};
one('john-3-16.png','John 3:16',43,3,16,'love',[['Gold: John','4 and 3 petals, book 43, with','the vine of John between them'],['Maroon: chapter 3','3 petals, with the love tile','on each side'],['Blue: verse 16','1 petal and 6 petals, with the','kebaya in the free place']]);
one('psalm-147-3.png','Psalm 147:3',19,147,3,'healing',[['Gold: Psalms','1 and 9 petals, book 19, with','the harps of Psalms between them'],['Maroon: chapter 147','1, 4 and 7 petals'],['Blue: verse 3','3 petals. The chapter is full, so','the healing tile stands here']]);
/* four verses */
b='';[[62,4,19,'love'],[43,14,27,'peace'],[45,15,13,'hope'],[28,14,4,'healing']].forEach(([k,c,v,val],i)=>{const x=i%2*640,y=i>1?920:0;b+=text(x+320,y+66,`${BOOKS.en[k-1]} ${c}:${v} · ${T.en.v[val]}`,40,B)+set(k,c,v,val,x+48,y+95,176)+wrap('“'+verse(k,c,v)+'”',32).map((s,j)=>text(x+320,y+690+j*36,s,27)).join('')});
save('four-verses.png',page(1280,1860,b));
/* the clothing tiles by name */
const DRESS=['kebaya','kerosang','pending','sarong','manek'],MY={kebaya:'',kerosang:'',pending:'tali pinggang',sarong:'',manek:'kasut manek'};b=text(800,74,'The five clothing tiles',46,B);
DRESS.forEach((k,i)=>{const x=(i<3?30:290)+(i%3)*520,y=i<3?104:704;b+=tile('w-'+k,x+30,y,440)+text(x+250,y+486,T.en.w[k]+(MY[k]?' ('+MY[k]+')':''),30,B)+wrap(T.en.wd[k],34).map((s,j)=>text(x+250,y+522+j*30,s,24)).join('')});
save('clothing-tiles.png',page(1600,1320,b));
/* whole verses, before and after */
const mini=(g,x,y,s)=>g.map((r,j)=>r.map((id,i)=>tile(id,x+i*(s+5),y+j*(s+5),s)).join('')).join(''),old=g=>g.map(r=>r.map((t,i)=>t[0]!=='w'?t:i===1?'ps':'v-none')),PM='<rect x="-100" y="-100" width="200" height="200" fill="url(#vt-pm)"/>';
const before=(g,x,y,s)=>old(g).map((r,j)=>r.map((id,i)=>id==='v-none'?`<g transform="translate(${x+i*(s+5)+s/2} ${y+j*(s+5)+s/2}) scale(${s/200})">${PM}</g>`:tile(id,x+i*(s+5),y+j*(s+5),s)).join('')).join('');
b=text(960,70,'Whole verses, before and after',46,B)+`<text x="50" y="128" font-size="30" font-weight="700" font-family="DejaVu Serif" fill="#7B1831">Before</text><text x="50" y="640" font-size="30" font-weight="700" font-family="DejaVu Serif" fill="#7B1831">Now</text>`;
[[43,3,16,'love'],[43,14,27,'peace'],[28,14,4,'healing'],[62,4,19,'love'],[45,15,13,'hope']].forEach(([k,c,v,val],i)=>{const g=VT.encode(k,c,v,val),x=50+i*368;b+=before(g,x,148,112)+mini(g,x,660,112)+text(x+173,540,BOOKS.en[k-1]+' '+c+':'+v,26,B)+text(x+173,1052,'with the '+T.en.w[g[2].find(t=>t[0]==='w').slice(2)].toLowerCase(),24)});
b+=text(960,1150,'The Wall layout, John 3:16, dressed from top to bottom',34,B)+mini(VT.lay(VT.encode(43,3,16,'love'),'wall','love'),565,1180,154);
save('verses-with-clothing.png',page(1920,2010,b));
save('short-and-long-verse.png',page(1600,960,set(43,11,35,'love',60,50,232)+set(17,8,9,'word',828,50,232)+text(416,838,'John 11:35',40,B)+text(416,892,'“Jesus wept.” The shortest verse: 9 letters',28)+text(1184,838,'Esther 8:9',40,B)+text(1184,892,'The longest verse: 426 letters',28)));
save('key-english.png',K(T.en,BOOKS.en,VT).replace(/font-family="Georgia[^"]*"/g,'font-family="DejaVu Serif"').replace(/font-family="system[^"]*"/g,'font-family="DejaVu Sans"'),1400);
save('wall-1-john-4-19.png',VT.setSVG(VT.lay(VT.encode(62,4,19,'love'),'wall','love')),1400);
console.log('samples written');
