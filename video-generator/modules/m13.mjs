import {C,svg,g,text,box,arrow,label,iso,isoBox,cyl,ball,axes,shade} from '../lib/draw.mjs';
const ico=(...c)=>svg(300,190,...c);
const ln=(x1,y1,x2,y2,c=C.cyan,w=6,x='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const pth=(d,c=C.cyan,w=6,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const fil=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const rect=(x,y,w,h,f,s='none',r=0,sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const person=(x,y,k=1,c=C.cyan)=>`<g><circle cx="${x}" cy="${y}" r="${26*k}" fill="${c}"/><path d="M${x-46*k},${y+96*k}v${-24*k}a${46*k},${42*k} 0 0 1 ${92*k},0v${24*k}Z" fill="${shade(c,.75)}"/></g>`;
const L=(x,y,s,o={})=>text(x,y,s,{anchor:'start',size:32,...o});
/** dimension line with two heads */
const dim=(x1,y1,x2,y2,s,tx,ty,attr='',c=C.mute)=>{const mx=(x1+x2)/2,my=(y1+y2)/2;return g(attr,arrow(mx,my,x1,y1,{w:3,head:16,color:c}),arrow(mx,my,x2,y2,{w:3,head:16,color:c}),text(tx,ty,s,{size:28}))};
const tri=(x,y,a,c,s=30)=>`<polygon points="${[[0,0],[-s,-s*.55],[-s,s*.55]].map(([u,v])=>`${(x+u*Math.cos(a)-v*Math.sin(a)).toFixed(1)},${(y+u*Math.sin(a)+v*Math.cos(a)).toFixed(1)}`).join(' ')}" fill="${c}"/>`;
const arcA=(cx,cy,r,a1,a2,b,c=C.amber,w=9)=>{const q=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)],[x1,y1]=q(a1),[x2,y2]=q(a2),[tx,ty]=q(a2+4);return g(`data-b="${b}" data-fx="draw"`,pth(`M${x1.toFixed(1)},${y1.toFixed(1)}A${r},${r} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}`,c,w))+g(`data-b="${b}+1" data-fx="fade"`,tri(tx,ty,(a2+96)*Math.PI/180,c))};

// ---------- percentages: packs of ten ----------
const packs=svg(1130,806,
 [0,1,2,3,4].map(p=>{const x=62+p*206,y=190;return g(`data-b="${p<4?1:2}" data-fx="fade"`,rect(x,y,182,400,C.panel,C.line,16,4))+Array.from({length:10},(_,i)=>{const n=p*10+i,cx=x+18+(i%2)*76,cy=y+16+Math.floor(i/2)*76;return n<46?g(`data-b="${n<40?'1+0.4':'2+0.3'}" data-fx="fade"`,rect(cx,cy,68,64,n<40?shade(C.cyan,.75):C.amber,C.dark,8)):g('data-b="2+1.5" data-fx="fade"',rect(cx,cy,68,64,'none',C.line,8,3))}).join('')}).join(''),
 text(460,130,'40 needed',{size:36,weight:800,color:C.cyan,attr:'data-b="1"'}),
 text(977,130,'+ 6 waste',{size:36,weight:800,color:C.amber,attr:'data-b="2+0.3"'}),
 text(565,670,'40 × 1.15 = 46 brackets',{size:38,weight:800,attr:'data-b="2"'}),
 text(565,735,'46 ÷ 10 = 4.6, so buy 5 packs',{size:38,weight:800,color:C.green,attr:'data-b="3"'}));

// ---------- ratio ----------
const stool=(x,y,k)=>rect(x,y,150*k,14*k,C.wood,C.dark,4*k,2)+fil(`M${x+14*k},${y+14*k}h${14*k}l${-12*k},${136*k}h${-12*k}Z`,shade(C.wood,.75))+fil(`M${x+136*k},${y+14*k}h${-14*k}l${12*k},${136*k}h${12*k}Z`,shade(C.wood,.75))+rect(x+18*k,y+90*k,114*k,9*k,shade(C.wood,.9),C.dark,2,1);
const ratio=svg(1800,806,ln(900,60,900,746,C.line,3),
 text(440,80,'Scale 1 : 5',{size:36,weight:800,color:C.cyan}),
 rect(80,440,240,220,'#F1F5F9',C.steel,4),stool(148,498,.7),arrow(290,550,290,498,{color:'#334155',w:4,head:14}),arrow(290,550,290,603,{color:'#334155',w:4,head:14}),text(200,710,'Drawing: 90 mm',{size:30}),
 g('data-b="1+1.5" data-fx="fade"',arrow(345,520,445,520),text(395,490,'× 5',{size:34,weight:800,color:C.amber}),stool(490,265,2.55),dim(465,265,465,650,'',0,0),text(690,710,'Real: 450 mm',{size:32,weight:800,color:C.green})),
 g('data-b="2" data-fx="fade"',text(1350,80,'Resin : hardener = 5 : 1',{size:36,weight:800,color:C.cyan}),text(1350,130,'900 g needed',{size:30,color:C.mute})),
 [0,1,2,3,4].map(i=>g(`data-b="2+${.4+i*.2}"`,cyl(1150,560-i*74,95,62,C.cyan))).join(''),g('data-b="2+1.6"',cyl(1500,560,95,62,C.amber)),
 text(1480,290,'6 parts in total\n900 ÷ 6\n= 150 g each',{size:32,attr:'data-b="3"',weight:700}),
 text(1150,712,'5 × 150 = 750 g',{size:32,weight:800,color:C.green,attr:'data-b="3+1.5"'}),text(1520,712,'1 × 150 = 150 g',{size:32,weight:800,color:C.green,attr:'data-b="3+2.2"'}));

