/* App icons, link picture, sample sets and the 136 printer files.  node tools/make_art.js   (needs: npm install @resvg/resvg-js) */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),VT=require('../src/tiles.js'),{Resvg}=require(process.env.RESVG||'@resvg/resvg-js');
const png=(svg,w,f)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),new Resvg(svg,{fitTo:{mode:'width',value:w}}).render().asPng())};
const icon=pad=>{const s=200+2*pad;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-s/2} ${-s/2} ${s} ${s}"><defs>${VT.DEFS}</defs><rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" fill="#7B1831"/>${VT.art('v-love')}</svg>`};
for(const [n,w,p] of [['favicon-64',64,0],['icon-192',192,0],['icon-512',512,0],['icon-maskable-512',512,34],['apple-touch-icon',180,6]])png(icon(p),w,`icons/verse-tiles-${n}.png`);
const at=(id,x,y,s)=>`<g transform="translate(${x+s/2} ${y+s/2}) scale(${s/200})">${VT.art(id)}</g>`;
const grid=VT.lay(VT.encode(43,3,16,'love'),'wall','love');let b='';const wide=[['v-peace',...grid[0].map((x,i)=>x),'v-peace'],...grid.slice(1,4).map((r,i)=>[i%2?'v-joy':'v-light',...r,i%2?'v-joy':'v-light']),['v-peace',...grid[4],'v-peace']];
const ts=121,g=5;wide.forEach((r,y)=>{const full=['ps',...r,'ps'];full.forEach((id,x)=>b+=at(id,(1200-(full.length*(ts+g)-g))/2+x*(ts+g),(630-(5*(ts+g)-g))/2+y*(ts+g),ts))});
png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><defs>${VT.DEFS}</defs><rect width="1200" height="630" fill="#FFFAF0"/>${b}</svg>`,1200,'icons/verse-tiles-og-image.png');
fs.mkdirSync(path.join(root,'tiles'),{recursive:true});for(const id of VT.allIds())fs.writeFileSync(path.join(root,'tiles',VT.fileName(id)+'.svg'),VT.tileSVG(id));
console.log('icons and',VT.allIds().length,'tile files written');
