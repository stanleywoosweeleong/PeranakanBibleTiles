/* The buttons for the verse before and after stay under the thumb, though the sets have three to six rows.
   jsdom lays nothing out, so a small made-up page stands in: a header, the set (130 a row), the buttons under it. What a real browser
   does is measured by tests/hold.html.      NODE_PATH=<node_modules> node tests/hold-test.js */
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}},wait=ms=>new Promise(r=>setTimeout(r,ms));
const HEAD=70,ABOVE=170,ROW=130,UNDER=2600;
async function boot(lang,hash,o={}){const errs=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push(e.message)});let y=0,moves=0,free=[];
  const w=new JSDOM(html,{url:'https://x.test/PeranakanBibleTiles/#v-'+hash,runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
    const d=()=>w.document,wide=()=>w.__vt&&w.__vt.state().layout==='wall'?5:3,tall=()=>{const i=d().querySelector('#setpic img');if(!i)return 0;
      /* a picture whose size is not in the page has no height until it has come */
      return i.getAttribute('height')?i.dataset.tiles.split(',').length/wide()*ROW:0},end=()=>Math.max(0,ABOVE+tall()+UNDER-w.innerHeight),clamp=()=>{y=Math.max(0,Math.min(y,end()))};
    w.__y=()=>{clamp();return y};w.__put=v=>{y=v;clamp()};w.__moves=()=>moves;
    Object.defineProperty(w,'scrollY',{get:()=>w.__y()});w.scrollTo=(a,b)=>{y=b;clamp()};w.scrollBy=(a,b)=>{moves++;y+=b;clamp()};w.Element.prototype.scrollIntoView=()=>{};
    w.Element.prototype.getBoundingClientRect=function(){clamp();const top=this.id==='setpic'?ABOVE-y:this.classList.contains('sides')?ABOVE+tall()-y:0;return{top,left:0,width:360,height:0,bottom:top,right:360}};
    Object.defineProperty(w.HTMLElement.prototype,'offsetHeight',{get(){return this.classList.contains('top')?HEAD:0}});
    w.fetch=async u=>{if(o.late)await new Promise(r=>free.push(r));return{ok:true,text:async()=>fs.readFileSync(path.join(root,u),'utf8')}};w.localStorage.setItem('versetiles.lang',lang)}}).window;await wait(400);
  const q=s=>w.document.querySelector(s);return{w,q,errs,rows:()=>q('#setpic img').dataset.tiles.split(',').length/3,top:()=>q('.sides').getBoundingClientRect().top,pic:()=>q('#setpic').getBoundingClientRect().top,ref:()=>q('#ref').textContent,tap:s=>q(s).click(),free:async()=>{while(free.length)free.shift()();await wait(500)}}}