// ---------- compound area ----------
const plate=svg(1130,806,
 `<rect x="245" y="170" width="660" height="440" fill="none" stroke="${C.mute}" stroke-width="3" stroke-dasharray="12 10"/>`,
 fil('M245,170H685V335H905V610H465L245,445Z',shade(C.cyan,.6),`stroke="${C.cyan}" stroke-width="5"`),
 g('data-b="1+1"',dim(245,125,905,125,'600 mm',575,108),dim(945,170,945,610,'400 mm',1020,400)),
 g('data-b="2" data-fx="fade"',rect(685,170,220,165,C.red,C.red),text(795,262,'200 × 150',{size:29,weight:800,color:C.dark})),
 g('data-b="3" data-fx="fade"',fil('M245,445L465,610H245Z',C.amber),text(355,655,'200',{size:28,color:C.amber}),text(205,538,'150',{size:28,color:C.amber})),
 text(565,745,'240 000 − 30 000 − 15 000 = 195 000 mm²',{size:36,weight:800,color:C.green,attr:'data-b="3+2.5"'}));

// ---------- solids ----------
const solids=svg(1800,806,
 g('data-b="1"',cyl(230,200,110,280,C.cyan),ln(230,200,340,200,C.dark,5),text(262,230,'r',{size:32,color:C.dark,weight:800}),dim(375,200,375,480,'h',400,350),text(230,600,'Cylinder',{size:36,weight:800,color:C.cyan}),text(230,656,'V = πr²h',{size:34}),text(230,712,'Surface 2πr² + 2πrh',{size:27,color:C.amber})),
 g('data-b="2"',fil('M680,170L570,480A110,37 0 0 0 790,480Z',shade(C.green,.7)),fil('M680,170L620,508A110,37 0 0 0 690,517Z',C.green,'opacity=".5"'),dim(825,170,825,480,'h',850,335),ln(680,480,790,480,C.dark,5),text(738,470,'r',{size:32,color:C.ink,weight:800}),text(680,600,'Cone',{size:36,weight:800,color:C.green}),text(680,656,'V = ⅓πr²h',{size:34})),
 g('data-b="2+1.8"',ball(1130,340,150,C.violet),ln(1130,340,1280,340,C.dark,5),text(1212,328,'r',{size:32,color:C.dark,weight:800}),text(1130,600,'Sphere',{size:36,weight:800,color:C.violet}),text(1130,656,'V = 4/3 πr³',{size:34}),text(1130,712,'Surface 4πr²',{size:27,color:C.amber})),
 g('data-b="3"',fil('M1490,240L1430,480A130,42 0 0 0 1690,480L1630,240Z',shade(C.amber,.65)),`<ellipse cx="1560" cy="240" rx="70" ry="23" fill="${C.amber}"/>`,ln(1560,240,1630,240,C.dark,5),text(1595,208,'r',{size:28,color:C.ink,weight:800}),ln(1560,480,1690,480,C.dark,5),text(1625,470,'R',{size:32,weight:800}),dim(1725,240,1725,480,'h',1752,370),text(1560,600,'Frustum',{size:36,weight:800,color:C.amber}),text(1560,656,'V = ⅓πh(R² + Rr + r²)',{size:32}),text(1560,712,'cups, lampshades',{size:27,color:C.mute})));

// ---------- density ----------
const mass=svg(1130,806,
 fil('M230,170H860A40,85 0 0 1 860,340H230Z',shade(C.steel,.75)),rect(240,192,636,20,C.steel),`<ellipse cx="230" cy="255" rx="40" ry="85" fill="${C.steel}" stroke="${C.dark}" stroke-width="3"/>`,
 dim(130,170,130,340,'40 mm',72,130),dim(230,390,898,390,'500 mm',564,432),
 g('data-b="2"',box(150,490,360,110,'Volume = π × 2² × 50\n= 628.3 cm³',{size:30})),
 g('data-b="3"',arrow(525,545,610,545),text(568,520,'× 2.7',{size:30,color:C.amber,weight:800}),box(625,490,360,110,'Mass = 1696 g\n= 1.70 kg',{size:32,stroke:C.green})),
 text(565,700,'mass = volume × density',{size:38,weight:800,color:C.amber,attr:'data-b="3+1.5"'}),
 text(565,122,'Solid aluminium bar',{size:30,color:C.mute}));
const PB=iso(430,190,3.3);
const block=svg(1000,400,isoBox(PB,-40,-25,0,80,50,15,'#7F93B0'),isoBox(PB,-40,-25,15,80,15,15,'#7F93B0'),isoBox(PB,-40,10,15,80,15,15,'#7F93B0'),
 (()=>{const a=PB(-40,25,0),b=PB(40,25,0),c=PB(40,-25,0);return dim(a[0]-18,a[1]+30,b[0]-18,b[1]+30,'80',(a[0]+b[0])/2-50,(a[1]+b[1])/2+58)+dim(b[0]+18,b[1]+30,c[0]+18,c[1]+30,'50',(b[0]+c[0])/2+54,(b[1]+c[1])/2+58)})(),
 (()=>{const a=PB(40,-25,0),b=PB(40,-25,30);return dim(a[0]+45,a[1],b[0]+45,b[1],'30',a[0]+78,(a[1]+b[1])/2+10)})(),
 text(835,150,'Slot: 20 wide,\n15 deep, right\nthrough',{size:28,color:C.amber}),text(835,300,'All in mm',{size:27,color:C.mute}));

// ---------- trig ----------
const trig=svg(1130,806,
 rect(120,110,60,560,shade(C.steel,.4)),Array.from({length:14},(_,i)=>ln(122,130+i*40,178,112+i*40,C.steel,2)).join(''),
 rect(180,170,620,26,C.wood,C.dark,3),
 pth('M180,586L700,196',C.steel,24),pth('M180,586L700,196',C.dark,3,'opacity=".5"'),
 rect(180,196,34,34,'none',C.ink,0,4),
 dim(180,140,700,140,'240 mm',440,118),dim(90,196,90,586,'',0,0),text(62,640,'180 mm',{size:27}),
 text(530,440,'brace = ?',{size:32,weight:800,color:C.amber,attr:'data-b="1" data-out="2"'}),
 text(540,440,'300 mm',{size:34,weight:800,color:C.green,attr:'data-b="2+0.4"'}),
 g('data-b="3" data-fx="fade"',pth('M590,198A110,110 0 0 0 612,262',C.amber,7),text(560,240,'θ',{size:38,weight:800,color:C.amber})),
 text(700,520,'180² + 240² = 90 000\n√90 000 = 300',{size:34,weight:700,attr:'data-b="2"'}),
 text(700,660,'tan θ = 180 ÷ 240 = 0.75\nθ = 36.9°',{size:34,weight:700,color:C.amber,attr:'data-b="3+0.8"'}));
