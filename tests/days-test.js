/* The great days: the list in the order of the Gospel, every verse opened with the tile of its day, and which verses the eight tiles take.
   NODE_PATH=<node_modules> node tests/days-test.js */
const {boot,wait,T,BOOKS}=require('./review-test.js'),M=require('../src/match.js'),VT=require('../src/tiles.js'),B=require('../src/i18n.js').BOOKS;
let n=0,bad=0;const yes=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},FIVE=VT.GROUPS[6];
(async()=>{
 yes(FIVE.join()==='christmas,tempted,transfig,palms,supper,gethsemane,ascension,pentecost'&&Object.keys(M.GREAT).join()==='christmas,baptism,tempted,transfig,palms,supper,gethsemane,friday,easter,ascension,pentecost,again','eight tiles, twelve days in their order');
 for(const l of ['en','zh','ms']){const X=T[l],p=await boot(l),d=p.w.document,all=s=>[...d.querySelectorAll(s)],set=()=>p.q('#setpic img').dataset.tiles.split(','),auto=(...r)=>p.w.__vt.auto(...r).list;await wait(700);
  const open=async()=>{p.q('#great').open=true;p.q('#great').dispatchEvent(new p.w.Event('toggle'));await wait(0)};
  yes(d.querySelector('#great summary').textContent===X.greatT&&all('.nav button').length===4,l+' the list has its name, and the bar its four buttons');
  for(const k in M.GREAT){const g=M.GREAT[k];await open();const b=p.q('#greatList [data-day="'+k+'"]');
   yes(all('#greatList [data-day]').length===12&&all('#greatList .lab').map(x=>x.textContent).join()===X.greatRow.join()&&b.textContent.replace(/\u00ad/g,'').replace(/\u00a0/g,' ')===(Object.keys(M.GREAT).indexOf(k)+1)+X.gd[k][0].replace(/\u00a0/g,' ')&&b.querySelector('img').dataset.id===g.tile,l+' '+k+' in the list');b.click();
   yes(p.q('#greatList .nowval').textContent===X.gd[k].join('')&&p.q('#greatList .nowval img').dataset.id===g.tile&&all('#greatList [data-go]').length===3,l+' '+k+' tile, line and verses');
   for(let i=0;i<3;i++){if(!p.q('#greatList [data-go]')){await open();p.q('#greatList [data-day="'+k+'"]').click()}
    p.q('#greatList [data-go="'+g.at[i].join('-')+'"]').click();const h=decodeURIComponent(p.q('#sendSet').href).split('#')[1];
    yes(set().includes(g.tile)&&!p.q('#great').open&&h.startsWith('v-'+g.at[i].join('-')),l+' '+k+' '+g.at[i]+' opens with '+g.tile+': '+set());
    p.w.location.hash='#v-1-1-1-auto-square';p.w.dispatchEvent(new p.w.Event('hashchange'));p.w.location.hash='#'+h;p.w.dispatchEvent(new p.w.Event('hashchange'));yes(set().includes(g.tile),l+' the link keeps '+g.tile)}
   await open();p.q('#greatList [data-day="'+k+'"]').click();p.q('#greatList [data-day=""]').click();yes(all('#greatList [data-day]').length===12,l+' back to the days');p.q('#great').open=false}
  /* the other list of verses does not repeat the five */
  p.q('#ready').open=true;p.q('#ready').dispatchEvent(new p.w.Event('toggle'));await wait(0);yes(all('#readyList [data-fam]').length===40&&!FIVE.some(k=>p.q('#readyList [data-fam="'+k+'"]')),l+' verses to start from: the 40 as before');
  /* by its sense: the event, its prophecy, and what keeps another tile */
  for(const [r,k] of [['40-4-4','tempted'],['58-4-15','tempted'],['40-17-2','transfig'],['61-1-17','transfig'],['40-26-39','gethsemane'],['42-22-42','gethsemane'],['58-5-7','gethsemane'],['42-1-31','christmas'],['42-2-7','christmas'],['23-7-14','christmas'],['33-5-2','christmas'],['40-26-26','supper'],['42-22-20','supper'],['44-1-9','ascension'],['42-24-51','ascension'],['19-68-18','ascension'],['44-2-3','pentecost'],['29-2-28','pentecost'],['38-9-9','palms'],['19-118-26','palms'],
   ['40-3-16','trinity'],['42-2-10','joy'],['42-2-14','peace'],['40-1-21','grace'],['40-2-11','worship'],['23-9-6','peace'],['44-1-8','mission'],['44-1-11','again'],['58-1-3','atonement'],['46-10-17','unity'],['43-1-14','grace'],['23-53-5','healing']])yes(auto(...r.split('-').map(Number))[0]===k,l+' '+r+' is '+k+': '+auto(...r.split('-').map(Number)));
  for(const [r,k] of [['42-2-10','christmas'],['42-2-14','christmas'],['44-1-11','ascension'],['46-10-17','supper'],['44-1-8','pentecost'],['40-21-5','palms']])yes(auto(...r.split('-').map(Number)).includes(k),l+' '+r+' can take '+k);
  /* the Key names them */
  p.q('[data-page=key]').click();await wait(50);yes(all('#vlist h4').length===14&&all('#vlist h4')[5].textContent===X.g[6]&&FIVE.every(k=>p.q('#vlist img[data-id="v-'+k+'"]')&&X.v[k]&&X.vd[k]),l+' in the Key');
 }
 console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks`);process.exit(bad?1:0)})();
