/* A verse for this moment: the card, its new tiles, and the colours of mourning.   ONLY=en|zh|ms node tests/life-test.js */
const {boot,wait,T,ok,done}=(()=>{const R=require('./review-test.js');let n=0,bad=0;return Object.assign({},R,{ok:(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},done:()=>{console.log(bad?bad+' of '+n+' failed':'PASS all '+n+' checks');process.exit(bad?1:0)}})})();
const VT=require('../src/tiles.js'),M=require('../src/match.js'),U=require('../src/unfit.js'),W=require('../src/wordlist.js'),Q=require('../src/quiet.js'),A=require('../src/avb.js'),{T:TT}=require('../src/i18n.js'),K=require('fs').readFileSync(__dirname+'/../text/kjv-1.txt','utf8').trim().split('\n'),C=require('../src/counts.json');
const text=(b,c,v)=>K[C.slice(0,b-1).flat().concat(C[b-1].slice(0,c-1)).reduce((x,y)=>x+y,0)+v-1],RED=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return r>b+12&&r-Math.min(g,b)>14};
(async()=>{
 const NEW=['christ','eternity','encourage','bold','journey','meal','fasting','gospel','born','setfree','pure','near','marriage','dedicate','baptism','fellowship','together','remember','intercede','firm','enemies','relief','gather','cheer','tithe','mites','secret','pity','cost','perfume','yourself','free','bonds','spiritual','rich','supplied','teach','account','answer'],WORD=['sabbath','dance','shofar','timbrel','cymbal','strings'];
 ok(NEW.every(k=>VT.VALUES.includes(k))&&WORD.every(k=>VT.WORDS.includes(k)),'the 45 tiles are there');
 for(const k of NEW)ok(M.READY[k].length===4&&M.READY[k].every(r=>(M.HAND[r.join('-')]||[]).includes(k)),k+' and its verses');
 /* a word tile of praise only where it was read and chosen; the trumpet where the horn is no shofar */
 for(const [k,yes,no] of [['sabbath',['2-20-8','41-2-27','58-4-9'],['23-1-13','4-15-32','26-20-13']],['dance',['19-150-4','10-6-14'],['2-32-19','41-6-22','40-14-6']],['shofar',['3-25-9','19-150-3'],['4-10-2','10-20-1','46-15-52']],['timbrel',['2-15-20'],['23-5-12']],['cymbal',['19-150-5'],['46-13-1']],['strings',['19-150-4'],['27-3-5','30-5-23','30-6-5','23-5-12']]]){
  yes.forEach(r=>ok(!U.off('d',k,...r.split('-').map(Number))&&W.spots(text(...r.split('-').map(Number)),k).length,k+' lies on '+r));no.forEach(r=>ok(U.off('d',k,...r.split('-').map(Number)),k+' stays off '+r))}
 ok(U.off('d','trumpet',19,150,3)&&!U.off('d','trumpet',46,15,52)&&!U.off('d','trumpet',19,98,6),'shofar and trumpet');
 /* the colours of mourning: no red, no gold, on any tile; the three rows still differ; every name in a drawing still leads somewhere */
 for(const id of VT.allIds()){const x=Q(VT.tileSVG(id)),bad=[...new Set((x.match(/(?<!url\(|href=")#[0-9a-f]{6}(?![\w-])/gi)||[]))].filter(RED),ids=[...x.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);ok(!bad.length,id+' keeps red or gold: '+bad);ok([...x.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)].every(m=>ids.includes(m[1]||m[2])),id+' lost a name')}
 ok(new Set(['b5','c5','e5'].map(x=>Q(VT.art(x)))).size===3,'the three rows differ');
 for(const l of process.env.ONLY?[process.env.ONLY]:['en','zh','ms']){
  const p=await boot(l),X=TT[l],d=p.w.document;await wait(900);const open=()=>{p.q('#life').open=true;p.q('#life').dispatchEvent(new p.w.Event('toggle'))},group=g=>{if(!d.querySelector(`#lifeList [data-group=${g}][aria-expanded=true]`))p.tap(`#lifeList [data-group=${g}]`)};
  ok(p.q('#life summary').textContent===X.momT&&!p.q('#lifeList').firstChild,l+' closed at first');open();await wait(20);
  ok([...d.querySelectorAll('#lifeList .fold b')].map(x=>x.textContent).join()===['lead','hard','mourn','praise','day','church','disciple','free','give','suffer'].map(k=>X.mg[k]).join()&&!d.querySelector('#lifeList [data-mom]'),l+' ten groups');
  for(const [g,o] of M.MOMENTS)for(const k in o)for(const r of o[k].at){
   open();await wait(1);const at=l+' '+g+'/'+k+' '+r.join('-');group(g);ok(d.querySelectorAll('#lifeList [aria-expanded=true]').length===1&&d.querySelectorAll('#lifeList [data-mom]').length===Object.keys(o).length,at+' one group open');p.tap(`#lifeList [data-mom="${g}/${k}"]`);ok(p.q('#lifeList .nowval b').textContent===X.mm[k][0]&&p.q('#lifeList .nowval').textContent.includes(X.mm[k][1]),at+' name and line');
   p.tap(`#lifeList [data-go="${r.join('-')}"]`);const S=p.w.__vt.state(),tiles=p.q('#setpic img').dataset.tiles.split(','),k2=o[k].tile.slice(2);
   ok([S.b,S.c,S.v].join()===r.join()&&!p.q('#life').open,at+' opened');
   ok(tiles.includes(o[k].tile)||['19-91-4','23-41-10','60-5-7','47-1-3','43-14-1'].includes(r.join('-')),at+' without '+o[k].tile);
   ok(!tiles.some(x=>['v-sin','v-death','v-judgment'].includes(x)),at+' no hard tile');if(l==='ms')ok(!!A[r.join('-')],at+' has no AVB words');
   ok(S.quiet===(g==='mourn')&&p.q('#says').textContent===(S.quiet?X.says2:X.says)&&p.q('#toneBox').hidden===!M.QUIET[r.join('-')],at+' colours');
   const wa=decodeURIComponent(p.q('#sendSet').href);const wish=X.wish[k]&&g==='church'?X.wish[k]:'';ok(S.quiet||Object.values(X.wish).filter(q=>wa.includes(q)).join()===wish,at+' blessing');ok(wa.includes('text='+(S.quiet?X.sorry+'\n\n':wish?wish+'\n\n':''))&&(wa.includes('#m-')===S.quiet),at+' caption');
   if(S.quiet){const q=decodeURIComponent(p.q('#setpic img').src),bad=(q.match(/(?<!url\(|href=")#[0-9a-f]{6}(?![\w-])/gi)||[]).filter(RED);ok(!bad.length,at+' red in the picture');ok(!/\bgold|\bred\b|金色|红色|\bemas\b|\bmerah\b/i.test(p.q('#how').textContent+p.q('#nowVal').textContent),at+' names gold or red');
    ok(!/be strong|at least|坚强些|节哀|至少/i.test(X.sorry+X.mm[k][1]),at+' gentle')}}
  /* the blessing for a wedding or a child stays with the verse that was opened for it */
  open();await wait(1);group('church');p.tap('#lifeList [data-mom="church/marriage"]');p.tap('#lifeList [data-go="1-2-24"]');ok(p.q('#sendSet').href.includes(encodeURIComponent(X.wish.marriage)),l+' blessing');p.tap('#nextV');ok(!p.q('#sendSet').href.includes(encodeURIComponent(X.wish.marriage)),l+' no blessing on the next verse');
  ok(M.HAND['40-28-19'][0]==='trinity'&&M.HAND['40-28-19'].includes('baptism')&&M.HAND['21-4-12'][0]==='unity'&&M.HAND['1-2-24'][0]==='marriage'&&!M.HAND['41-16-16'],'who leads');
  /* a mourning verse: the usual colours are one tap away, and stay with the verse only */
  const go=h=>{p.w.location.hash='#'+h;p.w.dispatchEvent(new p.w.Event('hashchange'))};go('m-19-34-18-near-square');ok(p.w.__vt.state().quiet,l+' a link opens in quiet colours');p.tap('#tones [data-tone="0"]');ok(!p.w.__vt.state().quiet&&p.q('#says').textContent===X.says,l+' usual');p.tap('#tones [data-tone="1"]');ok(p.w.__vt.state().quiet,l+' quiet again');
  p.tap('#nextV');ok(!p.w.__vt.state().quiet&&p.q('#toneBox').hidden,l+' the next verse in the usual colours');p.tap('#prevV');ok(!p.w.__vt.state().quiet,l+' and back');go('m-43-3-16-love-square');ok(!p.w.__vt.state().quiet,l+' John 3:16 never turns quiet');
  /* the Key and the verses of the tile stay in the usual colours */
  go('m-19-34-18-near-square');const usual=p.q('#more [data-find="v-near"] img').src;p.tap('#more [data-find="v-near"]');await wait(60);ok(p.q('#findTile img').src!==usual&&p.q('#findTile').textContent.includes(X.findH),l+' the list of the tile');ok(!p.log.errs.length,l+' no error '+p.log.errs);p.w.close()}
 done()})();
