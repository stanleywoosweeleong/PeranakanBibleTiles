/* What makes the tiles Peranakan: flowers that grow here, things from a Baba Nyonya home, and the needlework, batik and
   porcelain patterns of the borders. New drawings only. What stays as Scripture has it, and why: notes/localising.md
   church.js hands over its drawing tools once; every flower grows upward from 0,0 and every sign stands round 0,0. */
(function (root) {
"use strict";
root.LOCALART=h=>{const {P,S,O,at,rep,R4,MX,dg,rim,pet,round,leaf,rose,FA,FB,C,r1,pt,stroke,uid}=h;
const el=(x,y,a,b,f,o)=>P(`M${r1(x-a)} ${r1(y)}A${a} ${b} 0 1 1 ${r1(x+a)} ${r1(y)}A${a} ${b} 0 1 1 ${r1(x-a)} ${r1(y)}Z`,f,o),R=(x,y,w,q,f,o)=>P(`M${r1(x)} ${r1(y)}H${r1(x+w)}V${r1(y+q)}H${r1(x)}Z`,f,o),W=k=>rim(k||1),row=(a,b,n,f)=>Array.from({length:n},(_,i)=>f(a+(b-a)*i/(n-1||1),i)).join(''),pale=`stroke="${C.sage}" stroke-width="1"`;
const tuft=(a=54,L=19,w=5)=>MX(at(leaf(L,w),0,-1,a));
/* ---- the flowers ---- */
/* bunga raya, the hibiscus: five broad petals and the long column of stamens */
const hibH=(f='red',g='mar')=>[36,108,180,252,324].map(a=>at(P(round(20,11.4),f,W(1.1))+S('M0 -6V-15M-1.6 -6L-5 -13M1.6 -6L5 -13','#F9D3D6',.7),0,0,a)).join('')+[36,108,180,252,324].map(a=>at(P(pet(8,3),g),0,0,a)).join('')+S('M0 0V-21','#F3E6CC',2.8)+S('M0 0V-21','gold',1.5)+[[-2.4,-16],[2.4,-16],[-2.7,-19.4],[2.7,-19.4],[0,-22.6]].map(q=>O(q[0],q[1],1.35,'yel')).join('');
const hib=(f,g)=>S('M0 0V-12','green',2.6)+tuft(56,20,5.6)+at(hibH(f,g),0,-26);
/* cempaka: narrow golden petals that fall open and curl, round a green cone. Never cupped like a lotus */
const curlP=(L,w,z,f,o)=>P(`M0 0C${r1(-w*1.1)} ${r1(-L*.3)} ${r1(-w)} ${r1(-L*.7)} ${r1(z*L*.14)} ${-L}C${r1(w*.8+z*L*.1)} ${r1(-L*.72)} ${r1(w*1.1)} ${r1(-L*.3)} 0 0Z`,f,o||W(.7));
const cemp=()=>S('M0 0V-22','green',2.6)+tuft(66,22,5.6)+at([150,105,60,20].map(a=>at(curlP(20,5.6,1,'honey'),0,0,a)+at(curlP(20,5.6,-1,'honey'),0,0,-a)).join('')+[-126,-76,-27,27,76,126].map((a,i)=>at(curlP(12.5,4,i%2?1:-1,'yel',`stroke="${C.earth}" stroke-width=".7"`),0,0,a)).join('')+O(0,0,3.6,'greenL',W(.8)),0,-26);
/* melur, the jasmine: one open blossom and two buds */
const melH=(k=1)=>row(0,315,8,a=>at(P(pet(13*k,4.2*k,.5),'white',pale),0,0,a))+O(0,0,2.6*k,'yel');
const mel=()=>S('M0 0V-22','green',2.2)+MX(S('M0 -8C5 -14 9 -18 12 -24','green',1.8)+at(P(pet(14,3.6,.5),'white',pale)+P(pet(6,2.6),'greenL'),12,-22,22))+tuft(62,18,5.6)+at(melH(1.1),0,-28);
/* bunga kantan, the torch ginger: the closed bud on its stalk, as it goes into the Nyonya kitchen */
const kan=()=>S('M0 0V-14','rose',4)+S('M-2 -5H2M-2 -9.500H2','cream',1)+MX(at(leaf(24,4.6),0,0,46))+P('M0 -45C-3 -38 -8.600 -30 -8.600 -21C-8.600 -14.500 -4.600 -11 0 -11C4.600 -11 8.600 -14.500 8.600 -21C8.600 -30 3 -38 0 -45Z','red',W(1.2))+P('M0 -45C2 -36 1.600 -25 -5.600 -13.400C-7.600 -15.400 -8.600 -18 -8.600 -21C-8.600 -30 -3 -38 0 -45Z','rose',W(.9))+P('M8.400 -23C5 -17 1 -13.400 -3 -11.600C2 -10 8.600 -13 8.600 -21Z','pink',W(.8));
/* bunga telang, the butterfly pea */
const tel=()=>S('M0 0V-12','green',2.2)+tuft(64,17,6)+MX(at(leaf(13,4.4,'greenL'),0,-7,38))+P('M0 -9C-7 -13 -17 -19 -16 -31C-15 -40 -6 -43 0 -38C6 -43 15 -40 16 -31C17 -19 7 -13 0 -9Z','navy',W(1.2))+P('M0 -11C-5 -15 -9 -20 -8 -27C-7 -32 -3 -32 0 -30C3 -32 7 -32 8 -27C9 -20 5 -15 0 -11Z','peri')+P('M0 -12C-3 -16 -4 -20 0 -25C4 -20 3 -16 0 -12Z','yel');
/* padi, the rice in ear, bowed because it is full */
const ear=(k=1,f='gold')=>{const d='M0 0C0 -14 3 -31 13 -34C22 -36 27 -30 28 -20';return S(d,'greenL',1.7)+[[4,-26,-20],[8.6,-31.6,20],[14,-34.4,60],[19.6,-33.4,100],[24.4,-29.6,130],[27.4,-23.6,160]].map(([x,y,a])=>at(P(pet(9.6,2.9),f,W(.7)),x,y,a-34)+at(P(pet(9.6,2.9),f,W(.7)),x,y,a+46)).join('')+at(P(pet(9,2.7),f,W(.7)),28,-20,178)};
const pad=()=>S('M0 0V-12','green',2.4)+at(leaf(34,4.2),0,-3)+MX(at(leaf(24,4),0,-2,60)+at(ear(),0,-6,-6,.88));
/* semalu, the plant that folds and bows when it is touched */
const sem=()=>S('M0 0V-13','cel',2.2)+MX(S('M0 -7C8 -13 16 -15 25 -12','cel',1.7)+row(0,1,7,(u,i)=>{const x=5+u*18,y=-10.6-Math.sin(u*2.2)*3.2;return at(P(pet(9.4-u*2,2.7),'cel',''),x,y,24+u*20)+at(P(pet(8.6-u*2,2.6),'sage',''),x,y,150-u*10)})+S('M0 -11C0 -30 4 -43 11 -43C17 -43 18 -38 18 -34','cel',1.9)+at(row(0,337.5,16,a=>at(P(pet(9.6,1.5),a%45?'pink':'rose',''),0,0,a))+O(0,0,4.2,'rose')+O(-1.2,-1.4,1.3,'pink'),18,-26));
/* mangosteen: whole on its stalk, and opened */
const calyx=k=>[-62,-22,22,62].map(a=>at(P(pet(9.6*k,4.4*k),'greenL',W(.8)),0,0,a)).join('');
const mang=()=>S('M0 0V-9','green',2.6)+tuft(58,21,6)+O(0,-24,15.4,'grape',W(1.2))+S('M-9 -30C-7 -34 -4 -35.500 -1 -36','#C9B2E0',1.4)+at(calyx(1.05),0,-37,180)+S('M0 -38V-43','green',2.4);
const mangOpen=(r=24)=>O(0,0,r,'grape',W(1.4))+O(0,0,r*.8,'mar')+row(0,300,6,a=>at(P(`M0 -1C${r1(-r*.3)} ${r1(-r*.22)} ${r1(-r*.36)} ${r1(-r*.6)} 0 ${r1(-r*.68)}C${r1(r*.36)} ${r1(-r*.6)} ${r1(r*.3)} ${r1(-r*.22)} 0 -1Z`,'white',`stroke="${C.sage}" stroke-width=".9"`),0,0,a));
/* ---- porcelain ---- */
const panel=(k,f='mint')=>P(FB(15*k,8*k,7.4*k),'gold',W(1))+P(FB(13.4*k,7*k,6.4*k),f)+rose(.42*k,'rose','red')+R4(at(P(pet(7*k,2.4*k),'greenL'),0,-6.4*k,0),45);
const beads=(d,f,w=3,g=4.4)=>S(d,f,w,`stroke-dasharray="0 ${g}"`);
const sprigs=(x,y,k=1)=>[-1,1].map(z=>at(P(pet(11,3.2),'greenL')+at(P(pet(8,2.6),'green'),0,0,z*48),x*z,y,z*28,k)+O(x*z,y+1.6,2.6*k,'red')).join('');
const kamcheng=(f='pink',g='mint')=>P('M-16 -12C-23 -6 -22 8 -11 14H11C22 8 23 -6 16 -12Z',f,W(1.3))+P('M-13.4 11C-12.6 12.500 -12 13.400 -11 14V18H11V14C12 13.400 12.600 12.500 13.400 11Z','yel',W(1))+at(panel(.62,g),0,0)+R(-17,-14.6,34,4,'yel',W(1))+P('M-17.500 -14.600C-16 -22 -8 -26 0 -26C8 -26 16 -22 17.500 -14.600Z',g,W(1.3))+sprigs(8,-17,.55)+O(0,-28,3.4,'gold',W(1))+MX(O(19.8,-2,2.4,'gold',W(.8)));
const bowl=(f='pink',g='mint')=>P('M-37 -4C-36 14 -20 22 -11 23V28H11V23C20 22 36 14 37 -4Z',f,W(1.4))+P('M-37 -4H37C37 -1.600 36.600 .8 35.800 3H-35.800C-36.600 .8 -37 -1.600 -37 -4Z','yel',W(1))+beads('M-33 -.4H34','red',2.4,5.2)+at(panel(.78,g),0,12.6)+sprigs(22,15,.9)+R(-13,26,26,4.4,'gold',W(1));
const cup=()=>P('M-28 -28C-28 2 -17 14 -7 17V24C-14 25 -18 28 -19 33H19C18 28 14 25 7 24V17C17 14 28 2 28 -28Z','pink',W(1.5))+el(0,-28,28,6.4,'cream',W(1.4))+el(0,-27.4,22.6,4.2,'mar','')+P('M-27.600 -21C-14 -15.600 14 -15.600 27.600 -21C27.300 -18 26.800 -15 26 -12.400C13 -8 -13 -8 -26 -12.400C-26.800 -15 -27.300 -18 -27.600 -21Z','yel',W(1))+beads('M-24 -15.600C-12 -11.600 12 -11.600 25 -15.600','red',2.4,5)+at(panel(.8),0,4)+sprigs(18.5,2,.8)+R(-9,17,18,4,'gold',W(1))+beads('M-15 30H16','yel',2.2,5);
/* a covered jar for the balm, with the healing leaves behind it */
const jar=()=>MX([[96,24],[70,32],[46,33]].map(([a,L],i)=>at(leaf(L,7,i%2?'greenL':'green'),12,30,a)).join(''))+at(kamcheng('mint','pink'),0,7,0,1.34);
const drip=(x,y,k=1)=>at(P('M0 -9C5 -2 6 2 4.400 5.400A5.200 5.200 0 0 1 -4.400 5.400C-6 2 -5 -2 0 -9Z','sky',W(1)),x,y,0,k);
const basin=()=>el(0,-4,37,9,'cream',W(1.4))+el(0,-3.4,31.6,6.6,'sky','')+S('M-22 -4C-14 -7 -8 -1 0 -4C8 -7 14 -1 22 -4','white',1.4)+P('M-37 -4C-36 14 -20 22 -11 23V28H11V23C20 22 36 14 37 -4C30 7 -30 7 -37 -4Z','mint',W(1.4))+S('M-33.600 6C-18 13 18 13 33.600 6','yel',2.6)+at(panel(.6,'cream'),0,16.4)+sprigs(20,16,.8)+R(-14,26,28,5,'gold',W(1))+drip(-13,-21,.9)+drip(13,-21,.9)+drip(0,-31,1.1);
const towel=()=>P('M14 -10C18 -13 27 -13 31 -9C32 4 31 16 32 28C27 31 20 31 15 28C16 16 13 4 14 -10Z','cream',W(1.3))+S('M20 -8C21 4 21 16 21 28M26 -9C26 4 27 16 27 28','sage',1)+S('M15.600 19C20 21.500 27 21.500 31.600 19','red',2.4)+S('M15.600 23.400C20 26 27 26 31.600 23.400','gold',1.6);
/* bread on a Nyonya plate */
const loaf=(x,y,k)=>at(el(0,0,16.4,11.4,'crust',W(1.4))+el(-1,-3,11,5.4,'gold','opacity=".45"')+S('M-6 -4.600L-2 1.600M0 -6L4 .4M6 -5.400L9.600 .2','#FBEFD0',1.8),x,y,0,k);
const bread=()=>[-34,34].map(a=>at(h.wheat(),0,6,a,.86)).join('')+el(0,20,42,12,'pink',W(1.5))+el(0,19,33,8.4,'cream',W(1))+row(14,166,9,a=>{const t=a*Math.PI/180;return O(-37.6*Math.cos(t),20+10.4*Math.sin(t),1.7,a%2?'red':'greenL')})+loaf(-17,7,1.05)+loaf(17,7,1.05)+loaf(0,-4,1.12);
/* ---- the house ---- */
const shutter=(x,y,w,q,f='greenL')=>R(x,y,w,q,f,W(.9))+row(y+2.6,y+q-2.6,Math.max(3,Math.round(q/3)),v=>S(`M${r1(x+1.6)} ${r1(v)}H${r1(x+w-1.6)}`,'cel',.8));
const doorLeaf=(w,q,f='green',k=1)=>R(0,0,w,q,f,W(1.2))+R(w*.13,q*.06,w*.74,q*.3,'mar','')+row(w*.24,w*.76,4,x=>S(`M${r1(x)} ${r1(q*.07)}V${r1(q*.35)}`,'gold',1.5*k))+R(w*.13,q*.43,w*.74,q*.4,'gold',W(.8))+R(w*.2,q*.465,w*.6,q*.33,'cream','')+at(rose(.36*k,'rose','red'),w*.5,q*.63)+R4(at(P(pet(5*k,1.9*k),'greenL'),0,-7*k),45).replace(/^/,`<g transform="translate(${r1(w*.5)} ${r1(q*.63)})">`)+'</g>'+R(w*.13,q*.88,w*.74,q*.06,'gold','');
const fanlight=(x,y,r)=>P(`M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}Z`,'yelL',W(1.2))+row(-72,72,7,a=>{const [u,v]=pt(r-1,a);return S(`M${x} ${y}L${r1(x+u)} ${r1(y+v)}`,'gold',1.1)})+P(`M${x-r*.34} ${y}A${r*.34} ${r*.34} 0 0 1 ${x+r*.34} ${y}Z`,'red','');
/* a town house of Malacca: tiled roof, three shuttered windows, half doors and a tiled five foot way */
const house=()=>P('M-46 -28L-36 -45H36L46 -28Z','earth',W(1.4))+row(-32,32,9,x=>S(`M${r1(x)} -44L${r1(x*1.26)} -29`,'#F0C79A',1.1))+R(-41,-28,82,33,'sky',W(1.3))+R(-43,3,86,6,'cream',W(1.1))+R(-41,9,82,33,'pink',W(1.3))
  +[-25.5,0,25.5].map(x=>P(`M${x-8.4} -13V-17A8.400 8.400 0 0 1 ${x+8.4} -17V-13Z`,'yelL',W(.9))+shutter(x-8.4,-14,8.2,15.6)+shutter(x+.2,-14,8.2,15.6)).join('')
  +[-41,-15.8,9.8,35].map((x,i)=>R(x,-28,6,31,'cream',W(.9))+R(x-.6,-28,7.2,3.4,'gold','')+R(x,9,6,33,'cream',W(.9))).join('')
  +[-25.5,25.5].map(x=>shutter(x-7,14,14,15,'green')+R(x-8,31,16,8.6,'white',W(.8))+at(rose(.3,'rose','red'),x-4,35.3)+at(rose(.3,'yel','gold'),x+4,35.3)).join('')
  +R(-9,11,18,31,'yelL',W(1.1))+R(-9,11,18,5,'green','')+[0,1].map(i=>at(doorLeaf(8.7,20,'mar',.5),i?.2:-8.9,22)).join('')+R(-46,42,92,5.4,'red',W(1))+beads('M-42 44.700H43','yel',2.4,6);
/* the half doors, pintu pagar: shut, or standing open with light behind */
const wall=()=>R(-60,-60,120,120,'cream','');
const pagar=open=>{const T=`M-27 -22H27V60H-27Z`;return P('M-34 60V-22A34 34 0 0 1 34 -22V60Z','mar',W(1.6))+fanlight(0,-23,27)+P(T,'yelL',W(1.2))+row(-70,70,9,a=>{const [u,v]=pt(54,a);return S(`M0 44L${r1(u)} ${r1(44+v)}`,'gold',1.7,`clip-path="url(#${uid('pg')})"`)})+`<clipPath id="${uid('pg')}"><path d="${T}"/></clipPath>`+(open?MX(P('M-27 -20L-17 -14V40L-27 48Z','earth',W(1.2))+P('M-27 4L-12 11V45L-27 52Z','green',W(1.3))+P('M-24.500 9L-14.600 13.600V24L-24.500 21.600Z','gold','')+P('M-24.500 27L-14.600 28.600V42L-24.500 47Z','gold','')+at(rose(.26,'rose','red'),-19.6,36)):[0,1].map(i=>at(doorLeaf(25.6,46,'green'),i?.8:-26.4,1)).join('')+O(-3,25,1.8,'yel')+O(3,25,1.8,'yel'))+R(-44,open?46:47,88,10,'red',W(1.2))+beads(`M-40 ${open?51:52}H41`,'yel',3,7)};
const doors=()=>P(FA(47,8,3),'mar',W(1.6))+R(-37,-40,74,80,'yelL',W(1))+[0,1].map(i=>at(doorLeaf(35.6,78,'green',1.42),i?.7:-36.3,-39)).join('')+R(-9,-3,18,5,'gold',W(1))+O(-5,-.5,1.5,'mar')+O(5,-.5,1.5,'mar');
/* Daniel's window with louvred shutters thrown open */
const window_=()=>P('M-20 34V-14A20 20 0 0 1 20 -14V34Z','yelL',W(1.6))+row(-80,80,11,a=>{const [u,v]=pt(17,a),[p,q]=pt(8,a);return S(`M${r1(p)} ${r1(-14+q)}L${r1(u)} ${r1(-14+v)}`,'gold',1.4)})+O(0,-14,6,'red',W(1))+S('M-20 -12H20M0 -8V34','earth',2)+MX(P('M20 -14L38 -20V38L20 34Z','greenL',W(1.4))+row(-9,29,9,(y,i)=>S(`M23 ${r1(y)}L35.500 ${r1(y*1.12-1.6)}`,'cel',1.3)))+R(-26,34,52,6,'mar',W(1.2))+beads('M-21 37H22','yel',2.6,6);
/* the house on the rock */
const rockHouse=()=>P('M-60 26C-46 20 -40 30 -30 26C-14 20 -6 30 6 26C20 20 28 30 40 26C48 23 54 25 60 26V60H-60Z','sky',W(1.2))+P('M-36 38L-30 18L-20 8L6 4L24 9L33 22L38 38Z','slate',W(1.4))+P('M-30 18L-20 8L-8 6L-14 20Z','sage','')+P('M6 4L24 9L20 20L2 18Z','sage2','')+S('M-14 20L-8 38M2 18L8 38M20 20L24 38','#B9C6B2',1.1)+at(house(),-1,-19,0,.56)+S('M-58 36C-44 30 -38 40 -28 36C-12 30 -4 40 8 36C22 30 30 40 58 36','white',1.6);
/* ---- the table: tok panjang ---- */
const tumpal=(x0,x1,y,n,q,f)=>{const w=(x1-x0)/n;return Array.from({length:n},(_,i)=>P(`M${r1(x0+i*w+.5)} ${y}L${r1(x0+i*w+w/2)} ${r1(y-q)}L${r1(x0+i*w+w-.5)} ${y}Z`,f,'')).join('')};
const plate=(x,y,k,f)=>at(el(0,0,12,4.4,f||'mint',W(1.1))+el(0,-.5,8,2.6,'cream','')+O(-2.6,-2,2.8,'honey',W(.6))+O(2.6,-2,2.8,'red',W(.6))+O(0,-4,2.8,'greenL',W(.6)),x,y,0,k);
const feast=()=>P('M-41 0H41L50 12H-50Z','cream',W(1.3))+P('M-52 10H52V44H-52Z','mar',W(1.4))+S('M-52 14.500H52','gold',2.4)+tumpal(-48,48,40,12,13,'gold')+tumpal(-48,48,40,12,7,'red')+[-36,-18,0,18,36].map(x=>at(rose(.26,'rose','cream'),x,21)).join('')+beads('M-50 42.600H51','yel',2.2,5)+plate(-32,4,1.04,'pink')+plate(32,4,1.04,'pink')+at(kamcheng(),0,-10,0,1.12)+[-1,1].map(z=>at(P('M-4.600 -4C-4.600 1 -2.600 3 -2 3H2C2.600 3 4.600 1 4.600 -4Z','mint',W(.8))+el(0,-4,4.6,1.4,'cream',''),z*42,-3)).join('')+[-1,1].map(z=>at(P('M-4.600 -4C-4.600 1 -2.600 3 -2 3H2C2.600 3 4.600 1 4.600 -4Z','mint',W(.8))+el(0,-4,4.6,1.4,'cream',''),z*22,-5)).join('');
/* ---- dress ---- */
const robe=()=>P('M-10 -40C-16 -38 -22 -35 -26 -30L-46 6L-33 13L-24 0L-27 42H27L24 0L33 13L46 6L26 -30C22 -35 16 -38 10 -40C6 -34 -6 -34 -10 -40Z','red',W(1.6))+[-1,1].map(z=>P(`M${z*46} 6L${z*33} 13L${z*31} 9.500L${z*43.8} 2.400Z`,'gold',W(.8))).join('')+P('M-9.400 -39.400C-5 -31 -4.600 -20 -4.600 42H4.600C4.600 -20 5 -31 9.400 -39.400C5 -34.500 -5 -34.500 -9.400 -39.400Z','gold',W(1))+S('M0 -34V42','mar',1.1)+P('M-26.300 32H26.300L27 42H-27Z','mar',W(1))+tumpal(-25.6,-5,41,4,7.4,'yel')+tumpal(5,25.6,41,4,7.4,'yel')+[-22,-7,8].map(y=>at(R4(P(pet(6.4,2.6),'yel'))+R4(P(pet(5.6,2.2),'gold'),45)+O(0,0,2.4,'red')+R4(''),0,y,0,1.05)+O(0,y,1,'white')).join('')+[[-14,-14],[14,-14],[-15,12],[15,12],[-14,24],[14,24]].map(q=>at(rose(.24,'rose','cream'),...q)).join('');
/* the kerosang: gold leaf-work round a pearl, with a pearl hanging from it */
const pearl=(x,y,r)=>O(x,y,r+1.4,'gold')+O(x,y,r,'white',`stroke="${C.sage}" stroke-width=".7"`)+O(r1(x-r*.3),r1(y-r*.34),r1(r*.24),'#fff');
const brooch=()=>S('M0 6V24','gold',1.6)+row(0,337.5,16,a=>at(P(pet(27,4.6,.45),a%45?'gold':'yel',W(1)),0,-10,a))+O(0,-10,17.6,'gold',W(1.2))+O(0,-10,15.4,'mar')+row(0,324,10,a=>{const [u,v]=pt(12.4,a);return O(u,v-10,2.1,'white')})+pearl(0,-10,8.6)+R4('')+at(P(pet(11,5),'gold',W(1)),0,24,180)+pearl(0,30,7)+[-1,1].map(z=>at(row(0,315,8,a=>at(P(pet(8.4,2.6),'gold',W(.7)),0,0,a))+O(0,0,3.6,'red',W(.8)),z*32,22)+S(`M${z*3} 26C${z*12} 34 ${z*20} 34 ${z*26} 27`,'gold',1.5,'stroke-dasharray="0 2.800"')).join('');
/* ---- the rice field ---- */
const field=sun=>(sun?O(0,-22,13,'yel',W(1.4))+row(-84,84,9,a=>{const [u,v]=pt(18,a),[p,q]=pt(26,a);return S(`M${r1(u)} ${r1(v-22)}L${r1(p)} ${r1(q-22)}`,'gold',2.4)}):P('M-60 -14C-44 -30 -28 -30 -14 -18C0 -34 20 -36 34 -20C44 -26 54 -22 60 -16V0H-60Z','greenL',W(1.2)))+[[-8,'sky'],[-2,'cel'],[8,'sky'],[14,'greenL']].map(([y,f],i)=>P(`M-60 ${y}C-34 ${y-6} -16 ${y+5} 4 ${y}C24 ${y-5} 42 ${y+4} 60 ${y}V60H-60Z`,f,W(1.1))).join('')+[[-30,8,.34],[0,8,.34],[30,8,.34]].map(([x,y,k])=>at(leaf(18,3)+MX(at(leaf(16,3,'green'),0,0,30)),x,y,0,1)).join('')+[-30,0,30].map(x=>at(pad(),x,50,0,.92)).join('');
const sheaf=()=>row(-34,34,7,a=>S(`M0 14L${r1(pt(34,a)[0])} ${r1(14+pt(34,a)[1])}`,'greenL',2.6))+row(-26,26,7,a=>S(`M0 14L${r1(pt(28,a+180)[0])} ${r1(14+pt(28,a+180)[1])}`,'greenL',2.8))+[[38,-6,1.02],[20,-12,1.02]].map(([a,y,k])=>MX(at(ear(k),r1(a*.22),y+4,a))).join('')+at(leaf(40,4.4,'gold','white'),0,-10)+[-1,1].map(z=>at(ear(.9),z*2,-6,z*4,1).replace(/^/,z<0?'<g transform="scale(-1 1)">':'<g>')+'</g>').join('')+P('M-12 8C-6 12 6 12 12 8L13.500 20C6 24 -6 24 -13.500 20Z','red',W(1.2))+beads('M-10 14.600C-5 17 5 17 11 14.600','yel',2.6,5);
const grain=(x,y,a)=>at(P('M0 -5C3 -2.600 3 2.600 0 5C-3 2.600 -3 -2.600 0 -5Z','cream',`stroke="${C.gold}" stroke-width=".8"`),x,y,a);
const heap=()=>{let s='';[[ -27,7],[-21.5,8],[-16,7],[-10.5,5],[-5.4,3]].forEach(([y,n],j)=>{for(let i=0;i<n;i++)s=grain((i-(n-1)/2)*(9.6-j*.4),y,((i*47+j*61)%120)-60)+s});return s};
const measure=()=>[-30,30].map(a=>at(pad(),0,-2,a,.86)).join('')+P('M-34 -3C-28 -18 -12 -30 0 -30C12 -30 28 -18 34 -3Z','cream',W(1.2))+at(heap(),0,1)+at(bowl(),0,3)+[[-40,16,30],[-36,26,80],[39,14,-30],[36,25,60],[-27,36,90],[27,36,-80]].map(q=>grain(...q)).join('');
const basket=()=>[-42,-22,22,42].map(a=>at(pad(),0,2,a,.88)).join('')+at(leaf(38,7),0,0)+[[-19,-5],[19,-5],[0,-11]].map(([x,y])=>O(x,y,11.4,'grape',W(1.2))+at(calyx(.86),x,y-10,180)+S(`M${x-6.500} ${y-3}C${x-5.500} ${y-6} ${x-4} ${y-7} ${x-2} ${y-7.500}`,'#C9B2E0',1.2)).join('')+P('M-36 0H36L29 32H-29Z','earth',W(1.5))+[8,16,24].map((y,j)=>row(-30+j*2,30-j*2,9-j%2,(x,i)=>R(x-3,y-3.4,6,6.4,(i+j)%2?'gold':'honey',''))).join('')+R(-39,-3,78,7,'mar',W(1.2))+beads('M-35 .5H36','yel',2.8,6);
const plenty=()=>[-36,-14,14,36].map(a=>at(h.wheat(),0,0,a,.94)).join('')+[[-24,-4],[-12,-7],[0,-8],[12,-7],[24,-4],[-18,-13],[-6,-16],[6,-16],[18,-13]].map(q=>O(q[0],q[1],7,'grape',W(1))).join('')+at(bowl('mint','pink'),0,6);
const fruit=()=>at(mang(),-15,4,-12,1.06)+at(mang(),15,4,12,1.06)+at(mangOpen(21),0,15);
/* ---- the borders ---- */
/* tone on tone, drawn once as a small repeat, so a frame still reads as one colour from afar */
const TEX={lattice:[14,'<path d="M0 0L14 14M14 0L0 14" stroke="#fff" stroke-width="1.6" opacity=".5"/><circle cx="7" cy="7" r="1.800" fill="#fff" opacity=".7"/>'],
 sprig:[25,[[6,6.5],[18.5,19]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0 0C-3 1 -5 4 -5 6M0 0C3 1 5 4 5 6" stroke="#1F5D50" stroke-width="1.3" fill="none" opacity=".5"/>`+[0,72,144,216,288].map(a=>`<circle cx="${r1(2.3*Math.sin(a*Math.PI/180))}" cy="${r1(-2.3*Math.cos(a*Math.PI/180))}" r="1.900" fill="#FFF3F2" opacity=".72"/>`).join('')+'<circle r="1.300" fill="#CF3A52"/></g>').join('')],
 cross:[16,'<g fill="none" stroke-width="1.100" opacity=".6"><path d="'+[[8,2],[5,5],[11,5],[2,8],[8,8],[14,8],[5,11],[11,11],[8,14]].map(([x,y])=>`M${x-1.2} ${y-1.2}l2.400 2.400m0 -2.400l-2.400 2.400`).join('')+'" stroke="#fff"/></g>'],
 batik:[20,'<g fill="none" stroke="#fff" stroke-width="1.200" stroke-linecap="round" opacity=".6"><path d="M2 12C5 6 10 6 11 10C11.500 13 8 13 8 10.500M12 18C15 14 19 15 18 18M13 3C16 1 19 3 17 6"/></g><g fill="#fff" opacity=".65"><circle cx="4" cy="3" r="1.100"/><circle cx="15" cy="10" r="1.100"/><circle cx="5" cy="17" r="1.100"/></g>'],
 sarong:[18,'<path d="M-4 22L22 -4M-13 13L13 -13M5 31L31 5" stroke="#fff" stroke-width="4.600" opacity=".26"/><g fill="#fff" opacity=".6"><circle cx="4.500" cy="4.500" r="1.200"/><circle cx="13.500" cy="13.500" r="1.200"/></g>'],
 shoots:[1,'']};
const tex=k=>{if(!TEX[k])return '';if(k==='shoots'){const n=14,w=200/n;let d='';for(let i=0;i<n;i++)d+=`M${r1(-100+i*w)} -100L${r1(-100+i*w+w/2)} -89.500L${r1(-100+i*w+w)} -100Z`;return R4(`<path d="${d}" fill="#235C4E" opacity=".75"/><path d="${d.replace(/L(\S+) -89.500/g,(m,x)=>`L${x} -95`)}" fill="#F3E6CC"/>`)}
 const i=uid('tx'),[s,b]=TEX[k];return `<pattern id="${i}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${b}</pattern><rect x="-100" y="-100" width="200" height="200" fill="url(#${i})"/>`};
/* the edge of the white field: kebaya lace with its eyelets, or the scalloped border of a sarong */
const edge=(k,d)=>k==='lace'?S(d,'#FBF8F3',10.5,'stroke-dasharray="0 9.600"')+S(d,'sage',3,'stroke-dasharray="0 9.600"'):k==='scallop'?S(d,'mar',11.6,'stroke-dasharray="0 9.300"')+S(d,'#F8E3C3',7.6,'stroke-dasharray="0 9.300"'):'';
return {beads,tex,edge,rose,hibH,melH,mangOpen,
 plants:{hib:[()=>hib(),.92],hibp:[()=>hib('pink','red'),.92],cemp:[cemp,.9],mel:[mel,.92],kan:[kan,.86],tel:[tel,.92],pad:[pad,.9],sem:[sem,.9],mang:[mang,.92]},
 word:{cup,house,feast,bread,fruit,washing:basin,healing:jar,veil:robe,jewel:brooch,field:()=>field(),harvest:sheaf,gate:()=>pagar(0)},
 value:{control:doors,service:()=>at(basin(),-4,0)+at(towel(),6,4),obey:rockHouse,giving:measure,thanks:basket},
 book:{27:window_,56:basin},
 promise:{ask:()=>pagar(1),comfort:jar,child:robe,reap:sheaf,season:()=>field(1),restore:plenty}}};
if(typeof module!=="undefined"&&module.exports)module.exports=root.LOCALART;
})(typeof self!=="undefined"?self:this);