const ramp=svg(1000,340,fil('M120,250L820,250L820,140Z',shade(C.cyan,.5),`stroke="${C.cyan}" stroke-width="5"`),rect(820,140,110,110,shade(C.steel,.5)),pth('M330,250A210,210 0 0 0 327,218',C.amber,6),text(385,242,'5°',{size:30,weight:800,color:C.amber}),text(760,212,'0.35 m',{size:28,weight:800}),text(440,165,'ramp length = ?',{size:30,color:C.amber}),text(470,300,'ground (not to scale)',{size:27,color:C.mute}));

// ---------- statistics ----------
const F=[[30,2],[35,5],[40,8],[45,3],[50,2]],bx=i=>190+i*170;
const stats=svg(1130,806,axes(150,620,880,500,'','People',{size:30}),
 F.map(([v,f],i)=>g(`data-b="1+${.2+i*.2}"`,rect(bx(i),620-f*56,130,f*56,shade(C.cyan,.7),C.cyan,6),text(bx(i)+65,620-f*56-16,f,{size:32,weight:800}),text(bx(i)+65,664,v,{size:30}))).join(''),text(590,712,'Preferred handle diameter (mm), 20 people',{size:29,color:C.mute}),
 g('data-b="2" data-fx="fade"',`<rect x="${bx(2)}" y="172" width="130" height="448" rx="6" fill="${C.amber}" opacity=".85"/>`,text(bx(2)+65,410,'MODE',{size:28,weight:900,color:C.dark})),
 text(565,768,'Mean = 790 ÷ 20 = 39.5 mm',{size:34,weight:800,color:C.green,attr:'data-b="4"'}));
// ---------- probability and percentiles ----------
const bell=(a,b)=>{let d=`M${a},560`;for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;d+=` L${x.toFixed(1)},${(560-330*Math.exp(-((x-1400)**2)/(2*105*105))).toFixed(1)}`}return d+` L${b},560Z`};
const z5=1.645*105;
const prob=svg(1800,806,ln(930,60,930,746,C.line,3),text(450,80,'Probability tree',{size:36,weight:800,color:C.cyan}),
 text(330,140,'Weld',{size:28,color:C.mute}),text(600,140,'Paint',{size:28,color:C.mute}),
 [[80,400,330,260,'0.95 pass',C.green,170,295],[80,400,330,540,'0.05 fail',C.red,170,530]].map(([a,b,c,d,s,k,x,y])=>arrow(a,b,c,d,{color:k})+text(x,y,s,{size:27,color:k})).join(''),
 [[345,255,600,190,'0.9 pass',C.green,455,190],[345,265,600,330,'0.1 fail',C.red,455,342],[345,535,600,470,'0.9 pass',C.green,455,470],[345,545,600,610,'0.1 fail',C.red,455,622]].map(([a,b,c,d,s,k,x,y],i)=>arrow(a,b,c,d,{color:k,w:i==3?10:6})+text(x,y,s,{size:27,color:k})).join(''),
 L(620,200,'0.855',{size:30}),L(620,340,'0.095',{size:30}),L(620,480,'0.045',{size:30}),
 g('data-b="1+2.5" data-fx="pop"',box(620,578,250,68,'0.005',{size:36,stroke:C.red})),
 text(450,725,'Both fail: 0.05 × 0.1 = 1 in 200',{size:32,weight:800,color:C.amber,attr:'data-b="1+3"'}),
 g('data-b="2" data-fx="fade"',text(1400,80,'Percentiles',{size:36,weight:800,color:C.cyan}),fil(bell(1040,1760),shade(C.steel,.45)),fil(bell(1400-z5,1400+z5),shade(C.cyan,.7)),ln(1020,560,1780,560,C.ink,5),text(1400,470,'90% of\nusers',{size:34,weight:800}),ln(1400-z5,350,1400-z5,585,C.amber,5,'stroke-dasharray="14 10"'),ln(1400+z5,350,1400+z5,585,C.amber,5,'stroke-dasharray="14 10"'),text(1400-z5,625,'5th',{size:32,weight:800,color:C.amber}),text(1400+z5,625,'95th',{size:32,weight:800,color:C.amber}),text(1400,725,'Design for the 5th to the 95th',{size:32,weight:800,color:C.green})));

