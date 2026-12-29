/* What the marks in the Chinese verses look like: node tools/zh_marks.js            how many verses of each tile carry a mark
   node tools/zh_marks.js way 25     each marked word with a letter on both sides, most common first; then verses without a mark, and marks by the second choice */
const fs=require("fs"),path=require("path"),R=path.join(__dirname,".."),W=require(R+"/src/wordlist.js"),Q=require(R+"/src/zhwords.js");
const K=fs.readFileSync(R+"/text/kjv-1.txt","utf8").trim().split("\n"),C=fs.readFileSync(R+"/text/cuv-1.txt","utf8").trim().split("\n"),N=require(R+"/src/counts.json"),U=require(R+"/src/unfit.js");
const at=[];N.forEach((c,b)=>c.forEach((n,i)=>{for(let v=1;v<=n;v++)at.push([b+1,i+1,v].join("-"))}));
const zh=i=>{if(C[i]===">")i++;while(C[i]==="<")i--;return C[i]};
function list(k){const o=[];K.forEach((s,i)=>{if(W.spots(s,k).length&&!U.off("d",k,...at[i].split("-").map(Number)))o.push([at[i],zh(i),s])});return o}
module.exports={list,W,Q};
if(require.main===module){const k=process.argv[2],n=+process.argv[3]||25;
 if(!k){let a=0,b=0;const o=W.ids.map(k=>{const l=list(k),m=l.filter(x=>Q.spots(x[1],k).length).length;a+=l.length;b+=m;return[k,m,l.length,Math.round(1000*m/l.length)/10]}).sort((x,y)=>x[3]-y[3]);console.log(o.map(x=>x[0]+" "+x[1]+"/"+x[2]+" "+x[3]+"%").join("\n"));console.log("all",b+"/"+a,(100*b/a).toFixed(1)+"%")}
 else{const l=list(k),c={},none=[],two=[];l.forEach(x=>{const s=Q.spots(x[1],k);if(!s.length){none.push(x);return}const first=new RegExp(Q.Z[k][0]);s.forEach(p=>{const w=x[1].slice(Math.max(0,p[0]-1),p[0])+"["+x[1].slice(p[0],p[0]+p[1])+"]"+x[1].slice(p[0]+p[1],p[0]+p[1]+1);c[w]=(c[w]||0)+1})});
  const e=Object.entries(c).sort((a,b)=>b[1]-a[1]);console.log(k,l.length,"none",none.length,"|",e.slice(0,n*8).map(x=>x[0]+x[1]).join(" "));none.slice(0,n).forEach(x=>console.log("  -",x[0],x[1],"|",x[2]))}}
