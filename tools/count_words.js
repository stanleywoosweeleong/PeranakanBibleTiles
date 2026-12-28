/* Counts each word family again and prints the MANY line of src/wordlist.js.   node tools/count_words.js */
const fs=require("fs"),path=require("path"),R=path.join(__dirname,".."),W=require(R+"/src/wordlist.js"),K=fs.readFileSync(R+"/text/kjv-1.txt","utf8").split("\n").filter(Boolean),N={};
Object.keys(W.MANY).concat(W.ids).forEach(k=>N[k]=0);K.forEach(s=>W.read(s).forEach(x=>N[x.id]++));console.log(JSON.stringify(N));