// ---------- graphs ----------
const sec=(a,b,c)=>{const q=t=>[(430+190*Math.sin(t*Math.PI/180)).toFixed(1),(400-190*Math.cos(t*Math.PI/180)).toFixed(1)];return `<path d="M430,400L${q(a)}A190,190 0 0 1 ${q(b)}Z" fill="${c}" stroke="${C.dark}" stroke-width="5"/>`};
const gx=m=>1110+m*10.6,gy=t=>620-t*5.2;
const graphs=svg(1800,806,ln(900,60,900,746,C.line,3),text(430,80,'Pie chart: 120 people',{size:36,weight:800,color:C.cyan}),
 g('data-b="1" data-fx="fade"',sec(0,150,C.cyan),text(540,370,'50',{size:36,weight:800,color:C.dark})),g('data-b="1+1.2" data-fx="fade"',sec(150,270,C.green),text(370,510,'40',{size:36,weight:800,color:C.dark})),g('data-b="1+1.8" data-fx="fade"',sec(270,360,C.amber),text(350,340,'30',{size:36,weight:800,color:C.dark})),
 text(430,680,'50 ÷ 120 × 360 = 150°',{size:36,weight:800,attr:'data-b="1+2"'}),text(430,732,'Check: 150 + 120 + 90 = 360',{size:29,color:C.green,attr:'data-b="1+3"'}),
 text(1390,80,'Line graph: extrapolate',{size:36,weight:800,color:C.cyan}),axes(1110,620,600,460,'','Mould temperature (°C)',{size:28}),
 [20,40,60,80].map(t=>ln(1100,gy(t),1690,gy(t),C.line,2)).join(''),
 [[0,80],[10,70],[20,60],[30,50]].map(([m,t],i)=>g(`data-b="2+${i*.3}" data-fx="pop"`,`<circle cx="${gx(m)}" cy="${gy(t)}" r="11" fill="${C.cyan}"/>`,m?text(gx(m)+4,gy(t)-24,t,{size:27,anchor:'start'}):text(gx(m)+22,gy(t)-20,t,{size:27,anchor:'start'}))).join(''),
 g('data-b="2+1.2" data-fx="draw"',ln(gx(0),gy(80),gx(30),gy(50),C.cyan,7)),
 g('data-b="3" data-fx="fade"',arrow(gx(30),gy(50),gx(49),gy(31),{dash:'16 12',w:6}),`<circle cx="${gx(50)}" cy="${gy(30)}" r="12" fill="${C.amber}"/>`,text(gx(50)+10,gy(30)-114,'30 °C at\n50 min',{size:28,color:C.amber,weight:800})),
 [0,10,20,30,40,50].map(m=>text(gx(m),654,m,{size:26,color:C.mute})).join(''),text(1390,696,'Minutes',{size:28,color:C.mute}),
 text(1390,752,'Falls 10 every 10 minutes: extend the line',{size:30,color:C.amber,attr:'data-b="3+1"'}));
// ---------- coordinates ----------
const cx=v=>215+v*5,cy=v=>680-v*5;
const coord=svg(1130,806,rect(cx(0),cy(120),5*140,5*120,shade(C.steel,.35),C.steel,0,5),
 Array.from({length:6},(_,i)=>ln(cx(20+i*20),cy(0),cx(20+i*20),cy(120),C.line,2)).join(''),Array.from({length:5},(_,i)=>ln(cx(0),cy(20+i*20),cx(140),cy(20+i*20),C.line,2)).join(''),
 g('data-b="1"',`<circle cx="${cx(0)}" cy="${cy(0)}" r="16" fill="${C.amber}"/>`,arrow(cx(0),cy(0),cx(24),cy(0),{w:8}),arrow(cx(0),cy(0),cx(0),cy(29),{w:8}),text(cx(0)+10,742,'Datum (0, 0)',{size:30,weight:800,color:C.amber}),text(cx(27),732,'X',{size:30,color:C.amber}),text(cx(0)-32,cy(24),'Y',{size:30,color:C.amber})),
 g('data-b="2" data-fx="pop"',`<circle cx="${cx(20)}" cy="${cy(20)}" r="24" fill="${C.bg}" stroke="${C.cyan}" stroke-width="6"/>`),text(cx(20)+2,cy(20)+62,'(20, 20)',{size:30,weight:800,attr:'data-b="2"'}),
 g('data-b="2+0.8" data-fx="pop"',`<circle cx="${cx(80)}" cy="${cy(100)}" r="24" fill="${C.bg}" stroke="${C.cyan}" stroke-width="6"/>`),g('data-b="2+0.8"',rect(cx(80)+29,cy(100)-48,134,40,shade(C.steel,.35),'none',0,0)),text(cx(80)+96,cy(100)-18,'(80, 100)',{size:30,weight:800,attr:'data-b="2+0.8"'}),
 g('data-b="3" data-fx="fade"',ln(cx(20)+26,cy(20),cx(80),cy(20),C.mute,4,'stroke-dasharray="12 10"'),ln(cx(80),cy(20),cx(80),cy(100)+26,C.mute,4,'stroke-dasharray="12 10"'),text(cx(50),cy(20)+38,'60',{size:30}),text(cx(80)+36,cy(60),'80',{size:30})),
 g('data-b="3+1.2" data-fx="fade"',ln(cx(20)+15,cy(20)-19,cx(80)-15,cy(100)+19,C.green,7),rect(cx(35)-72,cy(68)-32,144,42,shade(C.steel,.35),'none',0,0),text(cx(35),cy(68),'100 mm',{size:34,weight:800,color:C.green})));

// ---------- paper 1 ----------
const Q=[9,7,12,20,8,19,6,9,9,9,12],QC=[0,0,0,0,1,0,2,3,3,0,3].map(i=>[C.cyan,C.amber,C.violet,C.green][i]);let ac=0;
const bar=Q.map((m,i)=>{const x=80+ac*13.65;ac+=m;const w=m*13.65;return g(`data-b="2+${(i*.12).toFixed(2)}"`,rect(x+2,400,w-4,130,shade(QC[i],.7),QC[i],8,4),text(x+w/2,455,'Q'+(i+1),{size:28,weight:800}),text(x+w/2,503,m,{size:32,weight:800}))}).join('');
const paper=svg(1800,806,
 [['2 h 30 min','one written paper',C.cyan],['120 marks','half the A level',C.cyan],['Every question','is compulsory',C.cyan],['Calculator, ruler','bring both',C.cyan]].map(([a,b,c],i)=>g(`data-b="1+${.2+i*.6}" data-fx="pop"`,rect(80+i*415,80,395,170,C.panel2,c,18,4),text(277+i*415,155,a,{size:38,weight:800}),text(277+i*415,207,b,{size:29,color:C.mute}))).join(''),
 text(80,365,'Typical pattern in past papers (marks shown)',{anchor:'start',size:30,color:C.mute,attr:'data-b="2"'}),bar,
 [['Mixed: short, explain, discuss',C.cyan],['Calculation',C.amber],['Drawing',C.violet],['Extended writing',C.green]].map(([s,c],i)=>g(`data-b="2+${1.6+i*.2}"`,rect([80,600,860,1070][i],572,32,32,shade(c,.7),c,6),L([124,644,904,1114][i],599,s,{size:29}))).join(''),
 g('data-b="3" data-fx="pop"',box(80,660,780,96,'150 min ÷ 120 marks = 1.25 min a mark',{size:36,stroke:C.amber})),g('data-b="3+2.5" data-fx="pop"',box(890,660,830,96,'12 marks = 15 minutes, no more',{size:36,stroke:C.green})));
