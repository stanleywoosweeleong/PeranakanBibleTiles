/* Pictures of the whole set with names, for showing people.  node tools/make_sheets.js <folder> */
const fs=require('fs'),path=require('path'),{Resvg}=require('@resvg/resvg-js'),VT=require('../src/tiles.js'),{T,BOOKS}=require('../src/i18n.js');require('../src/i18n-more.js');
const E=T.en,W=require('../src/wordlist.js'),P=require('../src/promises.js'),out=process.argv[2],esc=s=>s.replace(/&/g,'&amp;');fs.mkdirSync(out,{recursive:true});
const wrap=(s,n)=>{const o=[''];s.split(' ').forEach(w=>{const l=o[o.length-1];if((l+' '+w).trim().length>n&&l)o.push(w);else o[o.length-1]=(l+' '+w).trim()});return o};
function sheet(file,title,groups,c){const S=210,g=16,w=40+c*(S+g)-g+40;let y=70,b=`<text x="40" y="64" font-size="42" font-weight="bold" fill="#6B1220">${esc(title)}</text>`;
  groups.forEach(([h,items])=>{y+=54;b+=`<text x="40" y="${y}" font-size="29" font-weight="bold" fill="#2B1118">${esc(h)}</text>`;y+=18;items.forEach(([id,name],i)=>{const x=40+(i%c)*(S+g),yy=y+Math.floor(i/c)*(S+66),p=new Resvg(VT.tileSVG(id),{fitTo:{mode:'width',value:S}}).render().asPng().toString('base64');b+=`<image x="${x}" y="${yy}" width="${S}" height="${S}" href="data:image/png;base64,${p}"/>`;wrap(name,18).slice(0,2).forEach((l,k)=>b+=`<text x="${x+S/2}" y="${yy+S+24+k*22}" font-size="19" text-anchor="middle" fill="#2B1118">${esc(l)}</text>`)});y+=Math.ceil(items.length/c)*(S+66)});
  fs.writeFileSync(path.join(out,file),new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${y+16}" font-family="DejaVu Serif, serif"><rect width="${w}" height="${y+16}" fill="#FBF6EA"/>${b}</svg>`,{fitTo:{mode:'width',value:w}}).render().asPng())}
const cut=[['The Law',1,5],['History',6,17],['Poetry and wisdom',18,22],['The prophets',23,39],['The Gospels and Acts',40,44],['The letters',45,65],['Revelation',66,66]];
const B=(BOOKS.en||BOOKS);
sheet('66-book-tiles.png','The 66 books',cut.map(([h,a,z])=>[h,Array.from({length:z-a+1},(_,i)=>[VT.bookId(a+i),B[a+i-1]])]),6);
sheet('80-word-tiles.png','80 words of the Bible',W.GROUPS.map((g,i)=>[(E.dg||[])[i]||'',g.map(k=>['d-'+k,E.d[k]])]),6);
sheet('30-promise-tiles.png','30 promises of God',P.GROUPS.map((g,i)=>[(E.qg||[])[i]||'',g.map(k=>['q-'+k,E.q[k]])]),6);
