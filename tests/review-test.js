/* One check for every fault that the code review of 28 December 2026 found, so none comes back.
   NODE_PATH=<node_modules> node tests/review-test.js [another index.html]        PART=1 runs only the checks whose name starts so */
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),{T}=require('../src/i18n.js');
const html=fs.readFileSync(process.argv[2]||path.join(root,'index.html'),'utf8'),only=process.env.PART||'';let n=0,bad=0;
const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},wait=ms=>new Promise(r=>setTimeout(r,ms));
const IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 Version/18.5 Mobile/15E148 Safari/604.1';
const file=u=>fs.readFileSync(path.join(root,u),'utf8'),svgText=s=>[...s.matchAll(/<text[^>]*>([^<]*)</g)].map(x=>x[1].replace(/&#(\d+);/g,(a,c)=>String.fromCharCode(c)).replace(/&amp;/g,'&'));
/* o: hash, late {file: ms}, lose [files that fail], hang [files that never answer], store */
async function boot(lang,o={}){const log={svg:[],share:[],asked:[],errs:[]},vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))log.errs.push(e.message)});o.lose=o.lose||[];
  const w=new JSDOM(html,{url:'https://x.test/PeranakanBibleTiles/'+(o.hash||'#v-43-3-16-auto-square'),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.Element.prototype.scrollIntoView=()=>{};w.scrollTo=w.scrollBy=()=>{};
    const N=w.navigator,def=(k,v)=>Object.defineProperty(N,k,{value:v,configurable:true});def('userAgent',IPHONE);def('maxTouchPoints',5);def('canShare',()=>true);def('share',d=>{log.share.push(d);return Promise.resolve()});def('clipboard',{writeText:()=>Promise.resolve()});
    w.Image=class{set src(v){log.svg.push(decodeURIComponent(v));setTimeout(()=>this.onload(),o.slow||1)}};
    w.HTMLCanvasElement.prototype.getContext=()=>({fillRect(){},drawImage(){},fillText(){},measureText:x=>({width:[...x].length*45})});w.HTMLCanvasElement.prototype.toBlob=function(f,type){log.size=[this.width,this.height];f(new w.Blob(['picture'],{type}))};
    w.fetch=async u=>{const k=/kjv|cuv/.exec(u)[0];log.asked.push(k);if((o.hang||[]).includes(k))return new Promise(()=>{});await wait((o.late||{})[k]||0);if(o.lose.includes(k))throw new Error('offline');return{ok:true,text:async()=>file(u)}};
    w.localStorage.setItem('versetiles.lang',lang);for(const k in o.store||{})w.localStorage.setItem('versetiles.'+k,o.store[k])}}).window;await wait(o.wait||350);
  const q=s=>w.document.querySelector(s);return{w,q,o,log,tap:s=>q(s).dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true})),on:()=>w.document.querySelector('.page:not([hidden])').id.slice(2),note:()=>q('#sendNote').hidden?'':q('#sendNote').textContent,
    tiles:()=>[...new Set(q('#setpic img').dataset.tiles.split(','))].sort().join(),drawn:()=>[...new Set([...log.svg[log.svg.length-1].matchAll(/<use href="#door-t-([^"]+)"/g)].map(x=>x[1]))].sort().join()}}
const CHECKS={
 async H1(){const p=await boot('ms',{late:{kjv:1500}});await wait(900);p.log.svg.length||ok(false,'H1 a first picture');await wait(1700);ok(/d-/.test(p.tiles()),'H1 the word tiles came');ok(p.drawn()===p.tiles(),'H1 the picture holds the tiles on the screen: '+p.drawn()+' / '+p.tiles())},
 async H2(){const p=await boot('en');p.tap('.creedgo');p.tap('#goBack');await wait(60);p.tap('.nav [data-page=key]');await wait(800);ok(p.on()==='key','H2 Back, then a quick tap on Key: '+p.on())},
 async H3(){for(const [h,ref,has,single] of [['19-8-7','诗篇 8:6-8','万物','8:7'],['19-8-6','诗篇 8:6-8','万物','8:6'],['43-8-1','约翰福音 7:53 - 8:1','橄榄山','8:1'],['43-7-53','约翰福音 7:53 - 8:1','橄榄山','7:53'],['43-3-16','约翰福音 3:16','神爱世人','3:16']]){const p=await boot('zh',{hash:'#v-'+h+'-auto-square'});await wait(1000);
   ok(p.q('#ref').textContent===ref,'H3 screen '+p.q('#ref').textContent);p.tap('#sendSet');const d=(p.log.share[0]||{}).text||'';ok(d.startsWith(ref+'\n')&&d.includes(has)&&d.includes('#v-'+h+'-'),'H3 caption '+d.slice(0,40));const s=svgText(p.log.svg[p.log.svg.length-1]);ok(s.includes(ref),'H3 picture '+s);
   ok(p.q('#valV').textContent===single.split(':')[1],'H3 the tiles stay at the chosen verse');ok((p.q('#vsrc').textContent.includes(T.zh.merged))===(ref.includes('-')),'H3 it says that they are joined')}},
};
module.exports={CHECKS,boot,ok,wait,T,file,svgText};
if(require.main===module)(async()=>{for(const k in CHECKS)if(k.startsWith(only))try{await CHECKS[k]()}catch(e){ok(false,k+' '+e.message)}console.log(bad?bad+' of '+n+' failed':'PASS all '+n+' checks');process.exit(bad?1:0)})();
