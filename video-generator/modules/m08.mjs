import {C,svg,g,text,box,arrow,label,iso,isoBox,cyl,ball,gear,hatch,axes,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const rect=(x,y,w,h,f,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??6}" fill="${f}" stroke="${o.s||C.dark}" stroke-width="${o.sw??2}"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.attr?' '+o.attr:''}/>`;
const path=(d,col,w=5,o={})=>`<path d="${d}" fill="${o.f||'none'}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.attr?' '+o.attr:''}/>`;
const circ=(x,y,r,f,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${o.s||C.dark}" stroke-width="${o.sw??2}"${o.attr?' '+o.attr:''}/>`;
/** person, feet at (x,y) */
const man=(x,y,k=1,col=C.cyan)=>g('',path(`M${x-11*k},${y}V${y-62*k}M${x+11*k},${y}V${y-62*k}`,shade(col,.55),16*k),path(`M${x-25*k},${y-70*k}V${y-105*k}Q${x-25*k},${y-126*k} ${x},${y-126*k}Q${x+25*k},${y-126*k} ${x+25*k},${y-105*k}V${y-70*k}Z`,C.dark,2,{f:col}),circ(x,y-150*k,20*k,'#E8B48C'));
/** person seen from above */
const manTop=(x,y,col=C.cyan)=>g('',`<rect x="${x-38}" y="${y-17}" width="76" height="34" rx="15" fill="${col}" stroke="${C.dark}" stroke-width="2"/>`,circ(x,y,14,'#5B3A22'));
/** lorry facing right, wheels on y */
const lorry=(x,y,k=1,col=C.cyan)=>g('',rect(x,y-120*k,180*k,100*k,col,{r:6*k}),path(`M${x+188*k},${y-20*k}V${y-92*k}H${x+228*k}L${x+252*k},${y-56*k}V${y-20*k}Z`,C.dark,2,{f:shade(col,.7)}),path(`M${x+200*k},${y-82*k}H${x+224*k}L${x+240*k},${y-56*k}H${x+200*k}Z`,C.dark,1,{f:'#CFE8FA'}),rect(x,y-24*k,252*k,8*k,'#475569',{r:2}),[40,150,220].map(d=>circ(x+d*k,y-14*k,17*k,'#1E293B',{s:C.steel,sw:5*k})).join(''));
/** side-view belt conveyor, belt top at y */
const conv=(x,y,w,col='#475569')=>g('',rect(x,y,w,34,col,{r:17,s:C.steel,sw:3}),Array.from({length:Math.floor(w/60)},(_,i)=>circ(x+30+i*((w-60)/Math.max(1,Math.floor(w/60)-1)),y+17,9,C.steel)).join(''));
/** floor polygon in isometric with grid */
const floor=(P,x,y,w,d,st=100)=>{let s=`<polygon points="${[P(x,y),P(x+w,y),P(x+w,y+d),P(x,y+d)].map(q=>q.map(n=>n.toFixed(1)).join()).join(' ')}" fill="#14203A" stroke="${C.line}" stroke-width="3"/>`;for(let i=x+st;i<x+w;i+=st){const a=P(i,y),b=P(i,y+d);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#22335A" stroke-width="2"/>`}for(let i=y+st;i<y+d;i+=st){const a=P(x,i),b=P(x+w,i);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#22335A" stroke-width="2"/>`}return s};
const dv=(k,dx,dy,dz=0)=>[(dx-dy)*.866*k,(dx+dy)*.5*k-dz*k].map(n=>n.toFixed(1)).join();
const T=(b,...c)=>g(`data-b="${b}" data-fx="fade"`,...c);
const bar=(x,y,w,h,f,s,o={})=>g(`data-box${o.attr?' '+o.attr:''}`,rect(x,y,w,h,f,{r:10}),s?text(x+w/2,y+h/2+(o.size||26)*.36,s,{size:o.size||26,color:o.color||C.dark,weight:700}):'');
const spark=(x,y,attr)=>g(attr,[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return path(`M${x+12*Math.cos(r)},${y+12*Math.sin(r)}L${x+(a%90?26:38)*Math.cos(r)},${y+(a%90?26:38)*Math.sin(r)}`,C.amber,5)}).join(''),circ(x,y,9,'#FFF7D6',{sw:0}));
const doc=(x,y,w,h,s,col=C.cyan)=>g('',path(`M${x},${y}H${x+w-22}L${x+w},${y+22}V${y+h}H${x}Z`,col,3,{f:'#E8EEF8'}),[0,1,2].map(i=>path(`M${x+14},${y+h*.52+i*16}H${x+w-16}`,'#94A3B8',4)).join(''),text(x+w/2-4,y+h*.34,s,{size:26,color:C.dark,weight:800}));
const cross=(x,y,r,o={})=>g(o.attr,path(`M${x-r},${y-r}L${x+r},${y+r}M${x+r},${y-r}L${x-r},${y+r}`,C.red,o.w||12));
const tick=(x,y,r,o={})=>g(o.attr,path(`M${x-r},${y}L${x-r*.25},${y+r*.75}L${x+r},${y-r*.8}`,C.green,o.w||12));

// ---------- 8.1 ----------
const oneOff=svg(1130,806,
 rect(40,640,1050,14,C.line,{r:0,sw:0}),
 // trestles
 [330,740].map(x=>path(`M${x-46},640L${x-12},552M${x+46},640L${x+12},552M${x-56},548H${x+56}`,C.wood,14)).join(''),
 path('M190,420L950,372Q900,495 760,538L235,542Z',C.dark,3,{f:C.cyan}),
 path('M206,472Q560,470 905,440L880,470Q560,502 214,502Z',C.dark,0,{f:'#E8EEF8'}),
 path('M470,402L545,318H575L610,394Z',C.dark,3,{f:'#BFE3F7'}),
 T(1,doc(70,110,170,150,'Brief',C.amber),man(330,300,1,C.amber),text(330,342,'Client',{size:28,color:C.amber}),arrow(420,230,560,290)),
 T(2,man(120,640,1.15,C.green),man(1025,640,1.15,C.green),g('data-move="2+0.4:140,-9,0.9;2+1.4:0,0,0.9;2+2.4:140,-9,0.9;2+3.4:0,0,0.9"',rect(240,380,76,34,C.wood,{r:6}),rect(262,364,32,18,'#8A5A2B'))),
 T(3,box(180,686,770,74,'All the labour is paid for by one boat',{size:32,stroke:C.amber})),
 T(1,text(800,200,'Quantity: 1',{size:44,color:C.cyan,weight:800})));
const partA=(x,y,s=1)=>g('',rect(x,y,130*s,56*s,C.cyan),circ(x+30*s,y+28*s,10*s,C.bg),circ(x+100*s,y+28*s,10*s,C.bg));
const partB=(x,y,s=1)=>g('',path(`M${x},${y+56*s}V${y+20*s}Q${x+65*s},${y-20*s} ${x+130*s},${y+20*s}V${y+56*s}Z`,C.dark,2,{f:C.violet}),circ(x+100*s,y+32*s,10*s,C.bg));
const batch=svg(1130,806,
 // pillar drill
 rect(110,90,44,430,'#64748B'),rect(70,515,360,36,'#475569'),
 g('data-move="1+1:0,62,0.6;1+1.8:0,0,0.6;2+0.6:0,62,0.5;2+1.3:0,0,0.5;2+2:0,62,0.5;2+2.7:0,0,0.5;3+2.6:0,62,0.5;3+3.3:0,0,0.5"',rect(302,120,36,170,C.steel),path('M320,290V352',C.ink,12)),
 rect(130,90,250,110,C.steel),text(255,155,'Drill',{size:30,color:C.dark}),
 rect(190,470,230,45,'#64748B'),
 g('data-out="3+0.8"',partA(220,414),path('M205,470V396H350V412',C.amber,12),path('M320,396V416',C.bg,14)),
 T('3+1.6',partB(220,414),path('M205,470V384H350V400',C.green,12)),
 g('data-out="2"',T(1,label(350,398,470,330,'Jig: no marking out',{line:C.amber,size:28}))),T('3+1.6',label(350,386,470,320,'New jig',{line:C.green,size:28})),
 // stacks
 g('data-out="3+0.8"',Array.from({length:12},(_,i)=>g(`data-b="2+${(i*.22).toFixed(2)}" data-fx="pop"`,partA(560+(i%3)*165,450-(i/3|0)*74+30))).join('')),
 Array.from({length:6},(_,i)=>g(`data-b="3+${(2.8+i*.2).toFixed(2)}" data-fx="pop"`,partB(560+(i%3)*165,480-(i/3|0)*84))).join(''),
 T(2,text(800,205,'Identical batch',{size:30,color:C.mute})),
 // time line
 T(2,text(60,606,'Time',{size:26,color:C.mute,anchor:'start'}),bar(60,624,380,76,C.cyan,'Batch A',{size:30})),T(3,bar(450,624,200,76,C.red,'Changeover',{size:28})),T('3+1.8',bar(660,624,410,76,C.violet,'Batch B',{size:30})),
 T(3,text(550,744,'Downtime: nothing is made',{size:28,color:C.red})));
const LP=iso(170,230,1);
const prod=(s,attr)=>g(attr,isoBox(LP,70+240*s,28,50,64,54,40,C.amber));
const line=svg(1130,806,
 [['Press',C.steel],['Weld',C.steel],['Paint',C.steel],['Test',C.green]].map(([n,c],i)=>g('',isoBox(LP,40+i*240,-140,0,125,115,165,c),label(...LP(100+i*240,-85,165),LP(100+i*240,-85,165)[0]+70,LP(100+i*240,-85,165)[1]-46,n,{size:30}))).join(''),
 isoBox(LP,0,0,0,960,110,50,'#5B6B85'),
 [-3,-2,-1,0,1,2,3].map(s0=>{const t0=['1+0.8','2+0.4','3+0.4'],from=Math.max(0,-s0),mv=[],sl=Math.max(0,s0);let out='';
  for(let n=from;n<3;n++){const c=s0+n;if(c>3)break;mv.push(`${t0[n]}:${dv(1,c==3?(3-sl)*240+150:(c+1-sl)*240,0)},1.4`);if(c==3)out=t0[n].replace(/\+.*/,m=>'+'+(+m.slice(1)+.8).toFixed(1))}
  return prod(sl,`${from?`data-b="${from}+${from==1?2.1:1.7}" data-fx="fade" `:''}${mv.length?`data-move="${mv.join(';')}"`:''}${out?` data-out="${out}"`:''}`)}).join(''),
 [0,1,2,3].map(i=>isoBox(LP,82+i*240,-26,128,34,100,20,i==3?C.green:C.steel)).join(''),
 T(3,text(50,590,'Ford Model T, time per chassis',{size:28,color:C.mute,anchor:'start'}),bar(50,614,410,56,C.red,'12 hours',{size:28}),text(50,740,'',{}),rect(50,686,51,56,C.green,{r:8}),text(116,724,'1.5 hours',{size:28,color:C.green,anchor:'start'})));
const lanes=[['One-off',C.green,['Client brief','Design and\nmodel','Make by hand','Test the\nactual item','Fit and hand\nover']],['Batch',C.cyan,['Design and\nset quantity','Make jigs,\nmoulds','Make every\npart A, then B','Assemble\nand sample','Change over,\nnext batch']],['High volume',C.violet,['Design for\nmanufacture','Dedicated tools\nand dies','Set up and\ntrial the line','Run non-stop,\nauto checks','Pack and\ndistribute']]];
const stages=svg(1800,806,lanes.map(([n,c,st],r)=>{const y=50+r*250;return g(`data-b="${r+1}" data-fx="fade"`,bar(30,y+20,250,140,c,n,{size:36}),st.map((t,i)=>g('',i?arrow(320+i*296-46,y+90,320+i*296-6,y+90,{color:c,w:5,head:16}):'',box(320+i*296,y+20,250,140,t,{size:30,stroke:c}))).join(''),g(`data-move="${r+1}+0.6:1184,0,${r==2?2.2:4}"`,ball(445,y+188,16,c)),path(`M320,${y+206}H1754`,C.line,4))}).join(''));
const cur=(f,x0,x1)=>{let d='';for(let x=x0;x<=x1;x+=15)d+=(d?'L':'M')+(130+x)+','+(690-f(x)).toFixed(1);return d};
const costs=svg(1130,806,axes(130,690,930,610,'Quantity made','Cost per product'),
 g('data-b="1" data-fx="draw"',path(cur(x=>520,20,900),C.green,8)),T(1,text(1040,152,'One-off',{size:30,color:C.green,anchor:'end'})),
 g('data-b="2" data-fx="draw"',path(cur(x=>120+34000/x,68,900),C.cyan,8)),T(2,text(1040,506,'Batch',{size:30,color:C.cyan,anchor:'end'})),
 g('data-b="3" data-fx="draw"',path(cur(x=>45+79000/x,140,900),C.violet,8)),T(3,text(1040,612,'High volume',{size:30,color:C.violet,anchor:'end'})),
 T('3+1.4',circ(730,513,15,'none',{s:C.amber,sw:6}),path('M730,530V690',C.amber,4,{dash:'10 10'}),label(730,500,770,360,'Break-even: the line\nnow beats the batch',{side:'t',line:C.amber,size:28})));
// ---------- 8.2 ----------
const disc=(x,y,r,c)=>g('',circ(x,y,r,c),circ(x,y,r*.35,C.bg));
const gauge=svg(1130,806,conv(40,150,1050),text(60,60,'Finished shafts, end on: 50 ± 0.1 mm',{size:32,anchor:'start',color:C.mute}),
 [0,1,2,3,4,5,6,7,8].map(i=>i==4||i==7?'':disc(100+i*116,110,40,C.steel)).join(''),
 // gap gauge
 g('',path('M480,310H523V470H527V640H480Z',C.dark,2,{f:C.amber}),path('M648,310H605V470H601V640H648Z',C.dark,2,{f:C.amber})),
 label(500,390,410,390,'GO gap: 50.1',{size:30}),label(500,560,410,560,'NO GO gap: 49.9',{size:30}),
 g('data-move="1+0.8:0,140,0.8;2+0.4:0,315,1.1;3:0,140,0.5;3+0.5:0,0,0.4"',disc(564,110,40,C.steel)),
 T('2+1.6',tick(720,430,34),text(765,440,'Goes, then stops: pass',{size:28,color:C.green,anchor:'start'})),
 g('data-move="3+0.9:-348,140,0.8;3+1.7:-348,640,1.1"',disc(912,110,34,C.red)),
 T('3+2.6',text(765,560,'Falls through both: reject',{size:28,color:C.red,anchor:'start'}),cross(720,550,26)),
 path('M490,690V788H640V690',C.red,6),text(660,765,'Scrap',{size:28,color:C.red,anchor:'start'}));
const MP=iso(370,300,.9);
const cmm=svg(1130,806,
 isoBox(MP,0,0,-60,420,340,60,'#64748B'),
 isoBox(MP,150,20,0,36,44,250,C.steel),
 isoBox(MP,110,120,0,210,130,70,C.cyan),
 [[165,185],[265,185]].map(([x,y])=>{const q=MP(x,y,70);return `<ellipse cx="${q[0]}" cy="${q[1]}" rx="24" ry="13" fill="${C.bg}"/>`}).join(''),
 isoBox(MP,150,20,250,36,310,40,C.steel),isoBox(MP,150,290,0,36,40,250,C.steel),
 g(`data-move="1+0.8:${dv(.9,0,70)},1;2+0.3:${dv(.9,0,-10)},1;2+1.6:${dv(.9,0,60)},1"`,isoBox(MP,186,120,190,34,46,120,C.amber),(q=>path(`M${q[0]},${q[1]}v96`,C.ink,7)+ball(q[0],q[1]+100,10,C.red))(MP(203,143,190))),
 label(...MP(203,143,300),440,70,'Moving bridge and probe',{size:28,side:'r'}),
 text(330,752,'Coordinate measuring machine',{size:30,color:C.mute}),
 // screen
 T(2,rect(740,190,350,310,'#0B1830',{r:16,s:C.steel,sw:8}),text(915,240,'Compare with CAD',{size:28,color:C.cyan}),rect(780,280,270,140,'none',{s:C.cyan,sw:4,dash:'10 8',r:0}),circ(850,350,28,'none',{s:C.cyan,sw:4}),circ(980,350,28,'none',{s:C.cyan,sw:4}),[[850,322],[822,350],[980,322],[952,350],[780,300],[1050,380]].map(([x,y],i)=>circ(x,y,8,C.green,{attr:`data-b="2+${(.6+i*.3).toFixed(1)}" data-fx="pop"`})).join('')),
 T(3,circ(1012,360,11,C.red),text(915,470,'Hole 0.12 mm out',{size:28,color:C.red}),arrow(915,520,915,610,{color:C.green}),box(745,620,340,90,'Machine corrects\nits own offset',{size:28,stroke:C.green})));
const qaIco=[(x,y)=>doc(x-55,y-65,110,130,'Spec'),(x,y)=>lorry(x-95,y+45,.75,C.violet),(x,y)=>gear(x,y,52,10,C.steel),(x,y)=>g('',path(`M${x-60},${y+50}V${y-10}L${x},${y-60}L${x+60},${y-10}V${y+50}Z`,C.dark,2,{f:C.wood}),rect(x-18,y+4,36,46,C.dark)),(x,y)=>man(x,y+68,.82,C.green)];
const qa=svg(1800,806,
 g('data-b="1" data-fx="fade"',rect(40,110,1720,420,'#38BDF812',{s:C.cyan,sw:5,r:30,dash:'18 12'}),text(900,80,'Quality assurance: the whole journey',{size:38,color:C.cyan,weight:800})),
 ['Design and\ndevelopment','Approved\nsuppliers','Manufacture','End-use\nperformance','Customer\nsatisfaction'].map((n,i)=>g(`data-b="1+${(.3+i*.5).toFixed(1)}"`,qaIco[i](220+i*340,270),text(220+i*340,395,n,{size:30}),i?arrow(220+i*340-220,270,220+i*340-122,270,{color:C.cyan}):'')).join(''),
 g('data-b="2" data-fx="pop"',circ(900,270,84,'none',{s:C.amber,sw:10}),path('M959,329L980,350',C.amber,18)),
 T(2,box(700,454,400,64,'Quality control: one gate',{size:28,stroke:C.amber})),
 g('data-b="3" data-fx="draw"',path('M1580,540V660H220V552',C.green,8)),T('3+1',`<polygon points="220,534 204,562 236,562" fill="${C.green}"/>`,box(560,625,680,74,'Feedback, returns and surveys improve the design',{size:26,stroke:C.green})));
const tq=['Designer','Buyer','Operator','Inspector','Driver','Manager'];
const tqm=svg(1130,806,
 circ(565,390,262,'none',{s:C.line,sw:6}),
 g('data-spin="14,565,390"',circ(565,390,262,'none',{s:C.cyan,sw:8}).replace('/>',' stroke-dasharray="60 214"/>')),
 isoBox(iso(565,380,.9),-55,-55,-40,110,110,90,C.cyan),text(565,500,'Zero defects',{size:30,color:C.green,weight:800}),
 tq.map((n,i)=>{const a=(-90+i*60)*Math.PI/180,x=565+(i%3?290:0)*Math.sign(Math.cos(a)||1)*(i%3?1:0),X=[565,860,860,565,270,270][i],Y=[190,300,570,720,570,300][i];return g(`data-b="1+${(i*.35).toFixed(2)}" data-fx="pop"`,man(X,Y,.95,i==2?C.amber:C.cyan),text(X+(i==0||i==3?90:i<3?50:-50),Y-(i==3?6:70),n,{size:28,anchor:i==4||i==5?'end':'start'}))}).join(''),
 T(2,spark(935,412,''),text(1110,640,'Sees a fault,\nstops the line',{size:28,color:C.amber,anchor:'end'})));
// ---------- 8.3 ----------
const gx=x=>250+x*82;
const gantt=svg(1130,806,
 ['Laser cut','Fold','Weld','Paint'].map((n,i)=>g('',text(225,168+i*130,n,{size:30,anchor:'end'}),path(`M250,${220+i*130}H1080`,C.line,2))).join(''),
 [0,1,2,3,4,5,6,7,8,9,10].map(i=>path(`M${gx(i)},90V610`,'#22335A',2)).join(''),['Mon','Tue','Wed','Thu','Fri'].map((d,i)=>text(gx(i*2+1),70,d,{size:26,color:C.mute})).join(''),
 T(1,[0,1,2,3].map(i=>bar(gx(i*2),104+i*130,164,52,C.cyan,'Job A')).join(''),bar(gx(2),104,82,52,C.violet,'B')),
 T(1,[1,2,3].map(i=>g('data-move="2+0.6:82,-56,1.2"',bar(gx(i*2+1),160+i*130,164,52,C.violet,'Job B'))).join('')),
 g('data-out="2+0.8"',T('1+0.8',rect(gx(3),230,82,120,'#FB718538',{r:4,sw:0}),path(`M${gx(3)},228H${gx(4)}M${gx(3)},350H${gx(4)}`,C.red,7),text(gx(5)+24,274,'Clash on Tuesday',{size:28,color:C.red,weight:800,anchor:'start'}))),
 T('2+1.8',text(gx(6)+24,270,'Clash removed',{size:28,color:C.green,anchor:'start'})),
 T(3,box(120,670,250,80,'E P O S sales'.replace(/ (?=[POS]\b)/g,''),{size:28,stroke:C.green}),arrow(376,710,436,710,{color:C.green}),box(442,670,250,80,'Schedule',{size:28}),arrow(698,710,758,710),box(764,670,300,80,'Order materials',{size:28,stroke:C.amber})));
const node=(x,n,c,ic)=>g('',rect(x-120,240,240,210,C.panel2,{s:c,sw:4,r:16}),ic(x,330),text(x,428,n,{size:30}));
const crate=(x,y,s,c=C.wood)=>g('',rect(x,y,s,s,c),path(`M${x},${y}L${x+s},${y+s}M${x+s},${y}L${x},${y+s}`,shade(c,.7),4));
const logistics=svg(1800,806,
 rect(0,630,1800,10,C.line,{r:0,sw:0}),
 T(1,node(180,'Suppliers',C.violet,(x,y)=>gear(x,y,42,10,C.violet))),T('1+0.5',node(540,'Goods in',C.cyan,(x,y)=>g('',crate(x-60,y,50),crate(x+4,y,50),crate(x-28,y-54,50)))),T('1+1',node(900,'Production',C.cyan,(x,y)=>path(`M${x-70},${y+50}V${y-20}L${x-25},${y+6}V${y-20}L${x+20},${y+6}V${y-60}H${x+66}V${y+50}Z`,C.dark,2,{f:C.cyan}))),T('1+1.5',node(1260,'Warehouse',C.cyan,(x,y)=>g('',[0,1,2].map(i=>path(`M${x-70},${y-42+i*46}H${x+70}`,C.steel,6)).join(''),[0,1,2,3,4,5].map(i=>rect(x-60+(i%3)*44,y-32+(i/3|0)*46,34,32,C.amber)).join('')))),T('1+2',node(1620,'Customers',C.green,(x,y)=>man(x,y+55,.72,C.green))),
 [360,720,1080,1440].map((x,i)=>T(2,arrow(x-48,345,x+50,345,{color:C.cyan,w:10,head:28}))).join(''),
 T(2,g('data-move="2+0.3:1440,0,4.5"',lorry(60,630,1.1,C.cyan))),T(2,text(900,694,'Materials and products flow forward',{size:32,color:C.cyan})),
 g('data-b="3" data-fx="draw"',path('M1620,230V130H180V212',C.amber,8)),T('3+1',`<polygon points="180,234 164,206 196,206" fill="${C.amber}"/>`,box(560,92,680,76,'Orders and stock data flow back',{size:32,stroke:C.amber})),
 T(3,text(900,756,'Late, lost or wrong information means late products',{size:32,color:C.amber})));
const robot=svg(1130,806,
 rect(40,680,1050,12,C.line,{r:0,sw:0}),
 // car body
 path('M540,630V520Q552,480 640,470L715,390Q730,376 760,376H890Q925,376 945,400L985,466Q1060,476 1070,520V630H1010A56,56 0 0 0 898,630H716A56,56 0 0 0 604,630Z',C.dark,3,{f:'#5B7BA6'}),
 path('M690,466L745,402H810V466ZM828,466V402H885Q905,402 915,418L945,466Z',C.dark,2,{f:C.bg}),
 circ(660,634,44,'#1E293B',{s:C.steel,sw:9}),circ(954,634,44,'#1E293B',{s:C.steel,sw:9}),
 // robot
 path('M170,680L200,590H340L370,680Z',C.dark,3,{f:'#B45309'}),
 g('data-rot="1+0.6:12,270,570,1;2+0.3:24,270,570,1;2+2.2:12,270,570,1;3+0.4:0,270,570,1"',
  path('M270,570V310',C.dark,66),path('M270,570V310',C.amber,58),circ(270,570,44,shade(C.amber,.7)),
  g('data-rot="1+0.6:2,270,310,1;2+0.3:-10,270,310,1;2+2.2:2,270,310,1;3+0.4:-8,270,310,1"',path('M270,310H560',C.dark,50),path('M270,310H560',C.amber,42),circ(270,310,38,shade(C.amber,.7)),circ(560,310,26,shade(C.amber,.7)),g('data-out="3+0.9"',path('M560,310V360',C.steel,24),path('M560,360V392',C.ink,10)),T('3+1.3',path('M560,310V350',C.steel,24),path('M530,392V354H590V392',C.green,12)))),
 spark(583,480,'data-b="1+1.6" data-fx="pop" data-out="2"'),spark(637,480,'data-b="2+1.3" data-fx="pop" data-out="2+2.2"'),
 g('data-out="2"',T('1+1.4',label(322,314,130,200,'Joints: up to\nsix axes',{side:'t',size:28}),label(608,384,680,250,'End effector:\nwelding torch',{size:28}))),
 T(2,box(700,80,370,74,'Same weld, every car',{size:30,stroke:C.green})),
 T(3,text(565,750,'Swap in a gripper, spray gun or vacuum cup',{size:30,color:C.amber})));
const bx=(c,r)=>[70+c*92,92+r*100];
const asrs=svg(1130,806,
 rect(40,712,1050,10,C.line,{r:0,sw:0}),
 Array.from({length:9},(_,i)=>path(`M${64+i*92},70V712`,'#64748B',7)).join(''),Array.from({length:7},(_,i)=>path(`M64,${158+i*100-100+100}H800`,'#64748B',7)).slice(0,6).join(''),
 Array.from({length:48},(_,i)=>{const c=i%8,r=i/8|0,[x,y]=bx(c,r);return (c==4&&r==1)?g('data-out="2+1.5"',rect(x+8,y+2,66,60,C.amber)):(i*7)%11==3?'':rect(x+8,y+2,66,60,(i*5)%3?C.wood:'#8FA3BF')}).join(''),
 conv(925,650,170),
 // crane
 g('data-move="2+0.2:-364,0,1.3;2+1.9:0,0,1.4"',rect(880,50,24,662,C.cyan),rect(860,700,64,20,C.cyan),rect(860,40,64,18,C.cyan),
  g('data-move="2+0.2:0,-400,1.3;2+1.9:0,0,1.4"',rect(800,660,120,16,C.amber),g('data-b="2+1.5" data-fx="fade" data-out="3+0.6"',rect(810,598,66,60,C.amber)))),
 g('data-b="3+0.4" data-fx="fade" data-move="3+0.8:170,0,1.6"',rect(832,588,66,60,C.amber)),
 g('data-out="2"',T(1,label(892,120,950,120,'Stacker\ncrane',{size:28}))),
 T(3,box(934,380,172,100,'Bar code\nor RFID',{size:28,stroke:C.green}),arrow(1010,486,1010,570,{color:C.green})),
 g('data-out="2"',T(1,text(430,40,'Tall racks, no forklift aisles',{size:30,color:C.mute}))),
 T(2,text(430,770,'Computer finds the bin, crane fetches it',{size:30,color:C.amber})));
const agvTop=(x,y,c=C.amber)=>g('',`<path d="M${x+62},${y-34}L${x+160},${y-74}V${y+74}L${x+62},${y+34}Z" fill="${C.green}" opacity=".28"/>`,rect(x-62,y-42,124,84,c,{r:16}),rect(x-40,y-30,76,60,C.wood),path(`M${x+48},${y-22}V${y+22}`,C.ink,6));
const st=(x,y,w,h,n,c)=>g('data-box',rect(x,y,w,h,C.panel2,{s:c,sw:4,r:14}),text(x+w/2,y+h/2+10,n,{size:30}));
const agv=svg(1130,806,rect(24,24,1082,758,'#111C33',{s:C.line,sw:4,r:18}),
 path('M200,250V400H930V250M930,400V560M200,400V560',C.steel,34,{}),path('M200,250V400H930V250M930,400V560M200,400V560',C.amber,5,{dash:'16 14'}),
 st(70,60,260,180,'Stores',C.cyan),st(800,60,260,180,'Machining',C.cyan),st(800,570,260,180,'Assembly',C.cyan),st(70,570,260,180,'Dispatch',C.green),
 T(2,label(520,400,520,250,'Buried wire, tape,\nlasers or cameras',{side:'t',size:28})),
 g('data-move="1+0.6:0,90,0.7;1+1.4:120,90,1;2+0.4:250,90,1.2;3+2.4:705,90,1.8"',agvTop(200,310)),
 g('data-move="3+0:0,-200,0.7;3+1.4:0,-340,1.2"',manTop(600,640,C.red)),text(600,696,'Person',{size:28,color:C.red,attr:'data-out="3"'}),
 T('3+0.8',text(565,540,'Person sensed: stop',{size:30,color:C.red,attr:'data-out="3+2.4"'})),T('3+2.8',text(565,540,'Path clear: go',{size:30,color:C.green})));
const fms=svg(1130,806,
 st(330,40,280,140,'CNC lathe',C.cyan),st(720,320,220,170,'CNC mill',C.cyan),st(330,630,280,140,'Inspection',C.green),st(30,320,190,170,'Buffer',C.violet),
 T(1,box(780,50,310,110,'Central\ncomputer',{size:30,stroke:C.amber}),path('M780,105H618',C.amber,5,{dash:'12 10',attr:'data-dash="60"'}),path('M1010,160V700H620',C.amber,5,{dash:'12 10',attr:'data-dash="60"'}),path('M1010,405H948',C.amber,5,{dash:'12 10'})),
 circ(470,405,74,'#334155',{s:C.steel,sw:5}),
 g('data-rot="1+1:90,470,405,1;2+0.3:180,470,405,1.1;2+2:270,470,405,1.1;3+0.4:360,470,405,1;3+2:450,470,405,1"',path('M470,405H285',C.dark,46),path('M470,405H285',C.amber,38),path('M285,405L262,384M285,405L262,426',C.steel,14),
  g('data-out="3+0.8"',circ(252,405,24,C.cyan)),T('3+1.5',rect(228,382,46,46,C.violet))),
 circ(470,405,36,shade(C.amber,.7)),
 T('1+0.4',text(560,330,'Robot',{size:28,color:C.amber})),
 T('3+1',bar(110,84,206,52,C.violet,'New tool in',{size:28})),
 T(1,g('data-move="1+0.3:0,-60,1.2"',rect(66,640,120,80,C.amber,{r:14}),rect(86,655,80,50,C.wood)),text(126,700,'AGV',{size:28,color:C.amber})));
const mc=(x,y,n,c)=>g('',rect(x,y,72,60,C.panel2,{s:c,sw:4,r:10}),text(x+36,y+41,n,{size:30,color:c}));
const cellv=svg(1800,806,
 rect(20,90,860,600,'#111C33',{s:C.line,sw:4,r:18}),rect(920,90,860,600,'#111C33',{s:C.line,sw:4,r:18}),
 text(450,60,'By process: long, tangled route',{size:34,color:C.red}),T(2,text(1350,60,'By cell: one team, one product family',{size:34,color:C.green})),
 [['Saws','S',60,130,C.cyan],['Mills','M',560,130,C.violet],['Drills','D',60,480,C.green],['Lathes','L',560,480,C.amber]].map(([n,l,x,y,c])=>g('',rect(x,y,280,170,'none',{s:C.line,sw:3,r:12,dash:'8 8'}),text(x+140,y>300?y+165:y+36,n,{size:28,color:C.mute}),[0,1,2].map(i=>mc(x+15+i*89,y+76,l,c)).join(''))).join(''),
 g('data-b="1" data-fx="draw" data-dur="3"',path('M200,272L700,546L740,272L260,546H858V676',C.red,7)),
 g('data-move="1+0.2:500,274,0.7;1+1:540,0,0.6;1+1.7:60,274,0.7;1+2.5:658,274,0.6;1+3.1:658,400,0.4"',ball(200,272,18,C.red)),
 T(2,[[960,C.cyan],[1370,C.violet]].map(([x,c],k)=>g('',rect(x,150,370,470,'none',{s:c,sw:4,r:16}),mc(x+22,200,'S',C.cyan),mc(x+22,410,'L',C.amber),mc(x+276,410,'M',C.violet),mc(x+276,200,'D',C.green),path(`M${x+122},235V440Q${x+122},530 ${x+185},530Q${x+250},530 ${x+250},440V235`,c,7),man(x+186,440,1,c),text(x+185,596,k?'Cell 2: gates':'Cell 1: chairs',{size:30,color:c}))).join('')),
 T('2+0.8',g('data-move="2+1:0,210,1;2+2:128,210,0.9;2+3:128,0,1"',ball(1082,235,18,C.amber))),
 T(3,text(1350,744,'Multi-skilled team owns quality, start to finish',{size:32,color:C.green})),
 T(1,text(450,744,'Queues build up between departments',{size:32,color:C.red})));
const segs=[[150,1],[230,0],[90,1],[320,0],[130,1],[260,0],[120,1],[300,0]];
let sx=60;const segX=segs.map(([w,v])=>{const x=sx;sx+=w+4;return [x,w,v]});
const lean=svg(1800,806,
 text(60,60,'One product, from raw material to customer',{size:32,color:C.mute,anchor:'start'}),
 (()=>{let nx=60;return segX.map(([x,w,v])=>{const dx=(nx-x).toFixed(1);nx+=(v?w:12)+4;const q=rect(x,90,w,110,v?C.green:C.red,{r:v?8:4});return g('data-b="1" data-fx="fade"',g(`data-move="3+0.3:${dx},0,1.6"`,v?q:g(`data-scale="3+0.3:${(12/w).toFixed(3)},1,${x},150,1.6"`,q)))}).join('')})(),
 T(1,rect(60,222,30,30,C.green),text(104,247,'Adds value',{size:28,color:C.green,anchor:'start'}),rect(300,222,30,30,C.red),text(344,247,'Waste: the customer will not pay for it',{size:28,color:C.red,anchor:'start'})),
 ['Transport','Inventory','Motion','Waiting','Over-\nproduction','Over-\nprocessing','Defects'].map((n,i)=>g(`data-b="2+${(i*.4).toFixed(1)}" data-fx="pop"`,rect(60+i*243,300,222,170,C.panel2,{s:C.red,sw:3,r:14}),text(171+i*243,372,n[0],{size:64,color:C.red,weight:900}),text(171+i*243,415,n,{size:28,lh:34}))).join(''),
 T('3+2',text(670,157,'Same value, far less time',{size:36,color:C.green,anchor:'start'})),
 ['Value','Value stream','Flow','Pull','Perfection'].map((n,i)=>g(`data-b="4+${(i*.6).toFixed(1)}" data-fx="left"`,path(`M${60+i*338},570H${338+i*338}L${378+i*338},640L${338+i*338},710H${60+i*338}L${100+i*338},640Z`,C.dark,2,{f:i%2?'#1E5A85':'#17466B'}),text(222+i*338,650,n,{size:32}))).join(''),
 T(4,text(900,772,'Five lean principles',{size:30,color:C.cyan})));
const jit=svg(1130,806,
 st(40,250,230,160,'Supplier',C.violet),st(860,250,230,160,'Assembly',C.cyan),rect(40,470,1050,10,C.line,{r:0,sw:0}),
 T(1,g('data-out="2"',Array.from({length:24},(_,i)=>crate(345+(i%6)*74,404-(i/6|0)*70,64)).join(''),text(565,160,'Weeks of stock: cash asleep',{size:32,color:C.red}))),
 T(2,g('data-out="4+0.6"',path('M1000,424V602H150V436',C.amber,6),g('data-b="2+0.8" data-fx="fade" data-move="2+0.9:-560,0,1.7"',rect(800,560,130,84,C.amber,{r:10}),text(865,611,'Kanban',{size:28,color:C.dark})),`<polygon points="150,416 136,442 164,442" fill="${C.amber}"/>`)),
 g('data-b="2+2.6" data-fx="fade" data-move="2+2.8:250,0,1.4;4+0.3:250,0,0.1" data-out="4"',lorry(300,468,1.05,C.cyan)),
 T(2,text(565,740,'Used one? Send a card. Get one back.',{size:32,color:C.amber,attr:'data-out="4"'})),
 T(3,g('data-out="4"',text(565,130,'Parts arrive in order of use',{size:32,color:C.green}),[0,1,2].map(i=>rect(455+i*76,170,64,50,[C.cyan,C.violet,C.amber][i])).join(''))),
 T(4,rect(40,250,230,160,'#FB718544',{s:C.red,sw:7,r:14}),text(155,220,'Strike',{size:32,color:C.red,weight:800}),text(975,220,'Line stops',{size:32,color:C.red,weight:800}),rect(860,250,230,160,'#FB718544',{s:C.red,sw:7,r:14}),text(565,740,'No buffer stock to fall back on',{size:32,color:C.red})));
const chair=svg(1130,806,
 path('M520,60V750',C.line,4,{dash:'14 12'}),
 g('data-move="1+0.4:0,-70,1.2"',path('M590,120Q640,130 632,210L610,330Q600,362 560,362H400Q380,362 380,344Q380,330 400,328H540Q566,328 572,300L584,210Z',C.dark,3,{f:C.violet})),
 g('data-move="1+0.4:0,-10,1.2"',[450,490,550,590].map(x=>g('',rect(x-10,400,20,12,C.amber,{r:2}),rect(x-5,372,10,28,C.amber,{r:1}))).join('')),
 g('data-move="1+0.4:0,20,1.2"',cyl(520,440,24,110,C.cyan),rect(508,410,24,34,C.steel)),
 g('data-move="1+0.4:0,30,1.2"',path('M520,572L350,630M520,572L690,630M520,572V640M520,572L430,640M520,572L610,640',C.violet,20)),
 g('data-move="1+0.4:0,70,1.2"',[350,430,520,610,690].map((x,i)=>g('',circ(x,i==0||i==4?664:678,19,C.cyan),circ(x,i==0||i==4?664:678,6,C.dark))).join('')),
 T('1+1.6',label(620,190,730,150,'Seat shell: made\nin-house',{size:28,line:C.violet})),
 T(2,label(594,396,730,330,'M8 bolts:\nstandardised',{size:28,line:C.amber})),
 T('2+1.8',label(544,520,730,500,'Gas lift:\nbought in',{size:28,line:C.cyan}),label(709,734,770,690,'Castors:\nbought in',{size:28,line:C.cyan})),
 T(3,box(40,300,280,110,'Tested, cheap,\nin stock',{size:30,stroke:C.green})),
 T(4,box(40,450,280,110,'Rivals can buy\nthem too',{size:30,stroke:C.red})));
const qrm=svg(1130,806,
 text(50,70,'Before: departments and queues',{size:30,color:C.mute,anchor:'start'}),
 T(1,(()=>{let x=50;return [['Order',150,C.cyan],['Queue',220,C.red],['Make',110,C.green],['Queue',330,C.red],['Ship',110,C.cyan]].map(([n,w,c])=>{const s=bar(x,95,w,84,c,n,{size:28});x+=w+6;return s}).join('')})()),
 T(1,path('M50,205V225H994V205',C.mute,4),text(522,262,'Example lead time: 10 weeks',{size:30})),
 T(2,text(50,330,'With QRM',{size:30,color:C.mute,anchor:'start'}),bar(50,350,110,84,C.cyan,'Order',{size:28}),bar(166,350,110,84,C.green,'Make',{size:28}),bar(282,350,110,84,C.cyan,'Ship',{size:28}),path('M50,460V480H392V460',C.mute,4),text(221,518,'Now: 2 weeks',{size:30,color:C.green}),g('data-b="2+0.8" data-fx="fade"',arrow(990,392,420,392,{color:C.green,w:10,head:30}),text(720,370,'Weeks saved',{size:30,color:C.green}))),
 T(3,[[60,'Cell 1'],[760,'Cell 2']].map(([x,n],k)=>g('',rect(x,560,310,210,C.panel2,{s:C.cyan,sw:4,r:16}),man(x+80,755,.75,k?C.violet:C.cyan),man(x+155,755,.75,k?C.violet:C.cyan),man(x+230,755,.75,k?C.violet:C.cyan),text(x+155,602,n,{size:28}))).join(''),path('M380,630H750',C.line,5),path('M380,720H750',C.line,5),g('data-b="3+0.4" data-fx="fade" data-move="3+0.6:230,0,1.3;3+2:230,80,0.4;3+2.5:0,80,1.3;3+3.9:0,0,0.4"',rect(390,602,130,60,C.amber),text(455,642,'POLCA',{size:28,color:C.dark}))));
const pdm=svg(1130,806,
 rect(395,210,340,390,C.panel2,{s:C.cyan,sw:6,r:22}),text(565,262,'PDM vault',{size:36,color:C.cyan,weight:800}),
 T(1,['CAD models, drawings','Bill of materials','Specifications, costs','Suppliers, test results'].map((t,i)=>g(`data-b="1+${(i*.6).toFixed(1)}" data-fx="left"`,text(565,320+i*46,t,{size:26}))).join('')),
 [[40,60,'Design'],[850,60,'Tooling'],[40,640,'Purchasing'],[850,640,'Factory']].map(([x,y,n],i)=>g('',st(x,y,240,100,n,C.steel),path(i==0?'M280,130L395,230':i==1?'M850,130L735,230':i==2?'M280,670L395,580':'M850,670L735,580',C.line,6))).join(''),
 T(2,bar(465,508,200,64,C.green,'Revision C',{size:28})),
 [[318,188,-100],[742,188,100],[318,559,-100],[742,559,100]].map(([x,y,dx])=>g(`data-b="2+0.8" data-fx="fade" data-move="2+0.9:${dx},0,1.5"`,rect(x,y,70,70,C.green,{r:10}),text(x+35,y+47,'C',{size:36,color:C.dark,weight:900}))).join(''),
 T(3,g('data-b="3" data-fx="pop"',doc(140,320,130,150,'Rev B',C.red),cross(203,424,34)),text(205,515,'Old drawing locked',{size:28,color:C.red})));
const dept=[['Sales',90,100],['Stock',90,360],['Purchasing',90,620],['Production',810,100],['Finance',810,360],['Logistics',810,620]],act=['Order in','Stock minus one','Re-order parts','Slot booked','Invoice raised','Van booked'];
const erp=svg(1130,806,
 dept.map(([n,x,y],i)=>g('',path(`M${i<3?x+230:x},${y+45}L${i<3?470:660},${i%3==0?340:i%3==1?403:470}`,C.line,7),st(x,y,230,90,n,C.cyan))).join(''),
 circ(565,403,128,C.panel2,{s:C.amber,sw:8}),text(565,380,'One shared\nreal-time\ndatabase',{size:30,weight:800}),
 g('data-b="1+0.5" data-fx="fade" data-move="1+0.8:150,195,1.3" data-out="1+2.2"',ball(320,145,20,C.amber)),
 T(1,text(205,235,act[0],{size:28,color:C.amber})),
 [1,2,3,4,5].map((i,k)=>{const [n,x,y]=dept[i],ex=i<3?320:810,ey=y+45,s0=i<3?470:660,s1=i%3==0?340:i%3==1?403:470;return g(`data-b="2" data-fx="fade" data-move="2+0.2:${ex-s0},${ey-s1},1.1" data-out="2+1.8"`,ball(s0,s1,18,C.green))+T('2+'+(1.3+k*.3).toFixed(1),text(x+115,y+135,act[i],{size:28,color:C.green}))}).join(''));
const cb=[['Design',C.cyan,300],['Engineering',C.violet,320],['Sourcing',C.amber,240],['Tooling',C.steel,280],['Marketing',C.green,240]];
const conc=svg(1800,806,
 T(1,text(60,70,'Sequential: over the wall',{size:34,color:C.red,anchor:'start',attr:'data-out="2"'})),T(2,text(60,70,'Concurrent: all together',{size:34,color:C.green,anchor:'start'})),
 (()=>{let x=200;return cb.map(([n,c,w],i)=>{const tx=200+i*85,s=g(`data-b="1+${(i*.5).toFixed(1)}" data-fx="fade"`,g(`data-move="2+0.4:${tx-x},0,1.6"`,bar(x,120+i*92,w,72,c,n,{size:30})));x+=w+18;return s}).join('')})(),
 path('M200,600H1740',C.ink,5),text(210,642,'Time',{size:28,color:C.mute,anchor:'start'}),
 T('1+2.4',path('M1652,100V600',C.red,5,{dash:'12 10'}),text(1652,646,'Launch',{size:30,color:C.red})),
 T('2+2',path('M790,100V600',C.green,5,{dash:'12 10'}),text(790,646,'Launch',{size:30,color:C.green}),arrow(1640,570,810,570,{color:C.green,w:9,head:28}),text(1225,548,'Shorter time to market',{size:32,color:C.green})),
 T(3,[C.cyan,C.violet,C.amber,C.steel,C.green].map((c,i)=>man(1110+i*105,430,1.35,c)).join(''),text(1320,166,'One multi-disciplinary team',{size:32}),box(60,690,1680,86,'Boeing 777: whole aircraft assembled in CAD, clashes found before metal was cut',{size:34,stroke:C.amber})));
// question art
const fit=svg(1000,380,hatch('q8-h',C.cyan),rect(140,40,720,90,'url(#q8-h)',{r:0,s:C.cyan}),rect(140,250,720,90,'url(#q8-h)',{r:0,s:C.cyan}),rect(60,142,880,96,C.steel,{r:4}),path('M40,190H960',C.dark,3,{dash:'30 10 6 10'}),text(500,180,'Shaft: 24.00 ± 0.05 mm',{size:32,color:C.dark,weight:800}),g('',rect(330,60,340,50,C.bg,{s:C.cyan}),text(500,96,'Hole: 24.12 ± 0.03 mm',{size:28})));
const ic=(...c)=>svg(300,190,...c);
const icons=[ic(partA(20,20),partA(20,100),partB(165,20,.9),partB(165,100,.9)),ic(circ(130,85,62,'none',{s:C.amber,sw:12}),path('M175,130L225,178',C.amber,18),tick(130,88,28)),ic(path('M60,180V60',C.amber,34),path('M60,60H200',C.amber,26),circ(60,60,24,'#B45309'),path('M200,60V110',C.steel,12),rect(170,112,60,50,C.wood)),ic(lorry(20,170,1,C.cyan),crate(226,20,44)),ic([0,1,2].map(i=>rect(20+i*70,30+i*50,130,36,[C.cyan,C.violet,C.green][i])).join('')),ic([[60,50],[240,50],[60,150],[240,150]].map(([x,y])=>path(`M150,100L${x},${y}`,C.line,7)+circ(x,y,24,C.cyan)).join(''),circ(150,100,38,C.amber))];

export default {num:8,title:'Features of manufacturing industries',chips:['Scales of production','Quality systems','Robots and handling','FMS and cells','Lean and JIT','QRM, PDM, ERP','Concurrent'],
intro:'How do factories make things fast, right and cheaply? Topic eight takes you from a single handmade boat to a fully automated plant.',scenes:[
{type:'section',ref:'8.1',title:'Methods of production',sub:'One-off, batch and high volume',say:'Start with scale. How many you make decides everything else.'},
{type:'diagram',kicker:'8.1 Methods of production',title:'One-off production',svg:oneOff,points:[{h:'Bespoke',t:'One product, made to a client\'s own specification.'},{h:'Skilled and flexible',t:'Craftspeople, general tools. Easy to change the design.'},{h:'High unit cost',t:'Slow, labour intensive, no **economies of scale**.'}],
 say:['One-off means a single product, built to one client\'s brief. A custom speedboat, a wedding dress, a prototype.','Highly skilled people use general-purpose tools, so almost any change is possible.','But one customer pays for every hour, so the unit cost is very high.']},
{type:'diagram',kicker:'8.1 Methods of production',title:'Batch production',svg:batch,points:[{h:'Set quantity',t:'Jigs, templates and moulds make every part match.'},{h:'Flexible kit',t:'Skilled or semi-skilled staff, general machines, CNC.'},{h:'Changeover',t:'Resetting causes **downtime**. Unit cost is medium.'}],
 say:['Batch production makes a set quantity. A jig holds each part, so nobody marks out twice.','Fifty identical parts come off quickly, using general machines.','Then the jig is swapped for the next product. That changeover is downtime, and it costs money.']},
{type:'diagram',kicker:'8.1 Methods of production',title:'High-volume production',svg:line,points:[{h:'Dedicated line',t:'Specialised machines and robots, fed by a conveyor.'},{h:'Tiny unit cost',t:'Huge tooling cost, shared by thousands or millions.'},{h:'Inflexible',t:'Repetitive work. Retooling is slow and expensive.'}],
 say:['High volume puts the product on a moving line. Each station does one job, again and again.','Tooling costs a fortune, but it is shared across thousands or millions of products.','Ford cut a chassis from twelve hours to about one and a half. The price was repetitive work and little choice.']},
{type:'diagram',kicker:'8.1 Stages',title:'The stages change with the scale',svg:stages,
 say:['One-off follows the client. Brief, design, make, test the actual item, then hand it over.','Batch adds a tooling stage. Make the jigs, run the batch, check a sample, then change over and repeat.','High volume puts the effort up front. Months go into tooling and trials, then the line simply runs.']},
{type:'diagram',kicker:'8.1 Choosing the scale',title:'Why quantity decides the method',svg:costs,points:[{h:'One-off',t:'No tooling to pay for, but every item costs the same high labour.'},{h:'Batch',t:'Jigs are shared across the batch, so cost falls.'},{h:'High volume',t:'Worst for small runs. Best past the **break-even** quantity.'}],
 say:['Plot the cost of each product. One-off stays high, because the labour never shrinks.','Batch falls quickly, as the jigs are shared out.','High volume starts terribly, then wins once you pass break-even. That is economies of scale.']},
{type:'question',command:'Explain',marks:3,q:'A small workshop has an order for 60 identical oak stools. Explain **one** reason why batch production is suitable.',say:'A small workshop has an order for sixty identical oak stools. Explain one reason why batch production is suitable.',model:[{t:'Jigs and templates can be made once and reused for all 60 stools',mark:'1',say:'Jigs and templates can be made once and reused for all sixty stools,'},{t:'so parts do not need to be marked out individually',mark:'1'},{t:'which cuts labour time and lowers the unit cost.',mark:'1'}],tip:'Link to the context: a small workshop, and a quantity of 60.',tipSay:'Exam tip. Use the context. Small workshop, sixty stools.'},

{type:'section',ref:'8.2',title:'Quality monitoring systems',sub:'QC, QA, TQM and ISO 9000',say:'Next, quality. Three systems, and examiners love to see you mix them up.'},
{type:'diagram',kicker:'8.2 Quality control',title:'Quality control finds faults',svg:gauge,points:[{h:'Inspect and test',t:'Check materials, parts and products against a standard.'},{h:'Tolerance',t:'The variation you will accept from the stated size.'},{h:'Limits of QC',t:'Slows production, tests may destroy products, and **sampling** misses faults.'}],
 say:['Quality control means inspecting and testing. Pull a shaft off the line and drop it in a gauge.','It passes the go gap and stops at the no go gap. So it is inside tolerance.','This one falls straight through. It is undersized, so reject it. But if you only sample, others slip past.']},
{type:'diagram',kicker:'8.2 Quality control',title:'Computer-aided testing',svg:cmm,points:[{h:'Touch or laser probe',t:'Maps points on the part in 3D.'},{h:'Automatic check',t:'Cameras check labels and colour. X-ray finds hidden flaws.'},{h:'Feedback',t:'Fast and tireless, but costly, and it needs calibrating.'}],
 say:['Computer-aided testing replaces the human eye. A probe touches the part and logs exact positions.','Software compares every point with the CAD model, in seconds, without getting tired.','If a hole starts to drift, the machine is corrected before scrap piles up.']},
{type:'question',command:'Calculate',marks:4,think:14,svg:fit,q:'A shaft runs in a hole, sized as shown. Calculate the **minimum** and **maximum** clearance.',model:[{t:'Smallest hole 24.12 − 0.03 = 24.09. Largest shaft 24.00 + 0.05 = 24.05',mark:'1',say:'For minimum clearance, take the smallest hole and the largest shaft.'},{t:'Minimum clearance = 24.09 − 24.05 = **0.04 mm**',mark:'1',say:'That gives nought point nought four millimetres.'},{t:'Largest hole 24.15. Smallest shaft 23.95',mark:'1',say:'For maximum, take the largest hole and the smallest shaft.'},{t:'Maximum clearance = 24.15 − 23.95 = **0.20 mm**',mark:'1',say:'That gives nought point two millimetres.'}]},
{type:'diagram',kicker:'8.2 Quality assurance',title:'Quality assurance prevents faults',svg:qa,
 say:['Quality assurance covers the whole journey, from design and development, through manufacture, to how happy the customer is.','Quality control is just one gate inside it. Control detects faults. Assurance stops them happening.','Customer feedback goes back into the design, so each version improves. The cost is time, training and paperwork.']},
{type:'diagram',kicker:'8.2 Total Quality Management',title:'TQM makes quality everyone\'s job',svg:tqm,points:[{h:'Every stage',t:'Everyone owns quality. Right first time, **kaizen**.'},{h:'Good for staff',t:'Training, teamwork, a real say, job satisfaction.'},{h:'Hard on staff',t:'Extra responsibility and pressure. Needs full commitment.'}],
 say:['Total Quality Management goes further. Every employee, at every stage, is responsible for quality.','An operator who sees a fault can stop the line. That brings training, trust and job satisfaction.','But it also brings pressure, and it fails unless managers commit too.']},
{type:'table',kicker:'8.2 Quality systems',title:'Know which system is which',head:['System','What it does','Strength','Weakness'],widths:[17,33,26,24],rows:[['QC','Inspects and tests the product','Stops faulty goods leaving','Finds faults too late'],['QA','Plans quality into every stage','Prevents faults, traceable','Paperwork and audits'],['TQM','Makes every employee responsible','Constant improvement','Needs a culture change'],['ISO 9000','Standards for quality management','Certificate wins contracts','Cost of certification']],
 say:['Quality control inspects the product.','Quality assurance plans the process.','T Q M changes the people.','And ISO 9000 is the international family of standards. Outside auditors certify your system, which helps win big contracts.']},
{type:'question',command:'Explain',marks:4,q:'A tool manufacturer introduces TQM. Explain **two** ways this could affect its production staff.',say:'A tool manufacturer introduces T Q M. Explain two ways this could affect its production staff.',model:[{t:'Staff become responsible for checking their own work',mark:'1'},{t:'so they feel trusted, which improves motivation.',mark:'1'},{t:'Staff need training in problem solving and quality methods',mark:'1'},{t:'so they gain skills, but spend time away from production.',mark:'1'}],tip:'Two ways means two separate point-and-link pairs.'},

{type:'section',ref:'8.3',title:'Modern manufacturing systems',sub:'Accuracy and efficiency at small, medium and large scale',say:'Now the big one. The systems that make modern factories accurate and efficient.'},
{type:'diagram',kicker:'8.3 Production scheduling',title:'Scheduling: who, what and when',svg:gantt,points:[{h:'The plan',t:'Which job, on which machine, at what time.'},{h:'Balanced work',t:'Less downtime and less half-finished stock.'},{h:'Weak point',t:'Software costs money and needs **accurate data**.'}],
 say:['A production schedule books jobs onto machines. Here, two jobs both want the folder on Tuesday.','Shift job B by half a day and the clash disappears. Now each machine finishes one job, then starts the next.','Scheduling software links to sales data and orders materials to match. Bad data in means a bad plan out.']},
{type:'diagram',kicker:'8.3 Production logistics',title:'Logistics: moving it all',svg:logistics,
 say:['Logistics organises the whole supply chain, from suppliers, through the factory, to customers.','Materials and products move forward, in the right quantity, to the right place, at the right time.','Information moves the other way. If it is wrong, the lorry is too.']},
{type:'diagram',kicker:'8.3 Robotics',title:'Robots on production lines and cells',svg:robot,points:[{h:'Programmable arm',t:'Welds, paints, assembles, packs, day and night.'},{h:'Advantages',t:'Accurate, repeatable, fast. Takes on hazardous jobs.'},{h:'Disadvantages',t:'High cost, skilled programmers, job losses. One breakdown stops the line.'}],
 say:['An industrial robot is a programmable arm. Its end effector is the tool on the wrist.','It puts the same weld in the same place on every car, all night, in fumes no person should breathe.','Change the tool and program, and it does a new job. But it is expensive, and one breakdown can stop the whole line.']},
{type:'diagram',kicker:'8.3 Materials handling',title:'Automated storage and retrieval (ASRS)',svg:asrs,points:[{h:'High density',t:'Tall racks and narrow aisles save floor space.'},{h:'Computer controlled',t:'Crane drives and lifts together. Fast, accurate, 24/7.'},{h:'Always counted',t:'Stock is tracked, but set-up is costly and complex.'}],
 say:['In an A S R S, nobody walks the aisles. Racks go right up to the roof.','The computer knows where every bin is. The crane drives and lifts at once, then brings it back.','Each bin is scanned, so stock records stay accurate. The catch is a big investment, and trouble if it breaks down.']},
{type:'diagram',kicker:'8.3 Materials handling',title:'Automatic guided vehicles (AGVs)',svg:agv,points:[{h:'Driverless',t:'Battery vehicles carry parts between stores and machines.'},{h:'Guided',t:'Routes can be changed as the factory changes.'},{h:'Safe, but costly',t:'Sensors stop it. Needs clear floors and maintenance.'}],
 say:['An A G V is a driverless vehicle that moves parts between stores and machines.','It follows a buried wire, magnetic tape, lasers or cameras.','If someone steps out, sensors stop it. Fewer accidents, and it works round the clock.']},
{type:'question',command:'Explain',marks:4,q:'A furniture factory replaces its forklift trucks with AGVs. Explain **two** benefits to the manufacturer.',say:'A furniture factory replaces its forklift trucks with A G Vs. Explain two benefits to the manufacturer.',model:[{t:'AGVs need no driver and can run day and night',mark:'1',say:'A G Vs need no driver and can run day and night,'},{t:'so labour costs fall and machines are never short of parts.',mark:'1'},{t:'Sensors detect people and obstacles',mark:'1'},{t:'so there are fewer collisions, injuries and damaged panels.',mark:'1'}]},
{type:'diagram',kicker:'8.3 Flexible manufacturing',title:'Flexible manufacturing system (FMS)',svg:fms,points:[{h:'Linked machines',t:'CNC machines, robots and AGVs under one computer.'},{h:'Hands-off',t:'Parts pass between machines without waiting.'},{h:'Quick switch',t:'Small batches pay. Very expensive, needs skilled staff.'}],
 say:['A flexible manufacturing system links C N C machines, robots and A G Vs to one computer.','The robot loads the lathe, then the mill, then inspection, with no queues.','A new order comes in. Load a new program, swap the tool, and carry on. That makes small, varied batches affordable.']},
{type:'diagram',kicker:'8.3 Modular and cell production',title:'Why cells beat departments',svg:cellv,
 say:['Group machines by type, and parts zigzag across the factory, queuing at every stop.','Modular, or cell, production puts everything one product family needs in one place. The route shrinks to a U.','A multi-skilled team owns the whole product, so quality and motivation rise. The price is training, and duplicated machines.']},
{type:'diagram',kicker:'8.3 Lean manufacturing',title:'Lean: cut the waste, keep the value',svg:lean,
 say:['Lean manufacturing comes from Toyota. Look at one product\'s journey, and most of it adds nothing.','Seven wastes. Transport, inventory, motion, waiting, over-production, over-processing, defects. Remember TIMWOOD.','Strip them out, and the same product takes a fraction of the time.','Do it with five principles. Value, value stream, flow, pull, perfection.']},
{type:'diagram',kicker:'8.3 Lean and JIT',title:'Just-in-time (JIT)',svg:jit,points:[{h:'Old way: just in case',t:'Large stocks fill space and tie up money.'},{h:'Pull',t:'A **kanban** signal orders only what was used.'},{h:'Benefits',t:'Less storage and waste, better cash flow.'},{h:'Risk',t:'Totally reliant on suppliers and transport.'}],
 say:['Traditional factories hold weeks of stock, just in case. That is money sitting on shelves.','With just in time, using a part sends a kanban card back. The card pulls in the next delivery.','So there is less storage, less damage, and more cash in the business.','But one strike or storm, and the line stops. There is no buffer.']},
{type:'question',command:'Multiple choice',marks:1,q:'What does a kanban signal do?',options:['Checks a part against its CAD model','Triggers more parts when some are used','Guides an AGV round the factory','Lists every part in a product'],model:[{t:'**B**: it triggers more parts when some are used. Demand pulls production.',mark:'1',say:'B. It triggers more parts only when some are used. Demand pulls production.'}]},
{type:'diagram',kicker:'8.3 Standardised and bought-in parts',title:'Do not make what you can buy',svg:chair,points:[{h:'Look inside a chair',t:'Only some parts are unique to this maker.'},{h:'Standardised',t:'Agreed sizes that fit many products.'},{h:'Benefits',t:'Bulk prices, no tooling, faster to market, easy repair.'},{h:'Drawbacks',t:'Less control of supply and quality, less unique.'}],
 say:['Pull an office chair apart. This maker only makes the shell and the base.','The bolts are standardised, to agreed sizes. The gas lift and castors are bought in from specialists.','They arrive tested and cheap, because the supplier makes millions.','The downside? You depend on that supplier, and rivals can fit the same parts.']},
{type:'diagram',kicker:'8.3 Quick response manufacturing',title:'QRM attacks lead time',svg:qrm,points:[{h:'Mostly waiting',t:'Little of the lead time is actual making.'},{h:'Quick response',t:'Customised, low-volume goods, made to order.'},{h:'How',t:'Multi-skilled cells and card signals. Needs retraining, and struggles with sudden surges.'}],
 say:['Lead time runs from order to delivery. In most firms, the product spends it waiting.','Quick response manufacturing cuts the waiting everywhere, even in the office. That suits custom, low-volume products.','Flexible cells pass cards between them to control the flow. Zara uses quick response to get new styles into shops within weeks.']},
{type:'question',command:'Discuss',marks:9,think:20,q:'A garden furniture maker holds large stocks of timber and finished goods. It plans to change to lean manufacturing with JIT. Discuss the likely effects on the manufacturer.',say:'A garden furniture maker holds large stocks of timber and finished goods. It plans to change to lean manufacturing with just in time. Discuss the likely effects on the manufacturer.',model:[
 {t:'Less stock means less warehouse space, so rent falls or space is freed for production.',mark:'Point',say:'Less stock means less storage space, so costs fall.'},
 {t:'Less capital is tied up, improving cash flow for new tooling or designs.',mark:'Link',say:'Less money is tied up, so cash flow improves.'},
 {t:'Timber is not left to warp, rot or go out of date, so waste is reduced.',mark:'Point',say:'Timber is not left to warp or rot, so there is less waste.'},
 {t:'Kanban matches output to orders, avoiding unsold furniture.',mark:'Link',say:'Kanban matches output to orders, so furniture is not left unsold.'},
 {t:'However, garden furniture is seasonal. A sudden warm spell could leave no stock to sell.',mark:'Counter',say:'However, demand is seasonal. A warm spell could leave nothing to sell.'},
 {t:'Late timber stops the line, so reliable suppliers are essential.',mark:'Counter',say:'And one late timber delivery stops the line.'},
 {t:'Staff need training in kaizen and quality, which costs time at first.',mark:'Point',say:'Staff also need training, which costs time at first.'},
 {t:'Overall, likely to benefit if suppliers are reliable and a small buffer covers peak season.',mark:'Judge',say:'So overall, it should pay off, if suppliers are reliable and a small buffer covers the summer peak.'}],tip:'Levels marked: balance both sides and tie each point to this maker.',tipSay:'Exam tip. This is levels marked. Balance both sides, and keep tying it to this maker.'},
{type:'diagram',kicker:'8.3 Data integration',title:'Product data management (PDM)',svg:pdm,points:[{h:'One vault',t:'All product data, stored securely in one place.'},{h:'Latest version',t:'Everyone sees the same approved revision.'},{h:'Fewer errors',t:'Costs money and needs staff to log data carefully.'}],
 say:['Product data management keeps everything about a product in one secure vault. Drawings, parts lists, costs, test results.','Change a drawing to revision C, and every department gets revision C.','Nobody cuts metal from an old drawing, so there are fewer expensive mistakes.']},
{type:'diagram',kicker:'8.3 Data integration',title:'Enterprise resource planning (ERP)',svg:erp,points:[{h:'Whole business',t:'One system links every department.'},{h:'Instant update',t:'No double entry. Supports JIT and QRM.'},{h:'Risky to install',t:'Costly, slow, needs training. **Hershey**, 1999: orders could not ship.'}],
 say:['P D M runs the product. E R P runs the whole business. One order goes in at sales.','Instantly, stock drops, parts are ordered, production is booked, the invoice is raised and the van is arranged.','But it is costly and complex. Hershey rushed its system in, and could not ship its Halloween chocolate.']},
{type:'diagram',kicker:'8.3 Concurrent manufacturing',title:'Concurrent beats sequential',svg:conc,
 say:['In sequential manufacturing, each department finishes, then passes the work on. A late problem sends it all the way back.','Concurrent manufacturing overlaps the tasks. Same work, much shorter time to market.','One team spots problems early, when they are cheap to fix. It does demand excellent communication and shared data.']},
{type:'question',command:'Explain',marks:3,q:'Explain **one** way concurrent manufacturing can reduce the cost of developing an electric scooter.',model:[{t:'Production engineers work alongside designers from the start',mark:'1'},{t:'so parts that are hard to make are spotted while still on screen',mark:'1'},{t:'which avoids paying to rework expensive mould tools later.',mark:'1'}]},
{type:'recap',kicker:'Recap',title:'Topic 8 in six pictures',cards:[{h:'Scale',t:'One-off, batch, high volume. Quantity decides.',svg:icons[0]},{h:'Quality',t:'QC finds, QA prevents, TQM involves everyone.',svg:icons[1]},{h:'Automation',t:'Robots, ASRS, AGVs and FMS.',svg:icons[2]},{h:'Lean and JIT',t:'Cut waste, pull stock, trust suppliers.',svg:icons[3]},{h:'Speed',t:'QRM cuts lead time. Concurrent overlaps tasks.',svg:icons[4]},{h:'Data',t:'PDM for the product, ERP for the business.',svg:icons[5]}],
 say:['Quantity picks the method.','Control finds faults, assurance prevents them, T Q M involves everyone.','Automation adds speed and accuracy, at a price.','Lean removes waste, but leans hard on suppliers.','Q R M and concurrent working buy time.','And shared data holds it all together. Topic eight, done.']},
]};
