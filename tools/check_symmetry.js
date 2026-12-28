/* How even is each tile? Draws every tile small and compares it with itself, mirrored left to right and turned a quarter.
   node tools/check_symmetry.js [id pattern]     0 = exactly the same; the two numbers are the share of the tile (in %) that differs. */
const VT=require('../src/tiles.js'),{Resvg}=require(process.env.RESVG||'@resvg/resvg-js'),N=120;
function measure(id){const px=new Resvg(VT.tileSVG(id),{fitTo:{mode:'width',value:N}}).render().pixels,at=(x,y)=>(y*N+x)*4;let m=0,t=0;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=at(x,y),d=b=>Math.max(...[0,1,2].map(k=>Math.abs(px[a+k]-px[b+k])))>60;if(d(at(N-1-x,y)))m++;if(d(at(N-1-y,x)))t++}
 return [m,t].map(v=>Math.round(v/N/N*1000)/10)}
module.exports=measure;
if(require.main===module){const re=new RegExp(process.argv[2]||'.');VT.allIds().filter(i=>re.test(i)).forEach(i=>{const [m,t]=measure(i);console.log(i.padEnd(14),'mirror',String(m).padStart(5),' quarter turn',String(t).padStart(5))})}
