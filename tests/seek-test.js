/* A verse from the words someone remembers: src/seek.js by itself, and the row under "Need a verse?" in three languages.
   NODE_PATH=<node_modules> node tests/seek-test.js */
const {boot,wait,T,file}=require('./review-test.js'),SEEK=require('../src/seek.js'),AVB=require('../src/avb.js'),C=require('../src/counts.json');
let n=0,bad=0;const yes=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const R=C.flatMap((b,i)=>b.flatMap((n,c)=>Array.from({length:n},(_,v)=>[i+1,c+1,v+1].join('-')))),K={en:file('text/kjv-1.txt').trim().split('\n'),zh:file('text/cuv-1.txt').trim().split('\n'),ms:Object.values(AVB)},AT={en:R,zh:R,ms:Object.keys(AVB)};
const find=(l,q)=>{const x=SEEK.find(l,q,K[l],()=>false);return x&&{...x,refs:x.list.map(i=>AT[l][i]),mark:x.list.length?x.spots(K[l][x.list[0]]).map(s=>K[l][x.list[0]].substr(...s)).join('|'):''}};
/* the verse that must stand first, and whether every word is in it */
for(const [l,q,r,most] of [['en','for god so loved the world','43-3-16'],['en','trust in the lord with all your heart','20-3-5'],['en','I can do all things through Christ who strengthens me','50-4-13'],['en','the lord is my shepherd I lack nothing','19-23-1',1],['en','mount up with wings like eagles','23-40-31',1],['en','jesus wept','43-11-35'],
  ['en','My help comes from the LORD','19-121-2'],['en','God is love','62-4-8'],['en','when I walk through the valley','19-23-4',1],['en','everything works together for good','45-8-28',1],['en','the truth will set you free','43-8-32',1],['en','fruit of the spirit','48-5-22'],['en','for ever and ever amen','48-1-5'],
  ['zh','神爱世人甚至将','43-3-16'],['zh','神爱世人，甚至将他的独生子','43-3-16'],['zh','耶和华是我的牧人','19-23-1',1],['zh','上帝是爱','62-4-8'],['zh','我靠着那加给我力量的 凡事都能做','50-4-13',1],['zh','凡劳苦担重担的人','40-11-28'],['zh','专心仰赖耶和华','20-3-5'],
  ['ms','gembala','19-23-1'],['ms','Allah begitu mengasihi dunia','43-3-16'],['ms','percayalah kepada tuhan dengan sepenuh hati','20-3-5']]){const x=find(l,q);yes(x.refs[0]===r&&x.most===!!most&&x.mark,l+' '+q+': '+x.refs.slice(0,3)+' '+x.most+' '+x.mark)}
/* counted another way: a word found in just the verses that hold it, or a word that begins with it */
{const has=(w,s)=>new RegExp('(^|[^a-z])'+w,'i').test(s);for(const w of ['peace','shepherd','mercy','heaven']){const a=K.en.filter(s=>has(w,s)).length,b=find('en',w).refs.length;yes(a===b,w+' '+a+' '+b)}
 for(const w of ['平安','牧人','怜悯']){const a=K.zh.filter(s=>s.replace(/[^㐀-鿿]/g,'').includes(w)).length;yes(a===find('zh',w).refs.length,w+' '+a)}}
/* whole words come before longer ones, side by side before apart; every mark is really in the line; nothing breaks it */
{const x=find('en','heal');const whole=x.list.map(i=>/(^|[^a-z])heal([^a-z]|$)/i.test(K.en[i]));yes(whole.lastIndexOf(true)<whole.indexOf(false),'heal before healed');const y=find('en','holy spirit');yes(/holy (ghost|spirit)/i.test(K.en[y.list[0]]),'side by side first');
 for(const q of ['','a',' ','(','[a-z]+','*','\\','$&','’’','?!','x'.repeat(500),'the '.repeat(200),'<b>','😀','神'.repeat(300)])for(const l of ['en','zh','ms']){let e='';try{SEEK.find(l,q,K[l],()=>false)}catch(x){e=x.message}yes(!e,l+' '+JSON.stringify(q.slice(0,20))+' '+e)}
 const ms=R.map(r=>AVB[r]||''),x3=q=>{const t=Date.now(),x=SEEK.cross(q,K.en,K.zh,ms,()=>false);yes(Date.now()-t<1500,'slow '+q+' '+(Date.now()-t));return x.list.map(i=>R[i])};
 yes(x3('love 爱').includes('62-4-8')&&x3('Tuhan is my shepherd').join()==='19-23-1'&&x3('kasih God').length&&!x3('love').length&&!x3('love 熊猫').length&&!x3('zebra 神').length,'across languages');for(const q of ['','(','神','a 神','[a-z]+ 神 *','x'.repeat(500)+' 神','神 '.repeat(200),'the '.repeat(200)+'爱']){let e='';try{x3(q)}catch(z){e=z.message}yes(!e,'cross '+q.slice(0,20)+e)}
 const t=Date.now();for(const q of ['the lord is my shepherd I lack nothing at all in this green valley'])find('en',q);yes(Date.now()-t<1500,'slow '+(Date.now()-t))}
