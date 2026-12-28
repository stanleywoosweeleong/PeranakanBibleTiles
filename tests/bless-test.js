/* A blessing from Scripture where no tile fits the verse itself: exact words, right reference, the same one every time, never
   beside a verse of hope.   NODE_PATH=<node_modules> node tests/bless-test.js */
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),B=require('../src/bless.js'),M=require('../src/match.js'),P=require('../src/promises.js'),W=require('../src/wordlist.js'),AVB=require('../src/avb.js'),{T,BOOKS}=require('../src/i18n.js'),C=require('../src/counts.json');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),txt=k=>fs.readFileSync(path.join(root,'text',k+'-1.txt'),'utf8').replace(/\n$/,'').split('\n'),K=txt('kjv'),Z=txt('cuv');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},wait=ms=>new Promise(r=>setTimeout(r,ms));
const REF=[],IX={};C.forEach((b,i)=>b.forEach((v,j)=>{for(let k=1;k<=v;k++){IX[[i+1,j+1,k]]=REF.length;REF.push([i+1,j+1,k])}}));
async function boot(lang,hash,lose){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});
  const w=new JSDOM(html,{url:'https://x.test/PeranakanBibleTiles/'+hash,runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.Element.prototype.scrollIntoView=()=>{};w.scrollTo=w.scrollBy=()=>{};w.fetch=async u=>{if(lose)throw new Error('lost');return{ok:true,text:async()=>fs.readFileSync(path.join(root,u),'utf8')}};w.localStorage.setItem('versetiles.lang',lang)}}).window;await wait(400);
  const q=s=>w.document.querySelector(s);return{w,errs,q,to:async h=>{w.location.hash='#v-'+h;w.dispatchEvent(new w.Event('hashchange'));await wait(0)},wa:()=>decodeURIComponent(q('#sendSet').href)}}
(async()=>{
  /* the list */
  ok(B.all.length===18&&new Set(B.all.map(String)).size===18&&['faith','hope','love'].every(k=>B[k].length===6),'18, six of each');ok(B.all.every((r,i)=>B[['faith','hope','love'][i%3]].includes(r)),'laid in turn');
  for(const r of B.all){const i=IX[r];ok(i!==undefined&&!/[<>]/.test(Z[i][0])&&Z[i+1]!=='<'&&Z[i-1]!=='>','a verse of its own in the Chinese Bible '+r);ok(/[.!:]$/.test(K[i])&&/[。！][’”]?$/.test(Z[i]),'a whole sentence '+r);ok(AVB[r.join('-')]&&/[.!][’”]?$/.test(AVB[r.join('-')]),'in the Malay Bible '+r);ok(!W.hard(K[i]),'no hard words '+r)}
  /* how often, and that neighbours differ */
  const told=REF.filter(([b,c,v],i)=>!(M.HAND[[b,c,v].join('-')]||[]).length&&!M.read(K[i]).length&&!P.ids.some(k=>P.AT[k].some(r=>r.join()===[b,c,v].join()))&&!(M.spirit(K[i])&&!W.hard(K[i]))),got={};let same=0,own=0;
  told.forEach((r,i)=>{const x=B.pick(IX[r],r),p=told[i-1];got[x]=(got[x]||0)+1;if(x.join()===r.join())own++;if(p&&IX[p]===IX[r]-1&&B.pick(IX[p],p).join()===x.join())same++});
  const c=Object.values(got);ok(same===0,'verses side by side differ '+same);ok(!own,'no verse blesses itself');ok(c.length===18&&Math.max(...c)<Math.min(...c)*1.15,'each comes about as often '+c);
  for(const l of ['en','zh','ms']){const X=T[l],p=await boot(l,'#v-3-1-14-auto-square'),say=r=>l==='zh'?Z[IX[r]]:l==='ms'?AVB[r.join('-')]:K[IX[r]],name=r=>(l==='en'&&r[0]===19?'Psalm':BOOKS[l][r[0]-1])+' '+r[1]+':'+r[2],box=p.q('#bless');
    for(const r of [[3,1,14],[3,1,15],[3,1,16],[7,19,25],[15,2,10],[46,16,10]]){await p.to(r.join('-')+'-auto-square');const x=B.pick(IX[r],r);ok(!box.hidden&&box.querySelector('b').textContent===X.bless&&box.querySelector('.at').textContent===name(x)&&box.textContent.includes(say(x)),l+' '+r+' has its blessing: '+box.textContent.slice(0,60));
      ok(p.wa().includes('\n\n'+X.bless+(l==='zh'?'：':': ')+name(x)+'\n'+say(x)+'\n'),l+' '+r+' and it goes out with the verse');ok(p.wa().indexOf(X.bless)>p.wa().indexOf(p.q('#vtext').textContent)&&/\n\nhttps:\/\/\S+$/.test(p.wa()),l+' after the verse, before the link');
      ok(l!=='ms'||(box.textContent.includes(X.srcAvb)&&p.wa().includes(say(x)+'\n('+X.srcAvb+')')),l+' the owner of the AVB is named');ok(p.q('#nowVal').textContent.includes(X.v.word)&&p.q('#nowVal').textContent.includes(X.whyNone),l+' the tile says what it stands for')}
    const first=box.textContent;await p.to('43-3-16-auto-square');ok(box.hidden&&!p.wa().includes(X.bless),l+' none beside a value of its own');
    await p.to('46-16-10-auto-square');ok(box.textContent===first,l+' the same one again');await p.to('46-16-10-auto-wall');ok(box.textContent===first,l+' in every layout');
    for(const v of ['sin','death','judgment']){await p.to('46-16-10-'+v+'-square');ok(box.hidden&&!p.wa().includes(X.bless)&&p.wa().includes(X.hopeC),l+' never beside a verse of hope: '+v)}
    await p.to('46-16-10-love-square');ok(box.hidden,l+' none with a value chosen by hand');await p.to('19-119-105-auto-square');ok(box.hidden&&p.q('#nowVal').textContent.includes(X.v.word),l+' none where the verse itself speaks of the Word');
    await p.to('19-23-1-auto-square');ok(box.hidden,l+' none with a promise or value');ok(!p.errs.length,l+' errors '+p.errs);
    const q=await boot(l,'#v-3-1-14-auto-square',true);ok(q.q('#bless').hidden&&!q.wa().includes(X.bless),l+' none without the Bible text')}
  console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks; ${told.length} of 31102 verses have a blessing, ${Math.min(...c)} to ${Math.max(...c)} times each`);process.exit(bad?1:0)})();
