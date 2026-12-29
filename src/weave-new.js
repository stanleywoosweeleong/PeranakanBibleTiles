/* The two tiles that lead the others, and the tiles for a Christian's day, for hard times and for praise.
   Woven like the rest: one small piece, mirrored, then turned four times. */
(function (root) {
"use strict";
root.WEAVENEW=(h,T)=>{const {P,S,O,at,R4,MX,dg,pet,round,leaf,C,F,r1,stroke,W,R,X8,even,rose,mel,curl,field,quarter,eye,hibF,bunch,hoop,circ,wavy,n,d,sq,dia,oct,pool,N,LOC,palm,heart,lyre,tree,bible,crook,c4,mangOpen,box,dot,FA,FB,passion,anchor,olive,laurel:LAUREL,WING,CROSS,bigTree}=h;
const two=(as,f)=>as.map(a=>f(a)+(a?f(-a):'')).join(''),o8=(s,y,k=1)=>R4(at(at(s,0,-y,0,k),0,0,22.5)+at(at(s,0,-y,0,k),0,0,67.5));
const star=(a='red',b='gold',k=1)=>even(8,q=>at(P(pet(20*k,5.4*k),q%90?b:a,W(1)),0,0,q))+O(0,0,4.6*k,'yel',W(1));
const f=(g,l,k,fill)=>field(g,l,k,fill||'white')+quarter(g==='green'||g==='greenL'?'greenL':'green',k==='Q'||k==='R'?1.15:1),white=`stroke="${C.sage}" stroke-width="1.2"`,TEL=()=>LOC.plants.tel[0]();
const V={
/* Ephesians 3:18, the breadth, and length, and depth, and height: from the cross the hearts go out four ways, larger as they go,
   and run on into the next tile, for that love has no edge. Round the cross the thorns have broken into flower, John 15:13. */
christ:()=>field('mar','gold','Q')+quarter('greenL',1.15)
 +R4(R(-21,-100,42,74,'red',W(1.6))+S('M-17 -100V-28M17 -100V-28','gold',2)+at(heart(.9,'white'),0,-38)+at(heart(.52,'rose'),0,-43.500)+at(heart(1.42,'white'),0,-60)+at(heart(.94,'rose'),0,-68))
 +dg(S('M0 -36V-52','green',3)+MX(at(leaf(24,8),0,-36,42)+at(leaf(18,6,'greenL'),0,-40,74))+at(hibF(1.02),0,-66))
 +hoop(circ(35),'earth',5,'crust')+even(16,a=>a%90?at(at(P('M-3 0L0 -10L3 0Z','earth',W(.7)),0,-36),0,0,a):'')
 +O(0,0,32,'white')+even(8,a=>a%90?at(P(pet(29,6.500),'yelL',W(.8)),0,0,a):'')
 +P('M-7 -29H7V-7H29V7H7V29H-7V7H-29V-7H-7Z','gold',W(1.7))+P('M-3.200 -25H3.200V-3.200H25V3.200H3.200V25H-3.200V3.200H-25V-3.200H-3.200Z','yel','')+O(0,0,5.6,'red',W(1)),
/* Psalm 90:2, before the mountains were brought forth, from everlasting to everlasting: the gold rings close only in the next tiles,
   so the pattern has no first tile and no last; the mountains stand inside, small, and the light is before them all */
eternity:()=>box(100,'#A9DCE8')+R4(at(O(0,0,97,'navy'),-100,-100))
 +R4(at(S(circ(97),'#3a1c1a',11,'opacity=".25"')+S(circ(97),'#F3E6CC',9.600)+S(circ(97),'gold',6.600)+S(circ(97),'yelL',1.800),-100,-100))
 +R4(at(S(circ(76),'peri',2)+S(circ(47),'peri',2)+[...Array(6)].map((_,i)=>`<g transform="rotate(${97.5+i*15}) translate(0 -61.500)">${N.star(8,'yel')}</g>`).join('')+[...Array(4)].map((_,i)=>`<g transform="rotate(${90+11.25+i*22.5}) translate(0 -36)">${P(pet(16,5),'greenL',W(.9))}</g>`).join(''),-100,-100))
 +quarter('greenL',1.05)
 +n(at(N.peak('teal'),0,0,0,.72),29)
 +even(16,a=>a%45?at(P(pet(38,3.600,.7),'yel',W(.8)),0,0,a):'')+dg(P(pet(37,5.600,.7),'yel',W(1)))+O(0,0,25,'gold',W(1.5))+O(0,0,21,'white')+even(8,a=>at(P(pet(19.5,5.2),a%90?'yel':'gold',W(1)),0,0,a))+O(0,0,5,'yelL',W(1)),
/* 1 Thessalonians 5:11, edify one another: the bunga telang climbs because the trellis holds it up */
encourage:()=>f('peri','navy','A')+[-46,-23,23,46].map(x=>S(`M${x} -80V80M-80 ${x}H80`,'#F3E6CC',6.4)+S(`M${x} -80V80M-80 ${x}H80`,'honey',4.200)).join('')+R4([-46,-23,23,46].map(x=>[-46,-23].map(y=>R(x-3.600,y-1.500,7.200,3,'earth','')).join('')).join(''))
 +R4(MX(P(stroke([[2,-26,3.200],[11,-40,3.600],[6,-54,3.400],[14,-68,2.200]]),'greenL',W(.9))+at(leaf(17,5.600),10,-38,58)+at(leaf(15,5,'greenL'),12,-64,64)))+n(at(TEL(),0,0,0,.98),34)+d(at(TEL(),0,0,0,1.16),33)+d(MX(at(leaf(20,6.400),0,0,46)),34)+eye('navy','gold',1.300),
/* Acts 4:31, Jeremiah 23:29: the word of God open, and spoken like fire */
bold:()=>f('mar','gold','E')+even(16,a=>a%45?at(P(pet(82,3.600,.6),'yel',W(.8)),0,0,a):'')+d(N.flame(1.260),30)+d(leaf(16,5,'greenL'),84).slice(0,0)+n(at(N.flame(.8),0,-35)+at(bible(),0,30,0,.78),29)+hoop(circ(27),'red',5.400,'gold')+star('red','gold',1.060),
/* Exodus 13:21: the pillar of cloud by day and the pillar of fire by night, and the way between them */
journey:()=>f('sky','navy','A')+n(at(N.cloud('white','sky'),0,0,0,.62)+at(N.cloud('white','sky'),0,-13,0,.84)+at(N.cloud('white','sky'),0,-29,0,1.060),36)+d(P('M-8 0C-11 -14 -7 -20 -9 -30H9C7 -20 11 -14 8 0Z','red',W(1.200))+P('M-3.600 -2C-5 -14 -2 -20 -4 -28H4C2 -20 5 -14 3.600 -2Z','gold','')+at(N.flame(.92),0,-25),32)
 +hoop(circ(31),'honey',12,'')+[...Array(16)].map((_,i)=>at(R(-2.200,-33.500,4.400,5,'cream',''),0,0,i*22.5)).join('')+O(0,0,22,'navy',W(1.200))+N.star(19,'yel')+O(0,0,4,'red'),
/* John 6:11, he gave thanks: the bread and the fishes, on the plates of a Nyonya table */
meal:()=>f('pink','mar','A')+dg(at(leaf(40,15,'greenL','cel'),0,-44,0)+MX(at(leaf(25,8),0,-44,54)))+n(O(0,0,26,'mint',W(1.500))+O(0,0,22,'white','')+[...Array(12)].map((_,i)=>at(O(0,-18.600,1.800,i%2?'greenL':'red'),0,0,i*30)).join('')+at(N.fish(),0,18.500,0,.64),58)+d(at(N.loaf(),0,0,0,1.120),42)
 +O(0,0,31,'mint',W(1.500))+O(0,0,27,'white','')+[...Array(16)].map((_,i)=>at(O(0,-23.500,1.900,i%2?'greenL':'red'),0,0,i*22.5)).join('')+even(8,a=>at(P(pet(18,5),a%90?'gold':'crust',W(.9)),0,0,a))+O(0,0,4.400,'yel',W(.8)),
/* Matthew 6:17: the plate stands empty, the face is washed, and the lamp of prayer burns */
fasting:()=>f('sage2','navy','B')+n(at(N.lamp(),0,0,0,.94),44)+d(at(N.drop(30),0,-20)+leaf(18,6,'greenL')+MX(at(leaf(17,5.400),0,0,48)),40)+O(0,0,38,'white',`stroke="${C.sage}" stroke-width="2"`)+[...Array(24)].map((_,i)=>at(O(0,-33,1.500,'navy'),0,0,i*15)).join('')+S(circ(28),'peri',1.600)+O(0,0,25,'cream',`stroke="${C.sage}" stroke-width="1"`)+S(circ(13),'sage',.9),
/* 2 Corinthians 4:7: this treasure in earthen vessels, and the light goes out from them */
gospel:()=>f('honey','mar','B')+n(two([54,36,18,0],a=>at(P(pet(44,4.400,.75),a%36?'gold':'yel',W(.8)),0,-26,a))+N.pot(),29,.92)+d(at(leaf(24,8),0,0)+MX(at(leaf(22,7,'greenL'),0,0,46))+at(hibF(.92),0,-34),32)+hoop(circ(27),'mar',5,'gold')+star('red','gold',1.060),
/* John 3:5 and 3:8: born of water and of the Spirit: the wind bloweth, and out of the water the new shoot stands */
born:()=>f('cel','greenL','A')+R4(MX(P(stroke([[3,-30,2],[12,-56,4.600],[26,-72,5.400],[36,-64,4],[31,-56,1.600]]),'sky',W(1))))+n(P(pet(34,5),'greenL',W(1))+MX(P('M0 -22C5 -40 20 -46 34 -42C30 -28 15 -19 0 -22Z','green',W(1.200))+S('M4 -24C12 -32 19 -36 27 -38','cel',1.300)),34)+d(at(N.drop(26),0,-26)+at(leaf(28,8,'greenL'),0,0)+MX(at(leaf(20,6),0,-2,42)),32)+hoop(wavy(37,33),'sky',6,'white')+hoop(circ(26.500),'teal',4.400,'cel')+O(0,0,22,'#DDF3F5')+star('greenL','yel',1)
,
/* Psalm 124:7: the snare is broken, and we are escaped. The cord lies open, and the birds are out of it */
setfree:()=>f('sky','navy','E','#DDF3F5')+R4(['#F3E6CC','earth','crust'].map((q,i)=>MX(S('M0 -46C8 -46 15 -44.500 21 -41C27 -37 33 -40 31 -46C30 -50 25 -50 24 -46',q,[9,5.600,1.600][i]))).join(''))+dg(at(N.dove(),0,-33,0,1.140))+n(at(N.star(9,'yel'),0,-72)+at(leaf(15,5,'greenL'),0,-51),0)+hoop(circ(25),'gold',5,'yelL')+even(16,a=>at(P(pet(22,3.400),a%45?'yelL':'yel',W(.8)),0,0,a))+O(0,0,5,'red',W(1)),
/* Matthew 5:8, Psalm 51:10: a clean heart, clear water, and a garland of white jasmine */
pure:()=>f('mint','greenL','R')+S(circ(66),'greenL',3)+[...Array(16)].map((_,i)=>at(at(mel(.74),0,-66),0,0,i*22.5+11.25)).join('')+n(heart(1.500,'white')+at(heart(.86,'cel'),0,-8),18)+d(at(N.drop(24),0,0)+MX(at(leaf(15,5,'greenL'),0,3,46)),30)+hoop(circ(18),'sky',4,'white')+O(0,0,14,'white')+even(8,a=>at(P(pet(13,3.600),a%90?'greenL':'sky',W(.8)),0,0,a))+O(0,0,3,'yel'),
/* Psalm 34:18: the LORD is nigh. The white flowers are bowed, and over each of them an arch of light comes close;
   pearls, which the Nyonyas wore in mourning, stand round them for tears */
near:()=>f('peri','white','B')+n(P('M-25 0V-24A25 25 0 0 1 25 -24V0Z','navy',W(1.500))+two([60,40,20,0],a=>at(P(pet(21,3,.7),'yelL',''),0,-24,a))+P('M-19 0V-23A19 19 0 0 1 19 -23V0Z','sky',W(1))+S('M0 0C0 -10 0 -18 0 -24','greenL',2.600)+MX(P(stroke([[0,-14,2.600],[4,-28,2.600],[10,-31,2.600],[12,-24,2]]),'greenL','')+at(two([34,0],a=>at(P(pet(13,3.600),'white',white),0,0,a))+P('M-3 0A3 3 0 0 1 3 0Z','greenL',''),12,-24,180)+at(leaf(12,3.600,'greenL'),1,-6,42)),32,1.060)
 +d(at(leaf(24,7,'sage','white'),0,0)+MX(at(leaf(20,6,'greenL'),0,0,42))+at(mel(.92),0,-36),32)+S(circ(30),'silver',6)+[...Array(24)].map((_,i)=>at(O(0,-30,3.500,'white',white)+O(-1,-31,1,'white'),0,0,i*15)).join('')+O(0,0,24,'white')+even(8,a=>at(P(round(22,6.600),a%90?'peri':'sky',W(1)),0,0,a))+O(0,0,5,'yelL',W(1))
};
/* ==== church life ==== */
/* a covered Nyonya jar (kamcheng), wide and low, with two ring handles; a flower stands on its belly */
const KAM=(a='red',b='rose')=>MX(S('M24 -20C32 -22 32 -32 24 -31','gold',3.200))+P('M-13 0H13V-4C25 -8 29 -18 26 -31H-26C-29 -18 -25 -8 -13 -4Z',a,W(1.500))+R(-14,-3.500,28,4.500,'gold',W(1))+R(-27,-35,54,5.500,'yel',W(1.100))+P('M-25 -35C-21 -47 -10 -51 0 -51C10 -51 21 -47 25 -35Z',b,W(1.500))+S('M-19 -38C-15 -45 -8 -47 0 -47C8 -47 15 -45 19 -38','red',1.600)+O(0,-53,4,'gold',W(1))+at(P(FB(13,7,6),'cream',W(1))+rose(.42,'rose','red'),0,-18)+MX(at(leaf(9,3,'greenL'),13,-18,62));
/* one tier carrier (tingkat): three enamel boxes, one on the other, in their frame, with the handle over them */
const TIER=(a,b,c)=>S('M-23 -2V-50C-23 -62 -12 -66 0 -66C12 -66 23 -62 23 -50V-2','#F3E6CC',6.400)+S('M-23 -2V-50C-23 -62 -12 -66 0 -66C12 -66 23 -62 23 -50V-2','gold',4)+R(-8,-69.500,16,7,'mar',W(1))+[a,b,c].map((q,i)=>P(`M-19 ${-i*15}H19L20.500 ${-i*15-13}H-20.500Z`,q,W(1.300))+R(-21,-i*15-15,42,3,'yel',W(.8))+[-11,0,11].map((x,j)=>at(even(8,g=>P(pet(4.200,1.500),g%90?'white':'cream','')).replace(/^/,''),x,-i*15-6.600)+at([0,72,144,216,288].map(g=>at(P(round(4,1.600),j%2?'red':'white',''),0,0,g)).join('')+O(0,0,1.100,'yel'),x,-i*15-6.600)).join('')).join('')+P('M-20 -45C-16 -52 -8 -54 0 -54C8 -54 16 -52 20 -45Z',a,W(1.300))+O(0,-55.500,2.600,'gold',W(.8));
/* a little coat, open in front, with a band at neck, sleeves and hem */
const COAT=(a='sky')=>P('M-7 -49C-13 -48 -17 -46 -21 -42L-37 -27L-28 -16.500L-15 -27C-14 -16 -16 -7 -20 0H20C16 -7 14 -16 15 -27L28 -16.500L37 -27L21 -42C17 -46 13 -48 7 -49C4 -44 -4 -44 -7 -49Z',a,W(1.500))+P('M-17.500 -5.500L-20 0H20L17.500 -5.500Z','gold',W(.9))+MX(P('M37 -27L28 -16.500L24.500 -19.300L33.300 -30.400Z','gold',W(.9)))+S('M-8 -48C-4 -42.500 4 -42.500 8 -48','gold',3.200)+S('M0 -43V-6','white',2.200)+[-36,-28,-20,-12].map(y=>O(0,y,1.800,'red')).join('')+MX(at(rose(.27,'rose','red'),8.500,-14)+at(leaf(8,2.800,'greenL'),8.500,-19));
/* one house of many small tiles, each with its own colour, under one gable */
const HOUSE=()=>{const G=[['','','red'],['','','sky'],['','','greenL'],['red','yel','rose'],['teal','honey'],['peri']],w=[5,5,5,5,3,1];let q='';w.forEach((m,y)=>{for(let x=0;x<m;x++){const e=Math.abs(x-(m-1)/2),X=(x-m/2)*9.600,Y=-9.600*(y+1),k=G[y][e]||(y<3?'':'white');if(!k)continue;q+=R(X+.6,Y+.6,8.400,8.400,k,W(.8))+O(X+4.800,Y+4.800,1.600,k==='yel'?'red':'white')}});return P('M-26 1V-29H-31L0 -66L31 -29H26V1Z','#F3E6CC',W(1.500))+q+P('M-13 1V-15A13 13 0 0 1 13 -15V1Z','yelL',W(1.200))+S('M0 1V-28','gold',1.800)+S('M-13 -13H13','gold',1.500)+O(0,-67,3.600,'gold',W(.9))};
/* John 2:2 and 2:11, Jesus was called to the marriage: the water jars of Cana, drawn as covered Nyonya jars, filled to the brim.
   The ring is a cord of three strands, Ecclesiastes 4:12. */
V.marriage=()=>f('red','gold','B')+d(at(leaf(20,7),0,-22)+MX(at(leaf(17,5.500,'greenL'),0,-22,44))+at(hibF(.94),0,-58),12)+n(KAM('red','gold'),31,.94)+O(0,0,27,'white')+at(h.PLAIT(['red','gold','greenL'],['rose','yelL','cel']),0,0,0,.44)+even(8,a=>at(P(pet(17,5),a%90?'red':'gold',W(1)),0,0,a))+O(0,0,4,'yel',W(1));
/* 1 Samuel 2:19, his mother made him a little coat; the lamp of 1 Samuel 3:3 burns beside it */
V.dedicate=()=>f('sky','navy','A')+n(COAT('sky'),31,1.020)+d(at(N.lamp(),0,0,0,.74),53)+hoop(circ(27),'gold',4.600,'yelL')+O(0,0,22,'white')+even(8,a=>at(P(round(20,6),a%90?'rose':'white',a%90?W(.9):`stroke="${C.sage}" stroke-width="1"`),0,0,a))+O(0,0,5,'yel',W(1));
/* Acts 2:42 and 2:46: the meal is carried from house to house in a tingkat, and shared */
V.fellowship=()=>f('honey','greenL','A')+n(TIER('greenL','teal','mint'),25,.92)+d(at(hibF(.9),0,-44)+at(leaf(24,8),0,-6)+MX(at(leaf(20,6.500,'greenL'),0,-8,46)),30)+O(0,0,24,'mint',W(1.400))+O(0,0,20,'white','')+even(8,a=>at(P(pet(18,5),a%90?'red':'gold',W(.9)),0,0,a))+O(0,0,4,'yel',W(.8));
/* 1 Peter 2:5, ye also, as lively stones, are built up a spiritual house: many small tiles make one house, on one corner stone */
V.together=()=>f('navy','gold','A')+n(HOUSE(),25,.84)+d(at(leaf(26,8),0,-6)+MX(at(leaf(20,6.500,'greenL'),0,-6,42))+at(mel(1.100),0,-44),34)+P(sq(19),'#F3E6CC',W(1.400))+P(sq(15.500),'gold',W(1))+even(8,a=>at(P(pet(a%90?18:14,4.400),a%90?'yelL':'red',W(.8)),0,0,a))+O(0,0,4,'yel',W(.8));
/* Matthew 3:13 and Romans 6:4: the water of the Jordan runs four ways and on into the next tile, reeds stand on its banks, and the cross
   lies in the midst of it. Nothing here says how the water is given, nor at what age. */
V.baptism=()=>f('teal','navy','Q','#E6F6F7')+R4(MX(S('M20 -20C26 -40 14 -56 20 -76C23 -86 20 -94 19 -100','#F3E6CC',3.400))+P('M-20 -20C-26 -40 -14 -56 -20 -76C-23 -86 -20 -94 -19 -100H19C20 -94 23 -86 20 -76C14 -56 26 -40 20 -20Z','teal','')+P('M-13 -20C-19 -40 -7 -56 -13 -76C-16 -86 -13 -94 -12 -100H12C13 -94 16 -86 13 -76C7 -56 19 -40 13 -20Z','sky','')+MX(S('M5 -26C10 -42 1 -56 5 -74C7 -84 5 -92 4 -100','white',2)))
 +d(at(N.reed(),0,-26,0,.92),4)+hoop(circ(33),'gold',4.600,'yelL')+O(0,0,28,'white')+even(8,a=>a%90?at(P(pet(27,6),'sky',W(.8)),0,0,a):'')+P('M-5 -24H5V-5H24V5H5V24H-5V5H-24V-5H-5Z','gold',W(1.500))+O(0,0,4.600,'red',W(1));

/* ---- for Christians who suffer for their faith ---- nothing gruesome, no person, no place, no organisation */
/* a small window with bars, and light in it: Acts 12:5 to 7 */
const BARS=()=>P('M-21 0V-30A21 21 0 0 1 21 -30V0Z','honey',W(1.500))+P('M-16.500 -4V-30A16.500 16.500 0 0 1 16.500 -30V-4Z','yelL',W(.9))+at(N.star(14,'gold'),0,-26)+[-8.500,0,8.500].map(x=>S(`M${x} -4V${x?-43.800:-46}`,'#F3E6CC',4.600)+S(`M${x} -4V${x?-43.800:-46}`,'navy',2.800)).join('')+S('M-16 -17H16','#F3E6CC',4.200)+S('M-16 -17H16','navy',2.600)+R(-24,-4.500,48,6,'earth',W(1.100));
/* one link of a chain */
const LINK=(L=34,w=20,f='silver')=>{const p=`M${-w/2+3} ${-L+w/2}A${w/2-3} ${w/2-3} 0 0 1 ${w/2-3} ${-L+w/2}V${-w/2}A${w/2-3} ${w/2-3} 0 0 1 ${-w/2+3} ${-w/2}Z`;return S(p,'#3a1c1a',9.400,'opacity=".3"')+S(p,'#F3E6CC',8.600)+S(p,f,5.800)+S(p,'white',1.200)};
/* an open rattan basket with a handle, full of loaves and ears of rice */
const BASKET=()=>S('M-22 -26C-22 -66 22 -66 22 -26','#F3E6CC',7)+S('M-22 -26C-22 -66 22 -66 22 -26','earth',4.600)+two([26,0],a=>at(N.wheat(),0,-14,a,.62))+MX(at(P('M0 0C-9 0 -11 -6 -11 -9C-11 -14 -6 -16 0 -16C6 -16 11 -14 11 -9C11 -6 9 0 0 0Z','crust',W(1.100))+S('M-4 -5V-11M0 -4V-12M4 -5V-11','cream',1.200),12,-21))+P('M-25 -27H25C24 -13 19 -4 15 0H-15C-19 -4 -24 -13 -25 -27Z','honey',W(1.500))+[-22,-15.500,-9].map((y,i)=>[-3,-2,-1,0,1,2,3].map(x=>{const k=1-(i*.09),X=x*6.400*k+(i%2?3.200*k:0);return Math.abs(X)>21-i*2?'':R(X-2.700,y-2.300,5.400,4.600,i%2?'red':'earth','')}).join('')).join('')+R(-27,-31,54,5.500,'gold',W(1.100))+R(-16,-3.500,32,4.500,'gold',W(1));
/* the chest with an opening in its lid, 2 Chronicles 24:8 */
const COFFER=()=>R(-24,-26,48,26,'mar',W(1.500))+P('M-26 -26C-26 -38 -16 -42 0 -42C16 -42 26 -38 26 -26Z','red',W(1.500))+R(-9,-37,18,4,'navy','stroke="#F3E6CC" stroke-width="1.400"')+R(-26,-29,52,5,'gold',W(1))+MX(R(13,-24,5,23,'gold',W(.8)))+at(P(oct(7.500),'gold',W(1))+O(0,0,2.400,'mar'),0,-13);
/* Hebrews 13:3, them that are in bonds, as bound with them: one chain goes on from tile to tile, and a white flower lies in every link */
V.remember=()=>f('peri','navy','Q')+R4(at(LINK(46,27,'sage2'),0,-43)+at(P('M-3.600 0V-30A3.600 3.600 0 0 1 3.600 -30V0A3.600 3.600 0 0 1 -3.600 0Z','sage2',W(1.300))+S('M0 -2V-30','white',1.100),0,-80)+at(P('M-3.600 0V-32A3.600 3.600 0 0 1 3.600 -32V0A3.600 3.600 0 0 1 -3.600 0Z','sage2',W(1.300))+S('M0 -2V-31','white',1.100),0,-20)+at(N.blossom('white','rose',.8),0,-66))+d(MX(at(leaf(27,8.500,'greenL'),0,2,46))+at(leaf(44,9),0,0)+at(N.heart(1.200),0,-6),40)+O(0,0,27,'sage2',W(1.500))+O(0,0,21.500,'white','')+even(8,a=>at(P(pet(20,6),a%90?'red':'peri',W(.8)),0,0,a))+O(0,0,4.600,'yel',W(.8));
/* Acts 12:5: Peter was kept in prison, but prayer was made without ceasing: light in the barred window, and lamps burning through the night */
V.intercede=()=>f('navy','gold','B')+n(BARS(),32,.98)+d(at(N.lamp(),0,0,0,.8),35)+hoop(circ(26),'gold',4.600,'yelL')+O(0,0,21,'navy')+N.star(20,'yel')+O(0,0,4,'red',W(.8));
/* Exodus 3:2: the bush burned with fire, and the bush was not consumed. 2 Corinthians 4:9, persecuted, but not forsaken */
V.firm=()=>f('mar','gold','Q')+d(at(N.flame(1.250),0,0),36)+n(at(N.flame(1.050),0,-24),18)+n(S('M0 0V-40','earth',4.400)+[8,19,30].map((y,i)=>MX(at(leaf(24-i*3,7.600,i%2?'greenL':'green'),0,-y,46-i*4))).join('')+at(leaf(22,7.600),0,-34),20)+d(at(leaf(24,8,'greenL'),0,0),20)+O(0,0,23,'gold',W(1.500))+O(0,0,18.500,'white','')+even(8,a=>at(P(pet(17,5.500),a%90?'greenL':'red',W(.9)),0,0,a))+O(0,0,4,'yel',W(.8));
/* Matthew 5:44 and 45, pray for them which persecute you: the sun rises on the evil and on the good, and the rain falls on both alike */
V.enemies=()=>f('sky','teal','A')+n(N.sun(22),46,.86)+d(at(N.cloud('white','sky'),0,-22,0,.94)+at(N.drop(17,'teal'),0,-20,180)+MX(at(N.drop(14,'teal'),13,-20,180)),36)+n(N.tuft(26),20)+O(0,0,24,'greenL',W(1.500))+O(0,0,19.500,'white','')+even(8,a=>at(P(pet(18,5.500),a%90?'gold':'greenL',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* Acts 11:29, every man according to his ability, determined to send relief unto the brethren: baskets on the road, four ways */
V.relief=()=>f('greenL','mar','E')+d(at(N.road(50,'crust'),0,-18)+at(N.blossom('white','rose',1),0,-76),0)+n(BASKET(),26,.94)+hoop(circ(23),'gold',4.600,'yelL')+O(0,0,18.500,'white')+even(8,a=>at(P(pet(17,5.500),a%90?'red':'greenL',W(.9)),0,0,a))+O(0,0,4,'yel',W(.8));
/* 1 Corinthians 16:2, let every one of you lay by him in store: gifts from every side come into one chest, 2 Chronicles 24:10 */
V.gather=()=>f('mint','red','A')+n(COFFER(),24,1.120)+d(MX([[30,14],[50,12]].map(([y,l])=>at(leaf(l,4.600,'green'),5,-y,64)).join(''))+[[24,9.500],[43,8.200],[59.500,6.800]].map(([y,r])=>at(N.coin('gold',r),0,-y+r)).join('')+at(P(pet(13,5),'red',W(.8)),0,-67),12)+O(0,0,21,'red',W(1.500))+O(0,0,17,'white','')+even(8,a=>at(P(pet(16,5),a%90?'red':'gold',W(.9)),0,0,a))+O(0,0,4,'yel',W(.8));
/* ==== giving and offering ==== no person, no wealth, no burning; two small copper coins are the only coins */
/* a lacquered gift basket (bakul siah) with its high handle, and flowers over the brim */
const BAKUL=()=>S('M-21 -24C-21 -70 21 -70 21 -24','#F3E6CC',7)+S('M-21 -24C-21 -70 21 -70 21 -24','mar',4.600)+S('M-10 -57C-5 -60 5 -60 10 -57','gold',2.200)+MX(at(leaf(15,5,'greenL'),15,-25,40))+MX(at(N.blossom('rose','gold',.72),12,-29))+at(N.blossom('white','rose',.92),0,-35)+P('M-24 -24H24C24 -12 21 -4 17 0H-17C-21 -4 -24 -12 -24 -24Z','red',W(1.500))+R(-26,-27.500,52,5.500,'gold',W(1.100))+S('M-22 -13.500C-10 -10.500 10 -10.500 22 -13.500','gold',2)+[-12,0,12].map(x=>at(even(8,a=>at(P(pet(5,1.900),a%90?'yel':'cream',''),0,0,a)),x,-18.800)).join('')+R(-18.500,-3.500,37,4.500,'gold',W(1));
/* nine grains and the tenth, lifted up out of them */
const TENTH=()=>[-10,0,10].map(x=>[-1,-14,-27].map(y=>at(N.grain(.66,'honey'),x,y)).join('')).join('')+R(-18,-1.500,36,4.500,'earth',W(1))+MX(at(leaf(17,5.200,'greenL'),0,-41,52))+at(N.grain(1.250,'yel'),0,-42);
/* two plain copper coins with one leaf between them */
const MITES=()=>MX(at(leaf(13,4.400,'greenL'),0,-13,64))+at(leaf(16,5),0,-15)+[-9.600,9.600].map(x=>O(x,-9,9.200,'earth',W(1.300))+O(x,-9,7.200,'crust')+at(even(8,a=>at(P(pet(6,2),a%90?'earth':'cream',''),0,0,a)),x,-9)).join('');
/* two leaves that close over one bud, neither seeing the other, under one star: a jasmine bud not yet open */
const HID=()=>at(P(pet(13,5),'greenL',W(1)),0,2)+at(P(pet(31,9.500),'pink',W(1.200))+P(pet(25,3.200),'white','')+at(P(pet(12,4),'greenL',W(.9)),0,1),0,-9)+MX(P('M1.200 0C16 -5 23 -17 20 -30C18 -40 10 -47 1.200 -50C5 -43 8 -36 7.500 -29C7 -23 4 -19 1.200 -16Z','green',W(1.400))+S('M3 -4C12 -10 17 -19 15.500 -30C14.500 -36 11 -41 7 -45','cel',1.600));
/* the doors of a shophouse standing open, light within and bread on the sill: Isaiah 58:7 */
const OPENDOOR=()=>P('M-15 0V-33A15 15 0 0 1 15 -33V0Z','yelL',W(1.500))+S('M-10.500 -3V-33A10.500 10.500 0 0 1 10.500 -33V-3','gold',1.500)+at(N.star(8,'gold'),0,-34)+at(P('M0 0C-8 0 -10 -4 -10 -7C-10 -12 -5 -14 0 -14C5 -14 10 -12 10 -7C10 -4 8 0 0 0Z','crust',W(1.100))+S('M-4 -4.500V-10M0 -3.500V-11M4 -4.500V-10','cream',1.200),0,-3)+MX(P('M16.500 0V-35L31 -41V5Z','teal',W(1.300))+P('M19.500 -21V-32L28 -35.500V-22Z','gold','')+P('M19.500 -4V-17L28 -18V-1.500Z','cel',''))+R(-19,-3,38,5,'earth',W(1));
/* a winnowing tray of the threshing floor, woven, with grain on it */
const NYIRU=()=>P('M-28 -2C-28 -26 -16 -40 0 -40C16 -40 28 -26 28 -2Z','honey',W(1.500))+P('M-23 -6C-22 -24 -13 -35 0 -35C13 -35 22 -24 23 -6Z','cream','')+[-18,-12,-6,0,6,12,18].map(x=>S(`M${x} -7V${r1(-34+Math.pow(Math.abs(x)/20,2)*20)}`,'crust',1.200)).join('')+[-12,-18.500,-25].map((y,i)=>S(`M${-21+i*3} ${y}H${21-i*3}`,'crust',1.200)).join('')+[[-11,-9],[0,-9],[11,-9],[-5.500,-18],[5.500,-18]].map(([x,y])=>at(N.grain(.52,'gold'),x,y)).join('')+R(-30,-5,60,6,'earth',W(1.100));
/* a flask of white stone, open, and the scent going out from it */
const FLASK=()=>MX(S('M3 -47C8 -52 6 -58 11 -61C17 -64 22 -58 18 -54C15 -52 12 -54 13.500 -57','rose',2.400)+S('M4.500 -42C12 -44 14 -50 20 -49C26 -48 27 -41 22 -40','pink',2.400))+S('M0 -46V-62','rose',2.400)+O(0,-65,2.600,'gold',W(.8))+P('M-8 0H8C19 -6 21 -20 12 -28C7 -32 6 -36 6 -41H-6C-6 -36 -7 -32 -12 -28C-21 -20 -19 -6 -8 0Z','cream',W(1.500))+R(-9.500,-45,19,5,'gold',W(1))+R(-11,-2.500,22,4.500,'gold',W(1))+at(rose(.36,'rose','red'),0,-15.500)+MX(at(leaf(8,2.800,'greenL'),7,-15.500,82));
/* spikenard: a head of small pink bells on its stem */
const NARD=()=>S('M0 0V-34','greenL',2.800)+MX(at(leaf(24,6),0,-3,38)+at(leaf(16,4.600,'greenL'),0,-14,46))+[[0,-48],[-9,-43],[9,-43],[-12,-34],[12,-34],[-4.500,-39],[4.500,-39],[0,-31],[-7,-28],[7,-28]].map(([x,y])=>at([0,72,144,216,288].map(a=>at(P(round(5.600,2.300),'rose',W(.6)),0,0,a)).join('')+O(0,0,1.400,'yel'),x,y)).join('');
/* a heart that is planted and alive: its shoot goes up out of it */
const LIVING=()=>S('M0 -20V-54','greenL',3.200)+MX(P('M0 -36C5 -47 15 -51 25 -48C22 -37 13 -31 0 -36Z','green',W(1.200))+S('M4 -38C10 -43 15 -45 20 -46','cel',1.300))+at(P(pet(17,5),'greenL',W(1)),0,-46)+at(heart(1.250,'white')+at(heart(.94,'red'),0,-2.500),0,0);
/* 2 Corinthians 9:7, God loveth a cheerful giver: gift baskets with flowers over the brim, as gifts are carried to a Nyonya house */
V.cheer=()=>f('pink','red','B')+n(BAKUL(),27,.9)+d(at(hibF(.92),0,-44)+at(leaf(22,7),0,-6)+MX(at(leaf(19,6,'greenL'),0,-8,46)),28)+hoop(circ(24),'red',4.600,'gold')+O(0,0,19.500,'white')+even(8,a=>at(P(pet(18,5.500),a%90?'gold':'rose',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* Leviticus 27:30, all the tithe of the land, whether of the seed of the land, or of the fruit of the tree, is the LORD's */
V.tithe=()=>f('greenL','gold','A')+n(TENTH(),25,1.030)+d(N.wheat(),27,1.060)+hoop(circ(24),'gold',4.600,'yelL')+O(0,0,19.500,'white')+even(8,a=>at(P(pet(18,5.500),a%90?'greenL':'gold',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* Mark 12:42 to 44: two mites, and all her living. The field round them stays nearly empty, and the heart in the midst is large */
V.mites=()=>f('sage2','mar','R')+n(MITES(),47,1.150)+d(at(N.blossom('white','rose',.8),0,-56)+at(leaf(16,5,'greenL'),0,-30),0)+hoop(circ(33),'earth',4.200,'crust')+O(0,0,28,'white')+R4(at(heart(.86,'white')+at(heart(.62,'red'),0,-2),0,-3))+O(0,0,4,'gold',W(.9));
/* Matthew 6:3 and 4: let not thy left hand know what thy right hand doeth, and thy Father seeth in secret */
V.secret=()=>f('navy','peri','Q')+n(HID()+at(N.star(8,'yel'),0,-60),22,1.040)+d(at(N.star(6.500,'peri'),0,-40)+at(leaf(24,7,'sage','white'),0,-8)+MX(at(leaf(17,5,'greenL'),0,-6,48)),24)+hoop(circ(23),'peri',4.400,'white')+O(0,0,18.500,'navy',W(1))+N.star(17,'yel')+O(0,0,3.600,'red',W(.8));
/* Leviticus 19:9 and 10: the corners of the field are left standing for the poor; Isaiah 58:7, deal thy bread to the hungry */
V.pity=()=>f('teal','gold','A')+n(OPENDOOR(),28,.92)+d(at(N.wheat(),0,0,0,.86)+MX(at(leaf(20,6,'greenL'),0,-2,44)),46)+hoop(circ(25),'teal',4.600,'cel')+O(0,0,20.500,'white')+even(8,a=>at(P(pet(19,5.500),a%90?'gold':'red',W(.9)),0,0,a))+O(0,0,4,'yel',W(.8));
/* 2 Samuel 24:24: the threshing floor bought at its price, with the tray that winnows the grain and the sheaves of the harvest */
V.cost=()=>f('crust','mar','E')+d(N.sheaf('gold'),31,1.080)+n(NYIRU(),33,.96)+O(0,0,31,'honey',W(1.500))+O(0,0,26.500,'cream','')+[...Array(16)].map((_,i)=>at(S('M0 -8V-25.500','crust',1.200),0,0,i*22.5)).join('')+S(circ(18),'crust',1.200)+even(8,a=>at(P(pet(20,5.500),a%90?'gold':'mar',W(.9)),0,0,a))+O(0,0,4.400,'yel',W(.8));
/* John 12:3: ointment of spikenard, very costly, and the house was filled with the odour of it */
V.perfume=()=>f('mar','rose','Q')+n(FLASK(),25,.98)+d(NARD(),30,.98)+hoop(circ(23),'rose',4.400,'white')+O(0,0,18.500,'white')+even(8,a=>at(P(pet(17,5.500),a%90?'greenL':'rose',W(.9)),0,0,a))+O(0,0,4,'gold',W(.8));
/* Romans 12:1, a living sacrifice; Romans 6:13, yield yourselves unto God, as those that are alive from the dead */
V.yourself=()=>f('mint','mar','Q')+n(LIVING(),26,1.060)+d(at(hibF(.78),0,-42)+at(leaf(20,6.500),0,-6)+MX(at(leaf(16,5,'greenL'),0,-6,46)),30)+hoop(circ(25),'gold',4.600,'yelL')+O(0,0,20,'white')+P('M-4 -18.500H4V-4H18.500V4H4V18.500H-4V4H-18.500V-4H-4Z','gold',W(1.400))+O(0,0,3.800,'red',W(.8));
/* ==== freedom and blessing in Christ ==== no person bound, nothing cruel, and no gold, coin or treasure for riches */
/* a yoke in two halves, fallen apart, and a young branch in flower growing up through the gap */
const HALFYOKE=()=>S('M13 -16V-7A6.500 6.500 0 0 0 26 -7V-16','#F3E6CC',6)+S('M13 -16V-7A6.500 6.500 0 0 0 26 -7V-16','crust',3.400)+P('M3.500 -25L8 -22L5 -19.500L9.500 -14.500C16 -12.500 24 -12.500 33 -15C36 -18 36 -23 33 -26C24 -28 14 -28 3.500 -25Z','earth',W(1.500))+S('M12 -22.500C19 -24 26 -24 31 -22.500','honey',1.600)+O(13,-18,1.900,'gold',W(.7))+O(26,-18,1.900,'gold',W(.7));
const YOKE=()=>MX(at(HALFYOKE(),-6,-20,8));
const FREED=()=>S('M0 0V-46','greenL',3.400)+MX(at(leaf(21,7),0,-27,46)+at(leaf(16,5.500,'greenL'),0,-6,40))+at(hibF(.8),0,-52);
/* an iron band burst open at the top, and morning light in the gap */
const BAND=()=>{const p='M-23 -5C-33 -22 -27 -40 -13 -46M23 -5C33 -22 27 -40 13 -46M-23 -5C-15 4 15 4 23 -5';return S(p,'#F3E6CC',11)+S(p,'iron',8)+S(p,'silver',2)+MX(P('M9 -51L20 -47L14 -39L11 -43L7 -41Z','iron',W(1)))+at(sunUp(),0,-13)};
const sunUp=()=>[-72,-48,-24,0,24,48,72].map((a,i)=>at(P(pet(i%2?19:25,3),i%2?'gold':'yel',W(.8)),0,-4,a)).join('')+P('M-10 0A10 10 0 0 1 10 0Z','yelL',W(1.100));
/* young rice, with the dew of the morning on every blade */
const DEW=()=>MX([[62,24,.5],[38,33,.62],[17,40,.7]].map(([a,L,k],i)=>at(leaf(L,5.200,i%2?'green':'greenL')+at(N.drop(22,'sky'),0,-L-1,0,k),0,0,a)).join(''))+at(leaf(45,5.600)+at(N.drop(22,'sky'),0,-46,0,.84),0,0)+P('M-8 1C-8 -7 8 -7 8 1Z','honey',W(1));
/* a plain wooden bowl, emptied and laid down */
const EMPTIED=()=>P('M-27 -27C-27 -8 -16 0 0 0C16 0 27 -8 27 -27Z','earth',W(1.500))+P('M-27 -27A27 7.500 0 0 1 27 -27A27 7.500 0 0 1 -27 -27Z','mar',W(1.300))+P('M-20 -26A20 4.500 0 0 1 20 -26A20 4.500 0 0 1 -20 -26Z','marD','')+S('M-20 -13C-10 -7 10 -7 20 -13','honey',1.500);
/* a pot of rice, full above the brim, with a pandan knot */
const RICEPOT=()=>P('M-22 -30C-20 -46 -10 -52 0 -52C10 -52 20 -46 22 -30Z','cream',W(1))+[[-12,-36],[-4,-36],[4,-36],[12,-36],[-8,-42],[0,-42],[8,-42],[-3.500,-47.500],[3.500,-47.500]].map(([x,y])=>at(P(pet(7,2.200),'white',''),x,y+3,x*2)).join('')+P('M-26 -30H26C31 -12 20 0 0 0C-20 0 -31 -12 -26 -30Z','teal',W(1.500))+R(-29,-33,58,5.500,'gold',W(1))+S('M-26.500 -17C-14 -11 14 -11 26.500 -17','cel',2.200)+at(P(FB(9,4.800,5),'cream',W(.8))+O(0,0,2.200,'red'),0,-14)+MX(at(leaf(15,4.500,'greenL'),1,-52,42));
/* Galatians 5:1: the yoke of bondage is broken, and what was bent down stands and flowers */
V.free=()=>f('yel','green','A')+n(FREED(),25,1.020)+d(YOKE(),34,1.060)+hoop(circ(24),'greenL',4.400,'white')+O(0,0,19,'white')+even(8,a=>at(P(pet(17.500,5.500),a%90?'yel':'green',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* Psalm 107:14: he brought them out of darkness, and brake their bands in sunder */
V.bonds=()=>f('iron','yel','A')+n(BAND(),29,1.050)+d(at(N.blossom('white','rose',1),0,-46)+at(leaf(24,7),0,-9)+MX(at(leaf(17,5,'greenL'),0,-9,44)),30)+hoop(circ(23),'gold',4.600,'yelL')+O(0,0,18.500,'white')+even(8,a=>at(P(pet(17,5.500),a%90?'yel':'mar',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* Ephesians 1:3: all spiritual blessings in heavenly places; Hosea 14:5, I will be as the dew */
V.spiritual=()=>f('peri','gold','Q')+n(DEW(),27,1.020)+d(at(N.blossom('white','gold',1.150),0,-30)+at(N.star(8,'yel'),0,-52),30)+hoop(circ(25),'sky',4.600,'white')+O(0,0,20,'white')+even(8,a=>at(P(pet(18,5.500),a%90?'sky':'gold',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* 2 Corinthians 8:9: he became poor, that ye through his poverty might be rich */
V.rich=()=>f('red','greenL','E')+n(EMPTIED(),34,1.050)+d(at(mangOpen(),0,-50,0,1)+at(leaf(24,8),0,-14)+MX(at(leaf(22,7,'greenL'),0,-22,58)),30)+hoop(circ(31),'greenL',4.600,'white')+O(0,0,26,'white')+P('M-4.500 -22H4.500V-4.500H22V4.500H4.500V22H-4.500V4.500H-22V-4.500H-4.500Z','gold',W(1.400))+R4(at(leaf(16,5,'green'),0,0,45,.9))+O(0,0,4.200,'red',W(.8));
/* Philippians 4:19: my God shall supply all your need; 1 Timothy 6:8, food and raiment */
V.supplied=()=>f('cel','teal','A')+n(RICEPOT(),29,1)+d(at(N.towel?N.towel():'',0,-20,0,.8),40)+hoop(circ(25),'teal',4.600,'cel')+O(0,0,20,'white')+even(8,a=>at(P(pet(18,5.500),a%90?'greenL':'teal',W(.9)),0,0,a))+O(0,0,4,'yel',W(.8));
/* ==== growing as a disciple ==== nothing that is a weapon, and no one placed over another */
/* a Nyonya earring (kerabu) with its drop: Proverbs 25:12, as an earring of gold, so is a wise reprover upon an obedient ear */
const KERABU=()=>S('M0 -13V-3','#F3E6CC',6)+S('M0 -13V-3','gold',3.200)+even(8,a=>at(O(0,-11.500,4,a%90?'yel':'pink',W(.9)),0,-24,a))+O(0,-24,8.600,'gold',W(1.300))+O(0,-24,4.600,'red',W(.9))+S('M0 -37V-41','gold',3)+P('M0 -40C12 -44 19 -52 17 -61C15 -69 7 -72 0 -72C-7 -72 -15 -69 -17 -61C-19 -52 -12 -44 0 -40Z','gold',W(1.400))+P('M0 -45C8 -48 12 -54 11 -60C10 -65 5 -67 0 -67C-5 -67 -10 -65 -11 -60C-12 -54 -8 -48 0 -45Z','yelL','')+at(P(FB(9,4.600,5),'red',W(.8))+O(0,0,2.400,'yel'),0,-58)+MX(O(18,-49,2.600,'white',W(.8)));
/* two hoes (cangkul) set edge to edge, and a shoot coming up between them: Proverbs 27:17 */
const HOES=()=>MX(S('M22 1V-55','#F3E6CC',7.400)+S('M22 1V-55','earth',4.800)+P('M22 -56L4 -53.500C2.500 -48 2.500 -41 4 -35.500L22 -39Z','iron',W(1.500))+S('M5 -52C4 -47 4 -42 5 -37','silver',2.400)+R(18.500,-58.500,7,21,'honey',W(1)))+at(N.star(8,'yel'),0,-44.500)+at(N.sprout(),0,4,0,.8);
/* a scroll laid open, with its lines: the account that each one gives */
const ACCOUNT=()=>P('M-17 -44H17V-6H-17Z','cream',W(1.400))+[-36,-30,-24,-18,-12].map((y,i)=>S(`M${-12} ${y}H${i===4?3:12}`,i%2?'crust':'mar',1.700)).join('')+[-47,-3].map(y=>R(-21,y-3.500,42,7,'honey',W(1.200))+MX(O(23,y,3.600,'gold',W(1)))).join('');
/* an ear of rice bowed low with its grain */
const BOWED=()=>S('M0 0C-1 -20 2 -36 14 -42C23 -46 31 -40 31 -28','green',2.800)+[[11,-41,52],[17,-44,76],[23,-43.500,104],[28,-39,130],[31,-33,156],[31.500,-26,180]].map(([x,y,a])=>at(N.grain(.62,'gold'),x,y,a-8)+at(N.grain(.52,'yel'),x-2.500,y+3,a+24)).join('')+at(leaf(24,5.500),0,-3,-26)+at(leaf(17,4.500,'greenL'),0,-8,30);
/* Proverbs 9:9: give instruction to a wise man, and he will be yet wiser */
V.teach=()=>f('greenL','red','Q')+n(KERABU(),22,.88)+d(at(heart(.98,'white')+at(heart(.72,'red'),0,-2.500),0,-20)+MX(at(leaf(16,5,'greenL'),0,-8,66)),26)+hoop(circ(24),'gold',4.600,'yelL')+O(0,0,19,'white')+even(8,a=>at(P(pet(17.500,5.500),a%90?'red':'gold',W(.9)),0,0,a))+O(0,0,4,'green',W(.8));
/* Proverbs 27:17, iron sharpeneth iron; James 5:16, pray one for another */
V.account=()=>f('honey','iron','A')+n(HOES(),27,.97)+d(N.wheat(),30,.98)+hoop(circ(22),'iron',4.400,'silver')+O(0,0,17.500,'white')+even(8,a=>at(P(pet(16,5),a%90?'greenL':'gold',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* Romans 14:11 and 12: every knee shall bow, and every one of us shall give account of himself to God */
V.answer=()=>f('navy','gold','E')+n(ACCOUNT(),31,.98)+d(MX(at(BOWED(),1,0,2,.92)),33)+hoop(circ(26),'gold',4.600,'yelL')+O(0,0,21,'navy',W(1))+even(16,a=>at(P(pet(a%45?14:19.500,3.200),a%45?'gold':'yel',W(.7)),0,0,a))+O(0,0,6,'yelL',W(.9));
/* ==== the ten commandments ==== every one has the two tables of stone in the middle, with ten lines cut in them: the lines up to this
   commandment are gold. What is forbidden lies broken or behind a bar; no person, no blood, and no image of any faith. */
(()=>{
/* Exodus 31:18, two tables of testimony, tables of stone: five lines on each */
const TABLES=n=>{const one=(x,k)=>P(`M${x} 19V-9C${x} -20 ${x+20} -20 ${x+20} -9V19Z`,'silver',W(1.300))+S(`M${x+2.400} 16.600V-9C${x+2.400} -17 ${x+17.600} -17 ${x+17.600} -9V16.600Z`,'white',1)+[0,1,2,3,4].map(i=>S(`M${x+5} ${-8+i*5.500}H${x+15}`,k+i<n?'#8A5A12':'iron',k+i<n?4.200:1.500)+(k+i<n?S(`M${x+5} ${-8+i*5.500}H${x+15}`,'yel',2.600):'')).join('');return hoop(circ(33),'gold',4.600,'yelL')+O(0,0,28.500,n<5?'navy':'marD',W(1))+one(-21,0)+one(1,5)};
/* the bar laid across what is forbidden: Exodus 20 says "Thou shalt not" */
const BAR=(y,w=27)=>P(`M${-w} ${y-4}H${w}L${w+4} ${y}L${w} ${y+4}H${-w}L${-w-4} ${y}Z`,'red',W(1.500))+S(`M${-w+2} ${y}H${w-2}`,'gold',1.600)+MX(O(w-3,y,2.500,'yel',W(.8)));
/* an empty stand, with nothing on it, under one light: Exodus 20:3 */
const STAND=()=>R(-20,-8,40,8,'silver',W(1.300))+R(-14,-14,28,6,'cream',W(1.200))+P('M-9 -14V-29H9V-14Z','silver',W(1.300))+S('M-4 -16V-27M0 -16V-27M4 -16V-27','iron',1.100)+R(-15,-35,30,6,'silver',W(1.300));
const ONE=()=>even(12,a=>at(P(pet(a%90?11:14,2.600),a%90?'gold':'yel',W(.7)),0,0,a))+O(0,0,5.400,'yelL',W(.9));
/* a pillar thrown down and broken in two: Exodus 23:24, quite break down their images */
const FALLEN=()=>at(P('M-6 0L-7 -14L-2 -18L2 -13L7 -17V0Z','silver',W(1.300))+S('M-3 -2V-12M3 -2V-12','iron',1.200)+R(-12,-1,24,6,'cream',W(1.200)),0,-6)+at(P('M-7 0L-2 4L2 -1L7 3V26H-7Z','silver',W(1.300))+S('M-3 6V24M3 6V24','iron',1.200)+R(-11,25,22,6,'cream',W(1.200)),-13,-37,-62)+MX('')+P('M16 -24L22 -27L25 -21L19 -18Z','silver',W(1))+P('M22 -12L26 -15L29 -10L25 -7Z','silver',W(1));
/* a plate of pure gold for the holy name, nothing written on it here: Exodus 28:36 */
const PLATE=()=>[-64,-48,-32,-16,0,16,32,48,64].map((a,i)=>at(P(pet(i%2?17:22,2.900),i%2?'gold':'yel',W(.7)),0,-20,a)).join('')+P('M-24 -28C-12 -34 12 -34 24 -28V-8C12 -13 -12 -13 -24 -8Z','gold',W(1.500))+S('M-20 -25C-10 -29.500 10 -29.500 20 -25V-13C10 -17 -10 -17 -20 -13Z','yelL',1.500)+MX(O(-18.500,-17,2.200,'navy'));
/* a door kept shut with a bar: Psalm 141:3, keep the door of my lips */
const DOOR=()=>P('M-16 0V-21C-16 -39 16 -39 16 -21V0Z','gold',W(1.400))+P('M-11.500 -1V-20C-11.500 -32 -1 -34 -1 -34V-1Z','greenL','')+P('M11.500 -1V-20C11.500 -32 1 -34 1 -34V-1Z','greenL','')+MX(S('M4 -4V-9H8.500V-4ZM4 -20V-27L8.500 -23V-20Z','yelL',1.100))+BAR(-14.500,14)+R(-19,-1,38,5,'silver',W(1.100));
/* six days with their work, and the seventh set in light over a hoe laid down: Exodus 20:9 and 10 */
const WEEK=()=>[-92,-64,-36,36,64,92].map(a=>at(O(0,-29,5,'earth',W(1.100))+O(0,-29,2,'honey'),0,-18,a)).join('')+at(ONE(),0,-46,0,1.120)+S('M-24 -7H22','#F3E6CC',7)+S('M-24 -7H22','earth',4.600)+P('M15 -9L13 -23C18 -25 24 -25 29 -22L25 -9Z','iron',W(1.400))+S('M17 -20C20 -21 24 -21 26 -19.500','silver',1.800)+O(-24,-7,3,'gold',W(1));
/* two cups of tea carried on a tray, as Peranakan children serve their father and mother: Exodus 20:12 */
const CUP=()=>P('M-10 -14H10C10 -5 6 0 0 0C-6 0 -10 -5 -10 -14Z','white',W(1.300))+S('M-9 -9C-4 -7 4 -7 9 -9','rose',2)+P('M-10 -14C-10 -17 10 -17 10 -14C10 -11 -10 -11 -10 -14Z','honey',W(1.100))+R(-5,0,10,3,'gold',W(.9));
const TRAY=()=>MX(at(CUP(),14,-14))+P('M-31 -11H31L25 -2H-25Z','red',W(1.500))+S('M-26 -7.500H26','gold',1.800)+R(-13,-2,26,5,'gold',W(1.100))+at(heart(.46,'rose'),0,-36)+MX(at(leaf(12,4),2,-29,60));
/* a sword behind the bar, and a shoot of life: Exodus 20:13 */
const BARRED=()=>P('M-6 -12V-42L0 -54L6 -42V-12Z','silver',W(1.400))+S('M0 -14V-46','iron',1.600)+P('M-15 -13C-7 -9 7 -9 15 -13L14 -7C7 -4 -7 -4 -14 -7Z','iron',W(1.200))+R(-3,-6,6,8,'earth',W(1))+BAR(-29,21);
/* a wedding ring broken in two: Matthew 19:6, let not man put asunder */
const RING=()=>MX(S('M5 -48C17 -46 24 -37 24 -26C24 -15 17 -7 7 -4','#3a1c1a',9.500)+S('M5 -48C17 -46 24 -37 24 -26C24 -15 17 -7 7 -4','gold',7.500)+S('M8 -46.500C17 -44 22 -36 22 -26','yelL',1.800))+P('M-5 -52L1 -47L-3 -43L2 -39','none','stroke="#3a1c1a" stroke-width="1.200"')+BAR(-26,25);
/* a lock forced open: Exodus 20:15 */
const LOCK=()=>S('M-9 -26V-38C-9 -51 11 -51 13 -40','#3a1c1a',7.500)+S('M-9 -26V-38C-9 -51 11 -51 13 -40','iron',5.400)+P('M-16 -29H16V-2H-16Z','gold',W(1.500))+S('M-12 -25H12V-6H-12Z','yelL',1.200)+O(0,-19,3.600,'marD')+P('M-2 -18H2L3.400 -9H-3.400Z','marD','')+BAR(-15,24);
/* a written witness torn through: Proverbs 25:18; Exodus 20:16 */
const WITNESS=()=>MX(P('M2 -46L5 -40L1 -34L6 -27L2 -20L6 -13L2 -6H22V-46Z','cream',W(1.300))+S('M10 -39H18M11 -32H18M11 -20H18M10 -13H18','mar',1.700)+R(0,-52,25,7,'honey',W(1.200))+R(2,-7,23,7,'honey',W(1.200)))+BAR(-26,26);
const ARROW=()=>at(S('M0 0V-19','earth',3)+P('M-5 -17L0 -28L5 -17Z','iron',W(1))+S('M-2.500 0L0 -5L2.500 0','earth',2),-6,-6,-26)+at(S('M0 0V-16','earth',3)+MX(P('M0 0L6 5V12L0 7Z','rose',W(.9))),7,-22,154);
/* the neighbour's house, whole and safe behind its fence: Exodus 20:17 */
const HOUSE=()=>P('M-19 -5V-32H19V-5Z','cream',W(1.400))+P('M-25 -31L-17 -46H17L25 -31Z','red',W(1.500))+S('M-17 -35H17M-15 -40H15','honey',1.300)+R(-5,-26,10,21,'greenL',W(1.200))+S('M0 -25V-6','gold',1.200)+MX(R(9,-26,7,10,'sky',W(1)))+BAR(-10,28);
const TEN=(k,g,l,fr,side,y,ks,dia,yd,kd)=>V[k]=()=>f(g,l,fr)+n(side(),y,ks)+d(dia(),yd,kd)+TABLES(TENS.indexOf(k)+1),TENS=['nogods','noidol','holyname','keepday','parents','nokill','noadult','nosteal','nolie','nocovet'],SP=()=>MX(at(leaf(22,7),0,0,38)+at(leaf(17,5,'greenL'),0,-4,72))+at(N.sprout(),0,0,0,.72),JAS=()=>MX(at(leaf(19,6),0,-2,46))+at(mel(.62),0,-20);
TEN('nogods','navy','gold','B',()=>STAND()+at(ONE(),0,-47,0,.9),35,.94,()=>MX(at(leaf(15,5,'greenL'),0,0,62))+O(0,0,3,'gold',W(.8)),46,1.1);
TEN('noidol','navy','silver','A',FALLEN,37,1.14,JAS,42,.95);
TEN('holyname','navy','gold','E',PLATE,37,1,DOOR,45,.88);
TEN('keepday','navy','gold','Q',WEEK,37,.94,()=>MX(at(leaf(17,5.500),0,-4,52))+at(mel(.6),0,-20),42,.95);
TEN('parents','mar','gold','B',TRAY,39,.95,()=>at(hibF(.7),0,-20)+MX(at(leaf(17,5.500),0,-4,58)),36,1);
TEN('nokill','mar','iron','A',BARRED,39,.88,SP,38,1);
TEN('noadult','mar','gold','Q',RING,36,.86,JAS,38,1);
TEN('nosteal','mar','gold','E',LOCK,37,.94,JAS,40,.95);
TEN('nolie','mar','honey','A',WITNESS,36,.9,ARROW,42,1);
TEN('nocovet','mar','gold','B',HOUSE,37,.92,()=>at(N.sprout(),0,-2,0,.8),40,1);
})();
/* ==== miracles and parables ==== signs from the words themselves, as patterns: no scene, no figure, no face, and no coin or treasure */
(()=>{
const EYE=(a='red',b='gold',k=1)=>O(0,0,21*k,'white')+star(a,b,k),pl=(L,w,q,o)=>P(pet(L,w),q,W(o||.9)),beads=(m,r,s,q,o=0)=>[...Array(m)].map((_,i)=>at(O(0,-r,s,typeof q==='function'?q(i):q,`stroke="#8a7a62" stroke-width=".700"`),0,0,o+i*360/m)).join('');
const SP=()=>MX(at(leaf(22,7),0,0,38)+at(leaf(17,5,'greenL'),0,-4,72))+at(N.sprout(),0,0,0,.72);
/* Exodus 14:21 and 14:22: the dry road runs through the midst of the sea and on into the next tile; the waters are a wall on both sides */
V.seadry=()=>box(100,'teal')+dg([[0,-30,1.420,'teal'],[0,-26,.900,'sky']].map(([x,y,k,q])=>at(N.wave(q),x,y,0,k)).join('')+at(P(pet(24,6),'white',`stroke="${C.sage}" stroke-width="1"`),0,-21))
 +R4(P('M-20 -14V-100H20V-14Z','honey','')+[-34,-50,-66,-82,-98].map((y,i)=>S(`M${i%2?-12:-3} ${y}C${i%2?-8:1} ${y-3} ${i%2?-3:7} ${y-3} ${i%2?2:12} ${y}`,'crust',1.700)).join('')+MX(P('M17 -14V-100H30C24 -95 24 -88 30 -84C37 -79 35 -71 28 -68C22 -65 23 -58 29 -55C36 -51 35 -43 28 -40C22 -37 24 -29 17 -14Z','sky',W(1.400))+P('M17 -14V-100H24C19 -94 19 -88 24 -83C29 -78 28 -72 22 -68C17 -64 18 -58 23 -54C28 -50 28 -44 22 -40C18 -36 20 -28 17 -14Z','white','')))
 +quarter('greenL',.900)+hoop(circ(27),'gold',5,'yelL')+EYE('red','gold',1.060);
/* Exodus 16:14 and 16:15: when the dew was gone up, a small round thing on the ground, bread from heaven */
V.manna=()=>f('sky','gold','A','#EAF6F8')+n(at(N.cloud('white','peri'),0,-22,0,1)+[[-15,-17],[0,-19],[15,-17],[-22,-8],[-8,-9],[8,-9],[22,-8],[-14,0],[0,-1],[14,0]].map(([x,y],i)=>O(x,y,3.300,i%3?'white':'cream','stroke="#A9834A" stroke-width="1.100"')).join(''),36)
 +d(MX(at(leaf(24,7.500),0,0,34)+at(leaf(20,6,'greenL'),0,-2,68)+at(N.drop(8,'sky'),12,-13))+at(leaf(26,8,'greenL'),0,0)+at(N.drop(9,'sky'),0,-13),36,1)
 +O(0,0,31,'crust',W(1.500))+S(circ(28),'honey',2)+O(0,0,24.500,'earth','')+[[0,0],...[...Array(6)].map((_,i)=>[9.500*Math.sin(i*Math.PI/3),-9.500*Math.cos(i*Math.PI/3)]),...[...Array(12)].map((_,i)=>[18.500*Math.sin(i*Math.PI/6+.26),-18.500*Math.cos(i*Math.PI/6+.26)])].map(([x,y])=>O(x.toFixed(1),y.toFixed(1),4.700,'white','stroke="#A9834A" stroke-width="1"')+O((x-1.300).toFixed(1),(y-1.400).toFixed(1),1.200,'cream','')).join('');
/* 1 Kings 17:16: the barrel of meal wasted not, neither did the cruse of oil fail */
const CRUSE=()=>S('M8 -40C20 -42 20 -26 11 -24','#F3E6CC',5.600)+S('M8 -40C20 -42 20 -26 11 -24','crust',3.600)+P('M-7 0H7C17 -6 18 -20 9 -28C6 -32 6 -36 7 -42H-7C-6 -36 -6 -32 -9 -28C-18 -20 -17 -6 -7 0Z','crust',W(1.500))+R(-9,-45,18,4.500,'earth',W(1))+S('M-12.500 -19C-5 -16 5 -16 12.500 -19M-12 -12C-5 -9 5 -9 12 -12','cream',1.500)+at(N.drop(17,'yel'),0,-47);
const BARREL=()=>P('M-13 0H13C20 -8 21 -24 17 -34H-17C-21 -24 -20 -8 -13 0Z','teal',W(1.500))+S('M-18 -11C-7 -8 7 -8 18 -11M-19 -24C-8 -21 8 -21 19 -24','gold',1.800)+P('M-17 -35C-10 -45 10 -45 17 -35Z','white',W(1.200))+S('M-9 -38C-4 -41 4 -41 9 -38','sage',1)+R(-20,-37,40,4.500,'gold',W(1.100))+at(N.wheat(),0,-35,0,.420);
V.oilstay=()=>f('honey','teal','B')+n(MX(at(leaf(17,5.500),9,-4,64))+CRUSE(),27,.980)+d(BARREL(),39,.900)+hoop(circ(23.500),'crust',4.600,'yelL')+O(0,0,19,'cream',W(1))+even(8,a=>at(P(pet(17.500,5),a%90?'gold':'crust',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* John 2:7 to 2:9: the waterpots filled to the brim, drawn as old tempayan, and the water that was made wine */
const TEMP=()=>P('M-11 0H11C16 -6 25 -16 24 -28C23 -36 17 -40 13 -43H-13C-17 -40 -23 -36 -24 -28C-25 -16 -16 -6 -11 0Z','crust',W(1.500))+P('M-23.500 -27H23.500C23 -22 21 -18 19 -14.500H-19C-21 -18 -23 -22 -23.500 -27Z','earth','')+S('M-23 -27H23M-19 -14.500H19','gold',1.500)+[-15,-5,5,15].map(x=>at(P(pet(8,3),'honey',''),x,-17)).join('')+R(-16,-47,32,5,'earth',W(1.100))+P('M-13 -47C-8 -52 8 -52 13 -47Z','sky',W(1))+MX(P('M20 -36C26 -37 27 -31 23 -29','none','stroke="#3a1c1a" stroke-width="1.300"'));
V.cana=()=>f('grape','gold','A')+n(TEMP(),32,.960)+d(at(leaf(22,8),0,-2)+MX(at(leaf(20,7,'greenL'),0,-2,56))+at(bunch(),0,-6,0,.740),35,1)+O(0,0,29,'white',W(1.500))+even(16,a=>at(P(pet(27,4.200,.6),a%45?'grape':'sky',W(.8)),0,0,a))+O(0,0,11,'red',W(1.100))+O(0,0,7.500,'#5E1530','')+O(0,0,2.600,'yel','');
/* Matthew 14:19 and 14:20: five loaves in the middle, the fishes, and twelve baskets of fragments taken up */
const FULL=(k=1)=>at(MX(O(5,-20,5,'crust',W(1))+O(12,-18.500,4,'honey',W(1)))+O(0,-23,5,'honey',W(1))+P('M-15 -17H15L10 0H-10Z','honey',W(1.300))+S('M-13 -11.500H13M-12 -6H12M-6 -16L-4 -1M0 -16V-1M6 -16L4 -1','earth',1.200)+R(-17,-19,34,4,'crust',W(1)),0,0,0,k);
V.loaves=()=>f('greenL','gold','A','#EEF6E4')+n(MX(at(FULL(),26,2))+at(FULL(1.060),0,-8),52)+d(at(N.fish('sky'),0,-2,0,.720)+MX(at(leaf(17,5),0,0,58)),46)+O(0,0,41,'white',`stroke="${C.sage}" stroke-width="1.500"`)+S(circ(37.500),'greenL',2)+dg(at(at(N.loaf(),0,20),0,-25,0,.560))+at(at(N.loaf(),0,20),0,0,0,.560)+R4(at(leaf(12,4,'greenL'),0,-19));
/* Mark 4:39: the wind and the waves without, and within a great calm */
const SAIL=()=>P('M-19 -10H19C17 -3 11 0 0 0C-11 0 -17 -3 -19 -10Z','earth',W(1.300))+S('M-15 -6H15','gold',1.500)+S('M0 -10V-34','earth',2.400)+MX(P('M1.500 -33C10 -28 13 -20 13 -13H1.500Z','cream',W(1.100))+S('M4 -25C8 -21 9 -18 9.500 -14','red',1.300));
V.calm=()=>f('navy','teal','A','#1F5F74')+R4(at(N.wave('teal'),0,-50,0,.980))+dg(at(N.wave('sky'),0,-58,0,.900)+at(N.wave('teal'),0,-55,0,.600))+O(0,0,54,'#F3E6CC','')+O(0,0,51.500,'gold',W(1))+O(0,0,47.500,'#BFE6EC','')+[42,34.500].map(r=>S(circ(r),'white',1.500)).join('')+n(SAIL(),13,.920)+even(8,a=>at(P(pet(a%90?21:12,3.600),a%90?'yel':'white',W(.8)),0,0,a))+O(0,0,4.500,'gold',W(.9));
/* John 9:7: he went to the pool of Siloam, and washed, and came seeing: the steps go down to the water, and out of the dark comes the day */
V.sight=()=>f('navy','gold','A','navy')+even(32,a=>at(P(pet(a%22.5?68:a%45?80:a%90?92:88,a%22.5?3:5.200,.660),a%22.5?'gold':'yel',W(.7)),0,0,a))+dg(at(N.star(7,'yelL'),0,-101))
 +['honey','cream','crust','cream'].map((q,i)=>P(sq(43-i*5.500),q,W(1.200))).join('')+P(sq(22),'teal',W(1.300))+[17.500,12.500].map(r=>S(`M${-r} ${-r}H${r}V${r}H${-r}Z`,'sky',1.600)).join('')+even(8,a=>at(P(pet(a%90?21:15,4.600),a%90?'white':'yelL',W(.8)),0,0,a))+O(0,0,4.400,'yel',W(.9));
/* John 11:43 and 11:44: the cave with the stone taken away and the light within, and the graveclothes loosed */
const CAVE=()=>P('M-34 0C-38 -16 -32 -30 -22 -40C-14 -48 -8 -52 0 -52C8 -52 14 -48 22 -40C32 -30 38 -16 34 0Z','crust',W(1.500))+S('M-29 -8C-31 -20 -26 -30 -18 -37M29 -8C31 -20 26 -30 18 -37','honey',2)+P('M-17 0V-19A17 19 0 0 1 17 -19V0Z','yel',W(1.500))+two([56,28,0],a=>at(P(pet(27,4,.7),a%56?'yelL':'white',''),0,-4,a))+P('M-9 0C-9 -6 9 -6 9 0Z','white','');
const LINEN=()=>MX(S('M0 -2C12 -8 18 -18 10 -26C4 -32 -2 -26 2 -21','#8a7a62',7.400)+S('M0 -2C12 -8 18 -18 10 -26C4 -32 -2 -26 2 -21','white',5.600)+S('M3 -4C12 -10 15 -18 9 -24','sage2',1.100))+at(mel(.760),0,-42)+MX(at(leaf(14,4.500,'greenL'),0,-34,58));
V.lazarus=()=>f('sage','earth','B')+n(CAVE(),25,.960)+d(LINEN(),38,1)+hoop(circ(22.500),'gold',4.600,'yelL')+O(0,0,18,'white')+even(8,a=>at(P(pet(17,5),a%90?'greenL':'yel',W(.9)),0,0,a))+O(0,0,4,'red',W(.8));
/* Matthew 13:23: the seed in the good ground, that brings forth fruit */
V.sower=()=>f('honey','earth','R','#D9AE78')+[74,63,52,41].map((r,i)=>S(circ(r),i%2?'crust':'earth',7)+S(circ(r-2.500),'honey',1.200)).join('')+d([[0,-2],[-8,-10],[8,-10],[0,-19],[-11,-26],[11,-26],[0,-34]].map(([x,y],i)=>at(N.grain(.620,i%2?'yel':'gold'),x,y,i*37%60-30)).join(''),40)+n(MX(at(N.wheat(),11,2,20,.780))+at(N.wheat(),0,0,0,1.020),32)
 +O(0,0,30,'crust',W(1.500))+S(circ(27),'honey',1.800)+O(0,0,24,'cream',W(1))+[...Array(8)].map((_,i)=>at(at(N.grain(.700,i%2?'gold':'yel'),0,-10),0,0,i*45)).join('')+even(4,a=>at(N.grain(.460,'crust'),0,-1,a));
/* Luke 10:34: the door of the inn, open by night; oil and wine, and linen to bind up the wounds */
const INN=()=>P('M-26 0V-31H26V0Z','cream',W(1.400))+P('M-31 -30L-19 -47H19L31 -30Z','red',W(1.500))+S('M-22 -34.500H22M-18.500 -41H18.500','honey',1.400)+P('M-9 0V-17A9 9 0 0 1 9 -17V0Z','yel',W(1.300))+P('M-4 0V-13C-4 -18 4 -18 4 -13V0Z','yelL','')+MX(P('M9 0V-24L16 -28V4Z','greenL',W(1.100))+R(18.500,-22,5.500,8,'sky',W(.9)));
const ROLL=()=>P('M-9 0H9V-22H-9Z','white',W(1.300))+O(0,-23,10,'white',W(1.200))+S('M0 -28A5 5 0 1 1 -4.500 -20.500','sage',1.500)+S('M-8 -9H8M-8 -5.500H8','rose',1.600);
V.samaritan=()=>f('peri','mar','A','#F8E2D4')+n(INN(),32,.940)+d(MX(at(leaf(22,7,'greenL'),0,0,58))+at(ROLL(),0,-2,0,.860),46,1)+hoop(circ(25),'red',4.600,'gold')+O(0,0,20.500,'white')+R4(at(heart(.500,'red'),0,-3))+dg(P(pet(18,4),'greenL',W(.8)))+O(0,0,3.400,'yel',W(.8));
/* Luke 15:4 to 15:6: ninety and nine white beads round the edge, and the one that was lost, in the middle, found */
V.lostsheep=()=>f('greenL','white','R','#DCEBC9')+n(MX(at(crook(),1,10,0,.640))+at(leaf(19,6,'green'),0,0),43,1)+d(N.thorn()+at(N.blossom('white','rose',.620),0,-46)+MX(at(leaf(15,5,'greenL'),0,-2,54)),44,.780)
 +S(circ(36.500),'green',12)+[0,1,2].map(r=>beads(33,32.800+r*3.900,1.720,'white',r*3.636)).join('')+O(0,0,29.500,'white',W(1.200))+even(8,a=>at(P(pet(27,7),a%90?'greenL':'rose',W(.9)),0,0,a))+O(0,0,10.500,'red',W(1.200))+O(0,0,7,'yel',W(1))+O(-2,-2.200,2,'white','');
/* Luke 15:20 to 15:22: the door of his father's house stands open, the road leads home, and the ring is ready */
const HOME=()=>P('M-28 0V-34H28V0Z','cream',W(1.400))+P('M-34 -33C-24 -36 -16 -46 -12 -52H12C16 -46 24 -36 34 -33Z','teal',W(1.500))+S('M-22 -38H22M-15 -45H15','mint',1.400)+P('M-13 0V-29H13V0Z','yel',W(1.300))+two([48,24,0],a=>at(P(pet(25,3.400,.7),'yelL',''),0,-2,a))+MX(P('M13 0V-29L22 -33V4Z','red',W(1.200))+S('M15.500 -4V-26L19.500 -28V-1','gold',1.100));
V.prodigal=()=>f('rose','teal','B')+n(at(P('M-7 24L-11 0H11L7 24Z','honey',W(1.200)),0,0)+HOME(),33,.920)+d(MX(at(leaf(20,6.500),3,0,40))+at(S(circ(12),'#F3E6CC',9)+S(circ(12),'gold',6.400)+S(circ(12),'yelL',1.600),0,-13)+P('M-9 -26L-11 -34L-6 -40H6L11 -34L9 -26Z','red',W(1.300))+S('M-10 -34H10M-4 -34L0 -27L4 -34','#F7D9DC',1.100),45,.920)+hoop(circ(24),'gold',4.600,'yelL')+O(0,0,19.500,'white')+R4(at(heart(.480,'red'),0,-3))+O(0,0,3,'yel',W(.7));
/* Matthew 13:31 and 13:32: the least of all seeds, in the middle, and it becomes a tree, so that the birds lodge in the branches */
const cross4=(k,q='yel')=>[45,135,225,315].map(a=>at(P(round(8.500*k,6.200*k),q,'stroke="#8A5A12" stroke-width=".900"'),0,0,a)).join('')+O(0,0,2*k,'crust','');
const MTREE=()=>P('M-5 0C-3 -10 -4 -18 -9 -26H9C4 -18 3 -10 5 0Z','earth',W(1.200))+two([106,80,54,27,0],a=>at(leaf(a%54?25:29,8.500,a%54?'greenL':'green'),0,-30,a))+[[0,-40],[-17,-36],[17,-36],[0,-58]].map(([x,y])=>at(cross4(1),x,y)).join('');
V.mustard=()=>f('sky','greenL','A','#E4F4EE')+n(MTREE(),24,1.040)+d(at(N.dove(),0,-4,0,.780)+MX(at(leaf(16,5,'greenL'),0,-2,66)),42)+O(0,0,23,'honey',W(1.500))+S(circ(19.500),'crust',1.600)+even(8,a=>at(P(pet(16.500,4.400),a%90?'cream':'white',W(.8)),0,0,a))+O(0,0,2.700,'earth',W(.8));
/* Matthew 13:45 and 13:46: one pearl of great price, in a frame of beadwork, among the open shells */
const SHELL=()=>two([68,46,23,0],a=>at(P(round(31,7.600),a%46?'pink':'rose',W(1)),0,-2,a))+P('M-10 0C-10 -8 10 -8 10 0C6 3 -6 3 -10 0Z','rose',W(1.100))+two([46,23,0],a=>at(S('M0 -8V-24','white',1.200),0,-2,a));
V.onepearl=()=>f('peri','navy','B')+n(SHELL(),46,.920)+d(MX(at(leaf(19,6),0,0,44))+at(leaf(21,6.500,'greenL'),0,0)+O(0,-4,0,'white',''),42)+[...Array(48)].map((_,i)=>at(O(0,-41,2.300,['red','red','yel','teal','teal','yel'][i%6],W(.6))+O(0,-36.600,2.100,['yel','rose','rose','yel','white','white'][i%6],W(.6)),0,0,i*7.5)).join('')+O(0,0,33.500,'navy',W(1.300))+even(16,a=>at(P(pet(32.500,4,.62),a%45?'gold':'yel',W(.7)),0,0,a))+O(0,0,22,'white','stroke="#8f8aa0" stroke-width="1.500"')+P('M-17 5C-14 15 -5 20 4 18C-6 17 -13 12 -17 5Z','peri','')+O(0,0,17,'#FBF7F1','')+O(-6.500,-7.500,5.600,'white','')+S('M-15 -6A16 16 0 0 1 -4 -15.500','pink',2);
/* Matthew 25:4: the wise took oil in their vessels with their lamps. A brass oil lamp (pelita) on its foot, with the oil beside it */
const PELITA=()=>P('M-13 0H13C10 -5 5 -5 3.500 -8V-20H-3.500V-8C-5 -5 -10 -5 -13 0Z','gold',W(1.400))+R(-5.500,-15,11,3.500,'yel',W(.9))+P('M-19 -30C-17 -21 -8 -19 0 -19C8 -19 17 -21 19 -30Z','gold',W(1.500))+R(-21,-33,42,4.500,'yel',W(1.100))+S('M-12 -25C-5 -22.500 5 -22.500 12 -25','red',1.700)+at(N.flame(.720),0,-32);
const OIL=()=>S('M6 -27C16 -29 16 -15 9 -13','#F3E6CC',5)+S('M6 -27C16 -29 16 -15 9 -13','crust',3.200)+P('M-6 0H6C13 -5 13 -14 7 -19C5 -21 5 -24 5 -29H-5C-5 -24 -5 -21 -7 -19C-13 -14 -13 -5 -6 0Z','crust',W(1.300))+R(-7,-32,14,4,'earth',W(.9))+at(N.drop(9,'yel'),0,-5);
V.lamps=()=>f('navy','gold','A','navy')+n(PELITA(),30,1)+d(MX(at(leaf(16,5,'greenL'),0,0,66))+OIL(),42,1.040)+hoop(circ(25),'gold',4.600,'yelL')+O(0,0,20.500,'marD',W(1))+even(8,a=>at(N.flame(.420),0,0,a))+O(0,0,4.600,'yel',W(.9));
/* Matthew 25:14 and 25:21: his goods delivered to his own servants to keep: bundles tied in cloth, and the keys of the house. No money is drawn */
const BUNDLE=(q='red',p='gold')=>P('M-17 0C-26 -8 -22 -24 -5 -29H5C22 -24 26 -8 17 0C8 4 -8 4 -17 0Z',q,W(1.500))+at(rose(.480,'white',p),0,-11)+S('M-12 -20C-9 -23 -6 -25 -3 -27M12 -20C9 -23 6 -25 3 -27','white',1.300)+MX(P('M1 -30C6 -42 18 -44 20 -36C20 -30 10 -28 1 -29Z',q,W(1.300)))+R(-6,-32.500,12,6,p,W(1.100));
const KEYS=()=>O(0,-43,11,'gold',W(1.400))+O(0,-43,6,'cream',W(1))+R(-2.600,-33,5.200,33,'gold',W(1.300))+P('M2.600 -4H11V-9H7.500V-13H11V-18H2.600Z','gold',W(1.200))+P('M-2.600 -4H-11V-9H-7.500V-13H-11V-18H-2.600Z','gold',W(1.200))+R(-5,-33,10,4,'yel',W(.9))+O(0,-43,2.300,'red','');
V.talents=()=>f('mint','mar','B')+n(BUNDLE('red','gold'),28,1.040)+d(KEYS(),35,.920)+hoop(circ(23.500),'gold',4.600,'yelL')+O(0,0,19,'white')+even(8,a=>at(a%90?P(pet(17,5),'red',W(.9)):at(N.sprout(),0,2,0,.560),0,0,a))+O(0,0,4,'yel',W(.8));
})();
/* ==== end church life ==== */
Object.keys(V).forEach(k=>T['v-'+k]=V[k]);
/* ---- praise and worship: word tiles, on jade like the other word tiles ---- */
const j=(k='A',fill,l='green')=>field('jade',l,k,fill||'white')+quarter();
const DRUM=r=>O(0,0,r,'mar',W(1.500))+[...Array(8)].map((_,i)=>at(P(`M${r1(-r*.17)} ${r1(-r*.98)}H${r1(r*.17)}V${r1(-r*.8)}H${r1(-r*.17)}Z`,'gold',W(.7)),0,0,i*45+22.5)).join('')+O(0,0,r*.76,'cream',W(1.100))+S(circ(r1(r*.6)),'crust',1.300);
const PLATE=r=>O(0,0,r,'gold',W(1.500))+S(circ(r1(r*.82)),'yelL',1.600)+S(circ(r1(r*.64)),'yelD',1.400)+even(16,a=>at(P(pet(r*.42,r*.05),'yelL',''),0,-r*.4,0),0,0).slice(0,0)+O(0,0,r*.4,'yel',W(1.100))+O(0,0,r*.14,'red',W(.8));
const D={
/* Exodus 34:21, in harvest thou shalt rest: the evening sun over still water, and the sheaves left standing */
sabbath:()=>j('B','#F9EBD2','mar')+n(at(N.sun(19),0,-9,0,1)+[[0,30,'teal'],[-6,24,'sky'],[5,18,'sky']].map(([y,w,q])=>S(`M${-w} ${y}H${w}`,'#F3E6CC',7)+S(`M${-w} ${y}H${w}`,q,4.400)).join(''),44)+d(N.sheaf(),38,.84)+O(0,0,30,'gold',W(1.400))+pool(26),
/* Psalm 30:11, thou hast turned for me my mourning into dancing: dance scarves sweep out and back, with small bells on their ends */
dance:()=>j('A')+R4(MX(P(stroke([[2,-24,4],[9,-42,11],[24,-56,14],[41,-55,12],[47,-40,9],[38,-31,4]]),'red',W(1.300))+S('M6 -34C13 -50 26 -57 38 -55C45 -52 46 -44 42 -37','gold',2,'stroke-dasharray="1 5"')))+n(P(pet(44,8,.6),'yel',W(1.100))+at(rose(.5,'rose','red'),0,-46),26)+d(at(O(0,0,5,'gold',W(1))+S('M-3 1H3','mar',1.200),0,-36)+at(leaf(22,7),0,-42)+MX(at(leaf(16,5,'greenL'),0,-42,44)),16)+eye('red','gold',1.300),
/* Leviticus 25:9: the ram's horn, sounded through all the land */
shofar:()=>j('E')+R4(MX(P(stroke([[3,-27,3.600],[7,-42,6],[16,-56,9],[31,-62,12.500],[45,-56,16]]),'earth',W(1.400))+P(stroke([[4,-28,1],[8,-42,2],[17,-55,3],[31,-61,4],[42,-57,4.600]]),'crust','')+S('M5 -36L10.500 -35M10 -46L16.500 -43M19 -57L22 -50','cream',1.800)+at(P('M-9 0A9 4.600 0 0 1 9 0A9 4.600 0 0 1 -9 0Z','mar',W(1)),46.500,-55.500,118)))+n(two([26,0],a=>at(P(pet(24,3),a?'gold':'yel',W(.7)),0,-6,a))+O(0,-2,3.400,'red',W(.8)),58)+d(at(two([34,17,0],a=>at(P(pet(22,2.800),a%34?'gold':'yel',W(.7)),0,0,a)),0,-8),62).slice(0,0)+d(leaf(24,7,'greenL')+MX(at(leaf(17,5),0,0,40)),26)+hoop(circ(25),'red',5,'gold')+star('mar','gold',.980),
/* Exodus 15:20: the timbrel, a hand drum with brass jingles in its rim */
timbrel:()=>j('A')+d(at(leaf(20,6.500,'greenL'),0,-46)+MX(at(leaf(17,5.600),0,-45,46)),0)+n(MX(at(leaf(15,5,'greenL'),17,-78,40)),0)+n(at(DRUM(25),0,-59),0)+d(at(DRUM(17),0,-79),0)+DRUM(34)+even(8,a=>at(P(pet(20,5),a%90?'red':'gold',W(.9)),0,0,a))+O(0,0,4,'yel'),
/* Psalm 150:5: the cymbals, struck in pairs, with the cords that hold them */
cymbal:()=>j('B')+n(MX(S('M19 -56C28 -56 31 -66 24 -72C19 -76 13 -76 9 -83','red',2.800)+at(P('M0 -22C7 -14 7 -8 12.500 -5V5C7 8 7 14 0 22Z','gold',W(1.400))+S('M2.600 -15C6 -10 6 -7 9 -4','yelL',1.500)+O(14.500,0,3,'red',W(.8)),4,-56))+at(leaf(13,4.400,'greenL'),0,-34),0)+d(at(PLATE(23),0,-62),0)+PLATE(31),
/* Psalm 150:4: stringed instruments, the lute with its round back, and pipes of bamboo between them */
strings:()=>j('A')+n(R(-3.600,-62,7.200,34,'earth',W(1.100))+P('M-7 -62L-5 -76H5L7 -62Z','mar',W(1.100))+MX(O(8.500,-65,2.200,'gold',W(.6))+O(7.500,-71,2.200,'gold',W(.6)))+P('M0 0C-15 0 -20 -9 -19 -19C-18 -29 -8 -31 -4 -39H4C8 -31 18 -29 19 -19C20 -9 15 0 0 0Z','crust',W(1.500))+O(0,-19,6.400,'mar',W(.9))+S('M-2.400 -5V-70M0 -5V-72M2.400 -5V-70','cream',.9)+R(-8,-7,16,3,'earth',''),23,.86)+d([[-10.500,34],[-3.500,42],[3.500,42],[10.500,34]].map(([x,l])=>R(x-3,-l,6,l,'greenL',W(1))+S(`M${x-3} ${-l*.36}H${x+3}M${x-3} ${-l*.7}H${x+3}`,'cel',1.400)+O(x,-l+4,1.300,'mar')).join('')+R(-15,-15,30,4.600,'red',W(.9)),38,1.160)+hoop(circ(20),'gold',4.600,'yelL')+O(0,0,16,'white')+even(8,a=>at(P(pet(15,4),a%90?'red':'greenL',W(.8)),0,0,a))+O(0,0,3,'yel')
};
Object.keys(D).forEach(k=>T['d-'+k]=D[k]);
return T};
if(typeof module!=="undefined"&&module.exports)module.exports=root.WEAVENEW;
})(typeof self!=="undefined"?self:this);
