/* What the app never draws stays out of it.  node tools/slim.js  -> JSON { file: text } for build.py
   The files of drawings still hold the signs from before the pattern tiles (PATTERNS=0 shows them, tests/code-test.js reads them).
   Every tile, flower and the key picture is drawn here, in both glazes and all languages; a function in ART that never ran on the
   way is replaced by one that stops with an error, so a drawing that is missed can never go unseen. Then all tiles are drawn
   again from the slim files and must come out the same, letter for letter. */
"use strict";
const inspector=require('inspector'),fs=require('fs'),path=require('path'),vm=require('vm'),src=path.join(__dirname,'..','src')+path.sep;
const ART=['glaze','ornament','words','books','values','promises','local','parts','weave-words','weave-books','weave-values','weave-new','pattern','church'].map(x=>x+'.js'),ALL=['i18n.js','i18n-more.js','i18n-life.js','i18n-groups.js','meanings.js','glaze.js','ornament.js','words.js','wordlist.js','books.js','values.js','promises.js','local.js','parts.js','weave-words.js','weave-books.js','weave-values.js','weave-new.js','pattern.js','church.js','creed.js','tiles.js','keypic.js'];
const draw=(VT,G,KEY,T,NAMES)=>{const o=[];for(const fine of [false,true]){G.fine(fine);for(const i of VT.allIds().concat('ps'))o.push(VT.tileSVG(i));for(let d=0;d<10;d++)o.push(VT.flowerSVG(d));for(const l in NAMES)o.push(KEY(T[l],NAMES[l],VT))}G.fine(false);return o};
const s=new inspector.Session();s.connect();const post=(m,p)=>new Promise((ok,no)=>s.post(m,p,(e,r)=>e?no(e):ok(r)));
(async()=>{
 await post('Profiler.enable');await post('Profiler.startPreciseCoverage',{callCount:true,detailed:false});
 const VT=require(src+'tiles.js'),G=require(src+'glaze.js'),{T,BOOKS:B}=require(src+'i18n.js');let KEY=require(src+'keypic.js');KEY=KEY.KEYPIC||KEY;
 const want=draw(VT,G,KEY,T,B),{result}=await post('Profiler.takePreciseCoverage'),out={};
 for(const r of result){const f=path.basename(r.url);if(!r.url.includes('/src/')||!ART.includes(f))continue;const text=fs.readFileSync(src+f,'utf8');
  const dead=r.functions.map(x=>x.ranges[0]).filter(x=>!x.count&&x.endOffset-x.startOffset>70).sort((a,b)=>a.startOffset-b.startOffset||b.endOffset-a.endOffset);let at=0,t='';
  for(const d of dead){if(d.startOffset<at)continue;const code=text.slice(d.startOffset,d.endOffset),head=/^(?:function\s*)?[\w$]*\s*\([^(){}]*\)\s*\{/.exec(code),arrow=/^(\([^(){}]*\)|[\w$]+)\s*=>/.exec(code);if(!head&&!arrow)continue;t+=text.slice(at,d.startOffset)+(head?head[0]+'GONE()}':'()=>GONE()');at=d.endOffset}
  out[f]=t+text.slice(at)}
 /* the slim files, run as in the page: one after another, with no require */
 const box={console};box.self=box.window=box;vm.createContext(box);vm.runInContext('function GONE(){throw new Error("this drawing is not in the app")}',box);
 for(const f of ALL)vm.runInContext(out[f]||fs.readFileSync(src+f,'utf8'),box,{filename:f});
 const N=vm.runInContext('BOOKS',box),got=draw(box.VT,box.GLAZE,vm.runInContext('KEYPIC',box),vm.runInContext('T',box),N),bad=want.findIndex((x,i)=>x!==got[i]);
 if(bad>=0||got.length!==want.length)throw new Error('a drawing changed: number '+bad);
 process.stdout.write(JSON.stringify(out));
})().catch(e=>{console.error(e);process.exit(1)});
