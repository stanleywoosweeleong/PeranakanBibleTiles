/* No dead ends: the Back button, the phone's own back swipe, and a way to close every list and sheet.
   NODE_PATH=<node_modules> node tests/back-test.js */
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),{T}=require('../src/i18n.js');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},wait=ms=>new Promise(r=>setTimeout(r,ms));
async function boot(lang,hash,broken){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});
  const w=new JSDOM(html,{url:'https://x.test/PeranakanBibleTiles/'+(hash||''),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.Element.prototype.scrollIntoView=()=>{};let y=0;Object.defineProperty(w,'scrollY',{get:()=>y});w.scrollTo=(a,b)=>{y=b};w.scrollBy=()=>{};
    if(broken)w.History.prototype.pushState=w.History.prototype.replaceState=()=>{throw new Error('blocked')};
    w.fetch=async u=>({ok:true,text:async()=>fs.readFileSync(path.join(root,u),'utf8')});w.localStorage.setItem('versetiles.lang',lang)}}).window;await wait(500);
  const q=s=>w.document.querySelector(s);return{w,errs,q,click:s=>q(s).click(),tap:async s=>{await wait(420);q(s).click()},on:()=>w.document.querySelector('.page:not([hidden])').id.slice(2),ref:()=>q('#ref').textContent}}
