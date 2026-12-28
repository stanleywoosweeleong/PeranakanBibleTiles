/* Every verse with one tile: from the Key and from the tiles of a set, book by book, there and back.
   NODE_PATH=<node_modules> node tests/find-test.js */
const {boot,wait,T,file}=require('./review-test.js'),W=require('../src/wordlist.js'),M=require('../src/match.js'),VT=require('../src/tiles.js'),P=require('../src/promises.js'),C=require('../src/counts.json'),UF=require('../src/unfit.js'),REFS=C.flatMap((b,i)=>b.flatMap((v,j)=>Array.from({length:v},(_,k)=>[i+1,j+1,k+1])));
let n=0,bad=0;const yes=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},ONLY=process.env.ONLY;
const K=file('text/kjv-1.txt').trim().split('\n');
(async()=>{
 /* the marks stand exactly where the words are, and the quick look never misses a verse */
 {const many={};for(const [i,s] of K.entries()){const r=new Map(W.read(s).map(x=>[x.id,x]));for(const k of W.ids){const a=W.spots(s,k),x=r.get(k);if(a.length&&!UF.off('d',k,...REFS[i]))many[k]=(many[k]||0)+1;if(!!x!==a.length>0||x&&(x.at!==a[0][0]||x.word.length!==a[0][1]))yes(false,'spots '+k+' '+s)}}for(const k of W.ids)yes(many[k]===W.MANY[k],'count '+k+' '+many[k])}
 for(const s of K)for(const x of M.read(s))if(!M.may(s,x.value)){yes(false,'may misses '+x.value+' '+s);break}
 for(const l of ONLY?[ONLY]:['en','zh','ms']){const X=T[l],p=await boot(l),d=p.w.document,all=s=>[...d.querySelectorAll(s)],on=()=>p.on(),sum=()=>[...all('#findTile p')].map(x=>x.textContent).join('|');await wait(800);
  const books=()=>all('#find details'),count=()=>books().reduce((a,x)=>a+ +/(\d+)$/.exec(x.querySelector('summary').textContent)[1],0);
  const to=async h=>{p.w.location.hash=h;p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(30)};
  /* from the Key, a word tile: water */
  p.tap('.nav [data-page=key]');await wait(60);yes(all('#dlist [data-find]').length===VT.WORDS.length&&all('#vlist [data-find],#tlist [data-find]').length===VT.VALUES.length&&all('#qlist [data-find]').length===VT.PROMISES.length,l+' every tile of the Key opens its verses');
  let ms=Date.now();p.tap('#dlist [data-find=d-water]');ms=Date.now()-ms;await wait(60);yes(on()==='find'&&count()===W.MANY.water&&sum().includes(String(W.MANY.water)),l+' water: '+count()+' '+sum());yes(p.q('#find h3').textContent===X.ot&&all('#find h3').length===2,l+' in two parts');
  yes(books().every(x=>!x.open)&&all('#find .in button').length===0,l+' the books are closed at first');yes(all('.nav button').length===4&&!p.q('.nav [aria-current]'),l+' the bar keeps its four buttons');
  const open=async b=>{const x=p.q('#find [data-book="'+b+'"]');x.open=true;x.dispatchEvent(new p.w.Event('toggle'));await wait(20);return x};
  const g=await open(0),first=g.querySelector('button');yes(first.dataset.verse==='1-1-2'&&g.querySelectorAll('button').length>10,l+' Genesis starts at 1:2');
  yes(l==='zh'?first.querySelector('mark').textContent==='水'&&[...g.querySelectorAll('button')].filter(x=>x.querySelector('mark')).length>.9*g.querySelectorAll('button').length:[...g.querySelectorAll('button')].every(x=>/AVB/.test(x.querySelector('b').textContent)||x.querySelector('mark')),l+' the words are marked where they are on the screen: '+first.innerHTML);
  /* a verse, and back to the same place */
  await open(42);p.w.scrollY=777;p.tap('#find [data-verse="43-4-14"]');await wait(60);yes(on()==='make'&&/4:14$/.test(p.q('#ref').textContent)&&p.tiles().split(',').includes('d-water')&&!p.q('#creedBack').hidden&&p.q('#creedBack').textContent.includes(X.findBack),l+' the verse opens with its tile and a way back');
  p.tap('#creedBack');await wait(80);yes(on()==='find'&&books().filter(x=>x.open).map(x=>x.dataset.book).join()==='0,42'&&!!p.q('#find [data-verse="43-4-14"]'),l+' back at the list, with the same books open: '+books().filter(x=>x.open).map(x=>x.dataset.book));
  await wait(420);p.tap('#p-find .back');await wait(80);yes(on()==='key',l+' and back to the Key: '+on());
  /* a hard verse stands in the list, and opens without word tiles */
  const hard=(()=>{let i=0;for(let b=0;b<66;b++)for(let c=0;c<C[b].length;c++)for(let v=1;v<=C[b][c];v++,i++)if(W.hard(K[i])&&W.spots(K[i],'water').length)return[b+1,c+1,v].join('-')})();
  await to('#tile-d-water');await open(+hard.split('-')[0]-1);yes(on()==='find'&&!!p.q('#find [data-verse="'+hard+'"]'),l+' the hard verse is there '+hard);p.tap('#find [data-verse="'+hard+'"]');await wait(40);yes(!p.tiles().includes('d-'),l+' and stays bare: '+p.tiles());
  /* six words laid already: the tile still comes in */
  let six=null;{let i=0;out:for(let b=0;b<66;b++)for(let c=0;c<C[b].length;c++)for(let v=1;v<=C[b][c];v++,i++){const a=W.pick(K[i]);if(a.length===6){const r=W.read(K[i]).map(x=>x.id).filter(k=>!a.includes(k));if(r.length){six=[[b+1,c+1,v].join('-'),r[0]];break out}}}}
  if(six){await to('#tile-d-'+six[1]);await open(+six[0].split('-')[0]-1);p.tap('#find [data-verse="'+six[0]+'"]');await wait(40);yes(p.tiles().split(',').includes('d-'+six[1])&&p.tiles().split(',').filter(x=>/^d-/.test(x)).length===6,l+' '+six+' has the tile among six: '+p.tiles())}
  /* from the tiles of a set: the window still prints and saves, and leads on */
  await to('#v-43-3-16-auto-square');all('#order button').find(x=>x.dataset.tile==='v-love').dispatchEvent(new p.w.MouseEvent('click',{bubbles:true}));await wait(60);yes(!p.q('#saveDlg').hidden&&p.q('#saveTitle').textContent===X.v.love&&!p.q('#saveFind').hidden&&all('#savePick button').length===2,l+' the window of one tile');
  p.tap('#saveFind');await wait(60);yes(on()==='find'&&p.q('#saveDlg').hidden&&p.q('#findTile img').dataset.id==='v-love',l+' leads to its verses');const love=count();yes(love>250,l+' love '+love);
  await open(61);p.tap('#find [data-verse="62-4-19"]');await wait(40);yes(p.q('#nowVal img').dataset.id==='v-love',l+' 1 John 4:19 with Love');
  /* opened again from that verse: one list among the steps, and the verse seen last behind it */
  all('#order button').find(x=>/^d-/.test(x.dataset.tile)||x.dataset.tile==='v-love').dispatchEvent(new p.w.MouseEvent('click',{bubbles:true}));await wait(40);const id=p.q('#saveFind').dataset.find;p.tap('#saveFind');await wait(900);yes(on()==='find'&&p.q('#findTile img').dataset.id===id,l+' another list '+id);
  p.tap('#p-find .back');await wait(80);yes(on()==='make'&&/4:19$/.test(p.q('#ref').textContent),l+' back at the verse seen last: '+p.q('#ref').textContent);
  all('#order button').find(x=>/^[bce]\d/.test(x.dataset.tile)).dispatchEvent(new p.w.MouseEvent('click',{bubbles:true}));await wait(30);yes(p.q('#saveFind').hidden,l+' a number tile has no verses');p.tap('#saveDlg [data-close]');await wait(30);
  /* one tile of each kind agrees with what Make offers */
  for(const [id,few] of [['q-again',1],['v-christmas',1],['v-trinity',0],['v-sin',0],['q-spirit',0],['v-courage',0]]){await to('#tile-'+id);yes(on()==='find'&&count()>0&&(!few||books().every(x=>x.open)||count()>12),l+' '+id+' '+count());const b=+books()[0].dataset.book;await open(b);const r=p.q('#find [data-verse]').dataset.verse;p.tap('#find [data-verse]');await wait(20);yes(p.q('#nowVal img').dataset.id===(id==='q-spirit'?'q-spirit':id),l+' '+id+' '+r+' opens with it: '+p.q('#nowVal img').dataset.id)}
  /* the card on Make: the verse's own tiles with a meaning, each with the count that its list then shows */
  const card=()=>p.q('#more').hidden?'':all('#more [data-find]').map(x=>x.dataset.find).join();
  await to('#v-43-3-16-auto-square');yes(card()==='v-love,d-earth,d-life'&&p.q('#more h3').textContent===X.moreT&&p.q('.act').nextElementSibling.id==='more'&&p.q('#more').nextElementSibling.id==='bless',l+' the card under the verse: '+card());
  p.w.scrollY=555;for(const id of ['v-love','d-life']){const says=p.q('#more [data-find='+id+'] span').textContent;p.tap('#more [data-find='+id+']');await wait(40);const c=String(count()).replace(/(\d)(?=\d{3}$)/,'$1,');yes(on()==='find'&&p.q('#findTile img').dataset.id===id&&says.includes(c),l+' one tap, and the same count: '+says+' / '+c);await wait(420);p.tap('#p-find .back');await wait(80);yes(on()==='make'&&/3:16$/.test(p.q('#ref').textContent),l+' back at the verse')}
  p.tap('#words [data-w=earth]');yes(card()==='v-love,d-life',l+' follows a word taken away: '+card());p.tap('#vals [data-v=hope]');yes(card()==='v-hope,d-life',l+' and another heart: '+card());
  await to('#v-13-1-2-auto-square');yes(card()==='',l+' no such tile, no card: '+card());await to('#v-40-1-3-auto-square');yes(card()==='d-family',l+' The Word only where the verse speaks of it: '+card());
  if(six){await to('#v-'+six[0]+'-auto-square');const d9=p.q('#more details');yes(all('#more>.leads button').length===4&&!!d9&&!d9.open&&all('#more button').length>=6,l+' six words: four rows, the rest folded in')}
  {const rows={};for(const [v,ids] of await (async()=>{const o=[];const seen=new Set();let i=0;const want=new Set([...VT.VALUES,...VT.PROMISES].map(VT.heart).concat(l==='zh'?W.ids.map(k=>'d-'+k):[]));want.delete('v-word');for(let b=0;b<66;b++)for(let c=0;c<C[b].length;c++)for(let q=1;q<=C[b][c];q++,i++){const f=W.pick(K[i]).map(k=>'d-'+k).filter(k=>want.has(k)&&!seen.has(k));if(f.length&&l==='zh'){f.forEach(k=>seen.add(k));o.push(['v-'+[b+1,c+1,q].join('-')+'-auto-square',f])}}return o})()){await to('#'+v);for(const x of all('#more [data-find]'))rows[x.dataset.find]=x.querySelector('span').textContent}
   for(const id of Object.keys(rows)){await to('#tile-'+id);const c=String(count()).replace(/(\d)(?=\d{3}$)/,'$1,');yes(rows[id].endsWith(l==='zh'?c+'节经文':c+' '),l+' count of '+id+': '+rows[id]+' / '+c)}
   const src=p.w.document.documentElement.innerHTML,N9=JSON.parse(src.match(/var NMANY = (\{[^}]*\})/)[1].replace(/(\w+):/g,'"$1":')),Z9=JSON.parse(src.match(/var ZHMORE = (\{[^}]*\})/)[1]);for(const k of VT.VALUES.concat(VT.PROMISES)){const id=VT.heart(k);await to('#tile-'+id);yes(N9[k]+(l==='zh'&&Z9[id]||0)===count(),l+' count of '+id+' '+N9[k]+' '+count())}}
  /* print from the list, and the language */
  await to('#tile-d-olive');p.tap('#findPrint');await wait(60);yes(!p.q('#saveDlg').hidden&&p.q('#saveFind').hidden&&p.q('#saveTitle').textContent===X.d.olive,l+' print this tile');p.tap('#saveDlg [data-close]');await wait(20);
  const other=l==='en'?'zh':'en';p.tap('[data-lang='+other+']');await wait(700);yes(p.q('#findTile b').textContent===T[other].d.olive&&count()===W.MANY.olive,l+' the list changes with the language');
  yes(!p.log.errs.length,l+' errors '+p.log.errs);
  console.log(l,'water in',ms,'ms')}
 {const p=await boot('en',{lose:['kjv']});await wait(200);p.w.location.hash='#tile-d-water';p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(100);yes(p.q('#find').textContent.includes(T.en.findNo)&&!!p.q('#find [data-again]'),'says that the text is missing');p.o.lose.length=0;p.tap('#find [data-again]');await wait(300);yes(!!p.q('#find [data-book]'),'and tries again')}
 console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks`);process.exit(bad?1:0)})();
