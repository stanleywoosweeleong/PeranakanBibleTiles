/* No dead ends: the Back button, the phone's own back swipe, and a way to close every list and sheet.
   NODE_PATH=<node_modules> node tests/back-test.js */
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),{T}=require('../src/i18n.js');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},wait=ms=>new Promise(r=>setTimeout(r,ms));
async function boot(lang,hash,broken){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});
  const w=new JSDOM(html,{url:'https://x.test/PeranakanBibleTiles/'+(hash||''),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.Element.prototype.scrollIntoView=()=>{};let y=0;Object.defineProperty(w,'scrollY',{get:()=>y});w.scrollTo=(a,b)=>{y=b};w.scrollBy=()=>{};
    if(broken)w.History.prototype.pushState=w.History.prototype.replaceState=()=>{throw new Error('blocked')};
    w.fetch=async u=>({ok:true,text:async()=>fs.readFileSync(path.join(root,u),'utf8')});w.localStorage.setItem('versetiles.lang',lang)}}).window;await wait(500);
  const q=s=>w.document.querySelector(s);return{w,errs,q,click:s=>q(s).click(),on:()=>w.document.querySelector('.page:not([hidden])').id.slice(2),ref:()=>q('#ref').textContent}}
const swipe=async p=>{p.w.history.back();await wait(+process.env.W||120)};
(async()=>{for(const l of (process.env.ONLY||"en zh ms").split(" ")){const X=T[l];let p=await boot(l);const first=p.ref();
  {const ids=[...p.w.document.querySelectorAll('[id]')].map(x=>x.id).filter(x=>!/^#/.test(x)),two=ids.filter((x,i)=>ids.indexOf(x)!==i);ok(!two.length,l+' every id once '+two)}
  p.w.scrollTo(0,640);p.click('.creedgo');ok(p.on()==='creed'&&p.w.scrollY===0&&p.w.location.hash==='#creed',l+' Creed opens at its top');
  ok(p.q('#goBack').textContent.includes(X.back)&&p.q('.bar h2').textContent===X.creedName,l+' Back stands beside the title');
  p.click('#goBack');await wait(30);ok(p.on()==='make'&&p.w.scrollY===640&&p.ref()===first&&p.w.location.hash==='',l+' Back returns to the same place');
  p.click('.creedgo');await swipe(p);ok(p.on()==='make'&&p.w.scrollY===640,l+' the phone\'s back swipe does the same');
  /* the Creed, one of its lines, the next verse, and all the way back */
  p.click('.creedgo');p.w.scrollTo(0,1500);p.click('#creed [data-line="5"]');const line=p.ref();ok(p.on()==='make'&&line!==first&&!p.q('#creedBack').hidden,l+' a line opens its verse');
  p.click('#nextV');ok(!p.q('#creedBack').hidden,l+' the way back stays with the next verse');p.click('#creedBack');await wait(30);ok(p.on()==='creed'&&p.w.scrollY===1500,l+' back to the same line');
  p.click('#goBack');await wait(30);ok(p.on()==='make'&&p.w.scrollY===640&&p.ref()===first&&p.q('#creedBack').hidden,l+' and to the verse that stood there before');
  p.w.history.forward();await wait(30);ok(p.on()==='creed'&&p.w.scrollY===1500,l+' forward works too');await swipe(p);
  /* from another screen and back over a changed verse */
  p.click('[data-page=key]');p.click('[data-page=make]');p.click('#nextV');const second=p.ref();p.click('[data-page=play]');p.click('[data-page=read]');
  await swipe(p);ok(p.on()==='play',l+' game');await swipe(p);ok(p.on()==='make'&&p.ref()===second,l+' verse kept');await swipe(p);ok(p.on()==='key',l+' key');await swipe(p);ok(p.on()==='make'&&p.ref()===first,l+' first screen');
  ok(p.q('.nav [aria-current]').dataset.page==='make',l+' the bar shows where one is');
  /* sheets: the cross, the space beside, and the back swipe, which leaves the page where it is */
  p.click('[data-page=key]');for(const [b,d] of [['#langBtn','#langDlg'],['#shareBtn','#shareDlg']]){p.click(b);ok(!p.q(d).hidden,l+d+' opens');p.click(d+' [data-close]');ok(p.q(d).hidden,l+d+' cross');p.click(b);p.q(d).click();ok(p.q(d).hidden,l+d+' beside');
    p.click(b);await swipe(p);ok(p.q(d).hidden&&p.on()==='key',l+d+' back swipe closes only the sheet')}
  await swipe(p);ok(p.on()==='make',l+' then the page');ok(p.q('#saveDlg [data-close]'),l+' save sheet has a cross');
  p.click('#shareBtn');ok(p.w.document.documentElement.classList.contains('still'),l+' the page behind a window stays still');p.click('#shareDlg [data-close]');ok(!p.w.document.documentElement.classList.contains('still'),l+' and moves again after it');
  /* the order of the Make screen, and the small picture that follows every change */
  {const all=[...p.w.document.querySelectorAll('#p-make [id],#p-make .creedgo')],pos=x=>all.indexOf(p.q(x)),row=['.creedgo','#valB','#setpic','#prevV','#ref','#savePic','#proms','#ready','#mini','#nowVal','#words','#lays','#how'].map(pos);ok(row.every((x,i)=>x>=0&&(!i||x>row[i-1])),l+' the picture comes first, changes after it '+row);
    ok(!p.q('#p-make .card .creedgo')&&!p.q('details .creedgo')&&p.w.document.querySelectorAll('.nav button').length===4,l+' the Creed has a row of its own, four buttons in the bar');
    const same=()=>p.q('#mini img').src===p.q('#setpic img').src;ok(same(),l+' small picture');p.click('#lays [data-l="wall"]');ok(same(),l+' small picture follows');p.click('#lays [data-l="square"]');ok(same(),l+' and back')}
  /* pickers and lists */
  for(const k of ['b','c','v']){p.click(`[data-open=${k}]`);ok(!p.q('#picker').hidden&&p.q('#picker [data-shut]').textContent===X.close,l+' picker '+k+' can be closed');p.click('#picker [data-shut]');ok(p.q('#picker').hidden&&p.ref()===first,l+' picker '+k+' closed, same verse')}
  p.q('#proms').open=true;await wait(30);p.click('#promList [data-prom]');ok(p.q('#promList [data-prom=""]'),l+' a promise leads back to all promises');
  p.q('#ready').open=true;await wait(30);p.click('#readyList [data-fam]');ok(p.q('#readyList [data-fam=""]'),l+' a value leads back to all values');
  /* a sent link still opens its verse, and the way back from it works */
  p.w.location.hash='#v-19-23-1-auto-square';await wait(30);const psalm=p.ref();ok(p.on()==='make'&&/23/.test(psalm),l+' a link opens its verse');p.click('[data-page=key]');await swipe(p);ok(p.ref()===psalm,l+' back to the verse of the link');
  ok(!p.errs.length,l+' errors '+p.errs);
  p=await boot(l,'#creed');ok(p.on()==='creed',l+' opened by its own address');p.click('#goBack');await wait(10);ok(p.on()==='make'&&p.w.location.hash==='',l+' Back leads to the first screen');
  p=await boot(l,'',true);p.click('.creedgo');p.click('#goBack');await wait(10);ok(p.on()==='make',l+' works where the history is blocked');ok(!p.errs.length,l+' no errors '+p.errs)}
  console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks`);process.exit(bad?1:0)})();
