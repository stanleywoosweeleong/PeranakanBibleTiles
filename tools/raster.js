/* A tile as a small finished picture inside a larger one. Drawing a page of 66 tiles in one go takes minutes; this takes seconds. */
require('../src/glaze.js').fine(true);     /* the full glaze: softer edges than on the screen */
const VT=require('../src/tiles.js'),{Resvg}=require(process.env.RESVG||'@resvg/resvg-js'),seen={};
module.exports=zoom=>(id,x,y,s)=>{const w=Math.round(s*zoom),k=id+w;seen[k]=seen[k]||new Resvg(VT.tileSVG(id),{fitTo:{mode:'width',value:w}}).render().asPng().toString('base64');return `<image x="${x}" y="${y}" width="${s}" height="${s}" href="data:image/png;base64,${seen[k]}"/>`};
