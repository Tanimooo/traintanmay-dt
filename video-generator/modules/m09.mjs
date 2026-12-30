import {C,svg,g,text,box,arrow,label,iso,isoBox,cyl,ball,gear,hatch,axes,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const rect=(x,y,w,h,f,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??6}" fill="${f}" stroke="${o.s||C.dark}" stroke-width="${o.sw??2}"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.attr?' '+o.attr:''}/>`;
const path=(d,col,w=5,o={})=>`<path d="${d}" fill="${o.f||'none'}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.attr?' '+o.attr:''}/>`;
const circ=(x,y,r,f,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${o.s||C.dark}" stroke-width="${o.sw??2}"${o.attr?' '+o.attr:''}/>`;
/** person, feet at (x,y) */
const man=(x,y,k=1,col=C.cyan)=>g('',path(`M${x-11*k},${y}V${y-62*k}M${x+11*k},${y}V${y-62*k}`,shade(col,.55),16*k),path(`M${x-25*k},${y-70*k}V${y-105*k}Q${x-25*k},${y-126*k} ${x},${y-126*k}Q${x+25*k},${y-126*k} ${x+25*k},${y-105*k}V${y-70*k}Z`,C.dark,2,{f:col}),circ(x,y-150*k,20*k,'#E8B48C'));
/** lorry facing right, wheels on y */
const lorry=(x,y,k=1,col=C.cyan)=>g('',rect(x,y-120*k,180*k,100*k,col,{r:6*k}),path(`M${x+188*k},${y-20*k}V${y-92*k}H${x+228*k}L${x+252*k},${y-56*k}V${y-20*k}Z`,C.dark,2,{f:shade(col,.7)}),path(`M${x+200*k},${y-82*k}H${x+224*k}L${x+240*k},${y-56*k}H${x+200*k}Z`,C.dark,1,{f:'#CFE8FA'}),rect(x,y-24*k,252*k,8*k,'#475569',{r:2}),[40,150,220].map(d=>circ(x+d*k,y-14*k,17*k,'#1E293B',{s:C.steel,sw:5*k})).join(''));
/** side-view belt conveyor, belt top at y */
const conv=(x,y,w,col='#475569')=>g('',rect(x,y,w,34,col,{r:17,s:C.steel,sw:3}),Array.from({length:Math.floor(w/60)},(_,i)=>circ(x+30+i*((w-60)/Math.max(1,Math.floor(w/60)-1)),y+17,9,C.steel)).join(''));
const T=(b,...c)=>g(`data-b="${b}" data-fx="fade"`,...c);
const bar=(x,y,w,h,f,s,o={})=>g(`data-box${o.attr?' '+o.attr:''}`,rect(x,y,w,h,f,{r:10}),s?text(x+w/2,y+h/2+(o.size||26)*.36,s,{size:o.size||26,color:o.color||C.dark,weight:700}):'');
const doc=(x,y,w,h,s,col=C.cyan)=>g('',path(`M${x},${y}H${x+w-22}L${x+w},${y+22}V${y+h}H${x}Z`,col,3,{f:'#E8EEF8'}),[0,1,2].map(i=>path(`M${x+14},${y+h*.52+i*16}H${x+w-16}`,'#94A3B8',4)).join(''),text(x+w/2-4,y+h*.34,s,{size:26,color:C.dark,weight:800}));
const cross=(x,y,r,o={})=>g(o.attr,path(`M${x-r},${y-r}L${x+r},${y+r}M${x+r},${y-r}L${x-r},${y+r}`,C.red,o.w||12));
const tick=(x,y,r,o={})=>g(o.attr,path(`M${x-r},${y}L${x-r*.25},${y+r*.75}L${x+r},${y-r*.8}`,C.green,o.w||12));
const crate=(x,y,s,c=C.wood)=>g('',rect(x,y,s,s,c),path(`M${x},${y}L${x+s},${y+s}M${x+s},${y}L${x},${y+s}`,shade(c,.7),4));
const leaf=(x,y,k=1,col=C.green)=>g('',path(`M${x-40*k},${y+34*k}Q${x-50*k},${y-40*k} ${x+44*k},${y-44*k}Q${x+46*k},${y+44*k} ${x-40*k},${y+34*k}Z`,C.dark,2,{f:col}),path(`M${x-56*k},${y+50*k}L${x+20*k},${y-22*k}`,shade(col,.55),5*k));
const recyc=(x,y,r,col=C.green)=>g('',[0,120,240].map(a=>{const p=(t,q=r)=>[x+q*Math.cos((a+t)*Math.PI/180),y+q*Math.sin((a+t)*Math.PI/180)].map(n=>n.toFixed(1)).join();return path(`M${p(-85)}A${r},${r} 0 0 1 ${p(-5)}`,col,r*.24)+`<polygon points="${p(28)} ${p(-6,r*1.32)} ${p(-6,r*.68)}" fill="${col}"/>`}).join(''));
const bolt=(x,y,k=1,col=C.amber)=>path(`M${x+8*k},${y-46*k}L${x-26*k},${y+8*k}H${x-2*k}L${x-10*k},${y+46*k}L${x+28*k},${y-12*k}H${x+4*k}Z`,C.dark,2,{f:col});
const plug=(x,y,k=1,col=C.green)=>g('',path(`M${x-14*k},${y-50*k}V${y-20*k}M${x+14*k},${y-50*k}V${y-20*k}`,C.steel,9*k),path(`M${x-34*k},${y-20*k}H${x+34*k}V${y+6*k}Q${x+30*k},${y+34*k} ${x},${y+34*k}Q${x-30*k},${y+34*k} ${x-34*k},${y+6*k}Z`,C.dark,2,{f:col}),path(`M${x},${y+34*k}V${y+56*k}`,col,9*k));
const spanner=(x,y,k=1,col=C.steel)=>g('',path(`M${x-36*k},${y+36*k}L${x+22*k},${y-22*k}`,col,18*k),path(`M${x+12*k},${y-52*k}A28,28 0 1 0 ${x+52*k},${y-12*k}`.replace('28,28',`${28*k},${28*k}`),col,14*k));
const bin=(x,y,w,h,c,s)=>g('',path(`M${x},${y}L${x+12},${y+h}H${x+w-12}L${x+w},${y}Z`,c,5,{f:C.panel2}),text(x+w/2,y+h+36,s,{size:28,color:c}));
const chairIco=(x,y,k=1,c=C.amber)=>path(`M${x},${y}V${y+100*k}M${x},${y+52*k}H${x+50*k}V${y+100*k}`,c,9*k);

// ---------- loop ----------
const stg=[['Material selection',C.green,(x,y)=>leaf(x,y,.9)],['Manufacture',C.cyan,(x,y)=>gear(x,y,42,10,C.cyan)],['Distribution',C.violet,(x,y)=>lorry(x-62,y+38,.5,C.violet)],['Use',C.amber,(x,y)=>plug(x,y,.95,C.amber)],['Repair and maintenance',C.steel,(x,y)=>spanner(x-2,y+4,1)],['End of life',C.red,(x,y)=>recyc(x,y,38,C.red)]];
const NP=[[480,225],[900,168],[1320,225],[1320,580],[900,637],[480,580]];
const loop=svg(1800,806,
 g('data-b="1" data-fx="draw" data-dur="3"',path('M480,225Q900,111 1320,225Q1560,402 1320,580Q900,694 480,580Q240,402 480,225Z',C.line,16)),
 g('data-b="2" data-fx="fade" data-move="2+0.3:420,-57,0.7;2+1.1:840,0,0.7;2+1.9:840,355,0.7;2+2.7:420,412,0.7;2+3.5:0,355,0.7;2+4.3:0,0,0.8"',ball(480,225,26,C.amber)),
 stg.map(([n,c,f],i)=>{const [x,y]=NP[i];return g(`data-b="1+${(i*.55).toFixed(2)}" data-fx="pop"`,circ(x,y,86,C.panel2,{s:c,sw:7}),f(x,y))+g(`data-b="1+${(i*.55+.1).toFixed(2)}"`,text(i%3==1?x:i==0||i==5?x-104:x+104,i==1?y-108:i==4?y+126:y+(i<3?-50:70),`${i+1}. ${n}`,{size:32,color:c,anchor:i%3==1?'middle':i==0||i==5?'end':'start'}))}).join(''),
 NP.map(([x,y],i)=>g(`data-b="2+${(.3+i*.8).toFixed(1)}" data-fx="fade" data-out="2+${(1.1+i*.8).toFixed(1)}"`,circ(x,y,97,'none',{s:C.amber,sw:10}))).join(''),
 T(2,text(900,356,'Every stage uses\nenergy and materials',{size:38})),
 T(3,box(610,446,580,76,'Life cycle assessment adds it up',{size:32,stroke:C.amber})));
// ---------- materials icons ----------
const ic=(...c)=>svg(300,190,...c);
const mats=[
 ic(path('M150,180V120',C.wood,20),path('M150,10L85,80H115L70,135H230L185,80H215Z',C.dark,3,{f:C.green})),
 ic(rect(30,50,90,120,C.cyan),arrow(135,110,175,110),rect(190,50,90,120,'none',{s:C.cyan,sw:10}),path('M235,55V165M195,110H275',C.cyan,6)),
 ic(circ(150,90,66,'none',{s:C.amber,sw:12}),tick(152,92,32)),
 ic([C.cyan,C.violet,C.red,C.amber].map((c,i)=>rect(20+i*32,40+i*24,46,46,c)).join(''),arrow(175,95,205,95),rect(215,58,74,74,C.cyan)),
 ic(recyc(150,98,62)),
 ic(path('M20,130H280',C.wood,30),leaf(110,80,.8),path('M200,112Q190,60 220,50M200,112Q230,90 250,96',C.green,8))];
// ---------- manufacture ----------
const Lsh=(x,y,c=C.cyan,flip)=>path(flip?`M${x},${y}H${x+100}V${y+100}H${x+52}V${y+48}H${x}Z`:`M${x},${y}V${y+100}H${x+100}V${y+52}H${x+48}V${y}Z`,C.dark,3,{f:c});
const manu=svg(1130,806,hatch('m9-h',C.steel),path('M565,20V786M20,403H1110',C.line,3),
 T(1,text(280,56,'Energy used per part',{size:28}),path('M110,340H480',C.ink,5),rect(150,110,110,230,C.red),g('data-scale="1+1:1,0.55,365,340,1.4"',rect(310,110,110,230,C.green)),text(205,378,'Old',{size:26,color:C.mute}),text(365,378,'Efficient',{size:26,color:C.mute}),bolt(205,220,.9,C.dark),bolt(365,280,.7,C.dark)),
 T(2,text(850,56,'Simplify: many parts to one',{size:28}),g('data-out="2+2"',rect(640,130,150,60,C.cyan),rect(640,250,150,80,C.violet),rect(820,150,40,24,C.steel),rect(820,190,40,24,C.steel),circ(840,262,16,C.amber),circ(840,306,16,C.amber),rect(900,150,120,20,C.steel),rect(900,250,120,70,C.red)),
  T('2+2.3',path('M700,320V250H1000V320Z',C.dark,3,{f:C.cyan}),path('M1000,250Q1018,244 1012,226L960,110L936,118L984,236',C.dark,3,{f:C.cyan}),circ(1006,240,8,C.green),path('M1009,248L1012,350',C.green,3),text(850,380,'One moulding, integral hinge',{size:26,color:C.green}))),
 T(3,text(280,446,'Nest parts on the sheet',{size:28}),rect(60,480,440,220,'#24365A',{s:C.steel,sw:4,r:2}),
  Array.from({length:8},(_,i)=>{const c=i%4,row=i>>2,x=66+c*108,tx=66+(c>>1)*154+(c%2)*50;return g(`data-move="3+1.2:${tx-x},0,1.5"`,Lsh(x,488+row*104,c%2?C.amber:C.cyan,c%2))}).join(''),T('3+2.7',rect(378,486,116,208,'none',{s:C.green,sw:5,dash:'12 8',r:4}),text(436,585,'Usable\noffcut',{size:26,color:C.green}))),
 T(4,text(850,446,'Buy the nearest form',{size:28}),circ(710,580,92,'url(#m9-h)',{s:C.steel,sw:4}),circ(710,580,66,'none',{s:C.red,sw:5}),path('M650,560L690,620M680,540L745,625M725,530L765,590',C.red,6),circ(990,580,92,'url(#m9-h)',{s:C.steel,sw:4}),circ(990,580,66,C.bg,{s:C.green,sw:5}),text(710,716,'Solid bar:\ncore is swarf',{size:28,color:C.red}),text(990,716,'Tube: hardly\nany waste',{size:28,color:C.green})));
// ---------- distribution ----------
const bigL=(y,c)=>g('',rect(60,y,640,220,'#13203B',{s:c,sw:6,r:8}),path(`M712,${y+220}V${y+60}H780L830,${y+130}V${y+220}Z`,C.dark,2,{f:shade(c,.7)}),path(`M730,${y+76}H774L806,${y+126}H730Z`,C.dark,1,{f:'#CFE8FA'}),[150,240,620,760].map(x=>circ(x,y+232,32,'#1E293B',{s:C.steel,sw:8})).join(''));
const dist=svg(1130,806,
 T(1,text(60,56,'Assembled: 5 chairs, mostly air',{size:30,color:C.red,anchor:'start'}),bigL(76,C.red),[0,1,2,3,4].map(i=>chairIco(100+i*122,138,1.25)).join('')),
 T(2,text(60,400,'Flat packed: 50 chairs',{size:30,color:C.green,anchor:'start'}),bigL(420,C.green),Array.from({length:50},(_,i)=>g(`data-b="2+${(.3+i*.04).toFixed(2)}" data-fx="fade"`,rect(76+(i%5)*122,602-(i/5|0)*19,114,15,C.amber,{r:2}))).join('')),
 T(3,text(985,96,'Beyond\ndiesel',{size:30}),[['Electric',(x,y)=>plug(x,y,.7,C.green)],['Hydrogen',(x,y)=>text(x,y+16,'H₂',{size:46,color:C.cyan,weight:900})],['Biofuel',(x,y)=>leaf(x,y,.7)],['Rail, sea',(x,y)=>g('',rect(x-38,y-34,76,54,C.violet,{r:12}),rect(x-24,y-22,20,20,C.bg),rect(x+4,y-22,20,20,C.bg),path(`M${x-46},${y+36}H${x+46}`,C.steel,7))]].map(([n,f],i)=>g(`data-b="3+${(i*.4).toFixed(1)}" data-fx="pop"`,circ(985,204+i*150,50,C.panel2,{s:C.line,sw:4}),f(985,204+i*150),text(985,286+i*150,n,{size:26}))).join('')));
// ---------- use ----------
const lab=['#16A34A','#65A30D','#A3E635','#FACC15','#FB923C','#F97316','#EF4444'];
const use=svg(1130,806,
 rect(40,40,470,726,'#E8EEF8',{r:16}),text(275,96,'Energy',{size:40,color:C.dark,weight:800}),lab.map((c,i)=>g(`data-b="1+${(.2+i*.2).toFixed(1)}" data-fx="left"`,path(`M66,${128+i*86}H${200+i*32}L${232+i*32},${164+i*86}L${200+i*32},${200+i*86}H66Z`,C.dark,1,{f:c}),text(100,180+i*86,'ABCDEFG'[i],{size:42,color:C.dark,weight:900}))).join(''),
 g('data-b="2" data-fx="fade" data-move="2+0.6:0,-344,1.4"',path('M500,508H414L388,508L414,472H500V544H414L388,508Z',C.dark,2,{f:C.dark}),text(456,522,'You',{size:30})),
 T(1,rect(710,180,220,250,C.steel,{r:14}),circ(820,320,78,C.bg,{s:C.ink,sw:8}),path('M770,330Q800,304 820,330T870,330',C.cyan,8),rect(730,196,60,26,C.bg)),
 T(2,text(820,90,'Better rating,\nlower bills',{size:32,color:C.green})),
 T(3,cross(890,215,18,{w:9}),arrow(770,450,690,540,{color:C.green}),arrow(870,450,950,540,{color:C.red}),box(560,560,250,84,'Repair',{size:32,stroke:C.green}),box(840,560,250,84,'Replace',{size:32,stroke:C.red}),text(685,690,'One new pump,\nsmall impact',{size:28,color:C.green}),text(965,690,'Whole new machine,\nold one scrapped',{size:28,color:C.red})));
// ---------- repair: modular phone ----------
const PP=iso(470,470,1);
const phone=svg(1130,806,
 g('data-move="1+0.4:0,150,1.3"',isoBox(PP,-95,-170,0,190,340,18,'#64748B'),ball(...PP(82,-152,18),8,C.amber),ball(...PP(82,152,18),8,C.amber)),
 g('data-move="1+0.4:0,60,1.3"',isoBox(PP,-80,-140,20,100,250,16,C.green)),
 g('data-move="1+0.4:0,60,1.3"',isoBox(PP,34,-140,20,46,110,16,C.violet)),
 g('data-move="1+0.4:0,-40,1.3"',isoBox(PP,-88,-160,40,176,320,12,'#1F6F8F')),
 g('data-out="2+1.6"',g('data-move="1+0.4:0,-150,1.3;2+0.6:-300,-150,1"',isoBox(PP,-95,-170,56,190,340,14,C.steel),((a,b,c,d)=>path(`M${a}L${b}L${c}M${b}L${d}`,C.red,6))(PP(-60,-120,70),PP(0,0,70),PP(60,140,70),PP(70,-40,70)))),
 g('data-b="2+1.5" data-fx="fade" data-move="2+1.6:0,-250,0.1;2+1.9:0,-150,1"',isoBox(PP,-95,-170,56,190,340,14,C.cyan)),
 g('data-out="2"',T('1+1.6',label(640,242,790,200,'Screen module:\ncracked',{size:28,line:C.red}))),T('2+2.6',label(640,242,790,200,'New screen,\nsame phone',{size:28,line:C.green})),
 T('1+2',label(600,510,800,470,'Camera module',{size:28,line:C.violet}),label(260,416,190,380,'Circuit\nboard',{size:28,line:C.cyan})),
 T(3,label(309,512,230,560,'Battery:\nbought in',{size:28,line:C.green}),label(673,567,800,610,'Standard screws',{size:28,line:C.amber})));
// ---------- design for disassembly: kettle ----------
const kettle=svg(1130,806,
 path('M470,40V770',C.line,4,{dash:'14 12'}),
 g('data-move="1+0.4:0,-120,1.4"',path('M380,232Q470,146 560,232Z',C.dark,3,{f:C.violet}),rect(446,172,48,22,C.violet,{r:8}),text(470,224,'PP',{size:26,color:C.dark})),
 g('data-move="1+0.4:140,-20,1.4"',path('M566,260H640Q672,264 670,300L650,440Q640,464 566,462V426H612L632,300H566Z',C.dark,3,{f:C.violet})),
 g('data-move="1+0.4:0,-50,1.4"',path('M374,240H566L590,500H350ZM374,240L318,222L330,262L366,320Z',C.dark,3,{f:C.steel}),text(470,390,'Stainless steel',{size:26,color:C.dark})),
 g('data-move="1+0.4:0,20,1.4"',rect(366,506,208,22,C.amber,{r:8}),path('M400,528V546M540,528V546',C.amber,10)),
 g('data-move="1+0.4:0,60,1.4"',path('M344,550H596L606,596H334Z',C.dark,3,{f:C.violet}),text(470,584,'PP',{size:26,color:C.dark})),
 g('data-move="1+0.4:0,120,1.4"',[380,560].map(x=>g('',rect(x-5,604,10,30,C.ink,{r:2}),rect(x-13,632,26,12,C.ink,{r:3}))).join('')),
 T('1+1.8',label(574,537,860,540,'Heating element',{size:28,line:C.amber})),
 T(2,label(572,744,820,744,'Screws, not glue',{size:30,line:C.green}),label(795,390,900,330,'Snap-off\nhandle',{size:28,line:C.green})),
 T(3,label(604,634,860,634,'Marked PP',{size:28,line:C.violet}),text(200,330,'Few materials,\neasy to sort',{size:30,color:C.green})));
// ---------- sorting ----------
const can=(x,y,c)=>g('',rect(x-26,y-72,52,72,c,{r:8}),path(`M${x-26},${y-50}H${x+26}`,shade(c,.6),5));
const bottle=(x,y)=>path(`M${x-24},${y}V${y-52}Q${x-24},${y-68} ${x-9},${y-74}V${y-92}H${x+9}V${y-74}Q${x+24},${y-68} ${x+24},${y-52}V${y}Z`,C.dark,2,{f:C.violet});
const sort=svg(1800,806,
 conv(300,430,1240),
 bin(520,560,170,130,C.steel,'Steel'),bin(850,560,170,130,C.cyan,'Aluminium'),bin(1180,560,170,130,C.violet,'Plastics by type'),
 T(1,lorry(20,560,1,C.green),text(145,612,'Kerbside, tips,\nshop take-back',{size:28,color:C.green})),
 g('data-b="1+0.5" data-fx="fade" data-move="1+1:145,0,1.2;2+0.4:265,0,1;2+1.5:265,-166,0.4;2+2.2:265,-166,0.3;2+2.6:265,226,0.8"',can(340,430,C.steel)),
 g('data-b="1+0.7" data-fx="fade" data-move="1+1:65,0,1.2;2+0.4:245,0,1.4;3+0.4:525,0,1;3+1.5:575,-120,0.4;3+1.9:595,226,0.7"',can(340,430,C.cyan)),
 g('data-b="1+0.9" data-fx="fade" data-move="1+1:0,0,0.1;2+0.4:120,0,1.4;3+0.4:460,0,1.4;4+0.3:890,0,1.1;4+1.5:915,-40,0.3;4+1.8:925,226,0.7"',bottle(340,430)),
 T(2,rect(530,130,150,64,C.red,{r:10}),rect(530,170,30,26,C.ink,{r:2}),rect(650,170,30,26,C.ink,{r:2}),text(605,104,'1. Magnet',{size:32})),
 T(3,circ(935,447,46,C.amber,{s:C.dark,sw:4}),g('data-spin="200,935,447"',path('M935,410V484M898,447H972',C.dark,8)),text(935,180,'2. Eddy current\nthrows aluminium',{size:32}),path('M935,236V392',C.amber,3,{dash:'8 8'})),
 T(4,path('M1230,232L1190,428H1320L1280,232Z',C.red,3,{f:'#FB718533'}),rect(1210,180,90,54,C.steel,{r:8}),text(1255,104,'3. Near-infrared\nscanner',{size:32}),arrow(1352,632,1402,632,{color:C.green}),box(1410,570,360,130,'Shred, wash, melt,\nre-granulate',{size:30,stroke:C.green}),label(1500,430,1560,330,'Residue: burn\nor landfill',{side:'t',size:28,line:C.amber})));
// ---------- energy recovery and landfill ----------
const flame=(x,y,k)=>g('',path(`M${x},${y-70*k}Q${x+44*k},${y-24*k} ${x+30*k},${y}H${x-30*k}Q${x-44*k},${y-24*k} ${x},${y-70*k}Z`,C.dark,1,{f:C.amber}),path(`M${x},${y-36*k}Q${x+20*k},${y-12*k} ${x+14*k},${y}H${x-14*k}Q${x-20*k},${y-12*k} ${x},${y-36*k}Z`,C.dark,0,{f:'#FDE68A'}));
const eol=svg(1800,806,path('M900,30V776',C.line,4),
 text(440,64,'Energy recovery',{size:38,color:C.amber,weight:800}),text(1350,64,'Landfill',{size:38,color:C.red,weight:800}),
 T(1,rect(60,380,260,250,'#3B2A1A',{s:C.steel,sw:6}),flame(130,626,1.4),flame(190,626,1.8),flame(250,626,1.4),text(190,676,'Burn waste',{size:28}),
  g('data-b="1+0.8" data-fx="fade"',rect(60,220,260,150,'#1D4E6B',{s:C.cyan,sw:6}),path('M90,300Q120,280 150,300T210,300T270,300',C.cyan,6),text(190,200,'Boiler: steam',{size:28,color:C.cyan}),arrow(330,295,430,295,{color:C.cyan,w:10})),
  g('data-b="1+1.6" data-fx="fade"',circ(510,295,72,C.panel2,{s:C.steel,sw:6}),g('data-spin="150,510,295"',[0,60,120,180,240,300].map(a=>path(`M510,295L${510+60*Math.cos(a*Math.PI/180)},${295+60*Math.sin(a*Math.PI/180)}`,C.steel,12)).join('')),text(510,402,'Turbine',{size:28}),arrow(590,295,690,295,{color:C.amber,w:10}),bolt(750,295,1.3),text(750,402,'Electricity\nand heat',{size:28,color:C.amber}))),
 T(2,box(390,490,440,84,'Less waste buried',{size:30,stroke:C.green}),box(390,596,440,84,'Material lost, gases emitted',{size:30,stroke:C.red})),
 T(3,path('M930,360H1040L1100,600H1600L1660,360H1770V776H930Z',C.dark,2,{f:'#5B4630'}),path('M1040,360L1100,600H1600L1660,360Q1350,220 1040,360Z',C.dark,2,{f:'#4B5563'}),path('M1044,374L1102,600H1598L1656,374',C.ink,7),Array.from({length:22},(_,i)=>rect(1120+(i%8)*56+(i>7?18:0)+(i>15?20:0),540-(i/8|0)*70,40,34,[C.violet,C.steel,C.wood,C.cyan][i%4])).join(''),rect(930,730,840,46,'#1E5A85',{r:0}),text(1350,762,'Groundwater',{size:28})),
 T(4,[1200,1350,1500].map((x,i)=>g('data-b="4" data-fx="fade"',arrow(x,290,x,170,{color:C.red,w:8}))).join(''),text(1350,140,'Methane: a strong greenhouse gas',{size:30,color:C.red}),g('data-b="4+1.6" data-fx="fade" data-move="4+1.9:0,40,1.6"',[1190,1350,1510].map(x=>path(`M${x},640Q${x+18},668 ${x},676Q${x-18},668 ${x},640Z`,C.dark,1,{f:C.amber})).join('')),T('4+1.6',text(1690,650,'Leachate',{size:28,color:C.amber}))));
// ---------- cost graph ----------
const X=y=>150+y*110,Y=c=>680-c*.55;
const cost=svg(1130,806,axes(150,680,900,600,'Years of use','Total spent by the consumer'),[0,2,4,6,8].map(n=>text(X(n),0,'',{})).join(''),
 g('data-b="1" data-fx="draw" data-dur="2"',path(`M${X(0)},${Y(300)}L${X(8)},${Y(1020)}`,C.red,8)),T(1,text(X(7.5),Y(1020)-10,'Cheap fridge',{size:30,color:C.red,anchor:'end'}),circ(X(0),Y(300),10,C.red)),
 g('data-b="1" data-fx="draw" data-dur="2"',path(`M${X(0)},${Y(450)}L${X(8)},${Y(770)}`,C.green,8)),T(1,text(X(8),Y(770)+80,'Efficient fridge',{size:30,color:C.green,anchor:'end'}),circ(X(0),Y(450),10,C.green),label(X(0),Y(450),X(1.4),Y(760),'Higher price: the\ngreen premium',{side:'t',size:28,line:C.green})),
 T(2,circ(X(3),Y(570),15,'none',{s:C.amber,sw:6}),label(X(3),Y(570),X(3.4),Y(300),'After this point\nyou save money',{side:'b',size:28,line:C.amber}),path(`M${X(3.2)},${Y(576)}L${X(8)},${Y(1000)}V${Y(785)}Z`,C.dark,0,{f:'#34D39933'})));
// ---------- balance ----------
const weight=(x,y,w,s,c)=>g('',rect(x,y,w,64,c,{r:10}),text(x+w/2,y+43,s,{size:28,color:C.dark,weight:700}));
const bal=svg(1800,806,
 path('M900,180V690M740,700H1060',C.steel,22),
 g('data-rot="1+0.8:-7,900,190,1.4;2+2:5,900,190,1.6"',path('M400,190H1400',C.steel,18),
  g('data-rot="1+0.8:7,400,190,1.4;2+2:-5,400,190,1.6"',path('M400,190L230,520H570Z',C.line,5),path('M190,520H610',C.steel,16),
  T(1,weight(210,448,380,'New machines, R and D',C.red),weight(240,376,320,'Staff training',C.red),weight(260,304,280,'Certification',C.red))),
  g('data-rot="1+0.8:7,1400,190,1.4;2+2:-5,1400,190,1.6"',path('M1400,190L1230,520H1570Z',C.line,5),path('M1190,520H1610',C.steel,16),
  g('data-b="2" data-fx="fade"',weight(1210,448,380,'Less energy and waste',C.green),weight(1230,376,340,'Lower landfill tax',C.green)),g('data-b="2+1.3" data-fx="fade"',weight(1250,304,300,'New customers',C.green),weight(1270,232,260,'Fewer fines',C.green)))),
 circ(900,190,24,C.amber),text(400,80,'Costs now',{size:36,color:C.red}),text(1400,80,'Savings later',{size:36,color:C.green}),
 T(3,box(480,726,840,68,'Costs passed on, until economies of scale cut prices',{size:28,stroke:C.amber})));
// ---------- pillars ----------
const pil=(x,c,n,s,out)=>g(`data-b="2" data-fx="up"`,g(out?'data-out="3+0.5"':'',rect(x,300,200,330,shade(c,.75),{r:4}),[40,80,120,160].map(d=>path(`M${x+d},316V614`,shade(c,.55),6)).join(''),rect(x-16,284,232,26,c,{r:4}),rect(x-16,622,232,26,c,{r:4}),g('data-box',rect(x-14,420,228,108,C.bg,{r:8,s:c}),text(x+100,466,n,{size:28,color:c,weight:800}),text(x+100,506,s,{size:26}))));
const pillars=svg(1800,806,rect(120,650,900,40,C.steel,{r:4}),
 pil(170,C.green,'Environmental','Planet'),pil(470,C.cyan,'Social','People'),pil(770,C.amber,'Economic','Profit',1),
 g('data-b="2+0.8" data-fx="fade"',g('data-rot="3+0.6:14,686,282,1"',path('M130,280H1010L570,110Z',C.dark,3,{f:C.violet}),text(570,240,'Sustainability',{size:38,color:C.dark,weight:800}))),
 T(1,text(1400,110,'Meet our needs today…',{size:36,color:C.cyan}),man(1250,330,1.1,C.cyan),man(1350,330,1.1,C.violet),man(1450,330,.8,C.amber),man(1540,330,.6,C.green)),
 T('1+2',arrow(1400,360,1400,450,{color:C.green,w:10,head:28}),text(1400,510,'…and leave enough for theirs',{size:36,color:C.green}),man(1250,730,1.1,C.green),man(1350,730,1.1,C.green),man(1450,730,.8,C.green),man(1540,730,.6,C.green)),
 T(3,text(570,752,'Remove one and it falls',{size:34,color:C.red})));

const rc=(f)=>ic(f(150,95));
export default {num:9,title:'Designing for maintenance and the cleaner environment',chips:['Life cycle','Materials','Manufacture','Distribution','Use and repair','End of life','Costs'],
intro:'Every product has a footprint. Topic nine shows you where to shrink it, stage by stage.',scenes:[
{type:'section',ref:'9.1',title:'Cleaner design and the life cycle',sub:'Six stages, each with its own decisions',say:'Learn six stages, and you have a ready-made structure for any environmental question.'},
{type:'diagram',kicker:'9.1 Life cycle',title:'The six life-cycle stages',svg:loop,
 say:['Material selection. Manufacture. Distribution. Use. Repair and maintenance. End of life.','Every stage costs energy and materials. Ideally, the end feeds back into the start.','A life cycle assessment measures the impact at each stage, so you fix the biggest problem first.']},
{type:'cards',kicker:'9.1 Material selection',title:'Six questions to ask of any material',cols:3,cards:[{h:'Source',t:'Renewable, recycled or local? FSC timber?',svg:mats[0]},{h:'Quantity',t:'Thinner walls and ribs use less.',svg:mats[1]},{h:'Quality',t:'Good enough to last. Recycled grades may be weaker.',svg:mats[2]},{h:'Range',t:'Fewer types means easier recycling.',svg:mats[3]},{h:'Recyclability',t:'Metals, card, thermoplastics.',svg:mats[4]},{h:'Biodegradability',t:'PLA and starch, but only if composted properly.',svg:mats[5]}],
 say:['Where does it come from? Renewable, recycled and local sources do less damage.','Use less. Ribs keep a thin wall stiff.','Choose quality that lasts, because replacements double the impact.','Limit the range, so less sorting later.','Pick materials that can be recycled.','Biodegradable polymers sound perfect, but most need industrial composting.']},
{type:'diagram',kicker:'9.1 Manufacture',title:'Cleaner manufacture',svg:manu,points:[{h:'Minimise energy',t:'Efficient machines, renewable power, heat recovery.'},{h:'Simplify processes',t:'Fewer parts, fewer operations, less finishing.'},{h:'Optimum use',t:'Nest parts, re-use offcuts, fit standard components.'},{h:'Form, cost and scale',t:'Start near the final shape. Match the process to the quantity.'}],
 say:['Start with energy. Efficient machines and renewable power cut the impact of every part.','Then simplify. A box with separate hinges and screws becomes one moulding.','Nest shapes tightly and the same sheet gives you a usable offcut, not scrap.','And choose the right form. Making a pipe from solid bar turns the core into swarf. Buy tube instead.']},
{type:'question',command:'Explain',marks:3,q:'A lunch box lid is joined by a moulded integral hinge instead of a separate metal hinge. Explain **one** way this reduces its environmental impact.',model:[{t:'The whole product is made from a single polymer',mark:'1'},{t:'so no parts have to be separated at the end of its life',mark:'1'},{t:'which makes recycling cheaper and more likely to happen.',mark:'1'}],tip:'"Good for the environment" scores nothing. Say how.',tipSay:'Exam tip. Good for the environment scores nothing on its own. Say how.'},
{type:'diagram',kicker:'9.1 Distribution',title:'Stop transporting air',svg:dist,points:[{h:'Efficient packaging',t:'Minimal, recyclable, and shaped to stack.'},{h:'Reduce transport',t:'Full loads, better routes, local factories.'},{h:'Alternative fuels',t:'Cleaner vehicles, but costly, and they need charging or filling points.'}],
 say:['Assembled chairs need bulky packaging, and most of this lorry is carrying air.','Flat pack them and one trip does the work of ten. Make them locally and the trip is shorter too.','Then swap the diesel. Electric, hydrogen, biofuel, or rail and sea.']},
{type:'diagram',kicker:'9.1 Use',title:'Cleaner in use',svg:use,points:[{h:'Efficiency ratings',t:'A is best, G is worst, so buyers can compare.'},{h:'Energy efficiency',t:'LEDs, insulation, efficient motors, low standby.'},{h:'Repair or replace?',t:'Repair saves resources, if parts and labour are affordable.'}],
 say:['A fridge or washing machine can do most of its damage while you use it. The energy label makes that easy to compare.','Better insulation and motors push the rating up, and the bills down.','When it breaks, repair needs one part. Replacement needs a whole new machine. But if repair costs too much, people replace.']},
{type:'diagram',kicker:'9.1 Repair and maintenance',title:'Design it to be fixed',svg:phone,points:[{h:'Modular construction',t:'Separate units that lift out one at a time.'},{h:'Swap, not scrap',t:'Replace or upgrade one module, as in the Fairphone.'},{h:'Standard, bought in',t:'Common screws and batteries are easy to find.'}],
 say:['Modular construction builds a product from separate units, so each one lifts out.','Crack the screen, and you change the screen, not the phone.','Standardised screws need no special tools, and bought-in parts are easy to replace. The product may end up slightly bulkier.']},
{type:'question',command:'Explain',marks:4,q:'Explain **two** ways a cordless vacuum cleaner could be designed so that it is easier to repair.',model:[{t:'Use standard screws to hold the casing',mark:'1'},{t:'so the owner can open it with ordinary tools.',mark:'1'},{t:'Make the battery a separate, bought-in module',mark:'1'},{t:'so a worn battery is swapped without replacing the whole cleaner.',mark:'1'}]},
{type:'diagram',kicker:'9.1 End of life',title:'Design for disassembly',svg:kettle,points:[{h:'Comes apart fast',t:'If it takes too long, it will be shredded or dumped.'},{h:'Mechanical fixings',t:'Screws, clips and snap fits instead of adhesive.'},{h:'Few, marked materials',t:'Codes such as PP tell the recycler what it is.'}],
 say:['At end of life, a product has to come apart quickly, or nobody will bother.','So use screws and clips, not glue. Two screws out, and this kettle falls into pieces.','Keep the materials few and mark every polymer part, so each piece goes in the right pile.']},
{type:'diagram',kicker:'9.1 End of life',title:'Collect, sort, re-process',svg:sort,
 say:['First, collection. Kerbside bins, recycling centres, and shops that take back old electricals.','On the belt, a magnet lifts out the steel.','Next, an eddy current pushes aluminium away, because it conducts but is not magnetic.','Infrared scanners identify each plastic. Then it is shredded, washed, melted and granulated for use again.']},
{type:'question',command:'Multiple choice',marks:1,q:'Which method separates aluminium cans from mixed waste?',options:['Overhead magnet','Eddy current separator','Near-infrared scanner','Flotation tank'],model:[{t:'**B**: aluminium conducts, so the eddy current repels it. A magnet only lifts steel.',mark:'1',say:'B. Aluminium conducts, so the eddy current repels it. A magnet only lifts the steel.'}]},
{type:'diagram',kicker:'9.1 End of life',title:'What if you cannot recycle it?',svg:eol,
 say:['Energy recovery burns waste to make steam, which drives a turbine for electricity and heat.','That buries less, but the material is gone for good, and it releases carbon dioxide.','Landfill is the last resort. It wastes the material and takes up land, and it is taxed.','Rotting waste gives off methane, a powerful greenhouse gas. Leachate can leak out and poison groundwater.']},
{type:'section',ref:'9.2',title:'Wider issues of cleaner technology',sub:'Who pays, and what is it for?',say:'Cleaner is better. But somebody has to pay for it.'},
{type:'diagram',kicker:'9.2 Cost implications: consumer',title:'Pay more now, save later',svg:cost,points:[{h:'Costs',t:'Higher purchase price, and new habits such as sorting or returning.'},{h:'Savings',t:'Lower running costs, longer life, resale value.'}],
 say:['For the consumer, the cleaner product usually costs more to buy. That is the green premium.','But it costs less to run. Past this crossover, the cheap one becomes the expensive one.']},
{type:'question',command:'Calculate',marks:3,q:'An efficient freezer costs £130 more than a standard one, but uses 160 kWh less each year. Electricity costs 25p per kWh. Calculate the payback time in years.',say:'An efficient freezer costs one hundred and thirty pounds more than a standard one, but uses one hundred and sixty kilowatt hours less each year. Electricity costs twenty-five pence per kilowatt hour. Calculate the payback time in years.',think:12,model:[{t:'Saving per year = 160 × £0.25 = £40',mark:'1',say:'Yearly saving. One hundred and sixty times twenty-five pence is forty pounds.'},{t:'Payback time = extra cost ÷ yearly saving = 130 ÷ 40',mark:'1',say:'Divide the extra cost by the yearly saving.'},{t:'= **3.25 years**',mark:'1',say:'That gives three and a quarter years.'}]},
{type:'diagram',kicker:'9.2 Cost implications: manufacturer',title:'The manufacturer\'s balance',svg:bal,
 say:['For the manufacturer, the costs land first. New machines, research, training and certification.','The savings follow. Less energy, less waste, less tax, and customers who prefer a cleaner brand.','Until then, costs are often passed on. As volumes grow, prices fall, just as they did with LED bulbs.']},
{type:'diagram',kicker:'9.2 Sustainability',title:'Sustainability',svg:pillars,
 say:['Sustainability means designing without jeopardising the potential for people in the future to meet their needs. Learn that wording.','It stands on three pillars. Environmental, social and economic.','Lose one and it collapses. A green product nobody can afford changes nothing.']},
{type:'question',command:'Evaluate',marks:12,think:20,q:'A company plans to replace its glued kettle with a repairable, modular one costing 40% more. Evaluate the plan for the environment, consumer and manufacturer.',say:'A company plans to replace its glued kettle with a repairable, modular one costing forty per cent more. Evaluate the plan for the environment, consumer and manufacturer.',model:[
 {t:'Screwed, modular parts let a failed element be swapped, so fewer kettles are scrapped.',mark:'Point',say:'A failed element can be swapped, so fewer kettles are scrapped.'},
 {t:'It comes apart into steel and PP, so more is recycled and less goes to landfill.',mark:'Link',say:'It comes apart, so more is recycled and less is buried.'},
 {t:'But most energy is used boiling water, so a repairable kettle does little there.',mark:'Counter',say:'But most of its energy goes on boiling water, and repair does not change that.'},
 {t:'Consumers save over time by buying a part, not a new kettle.',mark:'Point',say:'Consumers save over time, by buying a part and not a kettle.'},
 {t:'But a 40% premium excludes low-income buyers, and many will not bother to repair.',mark:'Counter',say:'But the higher price shuts out some buyers, and many will not bother to repair.'},
 {t:'The maker pays for redesign, new moulds and stocking spares.',mark:'Point',say:'The maker pays for redesign, new moulds and spare parts.'},
 {t:'It gains spare-part sales, a stronger brand and readiness for right-to-repair laws.',mark:'Link',say:'In return, it sells spares, builds its brand, and is ready for right to repair laws.'},
 {t:'Overall worthwhile if spares are cheap and easy to fit, and it also boils efficiently.',mark:'Judge',say:'Overall, it is worthwhile, if spares are cheap and easy to fit, and the kettle also boils efficiently.'}],tip:'Levels marked: cover all three views, both sides, then judge.',tipSay:'Exam tip. This is levels marked. Cover all three viewpoints, both sides, then judge.'},
{type:'recap',kicker:'Recap',title:'One action for every stage',cards:[{h:'Materials',t:'Renewable or recycled, and less of it.',svg:rc((x,y)=>leaf(x,y,1.4))},{h:'Manufacture',t:'Fewer parts, less energy, tight nesting.',svg:rc((x,y)=>gear(x,y,62,10,C.cyan))},{h:'Distribution',t:'Flat pack, full loads, clean fuel.',svg:rc((x,y)=>lorry(x-120,y+60,1,C.violet))},{h:'Use',t:'High efficiency rating, long life.',svg:rc((x,y)=>plug(x,y,1.5,C.amber))},{h:'Repair',t:'Modular, standard, bought-in parts.',svg:rc((x,y)=>spanner(x,y,1.5))},{h:'End of life',t:'Disassemble and recycle first. Landfill last.',svg:rc((x,y)=>recyc(x,y,60,C.green))}],
 say:['Choose better materials, and less of them.','Make it simply.','Ship it flat and full.','Run it efficiently.','Repair it in modules.','Then take it apart and start again. Topic nine, done.']},
]};
