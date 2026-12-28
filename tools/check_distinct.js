/* Which tiles look most alike at phone size? Draws every tile at 48 pixels and lists the closest pairs.   node tools/check_distinct.js [how many] */
const VT=require('../src/tiles.js'),{Resvg}=require(process.env.RESVG||'@resvg/resvg-js'),N=48,P={};
const ids=VT.allIds().filter(i=>!/^[bce]\d/.test(i)&&i!=='ps');ids.forEach(i=>P[i]=new Resvg(VT.tileSVG(i),{fitTo:{mode:'width',value:N}}).render().pixels);
const out=[];ids.forEach((a,x)=>ids.slice(x+1).forEach(b=>{let s=0,n=0;for(let y=7;y<N-7;y++)for(let z=7;z<N-7;z++){const i=(y*N+z)*4;s+=Math.abs(P[a][i]-P[b][i])+Math.abs(P[a][i+1]-P[b][i+1])+Math.abs(P[a][i+2]-P[b][i+2]);n+=3}out.push([s/n,a,b])}));
out.sort((a,b)=>a[0]-b[0]).slice(0,+process.argv[2]||40).forEach(q=>console.log(q[0].toFixed(1),q[1],q[2]));
