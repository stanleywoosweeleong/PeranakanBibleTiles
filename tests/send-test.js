/* Send on WhatsApp: the picture of the tiles goes out with the verse as its caption, straight from the tap.
   It drives a made-up share list; what WhatsApp itself does with the two is seen only on a phone.  NODE_PATH=<node_modules> node tests/send-test.js */
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),{T}=require('../src/i18n.js');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},wait=ms=>new Promise(r=>setTimeout(r,ms));
const IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 Version/18.5 Mobile/15E148 Safari/604.1',ANDROID='Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36',MAC='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.5 Safari/605.1.15';
async function boot(lang,ua,o={}){const log={share:[],clip:[],down:[],size:[],order:[]},vc=new VirtualConsole();
  const w=new JSDOM(html,{url:'https://x.test/PeranakanBibleTiles/'+(o.hash||'#v-43-3-16-auto-square'),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.Element.prototype.scrollIntoView=()=>{};w.scrollTo=w.scrollBy=()=>{};
    const N=w.navigator,def=(k,v)=>Object.defineProperty(N,k,{value:v,configurable:true});def('userAgent',ua);def('maxTouchPoints',ua===MAC&&!o.ipad?0:5);
    if(!o.noShare){def('canShare',d=>d.files.every(f=>f instanceof w.File));def('share',d=>{log.order.push('share');log.share.push(d);const e=(o.errors||[]).shift();return e?Promise.reject(Object.assign(new Error(e),{name:e})):Promise.resolve()})}
    def('clipboard',{writeText:x=>{log.order.push('copy');log.clip.push(x);return o.noClip?Promise.reject(new Error('no')):Promise.resolve()}});
    w.Image=class{set src(v){log.svg=decodeURIComponent(v);setTimeout(()=>this.onload(),o.slow||1)}};
    w.HTMLCanvasElement.prototype.getContext=function(){return{fillRect(){},drawImage(){}}};w.HTMLCanvasElement.prototype.toBlob=function(f,type){log.size.push([this.width,this.height]);f(new w.Blob(['picture'],{type}))};
    w.URL.createObjectURL=()=>'blob:x';w.URL.revokeObjectURL=()=>{};const cl=w.HTMLAnchorElement.prototype.click;w.HTMLAnchorElement.prototype.click=function(){if(this.download){log.down.push(this.download);return}cl.call(this)};
    w.fetch=async u=>({ok:true,text:async()=>fs.readFileSync(path.join(root,u),'utf8')});w.localStorage.setItem('versetiles.lang',lang)}}).window;await wait(300);
  const q=s=>w.document.querySelector(s);const tap=s=>{const e=new w.MouseEvent('click',{bubbles:true,cancelable:true});q(s).dispatchEvent(e);return e};
  return{w,q,log,tap,note:()=>q('#sendNote').hidden?'':q('#sendNote').textContent,alone:()=>!q('#sendAlone').hidden}}
