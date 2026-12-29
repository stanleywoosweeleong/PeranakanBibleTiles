/* "Install this app" in the window Share (src/install.js): node tests/install-test.js
   The phone's side is played here: a made-up event in the place of Chrome's. No real Android phone takes part. */
const {boot,wait,T}=require('./review-test.js');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const PHONE='Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 Chrome/140.0.0.0 Mobile Safari/537.36';
(async()=>{for(const l of ['en','zh','ms']){const X=T[l],start=async(ua=PHONE)=>{const p=await boot(l);if(ua)Object.defineProperty(p.w.navigator,'userAgent',{value:ua,configurable:true});
   p.offer=(answer,fail)=>{const e=new p.w.Event('beforeinstallprompt',{cancelable:true});e.asked=0;e.prompt=()=>{e.asked++;return fail?Promise.reject(new Error('no')):Promise.resolve()};e.userChoice=Promise.resolve({outcome:answer});p.w.dispatchEvent(e);return e};
   p.btn=()=>!p.q('#installBtn').hidden;p.said=()=>p.q('#installNote').hidden?'':p.q('#installNote').textContent;return p};
  /* no event: no button, only the steps, closed, for an Android phone alone */
  let p=await start();p.tap('#shareBtn');ok(!p.btn()&&!p.q('#install').open&&p.q('#installHow').querySelectorAll('ol').length===1&&p.q('#installHow').textContent.includes(X.inAx),l+' no event');
  /* the event comes long before the window is opened, and is left to Chrome too; one tap asks once */
  p=await start();let e=p.offer('accepted');ok(!e.defaultPrevented,l+" Chrome's own bar is left alone");p.tap('#shareBtn');ok(p.btn()&&p.q('#installBtn').textContent===X.inBtn,l+' the button');p.tap('#installBtn');p.tap('#installBtn');await wait(20);
  ok(e.asked===1&&!p.btn()&&p.said()===X.inOk,l+' accepted '+e.asked+p.said());p.w.dispatchEvent(new p.w.Event('appinstalled'));await wait(5);p.tap('#shareDlg [data-close]');p.offer('accepted');p.tap('#shareBtn');ok(!p.btn()&&p.said()===X.inOk,l+' installed: no button again');
  /* no is an answer: said calmly, the steps open; when the browser offers again, so does the button */
  p=await start();e=p.offer('dismissed');p.tap('#shareBtn');p.tap('#installBtn');await wait(20);ok(p.said()===X.inNo&&!p.btn()&&p.q('#install').open,l+' no '+p.said());p.offer('accepted');ok(p.btn(),l+' offered again while the window is open');
  /* the browser will not ask after all: the steps */
  p=await start();p.offer('',1);p.tap('#shareBtn');p.tap('#installBtn');await wait(20);ok(!p.btn()&&!p.said()&&p.q('#install').open&&!p.log.errs.length,l+' refused by the browser');
  /* the installed app: no button, and the steps for both kinds, for a friend */
  p=await start();p.w.matchMedia=q=>({matches:/standalone/.test(q),addEventListener(){}});p.offer('accepted');p.tap('#shareBtn');ok(!p.btn()&&p.q('#installHow').querySelectorAll('ol').length===2,l+' inside the installed app');
  /* an iPhone never gets the button */
  p=await start('');p.tap('#shareBtn');ok(!p.btn()&&p.q('#installHow').textContent.includes(X.inIx)&&!p.q('#installHow').textContent.includes(X.inAx),l+' iPhone');
  ok(!/\bapp\b/i.test(T.zh.inBtn+T.zh.inHow+T.zh.inI+T.zh.inA+T.zh.inOk+T.zh.inNo+T.zh.inIx+T.zh.inAx),'zh words');ok(!/\bfail/i.test(T.ms.inNo),'ms words')}
 console.log(bad?bad+' FAILED':'PASS all '+n+' checks');process.exit(bad?1:0)})();
