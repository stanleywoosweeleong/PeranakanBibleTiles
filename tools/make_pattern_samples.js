/* The pictures that show the pattern-built tiles.  PATTERNS=1 node tools/make_pattern_samples.js out-folder old-src-folder */
const {Resvg}=require('@resvg/resvg-js'),fs=require('fs'),path=require('path'),[,,out,old]=process.argv,B=require('../src/tiles.js');
process.env.PATTERNS='';const A=require(path.resolve(old,'tiles.js'));
const png=(svg,w)=>new Resvg(svg,{fitTo:{mode:'width',value:w}}).render().asPng(),im=(V,id,x,y,S)=>`<image x="${x}" y="${y}" width="${S}" height="${S}" href="data:image/png;base64,${png(V.tileSVG(id),S).toString('base64')}"/>`;
const page=(W,H,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="DejaVu Serif"><rect width="${W}" height="${H}" fill="#FBF6EA"/>${b}</svg>`;
const ids=[['d-vine','Vine'],['d-shepherd','Shepherd'],['d-cup','Cup'],['d-house','House'],['d-ship','Ship'],['q-never','Never separated'],['k19','Psalms'],['k01','Genesis']],S=300,g=14,CW=2*S+g+44,W=2*CW+16,RH=S+62;
let b=`<text x="30" y="56" font-size="38" font-weight="bold" fill="#6B1220">Picture (left) and pattern (right)</text>`;
ids.forEach(([id,n],i)=>{const x=30+(i%2)*CW,y=84+Math.floor(i/2)*RH;b+=im(A,id,x,y,S)+im(B,id,x+S+g,y,S)+`<text x="${x}" y="${y+S+36}" font-size="27" fill="#2B1118">${n}</text>`});
fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'picture-and-pattern.png'),png(page(W,84+4*RH,b),W));
const v=B.setSVG(B.lay(B.encode(43,15,5,'word'),'square','word',['vine','tree','fruit'],B.wearOf(43,15,5)),{px:1000});fs.writeFileSync(path.join(out,'whole-verse-john-15-5.png'),png(v,1000));
const T=260;let w='';['d-vine','d-shepherd'].forEach((id,k)=>{for(let y=0;y<3;y++)for(let x=0;x<2;x++)w+=im(B,id,(k*2+x)*T+(k?24:0),y*T,T)});fs.writeFileSync(path.join(out,'laid-as-a-wall.png'),png(page(4*T+24,3*T,w),4*T+24));
/* the same verse as a phone shows it */
fs.writeFileSync(path.join(process.env.TMP_OUT||out,'phone-size.png'),png(v,340));