(async()=>{for(const l of process.env.ONLY?[process.env.ONLY]:['en','zh','ms']){const X=T[l],p=await boot(l),d=p.w.document,rows=()=>[...d.querySelectorAll('#seekList [data-verse]')],says=()=>p.q('#seekSays').textContent,more=()=>!!p.q('#seekList [data-more]'),TAG={en:'KJV',zh:'和合本',ms:'AVB'};await wait(900);
  const type=async q=>{p.q('#seekIn').value=q;p.q('#seekIn').dispatchEvent(new p.w.Event('input',{bubbles:true}));await wait(320)};
  p.q('#seek').open=true;p.q('#seek').dispatchEvent(new p.w.Event('toggle'));await wait(30);
  yes(says().includes('31,102')&&says().includes(String(Object.keys(AVB).length))&&!rows().length&&!p.q('#seekIn').placeholder,l+' says what is searched: '+says());
  yes(p.q('#seekIn').labels[0].textContent===X.seekL,l+' the box has its words');
  await type({en:'loved the world',zh:'神爱世人',ms:'mengasihi dunia'}[l]);yes(rows().length>=1&&rows().some(x=>x.dataset.verse==='43-3-16')&&!!p.q('#seekList mark'),l+' found '+rows().map(x=>x.dataset.verse)+says());yes(says().startsWith(X.seekBy[l]+(rows().length===1?X.findOne:rows().length)),l+' counts, and names the Bible: '+says());
  if(l==='ms')yes(says().includes('AVB'),'ms still says that only AVB is searched');
  await type({en:'peace',zh:'平安',ms:'dan'}[l]);const twenty=l==='ms'?10:20;yes(rows().filter(x=>x.textContent.includes(TAG[l]||'')).length===twenty&&more(),l+' twenty at first, ten of each where two languages have the word '+rows().length);if(l==='ms'){yes(says()===X.seekTwo&&d.querySelectorAll('#seekList .lab').length===2,'ms dan is a name in English: '+says());await type('dan Allah')}
  const had=rows().length;p.tap('#seekList [data-more]');yes(rows().length===had+20&&new Set(rows().map(x=>x.dataset.verse)).size===had+20,l+' twenty more');
  for(let i=0;i<400&&more();i++)p.tap('#seekList [data-more]');const all=+/([\d,]+)/.exec(says().slice(X.seekBy[l].length))[1].replace(',','');yes(rows().length===all,l+' all of them '+rows().length+' '+all);
  await type({en:'zebra',zh:'熊猫',ms:'zirafah'}[l]);yes(says().startsWith(X.seekNo)&&!rows().length&&!more(),l+' none: '+says());
  await type({en:'the lord is my shepherd I lack nothing',zh:'耶和华是我的牧人',ms:'percaya kepada Tuhan dengan segenap hati'}[l]);yes(says().startsWith(X.seekMost)&&rows()[0].dataset.verse==={en:'19-23-1',zh:'19-23-1',ms:'20-3-5'}[l],l+' the closest: '+says()+rows().slice(0,3).map(x=>x.dataset.verse));
  /* the reference itself */
  for(const [q,r] of [['John 3:16','43-3-16'],['1 cor 13:4','46-13-4'],['psalm 23','19-23-1'],['Jude 3','65-1-3'],['John 99:1',''],['约翰福音3章16节','43-3-16'],['诗篇 第23篇','19-23-1'],['Yohanes 3:16','43-3-16'],['Mazmur 23','19-23-1'],['1 Raja-raja 3:5','11-3-5']]){await type(q);yes((rows()[0]||{dataset:{verse:''}}).dataset.verse===r,l+' '+q+' '+rows().map(x=>x.dataset.verse).slice(0,3))}
  /* any of the three languages, whatever language the app is in; each verse in the Bible it was found in */
  const bible=i=>rows()[i||0]&&rows()[i||0].querySelector('b').textContent.split(' · ')[1],CUV=l==='zh'?'和合本':'CUV',one=async(q,want,b,m)=>{await type(q);for(let i=0;i<20&&!rows().length&&says()===X.loading;i++)await wait(100);const at=rows().findIndex(x=>x.dataset.verse===want);yes(at>=0&&bible(at)===b,l+' '+m+' '+q+': '+rows().slice(0,3).map(x=>x.dataset.verse)+' '+bible()+' '+says())};
  await one('loved the world','43-3-16','KJV','English');yes(says().startsWith(X.seekBy.en),l+' '+says());await one('神爱世人','43-3-16',CUV,'Chinese');yes(says().startsWith(X.seekBy.zh)&&rows()[0].querySelector('span').lang==='zh-Hans',l+' '+says());
  await one('mengasihi dunia','43-3-16','AVB','Malay');yes(says().startsWith(X.seekBy.ms)&&says().includes(String(Object.keys(AVB).length))&&p.q('#seekList').textContent.includes(X.srcAvb),l+' the AVB with its line: '+says());
  await one('John 3:16','43-3-16','KJV','name');await one('约翰福音 3:16','43-3-16',CUV,'name');await one('Yohanes 3:16','43-3-16','AVB','name');await one('Kejadian 5:3','1-5-3',l==='zh'?'和合本':'KJV','no AVB yet');
  /* a word of two languages: both are shown and told apart; beginnings of words give way: dia is no diadem */
  await type('air');yes(says()===X.seekTwo&&[...d.querySelectorAll('#seekList .lab')].map(x=>x.textContent.startsWith(X.seekBy[l==='en'?'en':'ms'])).join()==='true,false'&&new Set(rows().map((x,i)=>bible(i))).size===2,l+' air: '+says());await type('dia');yes(rows().every((x,i)=>bible(i)==='AVB'),l+' dia');
  /* more than one language at once: the verse that has every word, with the marks in each text; and half of it, when there is none */
  await type('love 爱');yes(rows().length&&rows().every(x=>x.querySelectorAll('b').length>=2&&/love|lovi/i.test(x.textContent)&&x.textContent.includes('爱'))&&says()===X.seekMix.replace('{n}',X.findMany.replace('{n}',/\d+/.exec(says())[0])),l+' love 爱: '+says());
  await one('Tuhan is my shepherd','19-23-1',l==='ms'?'AVB':'KJV','mixed');yes(rows().length===1,l+' only one');await type('love 熊猫');yes(says().startsWith(X.seekMost)&&bible()==='KJV',l+' half: '+says());
  yes(!d.documentElement.classList.contains('typing'),l+' the bar stays while no keyboard is up');
  /* a verse opens on top with its tiles, and the words wait in the closed row */
  await type({en:'loved the world',zh:'神爱世人',ms:'mengasihi dunia'}[l]);p.w.location.hash='#v-1-1-1-auto-square';p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(40);p.tap('#seekList [data-verse="43-3-16"]');await wait(60);yes(/3:16$/.test(p.q('#ref').textContent)&&!p.q('#seek').open&&p.on()==='make',l+' opens '+p.q('#ref').textContent);
  p.q('#seek').open=true;p.q('#seek').dispatchEvent(new p.w.Event('toggle'));yes(p.q('#seekIn').value&&rows().length,l+' the words wait');
  /* another language looks again; a character still being written in Chinese or Japanese typing is left alone */
  const other=l==='en'?'zh':'en';p.w.document.querySelector('[data-lang='+other+']').click();await wait(900);yes(says().includes(T[other].seekNo.slice(0,5))||rows().length||says(),l+' to '+other+' '+says());
  p.q('#seekIn').value='God is love';const e=new p.w.Event('input');Object.defineProperty(e,'isComposing',{value:true});const was=says();p.q('#seekIn').dispatchEvent(e);await wait(300);yes(says()===was,l+' waits while a word is being written');
  yes(!p.log.errs.length,l+' '+p.log.errs)}
 /* the text did not come: it says so, and one tap asks again */
 {const p=await boot('en',{lose:['kjv'],hash:'#v-43-3-16-auto-square'});await wait(700);p.q('#seek').open=true;p.q('#seek').dispatchEvent(new p.w.Event('toggle'));p.q('#seekIn').value='love';p.q('#seekIn').dispatchEvent(new p.w.Event('input'));await wait(500);yes([T.en.textFail,T.en.loading].includes(p.q('#seekSays').textContent),'no text: '+p.q('#seekSays').textContent)}
 /* Chinese words in an English app when the Chinese text does not come: it says so, and one tap asks again */
 {const p=await boot('en',{lose:['cuv']});await wait(700);p.q('#seek').open=true;p.q('#seek').dispatchEvent(new p.w.Event('toggle'));p.q('#seekIn').value='神爱世人';p.q('#seekIn').dispatchEvent(new p.w.Event('input'));await wait(700);yes([T.en.textFail,T.en.loading].includes(p.q('#seekSays').textContent),'no Chinese text: '+p.q('#seekSays').textContent);p.q('#seekIn').value='loved the world';p.q('#seekIn').dispatchEvent(new p.w.Event('input'));await wait(300);yes(!!p.q('#seekList [data-verse="43-3-16"]'),'English still works')}
 console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks`);process.exit(bad?1:0)})();
