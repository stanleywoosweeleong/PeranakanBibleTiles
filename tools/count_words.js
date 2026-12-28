/* Counts each word family again and prints the MANY line of src/wordlist.js.   node tools/count_words.js */
const fs=require("fs"),path=require("path"),R=path.join(__dirname,".."),W=require(R+"/src/wordlist.js"),K=fs.readFileSync(R+"/text/kjv-1.txt","utf8").split("\n").filter(Boolean),N={},U=require(R+"/src/unfit.js"),C=require(R+"/src/counts.json"),A=[];C.forEach((x,b)=>x.forEach((n,c)=>{for(let v=1;v<=n;v++)A.push([b+1,c+1,v])}));
Object.keys(W.MANY).concat(W.ids).forEach(k=>N[k]=0);K.forEach((s,i)=>W.read(s,k=>U.off("d",k,...A[i])).forEach(x=>N[x.id]++));console.log(JSON.stringify(N));
