/* A tile never stands on a verse that turns its good meaning round (src/unfit.js): not laid, not offered, not listed, not through a link;
   and no blessing beside such a verse, or beside one of killing or idols.   NODE_PATH=<node_modules> node tests/unfit-test.js */
const {boot,wait}=require('./review-test.js'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),U=require('../src/unfit.js'),M=require('../src/match.js'),W=require('../src/wordlist.js'),VT=require('../src/tiles.js'),P=require('../src/promises.js'),CREED=require('../src/creed.js'),B=require('../src/bless.js'),C=require('../src/counts.json'),{T}=require('../src/i18n.js');
let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},K=fs.readFileSync(path.join(R,'text/kjv-1.txt'),'utf8').replace(/\n$/,'').split('\n'),REF=[],AT={};
C.forEach((b,i)=>b.forEach((v,j)=>{for(let k=1;k<=v;k++){AT[[i+1,j+1,k]]=REF.length;REF.push([i+1,j+1,k])}}));
(async()=>{
  /* the table: true verses, once each, and only where the words would have brought the tile */
  const pairs=[];for(const [name,O] of Object.entries({TURNED:U.TURNED,OTHER:U.OTHER,WORDS:U.WORDS}))for(const k in O){const seen=new Set();ok(name==='WORDS'?W.ids.includes(k):VT.VALUES.includes(k)||k==='spirit',name+' '+k+' is a tile');
    for(const r of U.refs(O[k])){const i=AT[r],key=r.join('-');if(i===undefined||seen.has(key)||(name==='WORDS'?!W.spots(K[i],k).length:!(k==='spirit'?M.spirit(K[i]):M.read(K[i]).some(x=>x.value===k)||k==='caring'&&key==='1-4-9'||k==='wisdom'&&key==='20-14-12'||k==='service'&&key==='42-10-40')))ok(0,name+' '+k+' '+key);seen.add(key);pairs.push([name==='WORDS'?'d':'v',k,r])}}
  ok(pairs.length>2400&&pairs.every(([t,k,r])=>U.off(t,k,...r)),'the table is read whole: '+pairs.length);
  /* nothing chosen by hand stands in it: key verses, great days, the Creed, promises, signs, blessings */
  for(const k in M.HAND)for(const v of M.HAND[k])if(U.off('v',v,...k.split('-')))ok(0,'by hand '+v+' '+k);
  for(const k in M.HAND)if(AT[k.split('-')]===undefined)ok(0,'by hand, no such verse '+k);
  for(const [r,yes] of [['50-1-5',1],['50-2-1',1],['47-1-5',0],['47-2-1',0]])ok((M.HAND[r]||[]).includes('fellowship')===!!yes,'Fellowship is Philippians 1:5 and 2:1, not 2 Corinthians: '+r);
  for(const q of CREED.LINES)ok(!U.off(q[0][0],q[0].slice(2),q[1],q[2],q[3]),'the Creed '+q);
  for(const k in M.GREAT)for(const r of M.GREAT[k].at)ok(!U.off(M.GREAT[k].tile[0],M.GREAT[k].tile.slice(2),...r),'great day '+k+' '+r);
  for(const r of B.all)ok(!U.turned(...r),'a blessing is not turned '+r);
  /* the faults that began this, and plain good ones that must keep their tile */
  for(const [k,r] of [['worship','66-13-4'],['worship','40-4-9'],['worship','42-4-7'],['worship','11-16-31'],['worship','24-44-19'],['love','10-13-1'],['love','10-13-15'],['love','7-16-4'],['love','66-22-15'],['joy','42-22-5'],['joy','41-14-11'],['joy','7-16-23'],['joy','44-7-41'],['truth','43-8-44'],['healing','66-13-12'],['unity','46-10-20'],['light','47-11-14'],['faith','24-28-15'],['peace','24-4-10'],['courage','10-13-28']])ok(U.off('v',k,...r.split('-')),k+' is off '+r);
  for(const [k,r] of [['soul','1-27-19'],['angel','66-9-14'],['prophet','24-23-21'],['blessing','18-1-10'],['glory','23-23-9'],['covenant','19-50-16'],['tomb','4-32-14'],['tomb','23-60-1'],['tomb','42-13-25'],['disciple','47-11-13'],['people','18-33-19']])ok(U.off('d',k,...r.split('-')),'word '+k+' is off '+r);
  for(const [k,r] of [['worship','66-4-10'],['worship','40-4-10'],['love','43-3-16'],['joy','40-2-10'],['faith','58-11-1'],['peace','43-14-27'],['light','43-8-12'],['hope','60-1-3'],['mercy','25-3-22'],['prayer','40-6-6'],['wisdom','59-1-5']])ok(!U.off('v',k,...r.split('-')),k+' stays on '+r);
  /* a dark word in a verse is not always a dark verse: these were read one by one, and the table says what each may carry */
  {const G=U.refs(U.GLAD),T1=U.refs(U.GRAVE),all=G.concat(T1).map(r=>r.join('-'));ok(new Set(all).size===all.length,'each verse stands once');for(const r of G.concat(T1))if(AT[r]===undefined||!W.hard(K[AT[r]]))ok(0,'only verses with a dark word '+r);ok(G.length>400&&T1.length>1700&&all.length<2400,'the table is whole '+all.length);
   const carries=r=>{r=r.split('-').map(Number);return W.pick(K[AT[r]],k=>U.off('d',k,...r),U.allows(...r)).length>0};
   for(const r of ['40-2-13','40-8-3','1-1-26','43-3-14','49-6-16','44-7-55','23-53-7','41-1-26','66-21-8','19-23-4'])if(W.hard(K[AT[r.split('-')]]))ok(U.allows(...r.split('-'))>0||!['40-2-13','40-8-3','1-1-26'].includes(r),'may carry tiles '+r);
   for(const r of ['40-2-13','40-8-3'])ok(U.allows(...r.split('-'))===2&&carries(r),'tiles and a blessing '+r);
   for(const r of ['7-19-25','7-19-29','19-137-9','40-2-16','1-34-2','2-32-28','26-23-20','10-13-14','42-19-27'])ok(!U.allows(...r.split('-')),'stays bare '+r)}
  /* in the app, in each language */
  for(const l of ['en','zh','ms']){const p=await boot(l),d=p.w.document,to=async h=>{p.w.location.hash=h;p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(0)},tiles=()=>p.q('#setpic img').dataset.tiles.split(',');await wait(500);
    /* every value and word with turned verses: none in its list */
    for(const [t,k] of [...new Set(pairs.map(x=>x[0]+'-'+x[1]))].map(x=>x.split('-'))){await to('#tile-'+t+'-'+k);if(p.q('#findTile img').dataset.id!==(t==='v'?VT.heart(k):'d-'+k)){ok(k==='spirit',l+' list opens '+k);continue}
      const own=pairs.filter(x=>x[0]===t&&x[1]===k),miss=[];
      const listed=new Set(p.w.__vt.list(t==='v'?VT.heart(k):'d-'+k).flatMap((a,b)=>a.map(r=>[b+1,...r].join('-'))));/* Philippians 1:16 and 1:17 stand the other way round in the Chinese Bible */ own.forEach(x=>{const r=x[2].join('-'),z=l!=='zh'?r:r==='50-1-16'?'50-1-17':r;if(listed.has(z))miss.push(x[2].join('-'))});ok(listed.size>0&&!miss.length,l+' the list of '+k+' leaves them out '+miss.slice(0,5))}
    /* a link that asks for the tile gets the app's own choice; the tile is not offered; no blessing */
    for(const [k,h] of [['worship','66-13-4'],['love','10-13-1'],['joy','42-22-5'],['wisdom','21-1-18'],['faith','43-6-30']]){await to('#v-'+h+'-'+k+'-square');ok(!tiles().includes('v-'+k),l+' '+k+' not laid by a link on '+h);ok(!p.q('#vals [data-v='+k+']'),l+' '+k+' not offered on '+h);ok(p.q('#bless').hidden&&!decodeURIComponent(p.q('#sendSet').href).includes(T[l].bless),l+' no blessing beside '+h)}
    await to('#v-1-27-19-auto-square-soul.blessing.son');ok(!tiles().some(x=>x==='d-soul'||x==='d-blessing'),l+' word tiles stay off by a link');
    for(const h of ['7-19-25','19-137-9','15-2-10'])if(h!=='15-2-10'){await to('#v-'+h+'-auto-square');ok(p.q('#bless').hidden,l+' no blessing on a hard verse '+h)}else{await to('#v-'+h+'-auto-square');ok(!p.q('#bless').hidden,l+' a blessing on a plain verse '+h)}
    for(const [h,tile,bless] of [['40-2-13','d-angel',1],['40-8-3',null,0],['7-19-25',null,0]]){await to('#v-'+h+'-auto-square');const w=tiles().filter(x=>/^d-/.test(x));ok(h==='7-19-25'?!w.length:w.length>0&&(!tile||w.includes(tile)),l+' '+h+' word tiles: '+w);ok(!bless||!p.q('#bless').hidden,l+' '+h+' blessing');if(!w.length)ok([T[l].wordsHard,T[l].wordsNone].includes(p.q('#wordNote').textContent),l+' says so plainly '+p.q('#wordNote').textContent)}
    ok(!p.errs||!p.errs.length,l+' errors '+p.errs)}
  console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks: ${pairs.length} pairs of tile and verse`);process.exit(bad?1:0)})();
