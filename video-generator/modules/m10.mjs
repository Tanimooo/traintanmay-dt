import {C,svg,g,text,box,arrow,label,iso,isoBox,cyl,ball,shade} from '../lib/draw.mjs';
const K='#0B0F1A',W='#FFFFFF',R='#D4202A',BLUE='#1261B0',YEL='#FFD400',GRN='#00834A';
const at=(x,y,k,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const ln=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const rc=(x,y,w,h,f,r=0,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const ci=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
/* ---------- signs, all centred on 0,0, about 200 across ---------- */
const HEAD=c=>p('M-34,66 V42 C-52,26 -56,2 -52,-18 C-48,-48 -24,-62 0,-62 C24,-62 48,-48 52,-18 C56,2 52,26 34,42 V66Z',c);
const sNo=ci(0,0,100,W)+rc(-62,-4,92,18,K)+rc(34,-4,10,18,K)+rc(48,-4,10,18,K)+ln('M38,-14 C38,-30 56,-26 54,-44',K,7)+ln('M54,-14 C54,-24 70,-24 68,-38',K,7)+ci(0,0,90,'none',`stroke="${R}" stroke-width="20"`)+ln('M-62,-62 L62,62',R,20,'style="stroke-linecap:butt"');
const sEye=ci(0,0,100,BLUE)+HEAD(W)+ln('M-54,-14 H54',BLUE,12)+rc(-42,-36,84,42,BLUE,16)+rc(-33,-28,66,26,W,10)+rc(-28,-23,56,16,BLUE,6);
const sEar=ci(0,0,100,BLUE)+HEAD(W)+ln('M-58,-8 C-62,-84 62,-84 58,-8',BLUE,20)+ln('M-58,-8 C-62,-84 62,-84 58,-8',W,10)+rc(-76,-22,30,50,W,12,`stroke="${BLUE}" stroke-width="6"`)+rc(46,-22,30,50,W,12,`stroke="${BLUE}" stroke-width="6"`);
const TRI=p('M0,-92 L104,86 H-104Z',YEL,`stroke="${YEL}" stroke-width="32" stroke-linejoin="round"`)+p('M0,-92 L104,86 H-104Z',K,`stroke="${K}" stroke-width="22" stroke-linejoin="round"`)+p('M0,-76 L88,76 H-88Z',YEL,`stroke="${YEL}" stroke-width="6" stroke-linejoin="round"`);
const sVolt=TRI+p('M14,-42 L-26,20 H-2 L-14,48 L-24,42 L-16,70 L10,54 L0,51 L26,6 H2 L26,-42Z',K);
const sAid=rc(-100,-100,200,200,GRN,10)+rc(-22,-66,44,132,W)+rc(-66,-22,132,44,W);
const sFire=rc(-100,-100,200,200,R,10)+rc(-8,-34,52,106,W,12)+rc(8,-54,20,22,W)+ln('M-4,-62 H40',W,10)+ln('M10,-46 C-34,-46 -36,-6 -36,26',W,9)+p('M-46,22 H-26 L-22,46 H-50Z',W)+p('M-62,72 C-86,54 -74,36 -66,20 C-60,34 -50,40 -52,56 C-52,66 -56,70 -62,72Z',W);
/* ---------- CLP pictograms ---------- */
const DIA=p('M0,-112 L112,0 L0,112 L-112,0Z',W,`stroke="${R}" stroke-width="12" stroke-linejoin="miter"`);
const FL='M2,-66 C8,-42 36,-24 36,8 C36,30 20,42 0,42 C-20,42 -36,28 -36,6 C-36,-10 -26,-18 -22,-30 C-18,-18 -14,-14 -8,-12 C-14,-32 -8,-52 2,-66Z',FI='M2,-10 C6,4 16,8 16,22 C16,32 8,36 0,36 C-10,36 -16,30 -16,20 C-16,12 -10,8 -8,0 C-4,6 0,2 2,-10Z';
const ghs={
 flame:DIA+p(FL,K)+p(FI,W)+rc(-36,50,72,9,K),
 ox:DIA+`<g transform="translate(0 -26) scale(.72)">${p(FL,K)+p(FI,W)}</g>`+ci(0,28,24,'none',`stroke="${K}" stroke-width="11"`)+rc(-34,60,68,8,K),
 bomb:DIA+ci(-14,22,24,K)+[[-50,-6,-68,-16],[-30,-14,-42,-44],[-6,-14,-4,-52],[14,-6,36,-40],[22,12,56,-8],[24,30,62,34]].map(q=>ln(`M${q[0]},${q[1]} L${q[2]},${q[3]}`,K,8)).join('')+p('M18,-24 l14,6 l-10,10Z M40,6 l14,8 l-14,6Z M-26,-28 l8,-14 l6,14Z',K)+p('M4,8 L20,0 L14,16 L26,24 L8,28Z',K)+rc(-46,56,92,8,K),
 gas:DIA+at(0,6,1,rc(-58,-19,96,38,K,16)+rc(36,-9,20,18,K,3)+rc(54,-13,9,26,K,2)+ln('M-40,-8 H22',W,5),-28),
 corr:DIA+at(-34,-34,1,rc(-28,-8,52,16,K,7)+rc(-20,-3,42,6,W,3),22)+at(30,-34,1,rc(-28,-8,52,16,K,7)+rc(-20,-3,42,6,W,3),158)+ci(-8,-8,5,K)+ci(-12,8,5,K)+ci(6,-8,5,K)+ci(10,8,5,K)+p('M-68,24 H-28 C-24,40 -12,26 -6,38 V48 H-56Z',K)+p('M66,18 C40,10 34,24 24,20 C20,34 8,24 4,38 C20,48 40,48 58,44Z',K),
 skull:DIA+ln('M-46,30 L46,54 M46,30 L-46,54',K,13)+[[-1,26],[1,26],[-1,34],[1,34],[-1,50],[1,50],[-1,58],[1,58]].map(q=>ci(q[0]*47,q[1],7,K)).join('')+p('M0,-68 C30,-68 42,-46 40,-24 C40,-8 28,0 24,4 V24 H-24 V4 C-28,0 -40,-8 -40,-24 C-42,-46 -30,-68 0,-68Z',K,`stroke="${W}" stroke-width="6"`)+ci(-16,-22,10,W)+ci(16,-22,10,W)+p('M0,-10 L7,4 H-7Z',W)+ln('M-10,12 V24 M0,12 V24 M10,12 V24',W,3),
 ex:DIA+p('M-15,-68 H15 L9,18 H-9Z',K,`stroke="${K}" stroke-width="8" stroke-linejoin="round"`)+ci(0,46,15,K),
 health:DIA+ci(0,-52,19,K)+p('M-14,-34 H14 C40,-30 50,-18 50,6 V34 L28,62 H-28 L-50,34 V6 C-50,-18 -40,-30 -14,-34Z',K)+p('M0,-26 L6,-4 L26,-14 L16,6 L38,12 L16,20 L26,40 L6,30 L0,52 L-6,30 L-26,40 L-16,20 L-38,12 L-16,6 L-26,-14 L-6,-4Z',W),
 env:DIA+ln('M-24,34 C-22,6 -24,-10 -22,-52 M-22,-14 L-44,-34 M-22,-22 L0,-46 M-22,4 L-6,-12 M-34,-25 L-36,-42',K,8)+p('M-74,34 H4 C18,34 20,50 38,50 H58 L48,60 H-50Z',K)+p('M0,16 C12,-2 38,-2 52,12 L68,0 V32 L52,20 C38,32 14,34 0,16Z',K)+ln('M10,10 l7,7 M17,10 l-7,7',W,3),
};
const tag=(x,y,s,o={})=>text(x,y,s,{size:28,...o});
/* ---------- products and people ---------- */
const drill=(k=1)=>`<g transform="scale(${k})">${rc(-70,-46,110,46,C.cyan,14)}${rc(40,-38,26,30,'#475569',4)}${rc(66,-28,46,9,C.steel,3)}${p('M-46,-4 H-6 L-14,58 H-54Z',shade(C.cyan,.7))}${rc(-74,54,74,32,'#334155',8)}${rc(-6,4,12,20,C.amber,4)}</g>`;
const kettle=(c=C.cyan)=>p('M-110,150 L-84,-90 H84 L110,150Z',c)+p('M-110,150 L-84,-90 H-40 L-58,150Z',shade(c,1.25),'opacity=".5"')+p('M-84,-60 L-150,-96 L-134,-46 L-92,10Z',shade(c,.75))+ln('M84,-70 C190,-80 190,90 104,90',shade(c,.55),30)+p('M-84,-90 C-70,-130 70,-130 84,-90Z',shade(c,.6))+ci(0,-128,15,'#1E293B')+rc(-132,150,264,24,'#334155',8);
const worker=(x,y,k,o={})=>at(x,y,k,rc(-36,-40,72,130,o.c||'#64748B',20)+ci(0,-74,30,'#E8B98F')+(o.mask?rc(-19,-72,38,26,'#CBD5E1',10)+ci(-19,-56,10,C.amber)+ci(19,-56,10,C.amber):'')+(o.hat?p('M-32,-80 C-32,-118 32,-118 32,-80Z',YEL)+rc(-38,-84,76,8,YEL,4):''));
const P=iso(900,130,1),Q=iso(900,300,.72);
const B=(x,y,z,w,d,h,c,o)=>isoBox(P,x,y,z,w,d,h,c,o);
const chain=[['Designer','Specify durable\nmaterials, test\nprototypes early'],['Manufacturer','Tight quality control;\nhonest packaging\nand descriptions'],['Retailer','Holds the contract:\nmust refund, repair\nor replace'],['Consumer','Buys with\nconfidence, gets\nclear remedies']];
const vap=(x,y,mx,my)=>g(`data-b="1+${((x*7)%10)/10}" data-fx="fade"`,g(`data-move="1:${(x%3-1)*22},-70,3;3:${mx},${my},2.2"`,g('data-out="3+1.4"',ci(x,y,15,C.amber,'opacity=".75"'))));

export default {num:10,title:'Current legislation',chips:['Consumer Rights Act','Sale of Goods Act','HSE and the 1974 Act','PPE and signs','COSHH and VOCs'],
intro:'Topic ten: the laws that protect the people who buy products, and the people who make them.',scenes:[
{type:'section',ref:'10.1',title:'Consumer rights',sub:'What buyers are owed, and what makers must do about it',say:'First, what happens when a product lets the buyer down?'},
{type:'diagram',kicker:'10.1 Consumer rights',title:'Two Acts, two kinds of buyer',svg:svg(1800,806,
 g('data-b="0"',`<line x1="120" y1="150" x2="1680" y2="150" stroke="${C.mute}" stroke-width="6"/>`),
 g('data-b="1"',ci(300,150,20,C.violet),tag(300,100,'1979',{size:40,weight:800,color:C.violet})),
 g('data-b="2"',ci(1100,150,20,C.cyan),tag(1100,100,'1 October 2015',{size:40,weight:800,color:C.cyan})),
 g('data-b="1"',box(120,220,560,76,'Sale of Goods Act 1979',{size:36,stroke:C.violet})),
 g('data-b="2"',box(820,220,860,76,'Consumer Rights Act 2015',{size:36})),
 g('data-b="3"',isoBox(iso(230,540,1),-55,-55,0,110,110,90,C.violet),isoBox(iso(560,540,1),-55,-55,0,110,110,90,C.violet),arrow(345,520,440,520,{color:C.violet}),tag(230,650,'Business'),tag(560,650,'Business'),tag(395,740,'Still covers trade sales',{size:32,color:C.violet})),
 g('data-b="2"',isoBox(iso(950,540,1),-55,-55,0,110,110,90,C.cyan),arrow(1070,520,1170,520,{color:C.cyan}),worker(1250,530,.95),tag(950,650,'Trader'),tag(1250,650,'Consumer'),tag(1110,740,'New consumer contracts',{size:32,color:C.cyan})),
 g('data-b="2+1.5"',box(1400,410,280,60,'Goods',{size:28}),box(1400,490,280,60,'Digital content',{size:28}),box(1400,570,280,60,'Services',{size:28}))),
 say:['The Sale of Goods Act came first. Goods had to be of satisfactory quality, fit for purpose and as described.','Since October 2015, the Consumer Rights Act covers consumers buying from traders. It keeps those three tests, and adds digital content.','The older Act still matters, mainly when one business sells goods to another.']},
{type:'diagram',kicker:'10.1 Consumer rights',title:'Three tests every product must pass',svg:svg(1130,806,
 at(565,400,1.5,kettle()),
 g('data-b="1"',label(650,330,840,150,'Durable, safe,\ngood finish',{size:30,side:'r'})),
 g('data-b="2"',ln('M300,235 C270,205 310,185 280,150 M335,225 C310,195 350,175 320,140',C.mute,8),label(385,320,250,480,'Boils water\nand pours',{size:30,side:'b'})),
 g('data-b="3"',box(830,560,240,120,'Box says\n1.7 litres',{size:30,stroke:C.amber}),arrow(825,620,715,600),tag(950,730,'It must hold 1.7 litres',{size:26,color:C.amber}))),
 points:[{h:'Satisfactory quality',t:'What a **reasonable person** expects for the price: safe, durable, well finished.'},{h:'Fit for purpose',t:'Does its normal job, plus any **special purpose** the buyer made known.'},{h:'As described',t:'Matches the label, the advert, and any **sample or model** shown.'}],
 say:['One: satisfactory quality. Would a reasonable person accept it at that price?','Two: fit for purpose. It does its normal job, and any special job the buyer mentioned.','Three: as described. If the box says one point seven litres, it must hold one point seven litres.']},
{type:'diagram',kicker:'10.1 Consumer Rights Act 2015',title:'Faulty goods: the remedies timeline',svg:svg(1800,806,
 rc(120,370,360,40,C.green,8,'data-b="1"'),rc(480,370,560,40,C.cyan,0,'data-b="2"'),rc(1040,370,580,40,C.violet,8,'data-b="4"'),
 g('data-b="0"',tag(120,455,'Delivery')),g('data-b="1"',tag(480,455,'30 days')),g('data-b="3"',tag(1040,455,'6 months')),g('data-b="5"',tag(1620,455,'6 years')),
 g('data-b="1"',box(120,60,340,150,'Reject it:\nfull refund',{size:32,stroke:C.green})),
 g('data-b="2"',box(490,60,540,150,'One repair or replacement.\nIf that fails: refund\nor price reduction',{size:30})),
 g('data-b="4"',box(1060,60,560,150,'Same remedies, but a refund\ncan be reduced for use',{size:30,stroke:C.violet})),
 g('data-b="0"',g('data-move="1+0.5:200,0,1.5;2:590,0,1.5;4:1130,0,1.5;5:1470,0,1.5"',at(140,315,.6,drill()))),
 g('data-b="3"',box(120,530,900,110,'Repair or replacement claims: the fault is presumed\nto have been there at delivery',{size:30,stroke:C.amber})),
 g('data-b="4"',box(1060,530,560,110,'Now the consumer must\nprove the fault was there',{size:30,stroke:C.amber})),
 g('data-b="5"',tag(900,725,'Not to scale. 6 years is the claim limit in England and Wales, 5 in Scotland. It is not a guarantee.',{size:28,color:C.mute}))),
 say:['Within thirty days, the consumer can reject faulty goods for a full refund.','After that, the retailer gets one chance to repair or replace. If it fails, the consumer can take a refund or a price reduction.','For those claims in the first six months, the fault is presumed to have been there from the start, unless the trader proves otherwise.','After six months, the burden flips to the consumer.','The limit for going to court is six years in England and Wales. That is not a six year guarantee.']},
{type:'question',command:'Explain',marks:4,q:'A cordless drill develops a fault **four months** after a customer buys it. Explain **two** remedies available under the Consumer Rights Act 2015.',model:[{t:'The retailer must **repair or replace** the drill',mark:'1'},{t:'because the 30 days for outright rejection have passed.',mark:'1'},{t:'The customer can then claim a **refund or price reduction**',mark:'1'},{t:'if that one repair or replacement does not fix the fault.',mark:'1'}],tip:'Quote the time limit that applies.'},
{type:'diagram',kicker:'10.1 Consumer rights',title:'Claims travel back up the chain',svg:svg(1800,806,
 chain.map(([h,t],i)=>{const x=60+i*435,b=[4,3,1,1][i];return g('data-b="0"',box(x,150,375,90,h,{size:36,stroke:i==3?C.green:C.cyan}))+g(`data-b="${b}"`,box(x,480,375,180,t,{size:30,stroke:C.line}))}).join(''),
 [0,1,2].map(i=>g('data-b="0"',arrow(438+i*435,195,492+i*435,195,{color:C.steel}))).join(''),
 g('data-b="1"',at(1550,340,.75,drill(1)),ln('M1585,280 l16,22 l-16,14 l18,24',C.red,7)),
 g('data-b="1+0.5" data-fx="right"',arrow(1420,345,1230,345,{color:C.red,w:9,head:28}),tag(1330,420,'claim',{color:C.red})),
 g('data-b="2" data-fx="right"',arrow(1010,345,800,345,{color:C.red,w:9,head:28}),tag(910,420,'returns, cost',{color:C.red})),
 g('data-b="4" data-fx="right"',arrow(580,345,370,345,{color:C.red,w:9,head:28}),tag(480,420,'redesign',{color:C.red})),
 g('data-b="2"',tag(900,740,'Faults cost refunds, repairs, recalls and reputation',{size:34,color:C.amber}))),
 say:['The contract is with the retailer, so the consumer never has to chase the manufacturer.','But the retailer sends faulty stock back. Refunds, recalls and bad reviews hit the maker.','So manufacturers invest in quality control, and describe products accurately.','And designers specify for durability from day one. That is the real effect of the law.']},
{type:'section',ref:'10.2',title:'Health and safety',sub:'HSE, the 1974 Act, PPE, signs, symbols and COSHH',say:'Now the people making the product.'},
{type:'diagram',kicker:'10.2 Health and Safety at Work etc. Act 1974',title:'Safety is a shared legal duty',svg:svg(1800,806,
 g('data-b="1"',box(600,40,600,130,'Health and Safety Executive\ninspects, investigates, enforces',{size:32,stroke:C.amber}),arrow(900,180,900,265)),
 isoBox(Q,-150,-150,-330,300,300,150,'#5B7BA6'),[0,1,2].map(i=>isoBox(Q,-150+i*100,-150,-180,50,300,50,'#7F9CC4')).join(''),
 [0,1,2].map(i=>{const a=Q(150,-100+i*85,-290),b=Q(150,-50+i*85,-290),c=Q(150,-50+i*85,-230),d=Q(150,-100+i*85,-230);return `<polygon points="${[a,b,c,d].map(v=>v.join()).join(' ')}" fill="${C.amber}" opacity=".85"/>`}).join(''),
 g('data-b="2"',tag(290,250,'EMPLOYER',{size:36,weight:800,color:C.cyan})),
 ['Safe machines and systems','Training and supervision','Risk assessments','Safety policy (5+ staff)'].map((s,i)=>box(60,290+i*110,460,84,s,{size:30,attr:`data-b="2+${i*.9}"`})).join(''),
 g('data-b="3"',tag(1510,250,'EMPLOYEE',{size:36,weight:800,color:C.green})),
 ['Take reasonable care','Cooperate and follow training','Use equipment properly','Never misuse safety kit'].map((s,i)=>box(1280,290+i*110,460,84,s,{size:29,stroke:C.green,attr:`data-b="3+${i*.8}"`})).join('')),
 say:['The Health and Safety Executive, or HSE, is the regulator. It inspects factories, investigates accidents and enforces the law.','The nineteen seventy-four Act says employers must protect people as far as is reasonably practicable: safe machines, training, risk assessments and a safety policy.','Employees have duties too. Take care, cooperate, and never tamper with safety equipment.']},
{type:'diagram',kicker:'10.2 Relevant regulations',title:'Which rules apply on the workshop floor?',svg:svg(1800,806,
 B(0,0,-18,620,620,18,'#33476F'),
 g('data-b="0"',B(40,40,0,90,170,130,'#7F9CC4'),B(58,90,130,56,80,14,C.red),B(68,102,144,36,56,2,'#FFFFFF')),
 g('data-b="0"',B(330,30,0,190,80,190,YEL)),
 g('data-b="0"',B(120,420,0,130,130,20,C.steel),B(140,455,20,34,50,250,'#64748B'),B(140,440,90,100,80,12,C.steel),B(130,435,190,120,90,70,C.cyan),B(196,468,130,14,14,60,'#E2E8F0'),B(170,440,102,66,70,82,C.green,{op:.35,stroke:C.green,attr:'data-b="1"'})),
 g('data-b="0"',at(...P(440,400,90),1,rc(-36,-40,72,130,'#64748B',20)+ci(0,-74,30,'#E8B98F')),B(450,410,40,90,90,70,C.wood)),
 g('data-b="1"',label(...P(150,500,120),330,600,'PUWER\nmachines guarded,\nmaintained, suitable',{size:30,side:'l'})),
 g('data-b="2"',label(...P(520,60,130),1430,250,'COSHH\nhazardous substances\nassessed, controlled',{size:30,side:'r'})),
 g('data-b="3"',label(...P(540,430,80),1340,640,'Manual Handling\navoid or reduce\nrisky lifting',{size:30,side:'r'})),
 g('data-b="4"',label(...P(60,130,144),430,110,'RIDDOR\nserious incidents\nreported',{size:30,side:'l'}))),
 say:['Specific regulations sit under the Act. PUWER covers work equipment: machines must be suitable, guarded and maintained.','COSHH controls hazardous substances.','The Manual Handling regulations cut the risk from lifting.','And RIDDOR means serious injuries and dangerous occurrences must be reported.']},
{type:'question',command:'Multiple choice',marks:1,q:'A factory must fit and maintain a guard on a pillar drill. Which regulations set this duty?',options:['COSHH','RIDDOR','PUWER','Manual Handling'],model:[{t:'**C**: PUWER, because the drill is **work equipment**.',mark:'1',say:'C. PUWER, because the drill is work equipment.'}]},
{type:'diagram',kicker:'10.2 Personal protective equipment',title:'PPE: the last line of defence',svg:svg(1800,806,
 at(440,440,1,rc(-62,120,50,200,'#334155',10)+rc(12,120,50,200,'#334155',10)+ln('M-86,-60 L-150,70 M86,-60 L150,70',shade('#64748B',.8),46)+rc(-96,-100,192,240,'#64748B',36)+rc(-26,-130,52,40,'#D9A67C')+ci(0,-190,78,'#E8B98F')+p('M-78,-200 C-78,-290 78,-290 78,-200 C40,-236 -40,-236 -78,-200Z','#4B3621')+ci(-152,86,24,'#E8B98F')+ci(152,86,24,'#E8B98F')),
 g('data-b="1"',at(440,440,1,rc(-70,-222,140,44,'#0EA5E9',20,`stroke="${W}" stroke-width="5" fill-opacity=".75"`)),label(505,238,650,130,'Goggles: swarf',{size:28})),
 g('data-b="1+1.2"',at(440,440,1,ln('M-84,-190 C-96,-310 96,-310 84,-190',C.red,14)+rc(-104,-222,34,68,C.red,14)+rc(70,-222,34,68,C.red,14)),label(345,250,300,130,'Ear defenders:\nnoise',{size:28,side:'l'})),
 g('data-b="1+2.4"',at(440,440,1,p('M-34,-172 H34 L26,-128 H-26Z','#E2E8F0')+ci(-34,-140,16,C.amber)+ci(34,-140,16,C.amber)),label(474,300,650,290,'Respirator:\nvapour, dust',{size:28})),
 g('data-b="2"',at(440,440,1,rc(-66,-60,132,230,C.wood,14)+ln('M-60,-56 L-40,-100 M60,-56 L40,-100',C.wood,12)),label(500,540,650,440,'Apron: splashes',{size:28})),
 g('data-b="2+0.8"',at(440,440,1,rc(-184,60,60,64,C.green,20)+rc(124,60,60,64,C.green,20)),label(262,530,235,430,'Gloves:\nsolvents',{size:28,side:'l'})),
 g('data-b="2+1.6"',at(440,440,1,p('M-74,270 H-12 V330 H-104 C-104,300 -80,300 -74,290Z','#A16207')+p('M74,270 H12 V330 H104 C104,300 80,300 74,290Z','#A16207')),label(530,750,650,690,'Toe-cap boots:\nfalling loads',{size:28})),
 g('data-b="3"',tag(1370,90,'Control the hazard in this order',{size:34,weight:800,color:C.amber})),
 [['Eliminate the hazard',780],['Substitute something safer',700],['Engineer it out: guards, extraction',620],['Manage it: training, signs',520]].map(([s,w],i)=>box(1370-w/2,130+i*122,w,94,s,{size:32,attr:`data-b="3+${i*.8}"`})).join(''),
 box(1370-170,618,340,94,'PPE last',{size:36,stroke:C.amber,attr:'data-b="4"'})),
 say:['Personal protective equipment covers whatever is exposed. Goggles for swarf, ear defenders for noise, a respirator for vapour and dust.','Then an apron, solvent-resistant gloves and toe-cap boots. The employer must provide it free of charge.','But it comes at the bottom of the list. Eliminate the hazard first, then substitute, guard and train.','Why last? It protects only the wearer, and only if it is worn properly.']},
{type:'diagram',kicker:'10.2 Safety signs',title:'Shape and colour carry the message',svg:svg(1800,806,
 [[sNo,'PROHIBITION','Must not','Red ring and bar\non white circle','No smoking',C.red],[sEye,'MANDATORY','Must do','White symbol\non blue circle','Wear eye protection','#5CA8F5'],[sVolt,'WARNING','Danger here','Black symbol\non yellow triangle','High voltage',YEL],[sAid,'SAFE CONDITION','Safe route or help','White symbol\non green rectangle','First aid',C.green],[sFire,'FIRE EQUIPMENT','Find it here','White symbol\non red rectangle','Extinguisher',C.red]].map(([s,h,m,d,e,c],i)=>{const x=190+i*355;return g(`data-b="${i+1}" data-fx="pop"`,at(x,200,1.3,s))+g(`data-b="${i+1}"`,tag(x,420,h,{size:32,weight:800,color:c}),tag(x,480,m,{size:32}),tag(x,560,d,{size:28,color:C.mute}),box(x-155,670,310,70,e,{size:27,stroke:C.line}))}).join('')),
 say:['Red circle with a diagonal bar: prohibition. You must not do it.','Solid blue circle: mandatory. You must do it.','Yellow triangle: warning. There is a hazard here.','Green rectangle: safe condition, such as first aid or a fire exit.','Red rectangle: this is where the fire equipment is.']},
{type:'question',command:'State',marks:2,q:'State the **type** of sign shown and the **instruction** it gives.',svg:svg(1000,520,at(500,260,2.2,sEar)),model:[{t:'**Mandatory** sign (white symbol on a blue circle).',mark:'1',say:'It is a mandatory sign.'},{t:'Ear protection **must be worn**.',mark:'1'}]},
{type:'diagram',kicker:'10.2 Warning symbols',title:'CLP hazard symbols on containers',svg:svg(1800,806,
 [['flame','Flammable',1],['ox','Oxidising',1],['bomb','Explosive',1],['gas','Gas under pressure',1],['skull','Acutely toxic',2],['corr','Corrosive',2],['ex','Harmful or irritant',2],['health','Serious health hazard',2],['env','Harms environment',3]].map(([k,n,b],i)=>{const x=i<5?190+i*355:370+(i-5)*355,y=i<5?170:560;return g(`data-b="${b}+${(b==1?i:b==2?i-4:0)*.7}" data-fx="pop"`,at(x,y,1.12,ghs[k]))+g(`data-b="${b}+${(b==1?i:b==2?i-4:0)*.7}"`,tag(x,y+178,n,{size:29}))}).join('')),
 say:['Chemical containers carry black symbols in red diamonds. These four warn of fire, explosion or pressure.','The next four warn of harm to people: toxic, corrosive, irritant, and serious long-term health hazards.','And this one warns of harm to the environment. Solvents often carry the flame plus a health symbol.']},
{type:'diagram',kicker:'10.2 COSHH',title:'Controlling solvents and VOCs',svg:svg(1130,806,
 rc(0,740,1130,66,'#22304E'),g('data-b="2"',rc(508,500,28,240,'#334155',6),rc(544,500,28,240,'#334155',6)),rc(110,520,500,26,C.wood,4),rc(140,546,26,194,shade(C.wood,.6)),rc(554,546,26,194,shade(C.wood,.6)),
 cyl(300,440,62,66,C.violet,{e:16}),g('data-b="0"',tag(300,600,'Solvent adhesive',{size:26})),
 g('data-b="3" data-fx="fade"',p('M150,190 H470 L390,110 H230Z',C.steel),rc(270,0,80,112,shade(C.steel,.7)),ln('M310,95 V20',C.cyan,8,'stroke-dasharray="18 14" data-dash="70"'),label(420,150,560,100,'Local exhaust\nventilation',{size:28})),
 [[250,390],[280,360],[310,395],[340,350],[362,385],[268,330],[318,315],[238,345],[352,310]].map(([x,y])=>vap(x,y,310-x,60-y)).join(''),
 g('data-b="1"',g('data-out="3"',tag(310,215,'VOC vapour',{size:32,color:C.amber}))),
 g('data-b="2"',worker(540,430,1),g('data-out="3"',tag(540,290,'Dizzy, breathless',{size:28,color:C.red}))),
 g('data-b="3+1"',at(540,430,1,rc(-19,-72,38,26,'#CBD5E1',10)+ci(-19,-56,10,C.amber)+ci(19,-56,10,C.amber))),
 g('data-b="4"',rc(720,330,330,410,YEL,10,`stroke="${K}" stroke-width="4"`),rc(745,390,280,330,'#5E5210',4),rc(745,545,280,12,YEL),cyl(815,470,40,62,C.violet,{e:11}),cyl(950,470,40,62,C.cyan,{e:11}),cyl(885,640,40,66,C.violet,{e:11}),rc(772,455,86,14,'#334155',4),rc(907,455,86,14,'#334155',4),rc(842,625,86,14,'#334155',4),at(790,360,.2,ghs.flame),tag(905,370,'FLAMMABLE',{size:26,color:K,weight:800}),tag(885,290,'Fire-resistant cabinet',{size:28}))),
 points:[{h:'What VOCs do',t:'**Volatile organic compounds** evaporate at room temperature.'},{h:'Why they matter',t:'Harmful to breathe, often **flammable**, and pollute the air.',b:2},{h:'Control',t:'Assess. **Substitute** water-based. Then extraction, then PPE.',b:3},{h:'Store',t:'Labelled, lids sealed, small stock, cool, away from **ignition**.',b:4}],
 say:['Many solvent-based paints and adhesives contain volatile organic compounds. They evaporate into the air at room temperature.','Breathing them causes headaches, dizziness and long-term harm. Many also catch fire easily.','So COSHH requires a risk assessment. Can you swap to a water-based product? If not, extract the vapour, then add a respirator.','Store solvents sealed and labelled in a fire-resistant metal cabinet, away from heat and sparks.']},
{type:'question',command:'Explain',marks:3,q:'A workshop changes from a solvent-based lacquer to a water-based one. Explain **one** reason why this reduces the risk to workers.',model:[{t:'Water-based lacquer contains far fewer VOCs',mark:'1',say:'Water-based lacquer contains far fewer V O Cs,'},{t:'so less harmful vapour is given off as it dries',mark:'1'},{t:'reducing the risk of dizziness and lung damage.',mark:'1'}],tip:'A reason chain needs because, then so.'},
{type:'flow',kicker:'10.2 Consequences of non-adherence',title:'What happens when firms ignore the law',steps:[
 {h:'Improvement notice',t:'Work can carry on, but the breach must be fixed **by a set date**.',svg:svg(300,190,rc(95,14,110,162,W,8),ln('M115,50 H185 M115,76 H185 M115,102 H160',C.steel,8),ci(205,135,36,C.amber),ln('M205,114 V135 L220,145',K,7))},
 {h:'Prohibition notice',t:'The dangerous activity **stops**. No work until it is made safe.',svg:svg(300,190,at(150,95,.85,p('M-42,-100 H42 L100,-42 V42 L42,100 H-42 L-100,42 V-42Z',R,`stroke="${W}" stroke-width="8"`)+rc(-62,-14,124,28,W)))},
 {h:'Prosecution',t:'Unlimited fines, **prison** and, after a death, corporate manslaughter.',svg:svg(300,190,at(160,72,1,rc(-46,-26,92,52,C.wood,8)+rc(-60,-32,18,64,shade(C.wood,.7),5)+rc(42,-32,18,64,shade(C.wood,.7),5)+rc(-8,26,16,80,shade(C.wood,.8),6),-50),rc(40,160,130,18,shade(C.wood,.6),6))},
 {h:'Business damage',t:'Compensation, dearer insurance, lost orders and **reputation**.',svg:svg(300,190,ln('M50,20 V170 H260',C.mute,6),ln('M65,45 L115,75 L150,62 L235,145',C.red,10),p('M250,160 L212,148 L240,122Z',C.red))}],
 say:['An improvement notice gives the firm a deadline to fix the breach.','A prohibition notice stops the dangerous activity until it is safe, so production halts.','Serious breaches go to court. Fines are unlimited, and individuals can be jailed.','Then come compensation, insurance rises, lost orders and a ruined reputation. And a person has been hurt.']},
{type:'question',command:'Evaluate',marks:9,q:'A furniture maker is considering cutting its spending on health and safety. Evaluate the likely consequences for the company.',model:[
 {t:'Less training, guarding and PPE saves money at first.',mark:'Point'},{t:'It risks breaching the **1974 Act**, PUWER and COSHH.',mark:'Point',say:'But it risks breaching the nineteen seventy-four Act, PUWER and COSHH.'},{t:'A **prohibition notice** halts work, so orders run late.',mark:'Link'},{t:'Prosecution: unlimited fines, possible prison for managers.',mark:'Point',say:'Prosecution could mean unlimited fines, or prison for managers.'},{t:'Injuries bring compensation claims and higher insurance.',mark:'Link'},{t:'Bad publicity deters customers and new skilled staff.',mark:'Link'},{t:'Cutting waste, not protection, is a safer saving.',mark:'Point'},{t:'Overall, short-term savings are outweighed by legal, financial and human cost.',mark:'Judge'}],
 tipSay:'Exam tip. This is levels marked, so balance both sides, then judge.',tip:'Levels marked. Balance both sides, then judge.'},
{type:'recap',title:'Topic 10 in one screen',cards:[{h:'Three tests',t:'Satisfactory quality, fit for purpose, as described.'},{h:'Three time limits',t:'30 days, 6 months, 6 years.'},{h:'Two Acts',t:'CRA 2015 for consumers. SGA 1979 mainly for trade.'},{h:'1974 Act',t:'Employers and employees both have duties. HSE enforces.'},{h:'Signs',t:'Red must not, blue must, yellow warns, green safe.'},{h:'COSHH',t:'Assess, substitute, extract, protect, store safely.'}],
 say:['Three tests for every product.','Thirty days, six months, six years.','Two Acts, two kinds of buyer.','Shared duties, enforced by the HSE.','Know your sign colours.','And with solvents, substitute before you protect.']},
]};
