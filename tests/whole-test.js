/* A book's name and a verse's address are kept whole wherever they stand, and the words themselves stay plain: node tests/whole-test.js */
const {boot,wait,T}=require('./review-test.js'),W=require('../src/whole.js'),{BOOKS}=require('../src/i18n.js');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;if(bad<20)console.log('FAIL',m)}};
(async()=>{for(const l of ['en','zh','ms']){const N=BOOKS[l],f=s=>W.find(s,N).map(q=>s.slice(q[0],q[1]));
  N.forEach((b,i)=>{const b2=l==='en'&&i===18?'Psalm':b;for(const r of [b2+' 3:16',b2+' 119:105',b2+' 4:7-8',b2+' 3'])ok(f('Lihat x '+r+'; y').join()===r+';',l+' '+r+' -> '+f('Lihat x '+r+'; y'));if(/[ -]/.test(b)||l==='zh')ok(f('x '+b+' x').join()===b,l+' '+b)});
  if(l!=='zh')ok(!f('Facts are 3 things, 15:5 and book 46').length,l+' nothing else');
  const p=await boot(l),d=p.w.document,to=async h=>{p.w.location.hash=h;p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(60)};await wait(900);await to('#v-46-11-26-auto-square');
  /* every screen: no name or address outside its own box, but for the verse, the row of three and the rows of books */
  const loose=at=>{const w=d.createTreeWalker(d.body,4);let x;while((x=w.nextNode()))if(!x.parentElement.closest('one-line,script,style,svg,textarea,.vtext,#valB,.books')&&f(x.nodeValue).length)ok(0,l+' '+at+': '+x.nodeValue);n++};
  loose('make');for(const g of ['key','read','play','make']){p.tap('.nav [data-page='+g+']');await wait(60);loose(g)}for(const h of ['#creed','#prayer','#home-v-46-11-26-auto-square','#tile-d-cup']){await to(h);loose(h)}
  await to('#v-46-11-26-auto-square');for(const s of ['#life','#proms','#great','#ready'])d.querySelector(s).open=true;await wait(60);loose('open rows');
  ok(d.querySelectorAll('one-line').length>150,l+' boxes '+d.querySelectorAll('one-line').length);ok(p.q('#ref').textContent===(N[45]+' 11:26')&&p.q('#ref one-line one-name').textContent===N[45],l+' title');
  /* the window of a number tile: the name on a line of its own, the title by its colour */
  d.querySelector('#order [data-tile=b4]').click();await wait(40);const X=T[l];ok(p.q('#oneName').textContent===X.numT.b.replace('{n}',4)&&p.q('#oneSays b.ln').textContent===N[45]&&p.q('#oneSays').textContent.includes(X.rBook.replace('{d}',l==='zh'?'4、6':'4, 6').replace('{n}',46)),l+' '+p.q('#oneSays').textContent);p.tap('#tileDlg [data-close]');
  /* what is sent is plain: ordinary spaces, no marks */
  const sent=decodeURIComponent(p.q('#sendSet').href);ok(sent.includes(N[45]+' 11:26')&&!/[\u00a0\u00ad]|one-/.test(sent),l+' sent '+sent);ok(!/[\u00a0]/.test(p.q('#how').textContent+p.q('#ref').textContent),l+' plain spaces')}
 console.log(bad?bad+' FAILED':'PASS all '+n+' checks');process.exit(bad?1:0)})();