(async()=>{for(const l of ['en','zh','ms']){
  let p=await boot(l,'42-22-60-auto-square');const seen=new Set();
  /* deep enough for every set: across the end of a chapter and back, never a hair's breadth */
  p.w.__put(ABOVE+p.rows()*ROW-400);p.w.__put(p.w.__y()+400);const y=p.top();
  for(let i=0;i<16;i++){p.tap('#nextV');seen.add(p.rows());ok(p.top()===y,l+' next '+p.ref()+': '+p.top()+' for '+y)}ok(/23:5/.test(p.ref()),l+' over the end of the chapter: '+p.ref());
  for(let i=0;i<16;i++){p.tap('#prevV');ok(p.top()===y,l+' back '+p.ref()+': '+p.top()+' for '+y)}ok(/22:60/.test(p.ref())&&seen.size>1,l+' and back again, sets of '+[...seen]);
  const i=p.q('#setpic img'),m=/width%3D%22(\d+)%22 height%3D%22(\d+)%22|width=%22(\d+)%22 height=%22(\d+)%22/.exec(i.src)||[];ok(i.getAttribute('width')===(m[1]||m[3])&&i.getAttribute('height')===(m[2]||m[4]),l+' the size of the picture stands in the page, and is its own');ok(!p.q('#mini img').hasAttribute('height'),l+' not on the small one');
  /* a scroll by hand sets a new place */
  p.w.__put(p.w.__y()-90);const z=p.top();ok(z===y+90,l+' scrolled');p.tap('#nextV');ok(p.top()===z,l+' the new place is kept');
  /* near the top there is no room for a shorter set: the page ends at its top, and from there on the buttons stay */
  for(const [h,d] of [['42-22-60-auto-square','#nextV'],['42-23-5-auto-square','#prevV']]){p=await boot(l,h);let cut=0,at=null;for(let i=0;i<30;i++){const r=p.rows();if(at===null&&r>3){p.w.__put(20);at=p.top()}p.tap(d);if(at===null)continue;
      if(p.top()!==at){cut++;ok(p.w.__y()===0&&p.top()<at,l+' '+p.ref()+' no room: at the top of the page, y '+p.w.__y());at=p.top()}}ok(cut===1,l+' '+h+' moved once, then stays: '+cut)}
  /* a swipe keeps the picture, as before */
  p=await boot(l,'42-22-60-auto-square');p.w.__put(150);const s=p.pic(),f=p.q('#setpic'),swipe=(a,b)=>{const T=(t,x)=>{const e=new p.w.Event(t,{bubbles:true});e.touches=t==='touchend'?[]:[{clientX:x,clientY:200}];f.dispatchEvent(e)};T('touchstart',a);T('touchmove',(a+b)/2);T('touchmove',b);T('touchend',b)};
  for(let i=0;i<14;i++){swipe(300,150);ok(p.pic()===s,l+' swipe '+p.ref()+' '+p.pic()+' for '+s)}ok(/23:3/.test(p.ref()),l+' swiped to '+p.ref());
  /* first and last verse of the Bible, and the way out of the page's history is as before */
  p=await boot(l,'66-22-20-auto-square');p.w.__put(300);const e=p.top(),long=p.w.history.length;p.tap('#nextV');ok(p.top()===e&&p.q('#nextV').style.visibility==='hidden',l+' the last verse');const last=p.ref();p.tap('#nextV');ok(p.ref()===last&&p.top()===e,l+' nothing after it');p.tap('#prevV');ok(p.top()===e,l+' and back');ok(p.w.history.length===long,l+' no step in the history');
  p=await boot(l,'1-1-2-auto-square');p.w.__put(300);const g=p.top();p.tap('#prevV');ok(p.top()===g&&p.q('#prevV').style.visibility==='hidden',l+' the first verse');p.tap('#prevV');ok(p.top()===g,l+' nothing before it');
  /* the five-wide wall */
  p=await boot(l,'42-22-68-auto-wall');p.w.__put(400);const wl=p.top();for(let i=0;i<6;i++){p.tap('#nextV');ok(Math.abs(p.top()-wl)<1e-6,l+' wall '+p.ref())}
  /* the text comes late and brings a row more: tapped on already, or only scrolled */
  p=await boot(l,'42-22-60-auto-square',{late:1});p.w.__put(300);const a=p.top();p.tap('#nextV');p.tap('#nextV');const r0=p.rows();ok(p.top()===a,l+' tapped before the text is there');await p.free();ok(p.rows()>r0&&p.top()===a,l+' the text comes: '+r0+' rows, then '+p.rows()+', '+p.top()+' for '+a);p.tap('#nextV');ok(p.top()===a,l+' and on');
  p=await boot(l,'42-22-62-auto-square',{late:1});p.w.__put(300);const b=p.top();await p.free();ok(p.top()===b,l+' only scrolled, still kept: '+p.top()+' for '+b);
  p=await boot(l,'42-22-62-auto-square',{late:1});p.w.__put(0);await p.free();ok(p.w.__y()===0,l+' at the top of the page nothing is moved');
  p=await boot(l,'42-22-62-auto-square',{late:1});p.tap('.creedgo');await wait(50);await p.free();ok(p.w.__y()===0,l+' nor on another screen');ok(!p.errs.length,l+' errors '+p.errs)}
 const css=fs.readFileSync(path.join(root,'src/template.html'),'utf8');ok(/#p-make\{overflow-anchor:none\}/.test(css),'the browser\'s own way is off on this page');
 console.log(bad?bad+' of '+n+' failed':'PASS all '+n+' checks');process.exit(bad?1:0)})();