// ---------- explain ----------
const TB=iso(1590,340,1);
const explain=svg(1800,806,
 text(60,85,'Explain one reason why beech is used for toy building blocks. (3)',{anchor:'start',size:34,weight:800}),
 isoBox(TB,-70,-70,0,140,140,120,C.wood),
 [['POINT','Beech is tough',C.cyan,60,360,1],['BECAUSE','so it absorbs a knock\nwithout splintering',C.amber,480,420,2],['SO WHAT','which means no sharp\nedges can cut a child',C.green,960,420,3]].map(([h,t,c,x,w,b])=>g(`data-b="${b}"`,x>60?arrow(x-62,335,x-8,335,{w:8,head:28}):'',rect(x,200,w,270,C.panel2,c,20,5),text(x+w/2,262,h,{size:34,weight:900,color:c}),text(x+w/2,342,t,{size:30}),text(x+w/2,442,'1 mark',{size:28,weight:800,color:C.mute}))).join(''),
 g('data-b="4"',rect(60,560,1680,170,'#2a1624',C.red,20,4),text(100,625,'0 marks:',{anchor:'start',size:34,weight:900,color:C.red}),text(280,625,'“It is cheap, strong and easy to use.”',{anchor:'start',size:34}),text(100,690,'Vague words, no link, and three half-ideas when one was asked for.',{anchor:'start',size:30,color:C.mute})));
// ---------- levels ----------
const stair=svg(1130,806,
 [['Level 1','Basic points,\nnot linked',C.steel,110],['Level 2','Some links to\nthe product',C.cyan,270],['Level 3','A range of linked\npoints, applied\nthroughout',C.green,430]].map(([a,b,c,h],i)=>{const x=60+i*335,y=700-h;return g(`data-b="${i+1}"`,fil(`M${x},${y}l34,-34h335l-34,34Z`,c),fil(`M${x+335},${y}l34,-34V${666}l-34,34Z`,shade(c,.45)),rect(x,y,335,h,shade(c,.55),C.dark,0,3),text(x+167,y+48,a,{size:34,weight:900}),i?text(x+167,y+100,b,{size:29}):text(x+167,y+82,'Isolated points',{size:29}))}).join(''),
 g('data-move="2:335,-160,1.1;3:670,-320,1.1"',ball(245,505,42,C.amber)),
 text(330,100,'Depth and links\nmove you up',{size:36,weight:800,color:C.amber,attr:'data-b="3+1.5"'}),text(565,762,'6 or 9 marks: 3 levels.  12 marks: 4 levels.',{size:30,weight:700,attr:'data-b="3+1.5"'}));

// ---------- NEA ----------
const GR=[[9,15,9],[9,9,9,12,6],[12,18],[12]],GC=[C.cyan,C.violet,C.amber,C.green],GN=[['Design possibility','Needs and research','Specification'],['Design ideas','Development','Final solution','Review','Communication'],['Tools and equipment','Quality, accuracy'],['Testing, evaluation']],GT=['1  Identify','2  Design','3  Make','4  Evaluate'];let ga=0;
const nea=svg(1800,806,GR.map((ms,p)=>{const x0=80+ga*13.65,tot=ms.reduce((a,b)=>a+b,0),col=80+p*418;const s=g(`data-b="${p+1}"`,ms.map(m=>{const x=80+ga*13.65,w=m*13.65;ga+=m;return rect(x+2,150,w-4,130,shade(GC[p],.6),GC[p],8,4)+text(x+w/2,230,m,{size:34,weight:800})}).join(''),text(x0+tot*13.65/2,120,tot+' marks',{size:p==3?28:34,weight:900,color:GC[p]}),
  text(col,380,'Part '+GT[p],{anchor:'start',size:36,weight:900,color:GC[p]}),GN[p].map((n,i)=>text(col,436+i*50,n,{anchor:'start',size:29})+text(col+355,436+i*50,ms[i],{anchor:'end',size:29,weight:800,color:GC[p]})).join(''));return s}).join(''),
 text(900,752,'120 marks: half of the A level',{size:38,weight:800,attr:'data-b="4+1.5"'}));
const loop=svg(1130,806,
 g('data-b="1" data-fx="pop"',`<circle cx="565" cy="410" r="112" fill="${C.panel2}" stroke="${C.violet}" stroke-width="5"/>`,person(565,372,.9,C.violet),text(565,494,'CLIENT',{size:28,weight:800})),
 arcA(565,410,250,-55,14,'1+0.8'),arcA(565,410,250,52,118,'2'),arcA(565,410,250,166,222,'3'),
 box(415,90,300,124,'EXPLORE\nresearch, specify',{size:31,attr:'data-b="1"'}),box(720,505,330,124,'CREATE\nmodel and make',{size:31,attr:'data-b="1+1.8"',stroke:C.amber}),box(80,505,330,124,'EVALUATE\ntest with client',{size:31,attr:'data-b="2+1"',stroke:C.green}),
 text(565,745,'Show every change and why you made it',{size:34,weight:800,color:C.green,attr:'data-b="3"'}));
const im={
 folio:ico([0,1,2].map(i=>rect(60+i*22,20+i*16,170,115,['#8FA3C2','#C5D0E2','#F1F5F9'][i],C.dark,6)).join(''),ln(122,75,190,75,C.cyan,8),ln(122,98,250,98,C.steel,6),ln(122,120,230,120,C.steel,6)),
 photo:ico(rect(50,50,200,120,shade(C.steel,.5),C.steel,16,5),rect(110,28,70,28,shade(C.steel,.5),C.steel,6,5),`<circle cx="150" cy="110" r="42" fill="${C.dark}" stroke="${C.cyan}" stroke-width="9"/><circle cx="150" cy="110" r="17" fill="${C.cyan}"/>`),
 make:ico(person(80,58,1,C.cyan),person(235,38,1.2,C.violet),rect(118,122,70,40,C.wood,C.dark,4)),
 talk:ico(fil('M50,30H250V120H140L105,160V120H50Z',shade(C.green,.7)),ln(80,60,220,60,C.ink,7),ln(80,90,180,90,C.ink,7)),
};

