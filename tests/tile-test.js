/* A tap on a tile in the picture: the right tile opens in every layout, with its name, what it says in this verse and its ways on.
   NODE_PATH=<node_modules> node tests/tile-test.js */
const {boot,wait,T,file}=require('./review-test.js'),U=require('../src/unfit.js'),{BOOKS}=require('../src/i18n.js');
let n=0,bad=0;const yes=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
(async()=>{for(const l of ['en','zh','ms']){const X=T[l],p=await boot(l),d=p.w.document,shut=()=>p.tap('#tileDlg [data-close]'),says=()=>p.q('#oneSays').textContent;await wait(900);
  const hit=(x,y,W)=>{const i=p.q('#setpic img'),a=i.dataset.tiles.split(','),m=/viewBox%3D%220 0 (\d+) (\d+)|viewBox="0 0 (\d+) (\d+)"|viewBox=%220 0 (\d+) (\d+)%22/.exec(i.src.slice(0,400))||[],w=+(m[1]||m[3]||m[5]),h=+(m[2]||m[4]||m[6]);i.getBoundingClientRect=()=>({left:20,top:-30,width:W,height:W*h/w});
    i.dispatchEvent(new p.w.MouseEvent('click',{bubbles:true,clientX:20+x*W/w,clientY:-30+y*W/w}));return{a,cols:(w-24)/208,rows:(h-24)/208}};
  const go=async h=>{p.w.location.hash=h;p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(40)};
  for(const lay of ['square','row','wall'])for(const r of ['43-3-16','19-119-105','66-13-4','8-1-16']){await go('#v-'+r+'-auto-'+lay);let q=hit(1,1,330);shut();
    for(let i=0;i<q.a.length;i++){const c=i%q.cols,y=Math.floor(i/q.cols);for(const [fx,fy] of [[100,100],[2,198]]){hit(16+c*208+fx,16+y*208+fy,l==='en'?330:560);const id=q.a[i];yes(!p.q('#tileDlg').hidden&&p.q('#oneBig img').dataset.id===id&&p.q('#oneName').textContent&&says().length>3&&!/undefined|\{|NaN/.test(says()),[l,lay,r,i,id,p.q('#oneBig img')&&p.q('#oneBig img').dataset.id,says()].join(' '));shut()}}
    yes(q.a.length===q.cols*q.rows,lay+' '+q.a.length)}
  /* what each kind says */
  const open=async(h,id)=>{await go(h);[...d.querySelectorAll('#order button')].find(x=>x.dataset.tile===id).dispatchEvent(new p.w.MouseEvent('click',{bubbles:true}));await wait(20)};
  await open('#v-43-3-16-auto-square','b4');yes(says().includes('43')&&says().includes(BOOKS[l][42])&&says().includes('4')&&!!p.q('#oneSays svg.m')&&p.q('#oneFind').hidden,l+' gold '+says());shut();
  await open('#v-43-3-16-auto-square','c3');yes(says().includes(X.rCh.replace('{n}',3)),l+' red '+says());shut();
  await open('#v-43-3-16-auto-square','e1');yes(says().includes(X.onePet[1])&&says().includes('16'),l+' blue '+says());shut();
  await open('#v-19-100-1-auto-square','c0');yes(says().includes(X.onePet[0])&&says().includes('100'),l+' an empty ring '+says());shut();
  await open('#v-43-3-16-auto-square','v-love');yes(says().includes(X.vd.love)&&!p.q('#oneFind').hidden,l+' heart '+says());p.tap('#oneFind');await wait(60);yes(p.on()==='find'&&p.q('#findTile img').dataset.id==='v-love',l+' to its verses');await wait(420);p.tap('#p-find .back');await wait(80);yes(p.on()==='make',l+' and back');
  await open('#v-43-3-16-auto-square','d-life');yes(says().includes(p.q('#vtext').textContent)&&p.q('#oneSays mark'),l+' word, marked in the verse '+says());shut();
  await open('#v-45-3-23-sin-square','v-sin');yes(!!p.q('#oneSays .hope'),l+' hope beside Sin');p.tap('#oneSays .hope');await wait(60);yes(p.q('#tileDlg').hidden&&/6:23$/.test(p.q('#ref').textContent),l+' opens the verse of hope '+p.q('#ref').textContent);
  await open('#v-40-11-28-rest-square','q-rest');yes(says().includes(X.qw.rest),l+' promise '+says());shut();
  await go('#v-1-1-2-auto-square');hit(120,120,330);p.w.document.dispatchEvent(new p.w.KeyboardEvent('keydown',{key:'Escape'}));yes(p.q('#tileDlg').hidden,l+' Escape closes it');
  yes(!p.o||!p.log.errs.length,l+' '+p.log.errs)}
 /* the names of the parts of the game belong to the game alone: a rule for the window of a tile once shared the name "one" and made the game's tile too large for its place */
 {const css=file('src/template.html'),from=css.indexOf('/* the game: one question to a screen'),to=css.indexOf('/* key */'),rest=css.slice(0,from)+css.slice(to);yes(from>0&&to>from,'the rules of the game');for(const c of ['art','one','hang','prog','three','opts','tagged','tags'])yes(!new RegExp('\\.'+c+'(?![\\w-])').test(rest)&&!new RegExp('class="'+c+'["\\s]').test(rest),'only the game has the class '+c)}
 yes(file('src/template.html').includes('html[data-page=play] .toast{display:none}'),'the notice of a new version stays off the game');
 console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks`);process.exit(bad?1:0)})();
