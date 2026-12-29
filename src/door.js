/* A finished verse, framed like the front door of a Peranakan house: coloured glass above, the tiles in the doorway, slats and
   flower bands beside them, the reference between two lying bands, and the verse on the door panel.
   Everything is newly drawn: bunga raya (hibiscus), melati (jasmine) and bunga telang (butterfly pea), a fine gold line round
   every petal, one flower growing up and its partner hanging down. No lotus, no shrine: it is a house door.

   DOOR.picture({ rows, ref, text, version, lang })  -> Promise of { blob, w, h, type }, ready to save or send
   DOOR.svg({ ... })                                 -> { svg, w, h }, for an <img>, never as inline SVG in the page
     rows     the set as VT.lay gives it: "square" or "wall". One long line ("row") is laid again three to a line.
     ref      "John 3:16"      text   the verse      version  the Bible's name or its credit line, a string or a list of lines
     hope     { label, ref, text, version }: a verse of hope under it, or nothing
     tone     a function that changes the colours of the finished drawing (src/quiet.js), or nothing
     lang     "zh", "en" or "ms"      px  width of the finished picture (1440)      quality  of the JPEG (.9)
   Works offline: the phone's own fonts, no other file. The words are measured with the same fonts before they are laid. */
(function (root) {
"use strict";
const VT=()=>root.VT||require('./tiles.js');
const f1=n=>String(Math.round(n*10)/10),GOLD='#E3C27A';
const pol=(r,a)=>[r*Math.sin(a*Math.PI/180),-r*Math.cos(a*Math.PI/180)];
/* a smooth line through points */
const smooth=(p,closed)=>{const n=p.length,g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];let d='M'+f1(p[0][0])+' '+f1(p[0][1]);for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${f1(b[0]+(c[0]-a[0])/6)} ${f1(b[1]+(c[1]-a[1])/6)} ${f1(c[0]-(e[0]-b[0])/6)} ${f1(c[1]-(e[1]-b[1])/6)} ${f1(c[0])} ${f1(c[1])}`}return d+(closed?'Z':'')};
/* a ribbon: spine points [x,y,width] */
const ribbon=q=>{const p=[];for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],c=q[i+1],d=q[Math.min(q.length-1,i+2)];for(let k=0;k<6;k++){const t=k/6;p.push([0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}p.push(q[q.length-1]);const L=[],R=[];p.forEach((v,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],h=Math.hypot(x,y)||1,w=Math.max(.2,v[2]/2);L.push([v[0]-y/h*w,v[1]+x/h*w]);R.unshift([v[0]+y/h*w,v[1]-x/h*w])});return 'M'+L.concat(R).map(v=>f1(v[0])+' '+f1(v[1])).join('L')+'Z'};
const at=(s,x,y,a=0,k=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${k})">${s}</g>`;
const ln=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${o||'stroke-linecap="round"'}/>`;

/* colours: throat, body, light edge, vein */
const HUE={coral:['#5E1420','#C93A2E','#EE8157','#F7C79A'],honey:['#7A2A16','#D9982B','#F6D27A','#FFF0C4'],wine:['#3B0A14','#9C2438','#D2606A','#F0B3A8']};
const flowerDefs=()=>Object.keys(HUE).map(k=>{const h=HUE[k];return `<radialGradient id="door-f-${k}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="104"><stop offset=".08" stop-color="${h[0]}"/><stop offset=".3" stop-color="${h[0]}"/><stop offset=".5" stop-color="${h[1]}"/><stop offset=".74" stop-color="${h[1]}"/><stop offset="1" stop-color="${h[2]}"/></radialGradient>`}).join('')
 +'<radialGradient id="door-f-jas" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100"><stop offset=".12" stop-color="#C9CF9A"/><stop offset=".42" stop-color="#F7EBD2"/><stop offset="1" stop-color="#FFFDF6"/></radialGradient>'
 +'<radialGradient id="door-f-tel" gradientUnits="userSpaceOnUse" cx="0" cy="30" r="130"><stop offset=".1" stop-color="#8FD0DA"/><stop offset=".5" stop-color="#3E8FA8"/><stop offset="1" stop-color="#2B6E8C"/></radialGradient>'
 +'<linearGradient id="door-f-lfa" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1E5A4A"/><stop offset="1" stop-color="#4F9A7C"/></linearGradient><linearGradient id="door-f-lfb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#17463B"/><stop offset="1" stop-color="#2F7560"/></linearGradient>';

/* one broad ruffled petal of the hibiscus, pointing up */
const EDGE=[[-6,-6],[-16,-24],[-30,-43],[-42,-58],[-48,-70],[-43,-80],[-36,-82],[-30,-93],[-20,-93],[-12,-104],[1,-100],[12,-106],[22,-94],[31,-92],[37,-81],[45,-77],[47,-66],[40,-54],[28,-40],[14,-24],[6,-6]];
const hibPetal=(h,w)=>{const d=smooth(EDGE,1),v=HUE[h][3];let s=`<path d="${d}" fill="none" stroke="#1a0508" stroke-width="${w*4.4}" opacity=".28"/><path d="${d}" fill="url(#door-f-${h})" stroke="${GOLD}" stroke-width="${w*1.25}" stroke-linejoin="round"/>`;
 /* veins run from the throat and open like a fan */
 [[-38,-66],[-28,-78],[-15,-87],[1,-94],[15,-88],[28,-79],[39,-65]].forEach(([x,y],i)=>{const k=i%2?.86:.97;s+=ln(`M${f1(x*.1)} -20C${f1(x*.42)} ${f1(y*.5)} ${f1(x*.82)} ${f1(y*.7)} ${f1(x*k)} ${f1(y*k)}`,v,w*.62,'stroke-linecap="round" opacity=".8"')});return s};
/* the long column of the hibiscus with its yellow anthers and five red stigmas: this is how everyone knows a bunga raya */
const column=(a,w)=>{const P=t=>{const x=30*t*t,y=-118*t;return [x,y]};let s=`<path d="${ribbon([[0,4,13],[3,-32,10],[11,-70,8],[26,-108,5]])}" fill="#F6D9A0" stroke="#7A2A16" stroke-width="${w*.8}"/>`;
 for(let i=0;i<13;i++){const t=.42+.045*i,[x,y]=P(t),z=i%2?1:-1,l=9+(i%3)*2.4;s+=ln(`M${f1(x)} ${f1(y)}l${f1(z*l)} -5`,'#F6D9A0',w*.8)+`<circle cx="${f1(x+z*l)}" cy="${f1(y-6)}" r="3.8" fill="#FFD84A" stroke="#8A5A10" stroke-width="${w*.5}"/>`}
 const [x,y]=P(.96);[-50,-22,6,34,62].forEach(q=>{const e=pol(15,q);s+=ln(`M${f1(x)} ${f1(y+4)}L${f1(x+e[0])} ${f1(y+e[1])}`,'#F6D9A0',w*.8)+`<circle cx="${f1(x+e[0])}" cy="${f1(y+e[1])}" r="4.4" fill="#C3212F" stroke="${GOLD}" stroke-width="${w*.5}"/>`});return at(s,0,0,a)};
/* w: gold line on the 200-wide drawing; tip: where the column points */
const hibiscus=(h='coral',w=3,tip=28)=>[180,108,252,36,324].map(a=>at(hibPetal(h,w),0,0,a)).join('')+`<circle r="13" fill="${HUE[h][0]}"/>`+column(tip,w);
/* a hibiscus bud: petals rolled round one another, held by the calyx */
const hibBud=(h='coral',w=3)=>`<path d="M-15 -26C-27 -52 -20 -84 4 -102C24 -84 28 -50 15 -26Z" fill="url(#door-f-${h})" stroke="${GOLD}" stroke-width="${w}"/>`+ln('M-9 -30C-14 -56 -4 -82 4 -100M4 -100C16 -80 10 -50 -2 -30M4 -100C24 -76 20 -50 9 -30',HUE[h][3],w*.6,'opacity=".85"')+[-34,34,-12,12].map(a=>at(`<path d="M0 0C-9 -10 -9 -30 0 -46C9 -30 9 -10 0 0Z" fill="url(#door-f-lfa)" stroke="${GOLD}" stroke-width="${w*.8}"/>`,0,0,a,1)).join('')+[-74,74].map(a=>at(`<path d="M0 0C-5 -8 -5 -18 0 -28C5 -18 5 -8 0 0Z" fill="url(#door-f-lfb)" stroke="${GOLD}" stroke-width="${w*.7}"/>`,0,0,a)).join('');
/* melati: slim cream petals lying flat, seen from the front */
const jasmine=(w=4,n=7)=>{const p=`<path d="M-6 -8C-24 -34 -33 -64 -19 -86C-12 -97 -5 -99 0 -99C5 -99 12 -97 19 -86C33 -64 24 -34 6 -8Z" fill="url(#door-f-jas)" stroke="${GOLD}" stroke-width="${w}" stroke-linejoin="round"/>`+ln('M0 -26V-74M-6 -30C-11 -44 -13 -56 -10 -68M6 -30C11 -44 13 -56 10 -68','#CFA878',w*.42,'opacity=".9"');let s='';for(let i=0;i<n;i+=2)s+=at(p,0,0,i*360/n);for(let i=1;i<n;i+=2)s+=at(p,0,0,i*360/n);return s+`<circle r="13" fill="#E9C44A" stroke="#8A5A10" stroke-width="${w*.5}"/><circle r="5" fill="#7C8C3C"/>`};
const jasBud=(w=4)=>`<path d="M-6 -24C-24 -46 -22 -78 0 -100C22 -78 24 -46 6 -24Z" fill="url(#door-f-jas)" stroke="${GOLD}" stroke-width="${w}"/>`+ln('M0 -32C-8 -52 -6 -76 0 -92M4 -32C12 -52 10 -70 3 -84','#CFA878',w*.45)+[-30,0,30].map(a=>at(`<path d="M0 0C-7 -9 -7 -24 0 -38C7 -24 7 -9 0 0Z" fill="url(#door-f-lfa)" stroke="${GOLD}" stroke-width="${w*.7}"/>`,0,0,a)).join('');
/* bunga telang: one broad blue banner with a pale heart and two small wings */
const telang=(w=4)=>[-62,62].map(a=>at(`<path d="M0 6C-22 -8 -24 -44 0 -62C24 -44 22 -8 0 6Z" fill="#6FB6C6" stroke="${GOLD}" stroke-width="${w}"/>`,0,18,a)).join('')+`<path d="M0 36C-30 26 -70 2 -72 -38C-73 -72 -30 -96 0 -66C30 -96 73 -72 72 -38C70 2 30 26 0 36Z" fill="url(#door-f-tel)" stroke="${GOLD}" stroke-width="${w}"/>`+[-48,-30,30,48].map(x=>ln(`M${x*.2} 6C${x*.6} -10 ${x} -30 ${x*1.05} -54`,'#BFE6EA',w*.5,'stroke-linecap="round" opacity=".8"')).join('')+`<path d="M0 26C-15 14 -17 -14 0 -40C17 -14 15 14 0 26Z" fill="#FBF3DC" stroke="${GOLD}" stroke-width="${w*.6}"/><path d="M0 16C-6 8 -6 -8 0 -20C6 -8 6 8 0 16Z" fill="#E9C44A"/>`;
/* the toothed leaf of the hibiscus, 100 long, growing up from 0,0: one half lit, one half in shade */
const LS=[[0,0],[-15,-9],[-25,-21],[-23.5,-26],[-31,-35],[-28.5,-41],[-32,-51],[-27.5,-57],[-27,-67],[-20,-72],[-17,-82],[-9,-88],[0,-104]],poly=p=>{let d='M'+p[0].join(' ');for(let i=1;i<p.length;i++){const [a,b]=[p[i-1],p[i]];d+=`Q${f1((a[0]+b[0])/2-(i%2?2.4:0))} ${f1((a[1]+b[1])/2+(i%2?2:0))} ${b[0]} ${b[1]}`}return d};
const leaf=(w=3,flip)=>{const h=poly(LS)+'C4 -70 -4 -36 0 0Z',a=`<path d="${h}" fill="url(#door-f-lfa)" stroke="${GOLD}" stroke-width="${w}" stroke-linejoin="round"/>`,b=`<g transform="scale(-1 1)"><path d="${h}" fill="url(#door-f-lfb)" stroke="${GOLD}" stroke-width="${w}" stroke-linejoin="round"/></g>`;let v='';[-18,-34,-50,-66].forEach((y,i)=>{const x=[17,22,20,13][i];v+=ln(`M0 ${y}Q${x*.6} ${y-5} ${x} ${y-13}M0 ${y}Q${-x*.6} ${y-5} ${-x} ${y-13}`,'#B9CF9C',w*.5,'opacity=".9"')});return (flip?`<g transform="scale(-1 1)">${a+b}</g>`:a+b)+v+ln('M0 4C1 -30 2 -66 0 -98',GOLD,w*.8)};
/* a slim bent leaf */
const blade=(w=3,c='url(#door-f-lfa)')=>`<path d="${ribbon([[0,0,3],[-5,-24,15],[-2,-54,19],[10,-82,11],[24,-104,.6]])}" fill="${c}" stroke="${GOLD}" stroke-width="${w}" stroke-linejoin="round"/>`+ln('M0 -4C-6 -34 -4 -62 18 -96','#B9CF9C',w*.5);
/* a rolled tendril, 100 high */
const tendril=(w=3,c='#B98A3C')=>`<path d="${ribbon([[0,0,3],[-9,-26,7],[-6,-56,9.4],[14,-80,9.4],[38,-80,8.6],[46,-60,7.6],[32,-47,6.4],[20,-57,5]])}" fill="${c}" stroke="${GOLD}" stroke-width="${w*.8}" stroke-linejoin="round"/><circle cx="21" cy="-58" r="6" fill="${c}" stroke="${GOLD}" stroke-width="${w*.8}"/>`;
const stem=(d,w=4,o='')=>ln(d,GOLD,w+2.4,o)+ln(d,'#2F7560',w,o);

/* every flower is drawn once and used many times: a small picture, quick on an old phone */
const PARTS={hibiscus,hibBud,jasmine,jasBud,telang,leaf,blade,tendril};let kept={};
const use=(n,...a)=>{const k='door-'+n+a.join('').replace(/[^\w]/g,'_');kept[k]=kept[k]||`<g id="${k}">${PARTS[n](...a)}</g>`;return `<use href="#${k}"/>`};
const keep=(k,f)=>{const i='door-'+k;if(!kept[i]){const s=f();kept[i]=`<g id="${i}">${s}</g>`}return `<use href="#${i}"/>`};
let uid=0;
const clip=(x,y,w,h,s)=>{const i='door-c'+uid++;return `<clipPath id="${i}"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"/></clipPath><g clip-path="url(#${i})">${s}</g>`};
const GROUND={green:['#1F4A3E','#11302A'],maroon:['#6E1F31','#45101D']};
const LW=600,LH=160,SW=140,SH=300;
/* one spray of a lying band, 600 x 160 */
const spray=big=>{const s=[];
 s.push(stem('M196 168C188 140 170 128 150 122C108 110 74 128 40 168',3.4),stem('M196 168C206 140 214 120 212 92',3.8),stem('M120 118C104 92 84 74 58 64',2.6),stem('M212 120C250 128 276 140 300 168',2.6));
 s.push(at(use('tendril',4,'#A8752F'),92,120,-62,.62),at(use('tendril',4,'#8E3A34'),256,134,48,.6),at(use('blade',4),150,124,-18,.66),at(use('blade',4),36,170,-4,.72),at(use('blade',4),16,172,-22,.6));
 s.push(at(use('leaf',4),158,128,-118,.52),at(use('leaf',4,1),252,120,62,.66),at(use('leaf',4),128,66,-52,.52),at(use('leaf',4,1),172,30,-24,.44));
 s.push(at(use('hibBud',big,4.6),104,98,-26,.5));
 s.push(at(use('jasmine',5),50,56,8,.42),at(use('jasBud',5),26,108,-150,.34),at(use('jasmine',5.6),118,24,20,.24),at(use('telang',5.6),76,122,-24,.27),at(use('jasmine',5.4),292,128,10,.255));
 s.push(at(use('hibiscus',big,3.4,38),208,84,-8,.67));return s.join('')};
const lying=(ground,hue)=>`<rect width="${LW}" height="${LH}" fill="url(#door-b-${ground})"/>`+(s=>s+`<g transform="rotate(180 ${LW/2} ${LH/2})">${s}</g>`)(keep('spray-'+hue,()=>spray(hue)));
/* one length of a standing band, 140 x 300. The next length is the same turned half round, so any number of lengths join */
const length=(big,small)=>{const s=[];
 s.push(stem('M70 -.5C70 40 34 70 34 128C34 200 70 240 70 300.5',4,'stroke-linecap="butt"'));
 s.push(at(use('tendril',4,'#A8752F'),44,72,40,.58),at(use('tendril',4,'#8E3A34'),46,226,-150,.5));
 s.push(at(use('leaf',4),42,92,-58,.56),at(use('leaf',4,1),52,218,68,.66),at(use('leaf',4),44,196,-140,.5),at(use('blade',4),70,8,58,.6),at(use('blade',4),66,270,-52,.62));
 s.push(at(use('hibBud',small,4.6),76,64,34,.44));
 s.push(at(use('jasmine',5),106,246,10,.33),at(use('jasBud',5),30,256,-160,.3),at(use('telang',5.6),24,40,-30,.25),at(use('jasmine',5.6),116,30,24,.22));
 s.push(at(use('hibiscus',big,3.4,-30),68,146,6,.6));return s.join('')};
const standing=(ground,n,H)=>{const k=H/(n*SH);let s=`<rect width="${SW}" height="${f1(H)}" fill="url(#door-b-${ground})"/>`;for(let i=0;i<n;i++){const h=i%2?'coral':'honey',l=keep('length-'+h,()=>length(h,i%2?'honey':'coral'));s+=`<g transform="translate(0 ${f1(i*SH*k)}) scale(1 ${k.toFixed(4)})">${i%2?`<g transform="rotate(180 ${SW/2} ${SH/2})">${l}</g>`:l}</g>`}return s};

const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const R=(x,y,w,h,f,o='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" ${o}/>`;
/* the raised cream moulding, mitred at the corners, lit from above on the left. x y w h is the opening inside it; t its width */
const STEP=[[0,.1,'#B9AC8B'],[.1,.3,'#FBF6E4'],[.3,.38,'#CFC3A2'],[.38,.72,'#F6EFD8'],[.72,.8,'#C6B995'],[.8,1,'#FFFDF2']];
const mould=(x,y,w,h,t)=>{let s=`<g fill="none" stroke="#000">`+[[13,.1],[8,.13],[4,.16]].map(([d,o])=>`<rect x="${f1(x-t+2)}" y="${f1(y-t+4)}" width="${f1(w+2*t)}" height="${f1(h+2*t)}" stroke-width="${d}" opacity="${o}"/>`).join('')+'</g>';
 const q=(a,b,c,k)=>{const o=t*(1-a),i=t*(1-b),X=x-o,Y=y-o,W=w+2*o,H=h+2*o,x2=x-i,y2=y-i,W2=w+2*i,H2=h+2*i,P=p=>'M'+p.map(v=>f1(v[0])+' '+f1(v[1])).join('L')+'Z';
  return [[[[X,Y],[X+W,Y],[x2+W2,y2],[x2,y2]],0],[[[X,Y],[x2,y2],[x2,y2+H2],[X,Y+H]],.03],[[[X+W,Y],[X+W,Y+H],[x2+W2,y2+H2],[x2+W2,y2]],.1],[[[X,Y+H],[x2,y2+H2],[x2+W2,y2+H2],[X+W,Y+H]],.13]].map(([p,d])=>`<path d="${P(p)}" fill="${c}"/>`+(d?`<path d="${P(p)}" fill="#4A3A22" opacity="${d}"/>`:'')).join('')};
 s+=STEP.map(r=>q(...r)).join('');[[0,0],[1,0],[0,1],[1,1]].forEach(([a,b])=>{s+=`<path d="M${f1(a?x+w:x)} ${f1(b?y+h:y)}L${f1(a?x+w+t:x-t)} ${f1(b?y+h+t:y-t)}" stroke="#8E7F5C" stroke-width="1.6" opacity=".75"/>`});return s};
/* a soft shade just inside an opening */
const sunk=(x,y,w,h)=>[[16,.07],[9,.1],[4,.16]].map(([d,o])=>`<rect x="${f1(x+d/2)}" y="${f1(y+d/2)}" width="${f1(w-d)}" height="${f1(h-d)}" fill="none" stroke="#000" stroke-width="${d}" opacity="${o}"/>`).join('');
/* dark timber with a quiet grain */
const wood=(x,y,w,h)=>{let s=R(x,y,w,h,'url(#door-wood)'),r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<w/13;i++){const a=x+rnd()*w,b=(rnd()-.5)*14;s+=`<path d="M${f1(a)} ${y}C${f1(a+b)} ${f1(y+h*.3)} ${f1(a-b)} ${f1(y+h*.7)} ${f1(a+b*.4)} ${f1(y+h)}" fill="none" stroke="${rnd()>.5?'#000':'#C9A58E'}" stroke-width="${f1(1+rnd()*2.4)}" opacity="${f1(4+rnd()*6)/100}"/>`}return s};
/* the coloured glass: two rows of panes that mirror left and right, round a jasmine of amber glass */
const GL={blue:['#3E66D6','#17359C','#0A1A5E'],amber:['#FFB24E','#DD701A','#963A0A'],green:['#7DC257','#338A2E','#12501B'],ruby:['#E8535C','#B01B31','#5E0A1A'],sky:['#C9F1F2','#5FB9CC','#23748F']};
const glassDefs=()=>`<radialGradient id="door-g-ambp" gradientUnits="userSpaceOnUse" cx="0" cy="-14" r="84"><stop offset="0" stop-color="#C9601A"/><stop offset=".38" stop-color="#F0A53C"/><stop offset=".75" stop-color="#FFD98A"/><stop offset="1" stop-color="#F2A640"/></radialGradient>`+Object.keys(GL).map(k=>`<radialGradient id="door-g-${k}" cx=".5" cy=".62" r=".85"><stop offset="0" stop-color="${GL[k][0]}"/><stop offset=".45" stop-color="${GL[k][1]}"/><stop offset="1" stop-color="${GL[k][2]}"/></radialGradient>`).join('');
let gid=0;
const pane=(d,k,x,y,w,h)=>{const i='door-p'+gid++;let s='',r=gid*97+3;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let j=0;j<3;j++){const b=y+h*(.2+.3*j)+rnd()*h*.1;s+=`<path d="M${f1(x-10)} ${f1(b)}C${f1(x+w*.3)} ${f1(b-h*.16)} ${f1(x+w*.6)} ${f1(b+h*.16)} ${f1(x+w+10)} ${f1(b-h*.06)}" stroke="${j%2?'#000':'#fff'}" stroke-width="${f1(h*.12)}" fill="none" opacity=".045"/>`}
 return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${R(x,y,w,h,`url(#door-g-${k})`)}${s}<path d="M${f1(x)} ${f1(y+h)}L${f1(x+w*.34)} ${f1(y)}H${f1(x+w*.56)}L${f1(x+w*.2)} ${f1(y+h)}Z" fill="#fff" opacity=".07"/><path d="${d}" fill="none" stroke="#000" stroke-width="16" opacity=".16"/><path d="${d}" fill="none" stroke="#000" stroke-width="6" opacity=".22"/></g>`};
const glass=(x,y,w,h)=>{const b=13,cw=[.2,.13,.17,.17,.13,.2],top=['blue','ruby','green','amber'],W=w-7*b,rh=(h-3*b)/2;const map=[['blue','amber','green','green','amber','blue'],['amber','blue','ruby','ruby','blue','amber']];let s=R(x,y,w,h,'#FBF7EA'),X=x+b;const cx=x+w/2,cy=y+h/2,rad=h*.36;
 for(let c=0;c<6;c++){const pw=W*cw[c];for(let r=0;r<2;r++){const Y=y+b+r*(rh+b),x2=X+pw,y2=Y+rh;let d=`M${f1(X)} ${f1(Y)}H${f1(x2)}V${f1(y2)}H${f1(X)}Z`;
   if(c===2||c===3){/* the corner nearest the middle is hollowed round the quatrefoil */const inR=c===2,inB=r===0,ix=inR?x2:X,iy=inB?y2:Y,ox=inR?X:x2,oy=inB?Y:y2,dx=inR?-1:1,dy=inB?-1:1;d=`M${f1(ox)} ${f1(oy)}H${f1(ix)}V${f1(iy+dy*rad)}A${f1(rad)} ${f1(rad)} 0 0 ${(inR===inB)?1:0} ${f1(ix+dx*rad)} ${f1(iy)}H${f1(ox)}Z`}
   s+=pane(d,map[r][c],X,Y,pw,rh)}X+=pw+b}
 /* the middle: a round light with a jasmine of amber glass on ruby */
 s+=`<circle cx="${cx}" cy="${cy}" r="${f1(rad+1)}" fill="#FBF7EA" stroke="#CFC3A2" stroke-width="2"/>`;const q=rad-11,cir=`M${cx} ${f1(cy-q)}A${f1(q)} ${f1(q)} 0 1 1 ${f1(cx-.1)} ${f1(cy-q)}Z`;s+=pane(cir,'ruby',cx-q,cy-q,2*q,2*q);
 const pd=`M0 -8C${f1(-q*.26)} ${f1(-q*.3)} ${f1(-q*.44)} ${f1(-q*.64)} ${f1(-q*.22)} ${f1(-q*.86)}C${f1(-q*.12)} ${f1(-q*.95)} ${f1(q*.12)} ${f1(-q*.95)} ${f1(q*.22)} ${f1(-q*.86)}C${f1(q*.44)} ${f1(-q*.64)} ${f1(q*.26)} ${f1(-q*.3)} 0 -8Z`;
 for(const i of [2,3,1,4,0])s+=`<g transform="translate(${cx} ${cy}) rotate(${i*72})"><path d="${pd}" fill="url(#door-g-ambp)" stroke="#FBF7EA" stroke-width="6" stroke-linejoin="round"/><path d="M0 ${f1(-q*.3)}V${f1(-q*.72)}M${f1(-q*.05)} ${f1(-q*.32)}Q${f1(-q*.17)} ${f1(-q*.5)} ${f1(-q*.15)} ${f1(-q*.68)}M${f1(q*.05)} ${f1(-q*.32)}Q${f1(q*.17)} ${f1(-q*.5)} ${f1(q*.15)} ${f1(-q*.68)}" fill="none" stroke="#A84E10" stroke-width="2.2" stroke-linecap="round" opacity=".55"/></g>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="${f1(q*.17)}" fill="#1B3FA8" stroke="#FBF7EA" stroke-width="6"/>`;
 return s+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#CFC3A2" stroke-width="2"/>`};
/* the plain slats that give the eye a rest */
const slats=(x,y,w,h)=>{const n=Math.max(3,Math.round(w/29)),p=w/(n+.62),b=p*.38;let s=R(x,y,w,h,'#4F474C');for(let i=0;i<n;i++){const X=x+p*.62+i*p;s+=R(X,y,b,h,'#EFE8DA')+R(X+b,y,p*.09,h,'#2A2024','opacity=".55"')}return s+R(x,y,w,h,'url(#door-slat)')};

/* ---- words ---- */
const FONT={zh:"'Songti SC','Noto Serif SC','Noto Serif CJK SC','Source Han Serif SC',STSong,SimSun,serif",en:"Georgia,'Noto Serif','Times New Roman',serif"},fam=l=>FONT[l==='zh'?'zh':'en'];
let pen=null;
/* the width of a line in the font it will be drawn with; without a canvas (in Node) a careful guess by letter */
const wide=(s,z,l,bold)=>{if(!pen&&typeof document!=='undefined')pen=document.createElement('canvas').getContext('2d');
 if(pen){pen.font=(bold?700:l==='zh'?600:400)+' 100px '+fam(l);return pen.measureText(s).width*z/100}
 return [...s].reduce((a,c)=>a+(/[^\x00-\u024f\u2010-\u203a]/.test(c)?1:/[ilj.,;:'’!|]/.test(c)?.28:/[mwMW]/.test(c)?.86:/[A-Z]/.test(c)?.7:c===' '?.25:/[frt]/.test(c)?.38:.55),0)*z*(bold?1.1:1)};
/* pieces that may not be broken: words, with their stops. Chinese words are found by the phone itself where it can */
const pieces=(s,l)=>{if(l!=='zh')return s.trim().split(/\s+/).map((w,i,a)=>i<a.length-1?w+' ':w);
 let p;try{p=[...new Intl.Segmenter('zh',{granularity:'word'}).segment(s)].map(x=>x.segment)}catch(e){p=[...s]}
 const o=[];let open='';p.forEach(w=>{if(/^[“‘「『（《]+$/.test(w)){open+=w;return}if(o.length&&!open&&/^[，。；：！？、”’」』）》\s.,;:!?]+$/.test(w))o[o.length-1]+=w;else{o.push(open+w);open=''}});if(open)o.push(open);
 /* a piece longer than a few signs may be broken after all, or an old phone could cut it off */
 return [].concat(...o.map(w=>[...w].length>8?[...w]:[w]))};
/* the fewest lines, and then the most even ones; a line likes to end at a stop */
const lay=(s,z,w,l,bold)=>{const p=pieces(s,l),n=p.length,W=p.map(x=>wide(x,z,l,bold)),end=p.map((x,i)=>x.endsWith(' ')?wide(' ',z,l,bold):0);let k=1,run=0;for(let i=0;i<n;i++){if(run+W[i]-end[i]>w&&run){k++;run=0}run+=W[i]}
 const goal=W.reduce((a,b)=>a+b,0)/k,best=[[]];for(let r=0;r<k;r++)for(let i=1;i<=n;i++){/* best way to put the first i pieces on r+1 lines */
  let g=null,x=0;for(let j=i-1;j>=0;j--){x+=W[j];if(x-end[i-1]>w&&j<i-1)break;const q=r?(best[j]||[])[r-1]:j===0?{c:0,b:[]}:null;if(!q)continue;const stop=/[，。；：！？,.;:!?]["”’」]?\s*$/.test(p[i-1]),c=q.c+Math.pow((goal-x)/goal,2)+(stop||i===n?0:l==='zh'?.03:.006);if(!g||c<g.c)g={c,b:q.b.concat(i)}}
  (best[i]=best[i]||[])[r]=g}
 const b=((best[n]||[])[k-1]||{b:[n]}).b;return b.map((e,i)=>p.slice(i?b[i-1]:0,e).join('').trim())};
/* the figures of a reference: Georgia on an iPhone has only small old ones, and a picture cannot bring a face of its own; Times has tall ones, a little narrower */
const figs=(s,o)=>/font-weight="700"/.test(o)?s.replace(/\d+(?:[:-]\d+)*/g,'<tspan font-family="\'Times New Roman\',Tinos,\'Liberation Serif\',serif">$&</tspan>'):s;
const txt=(x,y,z,s,f,o)=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(z)}" text-anchor="middle" fill="${f}" ${o}>${figs(esc(s),o)}</text>`;

/* ---- the door, 1800 wide; its height follows the tiles and the words ---- */
const lines=v=>[].concat(v||[]).filter(Boolean);
function svg(o){
 o=Object.assign({},o,{text:String(o.text||''),ref:String(o.ref||'')});kept={};uid=gid=0;const vt=VT(),l=o.lang==='zh'?'zh':o.lang||'en',zh=l==='zh',W=1800,m=18,E=72,gap=14,sp=30;
 let rows=o.rows;if(rows.length===1&&rows[0].length>5){const a=rows[0];rows=[];for(let i=0;i<a.length;i+=3)rows.push(a.slice(i,i+3))}
 const n=rows[0].length,full=W-2*E,band=n>3?132:140,g=n>3?7:9,pad=12;
 /* the doorway: as wide as the picture can bear. Tall sets give a little width back to the slats; the wall of 25 has no slats at all */
 const fw=n>3?full-2*(3*m+gap+band):[1030,1030,1030,1010,910,850][Math.min(rows.length,6)-1],T=(fw-2*pad-(n-1)*g)/n,fh=rows.length*(T+g)-g+2*pad,fx=(W-fw)/2,sl=fx-m-gap-m-(E+m+band+m+gap+m);
 let y=E+m,s='';const gh=236;
 s+=mould(E+m,y,full-2*m,gh,m)+glass(E+m,y,full-2*m,gh);y+=gh+m+sp+m;
 s+=mould(fx,y,fw,fh,m)+R(fx,y,fw,fh,'#FFFDF6');const ids={};rows.forEach((r,j)=>r.forEach((id,i)=>{ids[id]=1;s+=`<use href="#door-t-${id}" x="${f1(fx+pad+i*(T+g))}" y="${f1(y+pad+j*(T+g))}" width="${f1(T)}" height="${f1(T)}"/>`}));
 const sx=E+m,k=band/SW,len=Math.max(1,Math.round(fh/k/SH)),st=keep('standing',()=>standing('maroon',len,fh/k));
 [[sx,sx,k],[W-sx-band,W-sx,-k]].forEach(([x,ox,q])=>{s+=mould(x,y,band,fh,m)+clip(x,y,band,fh,`<g transform="translate(${f1(ox)} ${f1(y)}) scale(${q.toFixed(4)} ${k.toFixed(4)})">${st}</g>`)+sunk(x,y,band,fh)});
 if(sl>30){const x=sx+band+m+gap+m;[x,W-x-sl].forEach(q=>{s+=mould(q,y,sl,fh,m)+slats(q,y,sl,fh)+sunk(q,y,sl,fh)})}
 y+=fh+m+sp;
 /* the reference keeps its size while bands of 300 fit beside it; a longer one is set smaller, and the longest stands alone */
 const room=z=>(full-wide(o.ref,z,l,1)-100)/2-2*m;let z=[108,100,92,84,76].find(q=>room(q)>=300);const bands=!!z;if(!z)z=Math.min(92,92*(full-80)/(wide(o.ref,92,l,1)||1));
 const bw=Math.min(room(z),480),bh=bands?bw*LH/LW:z*1.1;
 if(bands){const lb=keep('lying',()=>lying('green','coral')),by=y+m,q=(bw/LW).toFixed(4);[[E+m,E+m,q],[W-E-m-bw,W-E-m,'-'+q]].forEach(([x,ox,c])=>{s+=mould(x,by,bw,bh,m)+clip(x,by,bw,bh,`<g transform="translate(${f1(ox)} ${f1(by)}) scale(${c} ${q})">${lb}</g>`)+sunk(x,by,bw,bh)})}
 s+=txt(W/2,y+m+bh/2+z*(zh?.36:.34),z,o.ref,'#FBE9C2','font-weight="700"');y+=bh+2*m+sp-4;
 /* the verse on the plain door panel */
 const tw=full-2*m-110,size=wide(o.text,1,'x'),chars=zh?[...o.text].length*2.1:size*2.05;let vz=chars<60?88:chars<105?76:chars<170?68:chars<260?60:54,vl;
 for(;;vz-=2){vl=lay(o.text,vz,tw,l);if(vz<=30||vl.every(q=>wide(q,vz,l)<=tw))break}
 const lh=vz*(zh?1.56:1.34),small=v=>{const cz=lines(v).join('').length>46?34:42;return{cz,q:[].concat(...lines(v).map(q=>lay(q,cz,tw,/[\u4e00-\u9fff]/.test(q)?'zh':'en')))}},c1=small(o.version);
 /* a verse of hope under Sin, Death and Judgment: no larger than the verse, and large enough to read on a phone */
 const hp=o.hope&&o.hope.text?o.hope:null,hz=Math.max(46,Math.min(56,vz)),hh=hz*(zh?1.5:1.32),hl=hp?lay(hp.text,hz,tw,l):[],c2=small(hp&&hp.version);
 const ph=vl.length*lh+c1.q.length*c1.cz*1.35+78+(hp?52+hz*1.5+hl.length*hh+c2.q.length*c2.cz*1.35:0);
 y+=m;s+=mould(E+m,y,full-2*m,ph,m)+R(E+m,y,full-2*m,ph,'url(#door-panel)')+sunk(E+m,y,full-2*m,ph);let c=y+28;
 const credit=k=>{k.q.forEach(q=>{c+=k.cz*1.35;s+=txt(W/2,c,k.cz,q,'#E8CF9A',/[\u4e00-\u9fff]/.test(q)?`font-weight="600" font-family="${FONT.zh}"`:'letter-spacing=".6"')})};
 vl.forEach((q,i)=>{s+=txt(W/2,c+vz*(zh?1.06:.98)+i*lh,vz,q,'#FFFBF0',`font-weight="${zh?600:400}"`)});c+=vl.length*lh+18;credit(c1);
 if(hp){c+=38;s+=`<path d="M${W/2-190} ${f1(c)}H${W/2+190}" stroke="${GOLD}" stroke-width="3"/><path d="M${W/2} ${f1(c-9)}l9 9-9 9-9-9z" fill="${GOLD}"/>`;c+=14;
  s+=txt(W/2,c+hz*1.05,hz,hp.label+(zh?'：':': ')+hp.ref,'#FBE9C2','font-weight="700"');c+=hz*1.5;hl.forEach((q,i)=>{s+=txt(W/2,c+hz*(zh?1:.92)+i*hh,hz,q,'#FFFBF0',`font-weight="${zh?600:400}"`)});c+=hl.length*hh;credit(c2)}
 y+=ph+m;const H=Math.round(y+E),L=38,w=Math.round(o.px||1440),h=Math.round(w*H/W);
 const defs=flowerDefs()+glassDefs()+Object.keys(GROUND).map(q=>`<radialGradient id="door-b-${q}" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="${GROUND[q][0]}"/><stop offset="1" stop-color="${GROUND[q][1]}"/></radialGradient>`).join('')
  +'<linearGradient id="door-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#372A2D"/><stop offset=".5" stop-color="#4B3C3F"/><stop offset="1" stop-color="#33272A"/></linearGradient><linearGradient id="door-panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2B2F"/><stop offset="1" stop-color="#2B1F23"/></linearGradient><linearGradient id="door-slat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>'
  +Object.keys(kept).map(q=>kept[q]).join('')+Object.keys(ids).map(id=>`<symbol id="door-t-${id}" viewBox="-100 -100 200 200">${vt.art(id)}</symbol>`).join('');
 kept={};
 return{w,h,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${W} ${H}" font-family="${fam(l)}"><defs>${defs}</defs>${wood(0,0,W,H)}${mould(L,L,W-2*L,H-2*L,16)}${wood(L,L,W-2*L,H-2*L)}${s}</svg>`};
}
function picture(o){
 return new Promise((ok,no)=>{const q=svg(o),im=new Image();
  im.onload=()=>{try{const c=document.createElement('canvas');c.width=q.w;c.height=q.h;const g=c.getContext('2d');g.fillStyle='#33272A';g.fillRect(0,0,q.w,q.h);g.drawImage(im,0,0,q.w,q.h);im.onload=im.onerror=null;c.toBlob(b=>{c.width=c.height=1;b?ok({blob:b,w:q.w,h:q.h,type:b.type}):no(new Error('no picture'))},'image/jpeg',o.quality||.9)}catch(e){no(e)}};
  im.onerror=()=>no(new Error('svg'));im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(o.tone?o.tone(q.svg):q.svg)});
}
const API={svg,picture,FONT};
if(typeof module!=="undefined"&&module.exports)module.exports=API;else root.DOOR=API;
})(typeof self!=="undefined"?self:this);