export default {num:13,badge:'Exam skills',title:'Maths, exam technique and the NEA',chips:['Percentages and ratio','Area, volume, mass','Trigonometry','Data and graphs','Command words','Levels marking','NEA'],
intro:'You know the content. Now turn it into marks: the maths, the exam paper and the project.',scenes:[
{type:'section',ref:'Maths',title:'Maths skills',sub:'Up to higher tier GCSE, and every step can earn a mark',say:'Maths first. Show every step, because method earns marks even when the answer is wrong.'},
{type:'diagram',kicker:'Number and percentages',title:'Add waste, then round up',svg:packs,points:[{h:'Use a multiplier',t:'Add 15%: × 1.15.  Take off 15%: × 0.85.',b:2},{h:'Round up to buy',t:'You cannot buy 0.6 of a pack.',b:3},{h:'Round down to make',t:'0.6 of a part is not a part.',b:'3+2'},{h:'Two percentages?',t:'Work out the **new total** before the second one.',tip:1,b:4}],
 say:['A job needs forty brackets.','Allow fifteen per cent waste. Multiply by one point one five: forty-six.','Sold in tens? That is four point six packs, so buy five. Round up to buy, round down to make.','And if a percentage changes a value, find the new total before you go on.']},
{type:'question',command:'Calculate',marks:3,q:'A workshop uses 240 screws a week. Usage rises by 15%. Screws are sold in boxes of 50 at £3.20 each. Calculate the new weekly cost.',say:'A workshop uses two hundred and forty screws a week. Usage rises by fifteen per cent. Screws come in boxes of fifty, at three pounds twenty. Calculate the new weekly cost.',model:[{t:'240 × 1.15 = 276 screws',mark:'1',say:'Two hundred and seventy-six screws.'},{t:'276 ÷ 50 = 5.52, so 6 boxes',mark:'1',say:'Five point five two boxes, so buy six.'},{t:'6 × £3.20 = **£19.20**',mark:'1',say:'Six boxes cost nineteen pounds twenty.'}]},
{type:'diagram',kicker:'Ratio',title:'Two kinds of ratio question',svg:ratio,
 say:['Scale one to five means real life is five times bigger. Ninety millimetres on paper is four hundred and fifty.','For a mixture, count the parts. Five to one is six parts, not five.','Nine hundred grams shared by six is one hundred and fifty each. So seven hundred and fifty of resin, one hundred and fifty of hardener.']},
{type:'diagram',kicker:'Area',title:'Compound shapes: box it, then subtract',svg:plate,points:[{h:'Whole rectangle',t:'600 × 400 = 240 000 mm²',b:1},{h:'Minus the rectangle',t:'200 × 150 = 30 000 mm²',b:2},{h:'Minus the triangle',t:'½ × 200 × 150 = 15 000 mm²',b:3},{h:'Convert',t:'÷ 1 000 000 gives **0.195 m²**, not ÷ 1000.',tip:1,b:4}],
 say:['Awkward steel plate? Draw a box round it and find the whole area.','Take off the rectangular notch.','Take off the triangle: half base times height. That leaves one hundred and ninety-five thousand square millimetres.','For square metres, divide by a million, because you are converting two directions.']},
{type:'diagram',kicker:'Volume and surface area',title:'Four solids to know',svg:solids,
 say:['A cylinder is a circle times its height. Its surface is two circles plus a wrapped rectangle.','A cone is one third of that cylinder. For a sphere, cube the radius for volume, but square it for surface.','A frustum is a cone with its top cut off. Halve every diameter to get the radius first.']},
{type:'diagram',kicker:'Density and mass',title:'From volume to mass',svg:mass,points:[{h:'Match the units',t:'Density is 2.7 g/cm³, so change mm to cm **first**.',b:1},{h:'Keep full values',t:'Round only the **final** answer.',b:2},{h:'State the unit',t:'1000 g = 1 kg.  1000 kg = 1 tonne.',b:3}],
 say:['How heavy is this aluminium bar? Density is per cubic centimetre, so work in centimetres.','Radius two, length fifty. Pi r squared h gives six hundred and twenty-eight cubic centimetres.','Multiply by the density, two point seven. That is one point seven kilograms.']},
{type:'question',command:'Calculate',marks:4,q:'A steel block has a slot machined right through its length. Density of steel = 7.85 g/cm³. Calculate the mass in grams, to 1 decimal place.',svg:block,say:'A steel block has a slot machined right through its length. Steel is seven point eight five grams per cubic centimetre. Calculate its mass, to one decimal place.',model:[{t:'Whole block: 80 × 50 × 30 = 120 000 mm³',mark:'1',say:'The whole block is one hundred and twenty thousand cubic millimetres.'},{t:'Slot: 80 × 20 × 15 = 24 000 mm³, leaving 96 000 mm³',mark:'1',say:'Take off the slot, twenty-four thousand, to leave ninety-six thousand.'},{t:'÷ 1000 = 96 cm³',mark:'1',say:'Divide by a thousand: ninety-six cubic centimetres.'},{t:'96 × 7.85 = **753.6 g**',mark:'1',say:'Times density gives seven hundred and fifty-three point six grams.'}]},
{type:'diagram',kicker:'Trigonometry',title:'Right-angled triangles',svg:trig,points:[{h:'Two sides known?',t:'**Pythagoras** finds the third: a² + b² = c².',b:1},{h:'SOH CAH TOA',t:'sin = opp ÷ hyp, cos = adj ÷ hyp, tan = opp ÷ adj.',b:3},{h:'Calculator check',t:'It must be in **degrees** mode.',tip:1,b:4}],
 say:['A shelf bracket is a right-angled triangle. How long is the brace?','Square both sides, add, then square root: three hundred millimetres.','Now the cutting angle. We know opposite and adjacent, so use tan. Inverse tan of nought point seven five is thirty-six point nine degrees.','Silly answer? Your calculator is probably in radians.']},
{type:'question',command:'Calculate',marks:3,q:'A wheelchair ramp rises 0.35 m at an angle of 5° to the ground. Calculate the length of the ramp surface, to 2 decimal places.',svg:ramp,say:'A wheelchair ramp rises nought point three five metres, at five degrees to the ground. Calculate the length of its surface, to two decimal places.',model:[{t:'sin 5° = opposite ÷ hypotenuse = 0.35 ÷ length',mark:'1',say:'We have the opposite and want the hypotenuse, so use sine.'},{t:'Length = 0.35 ÷ sin 5° = 4.0158…',mark:'1',say:'Rearrange: nought point three five, divided by sine five.'},{t:'Length = **4.02 m**',mark:'1',say:'That is four point nought two metres.'}]},
{type:'diagram',kicker:'Statistics',title:'Mode, median and mean',svg:stats,points:[{h:'Mode',t:'Tallest bar: **40 mm**.',b:2},{h:'Median',t:'Middle of 20 is between the 10th and 11th: both **40 mm**.',b:3},{h:'Mean',t:'Add (value × people), then divide by all the people.',b:4}],
 say:['Twenty people choose a handle size.','The mode is simply the tallest bar.','For the median, count up to the middle people, tenth and eleventh. Both sit in the forty bar.','For the mean, multiply each size by its bar, add up to seven hundred and ninety, then divide by twenty. Not by five.']},
{type:'diagram',kicker:'Probability and percentiles',title:'How likely, and how many people?',svg:prob,
 say:['For two independent events, multiply along the branches. Nought point nought five times nought point one is one in two hundred.','Percentiles rank people. Design from the fifth to the ninety-fifth, and you fit the middle ninety per cent.']},
{type:'diagram',kicker:'Graphs and charts',title:'Draw it, read it, extend it',svg:graphs,
 say:['For a pie chart, divide by the total, then times three hundred and sixty. Angles must add up to a full circle.','On a line graph, look for the pattern. This mould cools ten degrees every ten minutes.','Extend the line, and it reaches thirty degrees at fifty minutes. That is extrapolation.']},
{type:'question',command:'Calculate',marks:2,q:'The probability that a casting is faulty is 0.04. Calculate the number of faulty castings expected in a batch of 750.',say:'The probability that a casting is faulty is nought point nought four. How many faulty castings would you expect in a batch of seven hundred and fifty?',model:[{t:'0.04 × 750',mark:'1',say:'Multiply probability by batch size.'},{t:'= **30 castings**',mark:'1',say:'Thirty castings.'}]},
{type:'diagram',kicker:'Coordinates and geometry',title:'Setting out from a datum',svg:coord,points:[{h:'Datum',t:'One fixed zero point, so errors do **not** build up.',b:1},{h:'X first, then Y',t:'Along, then up.',b:2},{h:'Distance between',t:'√(60² + 80²) = **100 mm**',b:3}],
 say:['Coordinates measure everything from one datum, so small errors never add up.','X goes first, then Y. This is how a CNC drill finds each hole.','The gap between the holes? Sixty across, eighty up, and Pythagoras gives one hundred.']},
{type:'section',ref:'Paper 1',title:'Exam technique',sub:'Principles of Design and Technology, 9DT0/01',say:'Now, the paper itself.'},
{type:'diagram',kicker:'Paper 1',title:'Structure and timing',svg:paper,
 say:['Two and a half hours, one hundred and twenty marks, and no choice of question.','Past papers follow a steady pattern. Extended writing sits mostly at the end, just when you are tired.','So watch the clock: one and a quarter minutes a mark. A twelve marker gets fifteen minutes.']},
{type:'table',kicker:'Paper 1',title:'What each command word wants',head:['Command','What to write','How it is marked'],widths:[27,48,25],rows:[{cells:['Give, state, name','A brief fact. No reason needed.','1 per point'],b:1},{cells:['Describe','Steps or features **in order**. Annotate any sketch.','1 per point'],b:'1+2'},{cells:['Calculate','Every step, the units, the rounding asked for','Method marks'],b:2},{cells:['Construct, draw','Correct drawing conventions, measured accurately','1 per feature'],b:'2+1.5'},{cells:['Explain','A point **plus linked reasons**','1 per point or link'],b:3},{cells:['Outline','The essential features. No conclusion.','1 per point'],b:'3+1.8'},{cells:['Discuss, analyse','Break it down, explore each side with evidence','Levels'],b:4},{cells:['Justify, evaluate','Strengths, weaknesses, then a **supported conclusion**','Levels'],b:'4+2'}],
 say:['Give means a fact. Describe means the steps, in order.','Calculate and draw both reward accuracy.','Explain needs reasons. Outline only needs the key features.','Discuss explores every side. Evaluate must finish with a judgement you can defend.']},
{type:'diagram',kicker:'Paper 1',title:'Building a 3 mark explain',svg:explain,
 say:['Three marks for one reason. Make a precise point: beech is tough.','Say why that matters: it takes a knock without splintering.','Then the consequence for the user: no sharp edges.','Compare that with cheap, strong and easy. Those words alone score nothing.']},
{type:'question',command:'Explain',marks:3,q:'Explain **one** reason why the handle of a cordless drill is overmoulded with a thermoplastic elastomer.',model:[{t:'The elastomer is soft with high friction',mark:'1'},{t:'so the hand does not slip when the drill twists',mark:'1'},{t:'which gives the user control and reduces the risk of injury.',mark:'1'}],tip:'Read it back. Does each line follow from the last?'},
{type:'diagram',kicker:'Paper 1',title:'How a levels-marked answer climbs',svg:stair,points:[{h:'Plan',t:'Pick 4 to 6 features, users or issues.',b:4},{h:'Develop',t:'Feature, effect on user, so what?',b:'4+1.2'},{h:'Balance',t:'Give positives **and** negatives.',b:'4+2.4'},{h:'Evaluate? Judge',t:'End with a conclusion you have proved.',tip:1,b:'4+3.6'}],
 say:['Extended answers are marked in levels, not by counting points. A list stays at the bottom.','Link points to the product and you move up.','The top level needs range, depth and constant use of the context.','So plan for one minute, develop each point, show both sides, and end an evaluate with a judgement.']},
{type:'question',command:'Evaluate',marks:12,q:'A folding adult scooter has an aluminium frame, handlebars that adjust from 70 to 100 cm, small solid rubber wheels and a mass of 4.2 kg. Evaluate its design for city commuters.',say:'A folding adult scooter has an aluminium frame, adjustable handlebars, small solid rubber wheels and a mass of about four kilograms. Evaluate its design for city commuters.',model:[
 {t:'At 4.2 kg, with low-density **aluminium**, it is easy to carry upstairs.',mark:'Point',say:'Low-density aluminium makes it easy to carry upstairs.'},{t:'It folds, so it fits under a desk or on a busy train.',mark:'Point'},
 {t:'Adjustable bars suit a range of heights, but the tallest users may still stoop.',mark:'Balance'},{t:'Solid tyres cannot puncture, so there is less maintenance.',mark:'Point'},
 {t:'But small, hard wheels pass on vibration and catch in potholes.',mark:'Against'},{t:'The folding joint may wear, so it needs a secure lock and spare parts.',mark:'Against'},
 {t:'Aluminium resists corrosion and recycles well, though extracting it takes huge energy.',mark:'Wider'},{t:'Overall, it suits short, smooth journeys, where portability matters more than comfort.',mark:'Judge'}],
 tip:'Levels marked: use the figures given, then decide.'},
{type:'table',kicker:'Paper 1',title:'Where marks are thrown away',head:['Mistake','Do this instead'],widths:[45,55],rows:[{cells:['Repeating an example from the question','Find a new one. The stem earns nothing.'],b:1},{cells:['Giving one point when two are asked for','Match your points to the marks'],b:'1+2.2'},{cells:['Writing about every stage of a product’s life','Answer **only** the stage, user or company named'],b:2},{cells:['“Cheap”, “strong”, “eco-friendly”','Say how, for whom, and compared with what'],b:'2+2.2'},{cells:['Bare answers, wrong rounding, no units','Show each line, then check the last line'],b:3},{cells:['Mixing up Art Deco and Art Nouveau','Link named features to what you can see'],b:'3+2'}],
 say:['Never recycle the examples in the question, and count your points against the marks.','Answer the exact question, and swap vague words for precise ones.','Finally, check rounding and units, and tie design movements to the picture.']},
{type:'section',ref:'Component 2',title:'The NEA',sub:'Independent Design and Make Project, 9DT0/02',say:'The other half of your grade is the project.'},
{type:'diagram',kicker:'Component 2',title:'Four parts, eleven mark grids',svg:nea,
 say:['Part one, thirty-three marks. Find a real problem, research it, and write a specification.','Part two, forty-five marks. Ideas, development, final design, review and communication, including CAD.','Part three, thirty marks. Make a high-quality prototype, safely.','Part four, twelve marks. Test it and evaluate its impact.']},
{type:'diagram',kicker:'Component 2',title:'What high marks look like',svg:loop,points:[{h:'Measurable specification',t:'Technical points you can test, each with a reason.',b:1},{h:'Models, not just sketches',t:'Test scale, function and proportion, then change it.',b:2},{h:'Client throughout',t:'Third-party feedback at **every** stage.',b:3},{h:'Wider impact',t:'Social, moral, ethical, environmental, with life-cycle analysis.',b:4}],
 say:['The project is iterative. Start with a specification you can actually measure.','Model it, test it, change it. That trail of decisions is what earns development marks.','Keep going back to your client, and record what they say.','At the end, test against the specification, and judge social, moral, ethical and environmental impact.']},
{type:'cards',kicker:'Component 2',title:'Rules that protect your marks',cards:[{h:'Portfolio',t:'A3 or digital. The spec overview says about **40 sides**; its later guidance says **20 to 30**.',eg:'Ask your teacher which applies',svg:im.folio,b:1},{h:'Photographs',t:'Colour, from several angles, showing **all** stages of making.',eg:'Suggested maximum: 20',svg:im.photo,b:2},{h:'Making',t:'In school, under **direct supervision**. Outside specialist work must be documented.',eg:'Include risk assessments',svg:im.make,b:3},{h:'Feedback',t:'Teachers can give general advice, not a provisional mark or detailed fixes.',eg:'Extra help must be recorded',svg:im.talk,b:4}],
 say:['The specification gives two different portfolio lengths, so check with your teacher.','Photograph every stage of making, because the moderator judges from your evidence.','Make the prototype under supervision, and declare any specialist help.','Your teacher can guide you, but not tell you exactly what to fix. The decisions must be yours.']},
{type:'question',command:'Multiple choice',marks:1,title:'Quick check',q:'Which NEA mark grid is worth the most marks?',options:['Specification','Development of design ideas','Quality and accuracy','Testing and evaluation'],model:[{t:'**C**: quality and accuracy, 18 marks. Practise making early.',mark:'1',say:'C. Quality and accuracy, worth eighteen marks. So practise making early.'}]},
{type:'recap',kicker:'Recap',title:'Exam skills in six lines',cards:[{h:'Show working',t:'Method marks survive a wrong answer.',b:1},{h:'Match units',t:'Convert first, round last.',b:'1+1.5'},{h:'Watch the clock',t:'1.25 minutes a mark.',b:2},{h:'Link it',t:'Point, because, so what.',b:'2+1.5'},{h:'Judge it',t:'Evaluate needs a conclusion.',b:3},{h:'Record it',t:'NEA evidence at every stage.',b:'3+1.5'}],
 say:['Show your working and match your units.','Watch the clock and link every point.','Judge when you are asked to, and record everything. Now go and get those marks.']},
]};
