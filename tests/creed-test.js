/* The Creed page: the whole wording, a real verse and tile for every line, and the way there and back.
   NODE_PATH=<node_modules> node tests/creed-test.js */
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),C=require('../src/creed.js'),AVB=require('../src/avb.js'),{T,BOOKS}=require('../src/i18n.js');
const WHOLE={
 en:"I believe in God the Father Almighty, Maker of heaven and earth: And in Jesus Christ his only Son our Lord, Who was conceived by the Holy Ghost, Born of the Virgin Mary, Suffered under Pontius Pilate, Was crucified, dead, and buried: He descended into hell; The third day he rose again from the dead; He ascended into heaven, And sitteth on the right hand of God the Father Almighty; From thence he shall come to judge the quick and the dead. I believe in the Holy Ghost; The holy Catholick Church; The Communion of Saints; The Forgiveness of sins; The Resurrection of the body, And the Life everlasting. Amen.",
 zh:"我信上帝，全能的父，创造天地的主；我信我主耶稣基督，上帝独生的子；因圣灵成孕，由童贞女马利亚所生；在本丢彼拉多手下受难，被钉于十字架，受死，埋葬；降在阴间，第三天从死人中复活；升天，坐在全能父上帝的右边；将来必从那里降临，审判活人死人。我信圣灵；我信圣而公之教会；我信圣徒相通；我信罪得赦免；我信身体复活；我信永生。阿们。",
 ms:"Aku perchaya akan Allah Bapa maha berkuasa, yang menjadikan langit dan bumi. Dan aku perchaya akan Isa Almaseh, Anak-nya yang tunggal, ia-itu Tuhan kita: yang sudah dikandong daripada Roh Alkudus, dan di-peranakkan oleh Anak Dara yang bernama Mariam; ia kena seksa di-bawah perentah Pontius Pilatus, dan di-salibkan sampai mati, lalu di-kuborkan: ia turun ka-alam berzakh: dan ia berbangkit pula pada hari yang ketiga, lalu naik ka-shorga, dan ia dudok di-sa-belah kanan Allah: dari sana ia akan datang kembali, hendak putuskan bichara atas orang, baik yang lagi hidup, baik yang sudah mati. Dan aku perchaya akan Roh Alkudus: dan Eklisia katolika yang kudus, dan akan persahabatan semua orang yang kudus, dan akan keampunan dosa, dan akan kebangkitan tuboh manusia, dan akan hidup yang kekal. Amin."};
/* a word that the verse must hold, so that a line never stands beside the wrong verse */
const SAY={en:["created the heaven","only begotten Son","Holy Ghost shall come upon thee","a virgin shall be with child","Pilate","Christ died for our sins","not left in hell","rose again the third day","taken up","sat down on the right hand of God","judge the quick and the dead","the Holy Ghost","one body","household of God","forgiveness of sins","quicken your mortal bodies","eternal life"],
 zh:["创造天地","独生子","圣灵要临到你身上","必有童女怀孕","彼拉多","基督照圣经所说","阴间","第三天复活","被取上升","神的右边坐下","审判活人死人","圣灵","一个身体","神家里的人","过犯得以赦免","必死的身体又活过来","永生"]};
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},wait=ms=>new Promise(r=>setTimeout(r,ms));
async function boot(lang,hash){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});
  const w=new JSDOM(html,{url:'https://x.test/PeranakanBibleTiles/'+hash,runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.Element.prototype.scrollIntoView=()=>{};w.scrollTo=w.scrollBy=()=>{};w.fetch=async u=>({ok:true,text:async()=>fs.readFileSync(path.join(root,u),'utf8')});w.localStorage.setItem('versetiles.lang',lang)}}).window;await wait(500);
  return{w,errs,q:s=>w.document.querySelector(s),qa:s=>[...w.document.querySelectorAll(s)],t:s=>w.document.querySelector(s).textContent}}
(async()=>{for(const l of ['en','zh','ms']){
  ok(C[l].join(l==='zh'?'':' ')===WHOLE[l]&&C[l].length===17&&C.LINES.length===17,l+' whole wording');
  const p=await boot(l,''),X=T[l];ok(p.q('.creedgo').textContent.includes(X.creedName)&&p.q('#creedPic').src.startsWith('data:'),l+' way in, on the first screen');p.q('.creedgo').click();
  ok(!p.q('#p-creed').hidden&&p.q('#p-make').hidden&&p.t('#p-creed h2')===X.creedName&&p.t('#goBack').includes(X.back)&&p.t('#p-creed .lead')===X.creedLead&&p.q('.nav [aria-current]').dataset.page==='make'&&p.qa('.nav button').length===4,l+' the screen says what it is');
  ok(p.qa('#creed [data-line]').length===17&&p.qa('#creed h3').map(x=>x.textContent).join()===X.creedParts.join(),l+' 17 lines, three parts');
  ok(p.qa('#creed li')[6].querySelector('p').textContent===X.creedHell&&p.qa('#creed li')[12].querySelector('p').textContent===X.creedCath&&p.qa('#creed p').length===(l==='ms'?3:2)&&(l!=='ms'||p.qa('#creed p')[2].textContent===X.srcAvb),l+' two notes, and the owner of the AVB under the Malay verses');
  for(let i=0;i<17;i++){const [tile,b,c,v]=C.LINES[i],B=()=>p.q(`#creed [data-line="${i}"]`),s=B().textContent,k=[b,c,v].join('-');
    ok(s.startsWith(C[l][i])&&B().querySelector('img').dataset.id===tile&&s.includes(c+':'+v),l+' line '+(i+1));
    ok(l==='ms'?s.includes(' · AVB')&&s.endsWith(AVB[k]):s.includes(SAY[l][i])&&!s.includes('AVB'),l+' verse of line '+(i+1)+' '+k);
    B().click();ok(!p.q('#p-make').hidden&&p.t('#ref').endsWith(c+':'+v)&&p.q('#setpic img').dataset.tiles.split(',').includes(tile),l+' opens with its tile '+tile+' '+k);
    /* the link that is sent keeps the tile */
    const h=decodeURIComponent(p.q('#sendSet').href).split('#')[1];p.w.location.hash='#'+h;p.w.dispatchEvent(new p.w.Event('hashchange'));await wait(5);ok(p.q('#setpic img').dataset.tiles.split(',').includes(tile),l+' link keeps '+tile+' '+h);
    p.w.location.hash='#creed';await wait(5);B().click();ok(!p.q('#creedBack').hidden&&p.t('#creedBack').includes(X.creedBack),'a way back');p.q('#creedBack').click();await wait(45);ok(!p.q('#p-creed').hidden,'goes back');}
  p.q('#creed [data-line="0"]').click();p.q('#nextV').click();ok(!p.q('#creedBack').hidden,'the way back stays with the next verse');p.q('[data-page=make]').click();
  p.q('.creedgo').click();p.q('[data-lang='+(l==='en'?'zh':'en')+']').click();await wait(300);ok(p.t('#creed b')===C[l==='en'?'zh':'en'][0],'changes with the language');ok(!p.errs.length,l+' errors '+p.errs);
  const d=await boot(l,'#creed');ok(!d.q('#p-creed').hidden&&d.qa('#creed [data-line]').length===17,l+' own address')}
  console.log(bad?`${bad} of ${n} failed`:`PASS all ${n} checks`);process.exit(bad?1:0)})();
