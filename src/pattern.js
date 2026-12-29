/* Tiles built the way Peranakan tiles are built: one small piece is drawn, mirrored, and turned four times, until sign, stem and
   border make a single pattern. No picture in a ring. Everything here stands even on all four sides (tools/check_symmetry.js).
   church.js hands over its drawing tools. Each piece points upward from the centre 0,0. */
(function (root) {
"use strict";
root.PATTERNART=h=>{const {P,S,O,at,R4,MX,dg,rim,pet,round,leaf,FA,FB,C,F,r1,stroke,box,fan,drops,c4,dot,LOC,grapeBunch,vineleaf,heart,star8,morseless}=h;
const W=k=>rim(k||1),X8=s=>R4(MX(s)),R=(x,y,w,q,f,o)=>P(`M${r1(x)} ${r1(y)}H${r1(x+w)}V${r1(y+q)}H${r1(x)}Z`,f,o);
/* flowers whose petals lie evenly: every second petal on top, so nothing seems to spin */
const even=(n,f)=>[0,1].map(z=>Array.from({length:n/2},(_,i)=>f((i*2+z)*360/n)).join('')).join('');
const rose=(k=1,a='rose',b='red')=>even(8,q=>at(P(round(24*k,8*k),a,W(1)),0,0,q))+Array.from({length:8},(_,i)=>at(P(pet(15*k,2.5*k,.5),b)+(k>.5?O(0,-16.500*k,1.500*k,b):''),0,0,i*45)).join('')+O(0,0,5.6*k,'gold',W(.9))+O(0,0,2.4*k,b);
const mel=(k=1)=>even(8,q=>at(P(pet(13*k,4.2*k,.5),'white',`stroke="${C.sage}" stroke-width="1"`),0,0,q))+O(0,0,2.8*k,'yel');
const mangOpen=(r=23)=>O(0,0,r,'grape',W(1.4))+O(0,0,r*.8,'mar')+even(8,q=>at(P(`M0 -1C${r1(-r*.2)} ${r1(-r*.22)} ${r1(-r*.27)} ${r1(-r*.6)} 0 ${r1(-r*.7)}C${r1(r*.27)} ${r1(-r*.6)} ${r1(r*.2)} ${r1(-r*.22)} 0 -1Z`,'white',`stroke="${C.sage}" stroke-width=".9"`),0,0,q));
/* a curling stem, drawn with a swelling line and ending in a bud */
const curl=(p,f='greenL',b='gold',r=2.6)=>P(stroke(p),f,W(.9))+(b?O(p[p.length-1][0],p[p.length-1][1],r,b,W(.8)):'');
/* the outer frame: a coloured edge with the bamboo shoot teeth, then the white field that the pattern fills */
const QF=(r,d)=>`M${-d} ${-d}A${r} ${r} 0 0 1 ${d} ${-d}A${r} ${r} 0 0 1 ${d} ${d}A${r} ${r} 0 0 1 ${-d} ${d}A${r} ${r} 0 0 1 ${-d} ${-d}Z`;
const field=(g,l,k='A',f='white')=>{const d=k==='Q'?QF(47.5,46.5):k==='R'?circ(90):k==='P'?'M-72 -89H72V-72H89V72H72V89H-72V72H-89V-72H-72Z':k==='A'?FA(89,19,6):k==='E'?FA(90,37,5):k==='B'?FB(92,37,60):FA(90,12,4),e=k==='Q'?QF(44.2,43.6):k==='R'?circ(85.6):k==='P'?'M-67.500 -76H67.500V-67.500H76V67.500H67.500V76H-67.500V67.500H-76V-67.500H-67.500Z':k==='A'?FA(84.6,19,6):k==='E'?FA(85.6,37,5):k==='B'?FB(87.4,34.4,57):FA(85.6,12,4);return box(100,g)+P(d,f)+S(e,l,2.2)};
/* a quarter jasmine in the corner of every tile, the same one the number tiles carry: four tiles laid together close it.
   Slim petals lying apart, seen from above, with green between them: never cupped, so it can't be taken for a lotus */
const quarter=(lf='green',k=1)=>R4(at(MX(at(P(pet(27*k,4.2*k),lf,W(.9)),0,0,22.5))+[0,45,-45].map(q=>at(P(`M0 -3C${-5.4*k} ${-9*k} ${-5.6*k} ${-19*k} ${-1.6*k} ${-23*k}Q0 ${-21.4*k} ${1.6*k} ${-23*k}C${5.6*k} ${-19*k} ${5.4*k} ${-9*k} 0 -3Z`,'white',`stroke="${C.sage}" stroke-width="1.1"`),0,0,q)).join('')+O(0,0,4.6*k,'yel',W(.8)),-100,-100,135));
const eye=(a='red',b='gold',k=1)=>O(0,0,17*k,b,W(1.3))+O(0,0,14*k,'white')+R4(P(pet(12.6*k,4.4*k),a))+dg(P(pet(9*k,2.6*k),'greenL'))+O(0,0,2.8*k,b);
/* bunga raya seen from the front, even on both sides */
const hibF=(k=1,f='red',g='mar')=>at([36,108,180,252,324].map(a=>at(P(round(21,11.8),f,W(1.1))+S('M0 -7V-15M-1.600 -7L-5 -13M1.600 -7L5 -13','#F9D3D6',.7),0,0,a)).join('')+[36,108,180,252,324].map(a=>at(P(pet(9,3.2),g),0,0,a)).join('')+S('M0 1V-10','#F3E6CC',3.400)+S('M0 1V-10','gold',1.800)+[[-2.600,-9],[2.600,-9],[0,-12]].map(q=>O(q[0],q[1],1.500,'yel')).join(''),0,0,0,k);
/* a long bunch of grapes, hanging outward */
const bunch=(f='grape',r=5.400)=>[[-8,[-5,5]],[-15.600,[-10,0,10]],[-24,[-14.400,-4.800,4.800,14.400]],[-32.600,[-9.600,0,9.600]],[-41,[-4.800,4.800]],[-49,[0]]].map(([y,xs])=>xs.map(x=>O(x,y,r,f,rim(1.1))+O(x-1.600*Math.sign(x||0),y-1.600,1.300,'#C9B2E0')).join('')).join('');
/* a stem or band that closes on itself, with no beginning and no end */
const hoop=(d,f,w,hi)=>S(d,'#3a1c1a',w+4.400,'opacity=".25"')+S(d,'#F3E6CC',w+3)+S(d,f,w)+(hi?S(d,hi,w*.24):'');
const circ=r=>`M0 ${-r}A${r} ${r} 0 1 1 -.01 ${-r}Z`;
/* a ring that rises and falls: r at the sides, q at the corners */
const wavy=(r,q)=>{const p=a=>{const m=(r+q)/2+(r-q)/2*Math.cos(4*a),z=a-Math.PI/2;return r1(m*Math.cos(z))+' '+r1(m*Math.sin(z))};return 'M'+Array.from({length:96},(_,i)=>p(i*Math.PI/48)).join('L')+'Z'};
const N=h.PARTSOF({P,S,O,at,R4,MX,pet,round,leaf,FA,FB,C,r1,stroke,W,R,rose,mel,even,hibF,LOC});
/* placing: n on the four sides, d toward the four corners; closed bands: square, diamond, eight sides; a pool of still water */
const n=(s,y,k=1)=>R4(at(s,0,-y,0,k)),d=(s,y,k=1)=>dg(at(s,0,-y,0,k)),sq=r=>`M${-r} ${-r}H${r}V${r}H${-r}Z`,dia=r=>`M0 ${-r}L${r} 0L0 ${r}L${-r} 0Z`,oct=r=>{const t=r1(r*.414);return `M${-t} ${-r}H${t}L${r} ${-t}V${t}L${t} ${r}H${-t}L${-r} ${t}V${-t}Z`};
const pool=r=>O(0,0,r,'gold',W(1.3))+O(0,0,r-3.4,'teal')+O(0,0,r*.68,'sky')+S(circ(r*.68),'white',1.4)+S(circ(r*.42),'white',1.4)+O(0,0,r*.2,'white');
const T={};
/* the vine, John 15:5: bunches to the corners, leaves to the sides, one stem running through all of them */
T['d-vine']=()=>field('jade','green','A')+quarter()
 +X8(curl([[14,-32,2.600],[22,-44,3.200],[34,-46,3.200],[39,-39.500,2.200]],'greenL',''))
 +hoop(wavy(34.500,39),'earth',4.600,'crust')+dg(at(bunch(),0,-43,0,1.1))+R4(at(vineleaf('green'),0,-35,0,1.26))+eye('red','gold',1.4);
/* mangosteens: whole at the sides, opened at the heart */
T['d-fruit']=()=>field('jade','green','A')+quarter()
 +dg(at(leaf(52,15,'green'),0,-34)+MX(at(leaf(34,9,'greenL'),0,-32,38)))
 +R4(S('M0 -28V-46','green',3)+O(0,-63,20,'grape',W(1.4))+MX(S('M9.600 -74C13 -71 14.800 -66 14.600 -61','#C9B2E0',1.600))+[-66,66,-22,22].map(a=>at(P(pet(13,6),'greenL',W(.8)),0,-44,a)).join('')+O(0,-44,2.6,'green'))
 +mangOpen(28);
/* the cup that runs over, Psalm 23:5: four Nyonya bowls on one foot, their rims joined into a single beaded band,
   and the vine growing up between them */
T['d-cup']=()=>field('jade','green','A')+quarter()
 +hoop('M-37 -69H37L69 -37V37L37 69H-37L-69 37V-37Z','yel',9)+S('M-37 -69H37M69 -37V37M37 69H-37M-69 37V-37','red',3.400,'stroke-dasharray="0 9.250"')
 +dg(S('M0 -20V-46','green',3)+MX(at(leaf(27,8,'green'),0,-24,24))+at(bunch(),0,-41,0,1.02))
 +R4(P('M-33 -63C-31 -44 -19 -31 -6 -27C-3 -22 -4 -16 -7 -12H7C4 -16 3 -22 6 -27C19 -31 31 -44 33 -63Z','pink',W(1.5))+at(P(FB(13,7.2,6.6),'mint',W(1))+rose(.42,'rose','red'),0,-47.500))
 +eye('mar','gold',1);
/* the shepherd, Psalm 23:1: two staffs in a pair, turned four times, with pasture between them */
const crook=()=>P(stroke([[4.6,-15,5],[4.8,-34,5.6],[5,-54,6],[7,-70,6.6],[16,-80.500,7],[27,-77,6.600],[31,-66,5.6],[25.600,-57.600,4.400],[18.400,-60.600,2.600]]),'mar',W(1.3))+'';
T['d-shepherd']=()=>field('jade','green','A')+quarter()
 +dg(S('M0 -25V-58','greenL',2.6)+MX(at(leaf(31,9.600,'green'),0,-28,33))+at(hibF(1.12),0,-74))
 +R4(MX(crook())+R(-9.600,-46,19.200,4.600,'gold',W(1))+R(-9.600,-37,19.200,4.600,'gold',W(1))+at(mel(.72),0,-70))+eye('red','gold',1.05);
/* the house, Psalm 127:1, by its parts: round the open courtyard stand four pairs of louvred shutters, each under its fanlight;
   carved roses fill the corners, and the ends of the roof tiles run all round as the border */
const fan8=()=>P('M-31 -45A31 31 0 0 1 31 -45Z','mar',W(1.5))+P('M-26 -47A26 26 0 0 1 26 -47Z','yelL',W(1))+[-67.500,-45,-22.500,0,22.500,45,67.500].map(a=>{const q=a*Math.PI/180;return S(`M${r1(9*Math.sin(q))} ${r1(-47-9*Math.cos(q))}L${r1(25*Math.sin(q))} ${r1(-47-25*Math.cos(q))}`,'mar',1.800)}).join('')+P('M-10 -47A10 10 0 0 1 10 -47Z','red',W(1));
const shut=()=>MX(R(1.2,-43,21,20,'greenL',W(1.2))+[-38.500,-33.500,-28.500].map(y=>S(`M4.600 ${y}H19`,'cel',2)).join(''));
T['d-house']=()=>field('jade','mar','P')+quarter()
 +R4([-52.500,-37.500,-22.500,-7.500,7.500,22.500,37.500,52.500].map(x=>P(`M${x-7} -89.500V-86A7 7 0 0 0 ${x+7} -86V-89.500Z`,'crust',W(1))).join(''))
 +dg(S('M0 -34V-60','green',3)+MX(at(leaf(30,9,'green'),0,-38,30))+at(hibF(1.06),0,-74))
 +R4(shut()+fan8())+R(-23,-23,46,46,'gold',W(1.2))+R(-20,-20,40,40,'sky','')+eye('red','gold',.96);
/* the ship, Mark 4:39, by its rhythm: full sails to the four sides, on one keel that runs round the tile, and a wave curling up between them */
T['d-ship']=()=>field('jade','navy','A')+quarter()
 +dg(MX(P(stroke([[2.400,-30,6],[4.600,-50,9.600],[13,-70,12],[28,-78,10.400],[37,-68,7.600],[31,-59,4.800],[23,-63,1.400]]),'teal',W(1.4))+S('M7 -48C10 -62 18 -71 28 -72.500','cel',1.800)))
 +R4(MX(P('M2 -43V-86C20 -80 31 -64 33 -46C22 -42 12 -41.500 2 -43Z','cream',W(1.5))+S('M7.500 -72C15 -67 21 -59 23.500 -50.500','red',2.600)))
 +R4(S('M0 -40V-87','earth',2.600)+O(0,-88,2.800,'gold',W(.8)))+hoop(circ(37),'mar',10,'gold')+O(0,0,31.500,'sky')+at(N.star(21,'white'),0,0,45)+N.star(28,'navy')+O(0,0,6,'gold',W(1.2));
/* Psalms: four lyres on one base; palm between them */
const lyre=()=>MX(P(stroke([[0,-27,9],[13,-29,8],[20.500,-40,7],[15,-54,6],[16,-67,6],[25,-77,5.400],[31,-72,3.600],[27,-68,.8]]),'gold',W(1.3)))+[-9,-3,3,9].map(x=>S(`M${x} -33V-67`,'mar',1.3)).join('')+R(-19,-71,38,5.400,'red',W(1.1))+[-12,-4,4,12].map(x=>O(x,-68.300,1.4,'yel')).join('')+at(rose(.36,'cream','red'),0,-29.500);
T.k19B=()=>dg(at(h.palm(43),0,-19,0,.94))+R4(lyre())+hoop(circ(25),'gold',5.4,'yelL')+eye('red','gold',1.05);
/* Genesis 2: the tree of life four times, and the river that parted into four heads */
const tree=()=>P('M-4 -12C-3 -26 -3.600 -36 -8 -46H8C3.600 -36 3 -26 4 -12Z','earth',W(1.1))+MX(P(stroke([[1,-33,3],[8,-42,3.400],[18,-46,2]]),'earth',W(.8)))+[[0,-62],[90,-62]].slice(0,1).map(()=>[-78,78,-52,52,-26,26,0].map(a=>at(leaf(a%52?25:28,8.4,a%52?'greenL':'green'),0,-54,a)).join('')).join('')+MX([[-128,'green'],[-104,'greenL']].map(([a,f])=>at(leaf(20,7,f),0,-54,-a)).join(''))+[[0,-55],[11,-61],[-11,-61],[17,-49],[-17,-49],[0,-71]].map(q=>O(q[0],q[1],4.2,'red',W(.9))).join('');
T.k01B=()=>dg(MX(P(stroke([[3.600,-15,7],[4.200,-40,8],[5,-60,9],[10,-79,10],[23,-86,8.600],[30,-76,5.400],[23.600,-70,1.600]]),'sky',W(1.3))+S('M4.600 -26C5 -50 6 -72 17 -81','navy',1.500))+S('M0 -22V-66','white',1.600)+at(h.drop(17,4.600,'sky'),0,-78)
 +MX(at(leaf(19,5.400,'greenL'),9,-30,40)))
 +R4(at(tree(),0,3,0,1.12))+eye('red','gold',.94);
/* the tree with its branches: four trees on one root, a curling branch between them */
T['d-tree']=()=>field('jade','green','A')+quarter()
 +dg(S('M0 -20V-46','earth',3.600)+MX(at(leaf(36,10,'greenL'),0,-34,32))+at(leaf(46,12,'green'),0,-42))
 +R4(at(tree(),0,3,0,1.140))+eye('red','gold',.960);
/* John 15: the vine again, on the ground of the Gospels: bunches to the sides, leaves to the corners */
T.k43B=()=>hoop(wavy(32.500,29),'earth',4.200,'crust')+R4(at(bunch(),0,-33,0,1.060))+dg(at(vineleaf('green'),0,-29,0,1.120))+eye('red','gold',1.240);
/* the Word, 2 Timothy 3:16: four open Bibles round one heart, among four leaves of the Heart of Jesus */
const bible=()=>P('M-26 -72H26V-39H-26Z','mar',W(1.400))+MX(P('M0 -41C7 -45.500 16 -45.500 23 -42.500V-73C16 -76 7 -76 0 -71.500Z','cream',W(1.100))+[-49.500,-55,-60.500,-66].map(y=>S(`M4.600 ${y+.6}C9 ${y-1.600} 14 ${y-1.600} 18.600 ${y-.4}`,'sage',1.500)).join(''))+S('M0 -71V-41','gold',2);
T['v-word']=()=>field('green','yelD','A')+quarter('greenL')+dg(at(h.calad(),0,-49,0,.98))+R4(at(bible(),0,2,0,.84)+at(fan('gold',17,4.600),0,-66))+eye('red','gold',1.080);
/* never separated, Romans 8:39: four hearts held by one cord that has no end, and the cross at the centre */
T['q-never']=()=>box(100,'white')+S('M-91 -91H91V91H-91Z','yelD',2)+R4(`<path d="M-100 -96.500H100" stroke="${C.navy}" stroke-width="7"/>`)+h.bow()
 +R4(at(heart(1.62,'red'),0,-32)+at(heart(.94,'rose'),0,-41))
 +dg(S('M0 -20V-40','green',2.8)+MX(at(leaf(20,6),0,-24,34)))
 +X8(P(stroke([[0,-56,6.4],[14,-61,6.4],[27,-52,6.4],[38.200,-38.200,6.400]]),'gold',W(1.3)))+dg(at(hibF(.94),0,-54))+R4(at(mel(.8),0,-56))
 +P('M-6.400 -30H6.400V-6.400H30V6.400H6.400V30H-6.400V6.400H-30V-6.400H-6.400Z','gold',W(1.6))+P('M-3 -26.500H3V-3H26.500V3H3V26.500H-3V3H-26.500V-3H-3Z','yel');
T.parts=N;
const X={...h,W,X8,R,even,rose,mel,curl,field,quarter,eye,hibF,bunch,hoop,circ,wavy,n,d,sq,dia,oct,pool,N,fan8,shut,bible,lyre,tree,crook,mangOpen};
const WV=(k,f)=>{const g=root[k]||(typeof require==='function'?require(f):null);if(g)g(X,T)};
WV('WEAVEWORDS','./weave-words.js');['LAUREL','bigTree','bell','kendi','hyssop','lilyF','CROSS','WING','PLAIT'].forEach(k=>X[k]=X[k]||h[k]);WV('WEAVEBOOKS','./weave-books.js');WV('WEAVEVALUES','./weave-values.js');WV('WEAVENEW','./weave-new.js');
return T};
if(typeof module!=="undefined"&&module.exports)module.exports=root.PATTERNART;
})(typeof self!=="undefined"?self:this);
