/* App icons, link picture, sample sets and the printer files of every tile.  node tools/make_art.js   (needs: npm install @resvg/resvg-js)
   Afterwards make the files small, since every phone fetches them: the icons in 256 colours, and verse-tiles-preview.png as a JPEG of quality 85 in
   icons/verse-tiles-preview.jpg (WhatsApp takes no link picture above 600 KB; under a new name it also forgets the old one). */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),VT=require('../src/tiles.js'),tileOf=require('./raster.js'),{Resvg}=require(process.env.RESVG||'@resvg/resvg-js');
const png=(svg,w,f)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),new Resvg(svg,{fitTo:{mode:'width',value:w}}).render().asPng())};
const icon=pad=>{const s=200+2*pad;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-s/2} ${-s/2} ${s} ${s}"><rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" fill="#5E0F1D"/>${VT.place('v-love',-100,-100,200)}</svg>`};
for(const [n,w,p] of [['favicon-64',64,0],['icon-192',192,0],['icon-512',512,0],['icon-maskable-512',512,34],['apple-touch-icon',180,6]])png(icon(p),w,`icons/verse-tiles-${n}.png`);
const at=require('./raster.js')(1);
const grid=VT.lay(VT.encode(43,3,16,'love'),'wall','love');let b='';const wide=[['v-peace',...grid[0].map((x,i)=>x),'v-peace'],...grid.slice(1,4).map((r,i)=>[i%2?'v-joy':'v-light',...r,i%2?'v-joy':'v-light']),['v-peace',...grid[4],'v-peace']];
const ts=121,g=5;wide.forEach((r,y)=>{const full=['ps',...r,'ps'];full.forEach((id,x)=>b+=at(id,(1200-(full.length*(ts+g)-g))/2+x*(ts+g),(630-(5*(ts+g)-g))/2+y*(ts+g),ts))});
png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#FFFAF0"/>${b}</svg>`,1200,'verse-tiles-preview.png');
fs.mkdirSync(path.join(root,'tiles'),{recursive:true});for(const id of VT.allIds())fs.writeFileSync(path.join(root,'tiles',VT.fileName(id)+'.svg'),VT.tileSVG(id));
console.log('icons and',VT.allIds().length,'tile files written');
