/* Only tiles that fit a verse can stand in its set, however they are asked for; and the note on the tile in the title.
   NODE_PATH=<node_modules> node tests/choice-test.js */
const R=require('./review-test.js'),{boot,ok,wait,T,file,svgText}=R,M=require('../src/match.js'),W=require('../src/wordlist.js'),P=require('../src/promises.js'),CR=require('../src/creed.js'),VT=require('../src/tiles.js'),C=require('../src/counts.json');
let n=0,bad=0;const yes=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
(async()=>{for(const l of ['en','zh','ms']){const X=T[l],p=await boot(l),d=p.w.document,to=async h=>{p.w.location.hash='#v-'+h;p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(0)},now=()=>p.q('#nowVal img').dataset.id.slice(2),wa=()=>decodeURIComponent(p.q('#sendSet').href),vals=()=>[...d.querySelectorAll('#vals [data-v]')].map(x=>x.dataset.v),words=()=>p.q('#setpic img').dataset.tiles.split(',').filter(x=>/^d-/.test(x)).join();
  await wait(700);
  /* John 3:16 can't be given Judgment, on the screen, in the door picture or in the words */
  yes(!vals().includes('judgment')&&!d.querySelector('#allVals,#allWords'),l+' no list of every tile');
  for(const v of VT.VALUES.filter(k=>k!=='word'&&!p.w.__vt.auto(43,3,16).list.includes(k))){await to('43-3-16-'+v+'-square');if(now()!=='love'||!p.q('#hope').hidden||!/#v-43-3-16-love-square$/.test(wa())||wa().includes(X.hopeC)||p.tiles().includes('v-'+v))yes(false,l+' John 3:16 with '+v+': '+now())}
  await to('43-3-16-judgment-square');await wait(700);p.tap('#sendSet');await wait(50);const pic=p.log.svg[p.log.svg.length-1];yes(!p.drawn().includes('v-judgment')&&p.drawn().includes('v-love')&&!svgText(pic).join(' ').includes(X.hopeC),l+' the door has the fitting tile: '+p.drawn());yes(!p.log.share[0].text.includes(X.hopeC)&&p.log.share[0].text.includes('-love-'),l+' and so have the words');
  /* what fits can be chosen, by a tap and by a link; The Word always can */
  for(const h of ['43-3-16','19-23-1','45-8-28']){await to(h+'-auto-square');const first=now(),fit=p.w.__vt.auto(...h.split('-').map(Number)).list;yes([first,...vals()].sort().join()===[...new Set([...fit,'word'])].sort().join(),l+' '+h+' offers what fits: '+vals());for(const k of vals()){p.tap('#vals [data-v="'+k+'"]');if(now()!==k||!wa().includes(h+'-'+k+'-'))yes(false,l+' choose '+k);await to(h+'-'+k+'-square');if(now()!==k)yes(false,l+' a link to '+k)}}
  /* nothing fits: no choice at all */
  await to('13-1-1-auto-square');yes(now()==='word'&&!vals().length&&p.q('#lOthers').hidden&&p.q('#vals').hidden&&!d.querySelector('#words button')&&p.q('#wordNote').textContent===X.wordsNone&&!p.q('#lays').hidden,l+' only the layouts are left');
  /* words: only those of the verse */
  await to('43-3-16-auto-square-sword.fire');const own=words();await to('43-3-16-auto-square');yes(words()===own&&!/sword|fire/.test(own),l+' words of another verse give way: '+own);await to('43-6-35-auto-square-bread.sword');yes(words()==='d-bread',l+' and the fitting one stays: '+words());await to('43-6-35-auto-square-none');yes(!words(),l+' none stays none');
  /* what the app itself lays on purpose */
  for(const k in M.READY)for(const r of M.READY[k]){await to(r.join('-')+'-'+k+'-square');if(now()!==k)yes(false,l+' verse to start from '+k+' '+r)}
  for(const k of P.ids)for(const r of P.AT[k]){await to(r.join('-')+'-'+k+'-square');if(now()!==k)yes(false,l+' promise '+k+' '+r)}
  for(let i=0;i<CR.LINES.length;i++){await wait(420);p.tap('.creedgo');await wait(20);const q=CR.LINES[i];p.tap('#creed [data-line="'+i+'"]');await wait(20);const k=q[0].slice(2);if(q[0][0]==='d'?!words().includes(q[0]):now()!==k)yes(false,l+' Creed line '+i+' '+q[0]+': '+now()+' '+words())}
  /* the tile in the title */
  await wait(420);const b=p.q('#titleBtn'),w=p.q('#titleDlg');yes(b.getAttribute('aria-label')===X.app+(l==='zh'?'：':': ')+X.logoT&&b.textContent.includes(X.app)&&b.querySelector('#logo img'),l+' the title is a button with a name');b.focus();p.tap('#titleBtn');const say=w.textContent,x=p.w.__vt.text(62,4,19);
  yes(!w.hidden&&[X.logoT,X.v.love,X.vd.love,X.logoWhy,x.text,p.q('#logoRef').textContent].every(s=>s&&say.includes(s))&&/4:19/.test(p.q('#logoRef').textContent)&&w.querySelector('#logoBig img').dataset.id==='v-love',l+' says what the tile means');yes(p.q('#logoSrc').textContent===(l==='ms'?X.srcAvb:X.src),l+' and names the Bible');
  p.tap('#titleDlg [data-close]');yes(w.hidden&&d.activeElement===b,l+' the cross closes it');p.tap('#titleBtn');p.tap('#titleDlg');yes(w.hidden,l+' a tap outside closes it');p.tap('#titleBtn');await wait(30);p.w.history.back();await wait(80);yes(w.hidden,l+' Back closes it');yes(!p.log.errs.length,l+' errors '+p.log.errs);p.w.close()}
 /* a fitting choice is not lost while the English text is on its way, and nothing unfitting shows meanwhile */
 {const v=[43,14,27],h=v.join('-'),K=file('text/kjv-1.txt').split('\n');let i=C.slice(0,42).flat().reduce((a,c)=>a+c)+C[42].slice(0,13).reduce((a,c)=>a+c)+26;yes(/^Peace I leave/.test(K[i]),'the right verse');
  const list=(await boot('en',{hash:'#v-'+h+'-auto-square'})).w.__vt.auto(...v).list,k=M.read(K[i]).map(x=>x.value).find(k=>!(M.HAND[h]||[]).includes(k))||list[list.length-1];
  const p=await boot('zh',{late:{kjv:900},hash:'#v-'+h+'-'+k+'-square'});await wait(1100);yes(p.q('#nowVal img').dataset.id==='v-'+k,'a fitting choice waits for the text: '+k+' '+p.q('#nowVal img').dataset.id);
  const q=await boot('zh',{late:{kjv:900},hash:'#v-43-3-16-judgment-square'});for(let j=0;j<12;j++){if(q.q('#nowVal img').dataset.id==='v-judgment'){yes(false,'Judgment showed while the text was loading');break}await wait(100)}yes(q.q('#nowVal img').dataset.id==='v-love','and then the app has its own')}
 console.log(bad?bad+' of '+n+' failed':'PASS all '+n+' checks');process.exit(bad?1:0)})();