(async()=>{for(const l of (process.env.ONLY||'en zh ms').split(' ')){const X=T[l],start={en:/^John 3:16\nFor God so loved the world[^]*\n\(King James Version\)\n\nhttps/,zh:/^约翰福音 ?3:16\n[^\n]*神爱世人[^]*\n\(和合本\)\n\nhttps/,ms:/^Yohanes 3:16\n[^]*\n\(AVB\. Dipetik daripada Alkitab © Borneo Sabda Limited\)\n\nhttps/}[l];
  /* iPhone: ready before the tap, one tap, both together, words copied, the picture alone one tap further */
  let p=await boot(l,IPHONE);ok(p.note()===X.waPick&&!p.alone(),l+' says what to choose');await wait(700);ok(p.log.size.length===1,l+' picture drawn before the tap');
  let e=p.tap('#sendSet');ok(e.defaultPrevented&&p.log.share.length===1,l+' the list opens within the tap itself');let d=p.log.share[0]||{};
  ok(d.files&&d.files.length===1&&d.files[0].type==='image/jpeg'&&d.files[0].name==='verse-tiles-john-3-16.jpg',l+' one picture, by name');ok(start.test(d.text),l+' caption '+JSON.stringify(d.text));ok(!('url' in d)&&!('title' in d),l+' the link stands once, inside the words');
  const link=(d.text||'').split('\n').pop();ok(link===p.w.eval('APP_URL')+'#v-43-3-16-'+p.q('#nowVal img').dataset.id.slice(2)+'-square',l+' link '+link);ok(decodeURIComponent(p.q('#sendSet').href.split('text=')[1])===d.text,l+' the plain link says the same');
  ok(p.log.clip[0]===d.text&&p.log.order.join()==='copy,share',l+' words copied first');ok(p.note().includes(X.waCopied)&&p.note().includes(X.waMissing)&&p.alone(),l+' what to do if one is missing');
  p.tap('#sendAlone');ok(p.log.share.length===2&&!('text' in p.log.share[1])&&p.log.share[1].files.length===1&&p.note()===X.waCopied&&!p.alone(),l+' the picture alone');
  const [w,h]=p.log.size[0];ok(Math.max(w,h)===1600&&Math.min(w,h)>=800,l+' size '+w+'x'+h);
  /* another verse, another picture, another caption */
  p.tap('#nextV');ok(p.note()===X.waPick&&!p.alone(),l+' a new verse starts afresh');await wait(700);p.tap('#sendSet');ok(/3-17\.jpg$/.test(p.log.share[2].files[0].name)&&/#v-43-3-17-/.test(p.log.share[2].text)&&!/3:16/.test(p.log.share[2].text)&&(l!=='ms'||/\n\(King James Version\)\n/.test(p.log.share[2].text)),l+' the next verse');
  for(const lay of ['row','wall']){p.tap(`[data-l=${lay}]`);await wait(700);const [a,b]=p.log.size.pop();ok(Math.max(a,b)===1600&&Math.min(a,b)>=800,l+' '+lay+' '+a+'x'+b);p.tap('#sendSet');ok(p.log.share.pop().text.endsWith('-'+lay),l+' '+lay+' in the link')}
  const before=p.log.size.length;for(let i=0;i<4;i++){p.tap('#nextV');await wait(20)}await wait(700);ok(p.log.size.length===before+1,l+' quick swipes draw one picture');
  /* tapped at once: the picture is finished, then handed over; if the phone says too late, one more tap does it */
  p=await boot(l,IPHONE,{slow:40,errors:['NotAllowedError']});p.tap('#nextV');p.tap('#sendSet');ok(p.note()===X.making,l+' drawing');await wait(120);ok(p.note()===X.waAgain,l+' ready, tap again');p.tap('#sendSet');ok(p.log.share.length===2&&p.note().includes(X.waCopied),l+' second tap sends');
  p=await boot(l,IPHONE,{noClip:true});await wait(700);p.tap('#sendSet');await wait(20);ok(p.note()===X.waMissing&&p.alone(),l+' does not say copied when it was not');
  p=await boot(l,MAC,{ipad:true});await wait(700);p.tap('#sendSet');ok(p.log.share.length===1&&p.log.clip.length===1,l+' iPad');
  /* Android: both together, nothing copied */
  p=await boot(l,ANDROID,{errors:['AbortError','DataError']});await wait(700);p.tap('#sendSet');await wait(10);ok(p.log.share[0].text&&!p.log.clip.length&&p.note()===X.waPick&&!p.alone(),l+' Android, closed again');p.tap('#sendSet');await wait(10);ok(p.note()===X.waFail,l+' says so when it fails');
  /* a computer: WhatsApp opens with the words, the picture is saved */
  for(const o of [{},{noShare:true}]){p=await boot(l,MAC,o);await wait(700);ok(p.note()===''&&!p.log.size.length,l+' computer draws nothing beforehand');e=p.tap('#sendSet');await wait(30);ok(!e.defaultPrevented&&!p.log.share.length&&p.log.down.join()==='verse-tiles-john-3-16.jpg'&&p.note()===X.waSaved,l+' computer '+p.note())}
}console.log(bad?bad+' of '+n+' failed':'PASS all '+n+' checks');process.exit(bad?1:0)})();
