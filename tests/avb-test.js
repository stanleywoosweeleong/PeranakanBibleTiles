/* The Malay verses (AVB): shown as printed and named, English shown and marked where there is none, limits kept.
   NODE_PATH=<node_modules> node tests/avb-test.js */
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),AVB=require('../src/avb.js'),{T}=require('../src/i18n.js'),CN=require('../src/counts.json');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},wait=ms=>new Promise(r=>setTimeout(r,ms));
async function boot(lang,hash){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});
  const w=new JSDOM(html,{url:'https://x.test/PeranakanBibleTiles/'+hash,runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.Element.prototype.scrollIntoView=()=>{};w.scrollTo=w.scrollBy=()=>{};w.fetch=async u=>({ok:true,text:async()=>fs.readFileSync(path.join(root,u),'utf8')});w.localStorage.setItem('versetiles.lang',lang)}}).window;await wait(400);
  return{w,errs,q:s=>w.document.querySelector(s),t:s=>w.document.querySelector(s).textContent}}
/* the app's own Malay says Tuhan. Allah stands only where it is printed so: the AVB verses, the old Creed, and the words a search looks for in them */
for(const f of fs.readdirSync(path.join(root,'src')).filter(f=>/\.(js|html)$/.test(f)&&!['avb.js','creed.js','zhwords.js'].includes(f)))ok(!/\bAllah\b/i.test(fs.readFileSync(path.join(root,'src',f),'utf8')),'the app\'s own words say Tuhan: '+f);
(async()=>{
  const keys=Object.keys(AVB),per={};keys.forEach(k=>{const b=k.split('-')[0];per[b]=(per[b]||0)+1});
  ok(keys.length>=151&&keys.length<=1000,'number of verses');for(const b in per)ok(per[b]*2<=CN[b-1].reduce((a,c)=>a+c),'half of book '+b);
  for(const k of keys){const s=AVB[k];ok(s===s.trim()&&!/\.\.\.|\s\s|\d|["']/.test(s)&&/^[A-Z“‘a-z]/.test(s),'words of '+k)}
  const p=await boot('ms','#v-43-3-16-auto-square');
  ok(p.t('#vtext')===AVB['43-3-16']&&/^Allah begitu mengasihi/.test(p.t('#vtext')),'John 3:16 in AVB');ok(p.t('#vsrc')===T.ms.srcAvb&&/^AVB/.test(p.t('#vsrc'))&&p.q('#vtext').lang==='ms','AVB is named');
  const wa=decodeURIComponent(p.q('#sendSet').href);ok(wa.includes(AVB['43-3-16']+'\n('+T.ms.srcAvb+')'),'WhatsApp text names AVB');
  p.q('#nextV').click();ok(/^For God sent not/.test(p.t('#vtext'))&&p.t('#vsrc')===T.ms.src&&/Bahasa Inggeris/.test(p.t('#vsrc'))&&p.q('#vtext').lang==='en','John 3:17 stays English and says so');ok(!/AVB\. Dipetik/.test(decodeURIComponent(p.q('#sendSet').href).split('\n\n'+T.ms.bless)[0]),'and is not sent as AVB');
  ok(/© 2015 Borneo Sabda Limited/.test(p.t('#avbNote')),'copyright notice');ok(!p.errs.length,'no errors '+p.errs);
  /* the value tiles do not change with the language, and a verse is shown for every start verse the app offers first */
  let shown=0;for(const k of keys){p.w.location.hash='#v-'+k+'-auto-square';p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(0);if(p.t('#vtext')===AVB[k])shown++;}
  ok(shown===keys.length,'every AVB verse is shown when opened: '+shown);
  for(const [l,re] of [['en',/^For God so loved/],['zh',/^[^A-Za-z]+$/]]){const e=await boot(l,'#v-43-3-16-auto-square');ok(re.test(e.t('#vtext'))&&!/AVB/.test(e.t('#vsrc')+decodeURIComponent(e.q('#sendSet').href)),l+' keeps its own Bible');}
  for(const l of ['en','zh','ms'])ok(!/church’s Peranakan idea|endorse|approved|diluluskan|认可|批准/i.test(T[l].designText+T[l].shareMsg)&&/art deco/i.test(T[l].designText),l+' credit line');
  console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks, ${keys.length} AVB verses`);process.exit(bad?1:0)})();