const swipe=async p=>{const at=new Promise(r=>p.w.addEventListener('popstate',r,{once:true}));p.w.history.back();await Promise.race([at,wait(3000)]);await wait(+process.env.W||120)};     /* the history of jsdom answers late when the machine is busy */
(async()=>{for(const l of (process.env.ONLY||"en zh ms").split(" ")){const X=T[l];let p=await boot(l);const first=p.ref();
  {const ids=[...p.w.document.querySelectorAll('[id]')].map(x=>x.id).filter(x=>!/^#/.test(x)),two=ids.filter((x,i)=>ids.indexOf(x)!==i);ok(!two.length,l+' every id once '+two)}
  p.w.scrollTo(0,640);await p.tap('.creedgo');ok(p.on()==='creed'&&p.w.scrollY===0&&p.w.location.hash==='#creed',l+' Creed opens at its top');
  ok(p.q('#goBack').textContent.includes(X.back)&&p.q('.bar h2').textContent===X.creedName,l+' Back stands beside the title');
  await p.tap('#goBack');await wait(30);ok(p.on()==='make'&&p.w.scrollY===640&&p.ref()===first&&p.w.location.hash==='',l+' Back returns to the same place');
  await p.tap('.creedgo');await swipe(p);ok(p.on()==='make'&&p.w.scrollY===640,l+' the phone\'s back swipe does the same');
  /* the Creed, one of its lines, the next verse, and all the way back */
  await p.tap('.creedgo');p.w.scrollTo(0,1500);p.click('#creed [data-line="5"]');const line=p.ref();ok(p.on()==='make'&&line!==first&&!p.q('#creedBack').hidden,l+' a line opens its verse');
  p.click('#nextV');ok(!p.q('#creedBack').hidden,l+' the way back stays with the next verse');p.click('#creedBack');await wait(30);ok(p.on()==='creed'&&p.w.scrollY===1500,l+' back to the same line');
  await p.tap('#goBack');await wait(30);ok(p.on()==='make'&&p.w.scrollY===640&&p.ref()===first&&p.q('#creedBack').hidden,l+' and to the verse that stood there before');
  p.w.history.forward();await wait(30);ok(p.on()==='creed'&&p.w.scrollY===1500,l+' forward works too');await swipe(p);
  /* from another screen and back over a changed verse */
  p.click('[data-page=key]');p.click('[data-page=make]');p.click('#nextV');const second=p.ref();p.click('[data-page=play]');p.click('[data-page=read]');
  await wait(400);await swipe(p);ok(p.on()==='make'&&p.ref()===second,l+' one swipe from any of the other three screens is Make, with the verse seen last');
  ok(p.q('.nav [aria-current]').dataset.page==='make',l+' the bar shows where one is');p.click('#prevV');ok(p.ref()===first,l+' first verse again');
  /* No loops: whatever the way out of a screen, nothing of it is left to walk back through. out(): how many swipes until the app is left */
  const start=async(h='')=>{const w=await boot(l,h);w.w.history.replaceState(w.w.history.state,'');return w},st=x=>x.w.history.state,out=async x=>{const seen=[];for(let i=0;i<12;i++){const was=st(x);x.w.history.back();await wait(110);if(st(x)===was||!st(x))break;if(!was.win||st(x).n!==was.n)seen.push(x.on())}return seen.join()},home=async(x,m)=>{const y=await out(x);ok(y===''&&x.on()==='make',l+' '+m+': '+y)};
  for(const how of ['bar','back','swipe']){const x=await start(),v=x.ref(),go=async()=>{if(how==='bar')await x.tap('.nav [data-page=make]');else if(how==='back')await x.tap('#goBack');else await swipe(x);await wait(60)};
    for(let i=0;i<3;i++){await x.tap('.creedgo');ok(x.on()==='creed'&&!x.q('.nav [aria-current]'),l+' in the Creed no button of the bar is marked');await go();ok(x.on()==='make'&&x.ref()===v,l+' '+how+' leaves the Creed, verse kept')}
    await home(x,'three times into the Creed and out by '+how+', nothing left behind');
    await x.tap('.creedgo');x.click('#creed [data-line="4"]');await x.tap('#creedBack');await wait(60);ok(x.on()==='creed',l+' line and back');await go();ok(x.on()==='make'&&x.ref()===v,l+' line, tiles, Creed, '+how+': the verse from before');await home(x,'line, tiles, Creed, '+how)}
  {const x=await start(),v=x.ref();for(const k of ['key','read','play','make','read','key','make','play','read','make'])x.click(`.nav [data-page=${k}]`);await wait(400);ok(x.on()==='make'&&x.ref()===v,l+' quick taps round the bar end where the last one says: '+x.on());await home(x,'round the four buttons');
    for(const k of ['key','read','play']){x.click(`.nav [data-page=${k}]`);await wait(60);x.click('.nav [data-page=make]');await x.tap('.creedgo');x.click(`.nav [data-page=${k}]`);await wait(60);ok(x.on()===k,l+' Creed to '+k);const y=await out(x);ok(y==='make',l+' from '+k+' one step back to Make, not through the Creed: '+y)}
    /* a window opened and closed on the way */
    x.click('.nav [data-page=key]');x.click('#langBtn');x.click('#langDlg [data-close]');x.click('.nav [data-page=read]');await wait(80);ok(await out(x)==='make',l+' a window between two screens leaves no step');
    x.click('.nav [data-page=key]');x.click('#langBtn');x.click('#langDlg [data-close]');x.click('.nav [data-page=make]');await wait(80);await home(x,'a window, then Make');
    x.click('#langBtn');x.click('#langDlg [data-close]');await home(x,'a window on the first screen');
    /* the second tap of a double tap, both ways: Back and the Creed's row lie at the same place */
    await x.tap('.creedgo');x.click('#goBack');ok(x.on()==='creed',l+' a double tap on the row stays in the Creed');await x.tap('#goBack');x.click('.creedgo');await wait(60);ok(x.on()==='make',l+' a double tap on Back stays on Make');await home(x,'after double taps');
    /* a verse opened from another screen, and the verse it brings is kept */
    x.click('.nav [data-page=read]');for(const [k,d] of [['b',4],['b',3],['c',3],['v',1],['v',6]]){const b=x.q(`#keys [data-d="${d}"]`);if(b)b.click()}
    const open=[...x.w.document.querySelectorAll('#p-read button')].find(b=>b.textContent===X.openSet);if(open){open.click();const found=x.ref();x.click('.nav [data-page=read]');await wait(60);x.click('.nav [data-page=make]');await wait(60);ok(x.ref()===found,l+' the found verse stays: '+x.ref());await home(x,'found verse')}
    ok(!x.errs.length,l+' errors '+x.errs)}
  {const x=await start('#read');ok(x.on()==='read',l+' the address #read, where the scan leads back to, is Look up');await x.tap('.nav [data-page=make]');await home(x,'opened on Look up')}
  {const x=await start('#read'),o=l==='zh'?'ms':'zh',come=kept=>{const e=new x.w.Event('pageshow');Object.defineProperty(e,'persisted',{value:kept});x.w.dispatchEvent(e)};
    x.w.localStorage.setItem('versetiles.lang',o);x.w.localStorage.setItem('versetiles.size','2');come(false);ok(x.w.document.documentElement.dataset.z!=='2',l+' a page opened anew is left alone');come(true);
    ok(x.on()==='read'&&x.q('#scanCard').textContent.includes(T[o].scanT)&&x.w.document.documentElement.dataset.z==='2',l+' back from the scan in another language and text size: Look up follows');ok(!x.errs.length,l+' and no errors '+x.errs)}
  {const x=await start('#creed');await x.tap('.nav [data-page=make]');await home(x,'opened in the Creed, left by the bar')}
  /* sheets: the cross, the space beside, and the back swipe, which leaves the page where it is */
  p.click('[data-page=key]');for(const [b,d] of [['#langBtn','#langDlg'],['#shareBtn','#shareDlg']]){p.click(b);ok(!p.q(d).hidden,l+d+' opens');p.click(d+' [data-close]');ok(p.q(d).hidden,l+d+' cross');p.click(b);p.q(d).click();ok(p.q(d).hidden,l+d+' beside');
    p.click(b);await swipe(p);ok(p.q(d).hidden&&p.on()==='key',l+d+' back swipe closes only the sheet')}
  await swipe(p);ok(p.on()==='make',l+' then the page');ok(p.q('#saveDlg [data-close]'),l+' save sheet has a cross');
  p.click('#shareBtn');ok(p.w.document.documentElement.classList.contains('still'),l+' the page behind a window stays still');p.click('#shareDlg [data-close]');ok(!p.w.document.documentElement.classList.contains('still'),l+' and moves again after it');
  /* the order of the Make screen, and the small picture that follows every change */
  {const all=[...p.w.document.querySelectorAll('#p-make [id],#p-make .creedgo')],pos=x=>all.indexOf(p.q(x)),row=['.creedgo','#valB','#setpic','#prevV','#ref','#savePic','#proms','#ready','#mini','#nowVal','#words','#lays','#how'].map(pos);ok(row.every((x,i)=>x>=0&&(!i||x>row[i-1])),l+' the picture comes first, changes after it '+row);
    ok(!p.q('#p-make .card .creedgo')&&!p.q('details .creedgo')&&p.w.document.querySelectorAll('.nav button').length===4,l+' the Creed has a row of its own, four buttons in the bar');
    const same=()=>p.q('#mini img').src===p.q('#setpic img').src;ok(same(),l+' small picture');p.click('#lays [data-l="wall"]');ok(same(),l+' small picture follows');p.click('#lays [data-l="square"]');ok(same(),l+' and back');ok(p.q('#miniBar').children.length===2&&p.q('#miniBar>button:first-child').id==='mini'&&!!p.q('#miniBar>div>h3').textContent&&p.q('#miniBar>div>p').textContent.length<32,l+' the row that stays: the picture, then the title with one short line')}
  /* pickers and lists */
  for(const k of ['b','c','v']){p.click(`[data-open=${k}]`);ok(!p.q('#picker').hidden&&p.q('#picker [data-shut]').textContent===X.close,l+' picker '+k+' can be closed');p.click('#picker [data-shut]');ok(p.q('#picker').hidden&&p.ref()===first,l+' picker '+k+' closed, same verse')}
  p.q('#proms').open=true;await wait(30);p.click('#promList [data-prom]');ok(p.q('#promList [data-prom=""]'),l+' a promise leads back to all promises');
  p.q('#ready').open=true;await wait(30);p.click('#readyList [data-fam]');ok(p.q('#readyList [data-fam=""]'),l+' a value leads back to all values');
  /* a sent link still opens its verse, and the way back from it works */
  p.w.location.hash='#v-19-23-1-auto-square';await wait(30);const psalm=p.ref();ok(p.on()==='make'&&/23/.test(psalm),l+' a link opens its verse');p.click('[data-page=key]');await swipe(p);ok(p.ref()===psalm,l+' back to the verse of the link');
  ok(!p.errs.length,l+' errors '+p.errs);
  p=await boot(l,'#creed');ok(p.on()==='creed',l+' opened by its own address');await p.tap('#goBack');await wait(10);ok(p.on()==='make'&&p.w.location.hash==='',l+' Back leads to the first screen');
  p=await boot(l,'',true);await p.tap('.creedgo');await p.tap('#goBack');await wait(10);ok(p.on()==='make',l+' works where the history is blocked');ok(!p.errs.length,l+' no errors '+p.errs)}
  console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks`);process.exit(bad?1:0)})();
