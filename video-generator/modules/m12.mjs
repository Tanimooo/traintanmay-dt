import {C,svg,g,text,box,arrow,label,iso,isoBox,ball,gear,axes,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const ico=(...c)=>svg(300,190,...c);
const ln=(x1,y1,x2,y2,c=C.cyan,w=6,x='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const pth=(d,c=C.cyan,w=6,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const fil=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const person=(x,y,k=1,c=C.cyan)=>`<g><circle cx="${x}" cy="${y}" r="${26*k}" fill="${c}"/><path d="M${x-46*k},${y+96*k}v${-24*k}a${46*k},${42*k} 0 0 1 ${92*k},0v${24*k}Z" fill="${shade(c,.75)}"/></g>`;
const tri=(x,y,a,c,s=24)=>`<polygon points="${[[0,0],[-s,-s*.55],[-s,s*.55]].map(([u,v])=>`${(x+u*Math.cos(a)-v*Math.sin(a)).toFixed(1)},${(y+u*Math.sin(a)+v*Math.cos(a)).toFixed(1)}`).join(' ')}" fill="${c}"/>`;
/** clockwise arc arrow, degrees, 0 = east */
const arcA=(cx,cy,r,a1,a2,b,c=C.amber,w=9)=>{const q=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)],[x1,y1]=q(a1),[x2,y2]=q(a2),[tx,ty]=q(a2+4);return g(`data-b="${b}" data-fx="draw"`,pth(`M${x1.toFixed(1)},${y1.toFixed(1)}A${r},${r} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}`,c,w))+g(`data-b="${b}+1" data-fx="fade"`,tri(tx,ty,(a2+96)*Math.PI/180,c,30))};
const tick=(x,y,c=C.green)=>pth(`M${x-18},${y}l13,14l26,-32`,c,9);
const cross=(x,y,s=16)=>ln(x-s,y-s,x+s,y+s,C.red,9)+ln(x-s,y+s,x+s,y-s,C.red,9);

// ---------- UCD ----------
const ucd=svg(1130,806,
 g('data-b="1" data-fx="pop"',`<circle cx="565" cy="400" r="112" fill="${C.panel2}" stroke="${C.violet}" stroke-width="5"/>`,person(565,362,.9,C.violet),text(565,484,'USER',{size:28,weight:800})),
 arcA(565,400,262,-62,-22,3),arcA(565,400,262,15,45,4),arcA(565,400,262,118,158,5),arcA(565,400,262,195,223,'5+1.6',C.green),
 box(400,70,330,122,'1  Understand\ncontext of use',{size:32,attr:'data-b="2"'}),
 box(740,339,340,122,'2  Specify user\nrequirements',{size:32,attr:'data-b="3"'}),
 box(400,608,330,122,'3  Produce\ndesign solutions',{size:32,attr:'data-b="4"'}),
 box(50,339,340,122,'4  Evaluate with\nreal users',{size:32,attr:'data-b="5"'}),
 text(178,190,'Not met yet?\nGo round again',{size:30,color:C.green,attr:'data-b="5+1.6"'}));

// ---------- needs, wants, values kettle ----------
const kettle=svg(1130,806,
 `<ellipse cx="560" cy="662" rx="205" ry="34" fill="${shade(C.steel,.35)}"/><ellipse cx="560" cy="646" rx="205" ry="34" fill="${shade(C.steel,.6)}"/>`,
 fil('M405,300Q360,500 392,640Q560,672 728,640Q760,500 715,300Z','#5B7FA6'),
 fil('M405,300Q360,500 392,640Q430,650 470,654Q440,480 470,300Z','#86A9CE'),
 fil('M405,330L300,262L330,250L420,285Z','#5B7FA6'),
 fil('M405,302Q560,215 715,302Q560,332 405,302Z','#3E5C80'),
 `<rect x="536" y="222" width="48" height="34" rx="10" fill="${C.dark}" stroke="${C.steel}" stroke-width="3"/>`,
 pth('M712,322Q880,300 868,440Q856,560 742,588',shade(C.steel,.5),46),pth('M712,322Q880,300 868,440Q856,560 742,588',C.steel,12),
 `<rect x="560" y="370" width="46" height="210" rx="20" fill="${C.dark}" stroke="${C.steel}" stroke-width="4"/><rect x="567" y="470" width="32" height="103" rx="12" fill="${C.cyan}"/>`,
 label(868,430,940,250,'NEED\nsafe grip,\nno scalding',{size:30,side:'t',attr:'data-b="1"',color:C.cyan}),
 label(420,480,195,555,'WANT\na finish that\nsuits the kitchen',{size:30,attr:'data-b="2"',color:C.amber,side:'b'}),
 label(583,655,850,700,'VALUE\nrepairable base',{size:30,attr:'data-b="3"',color:C.green}),
 label(583,420,250,150,'Easy to understand:\nwater gauge',{size:28,attr:'data-b="2+1.5"',side:'t'}));

// ---------- linear to circular ----------
const linear=svg(1130,806,
 text(565,62,'LINEAR',{size:32,color:C.red,weight:800,attr:'data-b="1"'}),
 g('data-b="1" data-fx="left"',box(60,95,220,100,'Take',{size:34,stroke:C.steel}),arrow(290,145,370,145,{color:C.steel}),box(380,95,220,100,'Make',{size:34,stroke:C.steel}),arrow(610,145,690,145,{color:C.steel})),
 g('data-b="1+1.2" data-fx="left"',box(700,95,220,100,'Dispose',{size:34,stroke:C.red}),fil('M950,196Q975,140 1005,128Q1040,100 1062,150Q1085,160 1095,196Z',shade(C.red,.55)),`<rect x="985" y="146" width="28" height="20" fill="${C.steel}"/><rect x="1035" y="158" width="32" height="18" fill="${C.wood}"/>`),
 ln(60,250,1070,250,C.line,3),
 text(565,306,'CIRCULAR',{size:32,color:C.green,weight:800,attr:'data-b="2"'}),
 arcA(565,556,195,-66,-14,'2+0.4',C.green),arcA(565,556,195,16,42,'3',C.green),arcA(565,556,195,134,158,'3+0.6',C.green),arcA(565,556,195,192,222,'4',C.green),
 box(455,330,220,84,'Make',{size:32,stroke:C.green,attr:'data-b="2"'}),
 box(690,520,260,84,'Use longer',{size:32,stroke:C.green,attr:'data-b="2+1"'}),
 box(435,706,260,84,'Take back',{size:32,stroke:C.green,attr:'data-b="3+0.5"'}),
 box(170,520,270,84,'Restore, regrow',{size:30,stroke:C.green,attr:'data-b="3+1.2"'}),
 text(565,548,'No\nwaste',{size:34,weight:800,attr:'data-b="4"',color:C.green}));

// ---------- butterfly ----------
const bz=(p,t)=>{const u=1-t,f=i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i];return[f(0),f(1)]};
const wing=(dir,ys,ye,ext,c,b,name,w,t=.5)=>{const x0=900+dir*122,X=900+dir*ext,p=[[x0,ys],[X,ys],[X,ye],[x0+dir*16,ye]],[lx,ly]=bz(p,t);
 return g(`data-b="${b}" data-fx="fade"`,pth(`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`,shade(c,.45),12),`<path d="M${p[0]}C${p[1]} ${p[2]} ${p[3]}" fill="none" stroke="${c}" stroke-width="12" stroke-dasharray="26 22" data-dash="60"/>`,tri(x0+dir*2,ye,dir>0?Math.PI:0,c,30),box(lx-w/2,ly-28,w,56,name,{size:27,stroke:c,r:28,fill:C.bg}))};
const butterfly=svg(1800,806,
 [['Raw material',105],['Make',275],['Sell or lease',445]].map(([s,y],i)=>box(780,y-44,240,88,s,{size:31})+arrow(900,y+48,900,y+(i==2?120:120),{color:C.steel,w:7})).join(''),
 box(780,570,240,176,'Use',{size:38}),
 wing(-1,650,275,560,C.green,2,'Cascade',160),
 wing(-1,715,105,1080,C.green,'2+1.2','Compost, digest',250,.3),
 g('data-b="2+2" data-fx="pop"',box(66,250,240,70,'Soil regrows',{size:28,stroke:C.green}),pth('M186,250V190M186,215Q150,205 146,170Q182,172 186,205M186,200Q222,190 226,150Q190,155 186,190',C.green,6)),
 wing(1,625,592,330,C.cyan,3,'Maintain',160),
 wing(1,662,445,560,C.cyan,'3+0.9','Reuse',130),
 wing(1,694,275,830,C.cyan,'3+1.8','Remanufacture',240),
 wing(1,726,105,1050,C.violet,'3+2.8','Recycle',150,.6),
 text(40,56,'BIOLOGICAL CYCLE',{anchor:'start',size:32,weight:800,color:C.green,attr:'data-b="2"'}),text(40,96,'wood, cotton, food',{anchor:'start',size:28,color:C.mute,attr:'data-b="2"'}),
 text(1760,56,'TECHNICAL CYCLE',{anchor:'end',size:32,weight:800,color:C.cyan,attr:'data-b="3"'}),text(1760,96,'metals, most polymers',{anchor:'end',size:28,color:C.mute,attr:'data-b="3"'}),
 text(1760,778,'Tighter loop = more value kept',{anchor:'end',size:32,color:C.amber,weight:800,attr:'data-b="4"'}));

// ---------- modular phone ----------
const PH=iso(470,605,1);
const layer=(dy,...c)=>g(dy?`data-move="1:0,${-dy},1.6"`:'',...c);
const phone=svg(1130,806,
 layer(0,isoBox(PH,-120,-210,0,240,420,16,'#5B7FA6')),
 layer(100,isoBox(PH,-100,-190,16,200,380,12,shade(C.green,.7)),isoBox(PH,-60,-170,28,60,60,10,C.steel),isoBox(PH,20,-60,28,50,90,10,C.dark,{stroke:C.steel})),
 layer(205,isoBox(PH,-20,-190,28,70,60,20,C.violet),isoBox(PH,-80,-70,28,160,250,20,C.amber)),
 layer(357,isoBox(PH,-120,-210,48,240,420,10,'#1E3A5F',{stroke:C.cyan,sw:4})),
 g('data-b="1+1.6" data-fx="fade"',label(730,160,800,120,'Screen',{size:30}),label(645,300,800,230,'Camera',{size:30}),label(578,368,800,340,'Battery',{size:30}),label(690,448,800,450,'Main board',{size:30}),label(690,570,800,565,'Back cover',{size:30}),
 text(860,745,'Screws, not glue',{size:34,color:C.amber,weight:800})));

// ---------- systems thinking ----------
const dep=['Design','Purchasing','Production','Quality','Distribution','Sales'];
const systems=svg(1800,806,
 `<rect x="250" y="70" width="1230" height="410" rx="28" fill="none" stroke="${C.cyan}" stroke-width="4" stroke-dasharray="14 12"/>`,text(865,116,'ONE ENTERPRISE',{size:28,weight:800,color:C.cyan}),
 text(120,300,'Materials\nEnergy\nPeople\nInformation',{size:29}),arrow(205,345,258,345),
 dep.map((d,i)=>box(272+i*200,300,186,90,d,{size:28})+(i<5?'':'' )).join(''),
 arrow(1485,345,1540,345),person(1660,280,.95,C.violet),text(1660,410,'Customer:\nbuy, own,\nrepair, dispose',{size:28}),
 g('data-b="2"',box(400,160,930,66,'ERP: one shared database',{size:30,stroke:C.violet}),dep.map((d,i)=>ln(365+i*200,i==0||i==5?226:226,365+i*200,298,C.violet,5)).slice(0).join(''),ln(365,193,400,193,C.violet,5),ln(1330,193,1365,193,C.violet,5),ln(365,193,365,226,C.violet,5),ln(1365,193,1365,226,C.violet,5)),
 g('data-b="3" data-fx="fade"',`<path d="M1660,520V600H365V410" fill="none" stroke="${C.green}" stroke-width="9" stroke-dasharray="24 18" data-dash="70"/>`,tri(365,396,-Math.PI/2,C.green,34),text(865,560,'Feedback: sales data, faults, reviews',{size:32,color:C.green})),
 g('data-b="4" data-fx="fade"',g('data-hi="4+0.4"',box(420,672,330,88,'Cheaper material',{size:30,stroke:C.amber})),arrow(760,716,830,716)),
 g('data-b="4+1.6" data-fx="fade"',box(840,672,270,88,'More defects',{size:30,stroke:C.red}),arrow(1120,716,1190,716)),
 g('data-b="4+2.8" data-fx="fade"',box(1200,672,330,88,'Warranty claims',{size:30,stroke:C.red})));

// ---------- critical path network ----------
const R=66;
const node=(x,y,n,e,l,eb,lb,k=1)=>{const r=R*k,z=30*k;return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.panel2}" stroke="${C.ink}" stroke-width="4"/>`+ln(x-r,y,x+r,y,C.mute,3)+ln(x,y,x,y+r,C.mute,3)+text(x,y-18*k,n,{size:z,weight:800})+(eb!=null?text(x-r*.42,y+38*k,e,{size:z,color:C.cyan,weight:800,attr:eb?`data-b="${eb}" data-fx="pop"`:''}):'')+(lb!=null?text(x+r*.42,y+38*k,l,{size:z,color:C.amber,weight:800,attr:lb?`data-b="${lb}" data-fx="pop"`:''}):'')};
const N=[[130,330],[480,330],[880,150],[880,510],[1280,330],[1650,330]],EST=[0,3,8,5,12,14],LFT=[0,3,8,8,12,14];
const E=[[0,1,'A  Design','3 days'],[1,2,'B  Machine base','5 days'],[1,3,'C  Cut shade','2 days'],[2,4,'D  Finish base','4 days'],[3,4,'E  Shape shade','4 days'],[4,5,'F  Assemble','2 days']];
const edge=(i,c,w=6)=>{const [a,b]=E[i],[x1,y1]=N[a],[x2,y2]=N[b],t=Math.atan2(y2-y1,x2-x1);return arrow(x1+(R+3)*Math.cos(t),y1+(R+3)*Math.sin(t),x2-(R+4)*Math.cos(t),y2-(R+4)*Math.sin(t),{color:c,w,head:w>8?34:24})};
const LP=[[305,300],[610,196],[610,482],[1140,196],[1140,482],[1465,300]];
const elab=(i,b)=>{const [x,y]=LP[i],up=i!=2&&i!=4;return g(b?`data-b="${b}"`:'',text(x,up?y-32:y,E[i][2],{size:28,weight:700}),text(x,up?y:y+34,E[i][3],{size:27,color:C.amber}))};
const net=(o)=>E.map((e,i)=>g(o.eb?`data-b="${o.eb[i]}" data-fx="fade"`:'',edge(i,C.steel))+elab(i,o.eb?.[i])).join('')+(o.over||'')+N.map((p,i)=>g(o.nb?`data-b="${o.nb[i]}" data-fx="pop"`:'',node(p[0],p[1],i+1,EST[i],LFT[i],o.e?o.e[i]:null,o.l?o.l[i]:null))).join('');
const key=g('',text(60,672,'Each node:',{anchor:'start',size:28,color:C.mute}),text(230,672,'left = earliest start',{anchor:'start',size:28,color:C.cyan}),text(560,672,'right = latest finish',{anchor:'start',size:28,color:C.amber}));
const net1=svg(1800,806,net({eb:[1,2,'2+1.2',3,'3+0.8',4],nb:['0','1+0.6','2+0.6','2+1.8','3+1.5','4+0.8']}),
 g('data-b="4+1.6"',text(900,690,'One after another: 3 + 5 + 2 + 4 + 4 + 2 = 20 days',{size:34,weight:800}),text(900,748,'Two branches run in parallel, so it can be quicker',{size:30,color:C.green})));
const net2=svg(1800,806,net({e:['1','1+1.5','2','2+1.5','3+1','3+3.4'],l:['6+3','6+1','5+1.8','5+0.5','4+2','4+1']}),key,
 text(900,764,'Forward: add durations, take the LARGEST where paths meet',{size:34,color:C.cyan,weight:800,attr:'data-b="1" data-out="4"'}),
 text(900,764,'Backward: subtract durations, take the SMALLEST',{size:34,color:C.amber,weight:800,attr:'data-b="4+0.4"'}),
 text(1330,436,'8 + 4 = 12, not 5 + 4 = 9',{size:27,color:C.green,attr:'data-b="3+1.6" data-out="4"'}),
 text(385,436,'8 − 5 = 3, not 8 − 2 = 6',{size:27,color:C.green,attr:'data-b="6+1.6"'}));
const net3=svg(1800,806,net({e:Array(6).fill(0),l:Array(6).fill(0),over:[0,1,3,5].map((i,k)=>g(`data-b="1+${.3+k*.5}" data-fx="fade"`,edge(i,C.red,12))).join('')}),
 text(900,672,'Critical path A, B, D, F: 3 + 5 + 4 + 2 = 14 days',{size:36,color:C.red,weight:800,attr:'data-b="1+2"'}),
 g('data-b="2"',box(180,706,700,76,'Float = latest finish − earliest start − duration',{size:27})),
 g('data-b="2+2.4"',box(910,706,350,76,'C: 8 − 3 − 2 = 3 days',{size:29,stroke:C.green})),
 g('data-b="3"',box(1290,706,350,76,'E: 12 − 5 − 4 = 3 days',{size:29,stroke:C.green})));
// question network 1000x400
const qn=[[70,190],[290,190],[510,85],[510,295],[730,190],[930,190]],qe=[[0,1,'A 4',180,170],[1,2,'B 6',380,108],[1,3,'C 3',380,285],[2,4,'D 5',640,108],[3,4,'E 7',640,285],[4,5,'F 2',830,170]];
const qnet=svg(1000,400,qe.map(([a,b,s,x,y])=>{const [x1,y1]=qn[a],[x2,y2]=qn[b],t=Math.atan2(y2-y1,x2-x1);return arrow(x1+44*Math.cos(t),y1+44*Math.sin(t),x2-45*Math.cos(t),y2-45*Math.sin(t),{color:C.steel})+text(x,y,s,{size:32,weight:800,color:C.amber})}).join(''),qn.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="42" fill="${C.panel2}" stroke="${C.cyan}" stroke-width="4"/>`+text(x,y+11,i+1,{size:32,weight:800})).join(''),text(500,382,'Durations in days',{size:28,color:C.mute}));

// ---------- scrum ----------
const PB=iso(180,520,1);
const scrum=svg(1800,806,
 g('data-b="1"',[0,1,2,3,4,5].map(i=>isoBox(PB,-70,-70,i*44,140,140,34,i>3?C.amber:C.cyan)).join(''),text(180,650,'Product backlog',{size:31,weight:800}),text(180,692,'most valuable on top',{size:27,color:C.amber})),
 g('data-b="2" data-fx="fade"',arrow(325,400,465,400),text(395,340,'Sprint\nplanning',{size:27}),isoBox(iso(560,455,1),-55,-55,0,110,110,30,C.amber),isoBox(iso(560,455,1),-55,-55,40,110,110,30,C.amber),text(560,565,'Sprint backlog',{size:28,weight:700}),arrow(665,400,735,400)),
 g('data-b="2+1" data-fx="fade"',`<circle cx="930" cy="400" r="180" fill="${C.panel}" stroke="${shade(C.cyan,.4)}" stroke-width="26"/><circle cx="930" cy="400" r="180" fill="none" stroke="${C.cyan}" stroke-width="14" stroke-dasharray="60 34" data-dash="90"/>`,text(930,394,'SPRINT',{size:40,weight:900}),text(930,440,'1 to 4 weeks',{size:29,color:C.mute})),
 g('data-b="3" data-fx="fade"',`<circle cx="1062" cy="210" r="84" fill="${C.panel}" stroke="${shade(C.amber,.45)}" stroke-width="18"/><circle cx="1062" cy="210" r="84" fill="none" stroke="${C.amber}" stroke-width="10" stroke-dasharray="34 20" data-dash="110"/>`,text(1062,204,'24 h',{size:34,weight:900,color:C.amber}),text(1062,236,'stand-up',{size:25}),text(1170,190,'Daily scrum:\n15 minutes, clear obstacles',{size:28,anchor:'start'})),
 g('data-b="4" data-fx="fade"',arrow(1130,400,1250,400),isoBox(iso(1370,440,1),-60,-60,0,120,120,60,C.green),gear(1370,366,24,8,C.bg),text(1370,560,'Working increment',{size:28,weight:700}),arrow(1480,400,1570,400),box(1580,335,190,130,'Review,\nretro-\nspective',{size:28,stroke:C.violet})),
 g('data-b="5" data-fx="fade"',`<path d="M1675,475V758H180V734" fill="none" stroke="${C.green}" stroke-width="9" stroke-dasharray="24 18" data-dash="70"/>`,tri(180,722,-Math.PI/2,C.green,34),text(1000,734,'Feedback reorders the backlog, then sprint again',{size:32,color:C.green,weight:700})));

// ---------- six sigma ----------
const gauss=(s,h)=>{let d='M';for(let i=0;i<=60;i++){const x=125+i*880/60;d+=(i?' L':'')+x.toFixed(1)+','+(620-h*Math.exp(-((x-565)**2)/(2*s*s))).toFixed(1)}return d+' Z'};
const tail=(a,b,s,h)=>{let d=`M${a},620`;for(let i=0;i<=16;i++){const x=a+(b-a)*i/16;d+=` L${x.toFixed(1)},${(620-h*Math.exp(-((x-565)**2)/(2*s*s))).toFixed(1)}`}return d+` L${b},620Z`};
const sigma=svg(1130,806,
 `<path d="${gauss(150,215)}" fill="${shade(C.cyan,.4)}" stroke="${C.cyan}" stroke-width="6" stroke-linejoin="round" data-morph="3:${gauss(52,380)}"/>`,
 g('data-b="2" data-out="3" data-fx="fade"',fil(tail(125,250,150,215),C.red),fil(tail(880,1005,150,215),C.red),text(135,520,'Defects',{size:30,color:C.red,weight:800}),text(985,520,'Defects',{size:30,color:C.red,weight:800})),
 ln(80,622,1050,622,C.ink,5),ln(250,150,250,650,C.amber,5,'stroke-dasharray="16 12"'),ln(880,150,880,650,C.amber,5,'stroke-dasharray="16 12"'),
 text(250,125,'Lower limit',{size:29,color:C.amber}),text(880,125,'Upper limit',{size:29,color:C.amber}),
 ln(565,622,565,648,C.ink,5),text(565,690,'Target size',{size:29}),
 g('data-b="3+1.2" data-fx="fade"',ln(565,190,565,236,C.green,4),arrow(565,212,876,212,{color:C.green}),text(716,192,'6 standard deviations',{size:26,color:C.green})),
 text(565,765,'3.4 defects per million opportunities',{size:34,weight:800,color:C.green,attr:'data-b="3+1.8"'}));
const im={
 define:ico(`<circle cx="150" cy="95" r="76" fill="none" stroke="${C.cyan}" stroke-width="10"/><circle cx="150" cy="95" r="44" fill="none" stroke="${C.cyan}" stroke-width="10"/><circle cx="150" cy="95" r="14" fill="${C.amber}"/>`,arrow(262,18,166,84,{w:8,head:26})),
 measure:ico(`<rect x="30" y="60" width="240" height="70" rx="8" fill="${shade(C.steel,.55)}" stroke="${C.steel}" stroke-width="4"/>`,Array.from({length:11},(_,i)=>ln(50+i*20,60,50+i*20,i%5?82:100,C.ink,4)).join(''),arrow(150,175,150,136,{w:8})),
 analyse:ico(ln(30,95,235,95,C.cyan,8),`<polygon points="235,70 285,95 235,120" fill="${C.red}"/>`,[70,130,190].map(x=>ln(x,95,x-35,30,C.cyan,6)+ln(x,95,x-35,160,C.cyan,6)).join('')),
 improve:ico(`<path d="M40,30H180V65H215V125H180V160H40Z" fill="${shade(C.green,.55)}" stroke="${C.green}" stroke-width="5"/><path d="M270,30H205V52H232V138H205V160H270Z" fill="${shade(C.cyan,.5)}" stroke="${C.cyan}" stroke-width="5"/>`,tick(112,100)),
 control:ico(ln(25,40,275,40,C.amber,5,'stroke-dasharray="12 10"'),ln(25,150,275,150,C.amber,5,'stroke-dasharray="12 10"'),ln(25,95,275,95,C.mute,3),pth('M30,100L65,80L100,112L135,90L170,104L205,82L240,98L272,92',C.green,7)),
 clock:ico(`<circle cx="150" cy="95" r="78" fill="${C.panel2}" stroke="${C.cyan}" stroke-width="9"/>`,ln(150,95,150,45,C.ink,9),ln(150,95,185,115,C.amber,9)),
 leaf:ico(fil('M70,150Q60,40 230,25Q240,150 110,160Z',shade(C.green,.7)),pth('M70,170Q120,100 200,55',C.green,8)),
 coin:ico([0,1,2,3].map(i=>`<ellipse cx="150" cy="${150-i*28}" rx="72" ry="22" fill="${shade(C.amber,.55+i*.13)}" stroke="${C.dark}" stroke-width="3"/>`).join(''),text(150,81,'£',{size:46,color:C.dark,weight:900})),
 smile:ico(`<circle cx="150" cy="95" r="78" fill="${C.amber}"/><circle cx="122" cy="76" r="11" fill="${C.dark}"/><circle cx="178" cy="76" r="11" fill="${C.dark}"/>`,pth('M108,115Q150,158 192,115',C.dark,10)),
 profit:ico([0,1,2,3].map(i=>`<rect x="${50+i*54}" y="${135-i*32}" width="38" height="${35+i*32}" fill="${C.green}"/>`).join(''),arrow(40,95,190,10,{w:7})),
 horse:ico(person(80,60,1,C.cyan),text(210,105,'?',{size:76,weight:900,color:C.amber}),pth('M150,80Q155,20 215,20Q275,22 272,80Q268,135 210,132Q155,130 150,80',C.mute,5)),
 sample:ico([0,1,2,3,4].map(i=>person(46+i*52,58,.72,i==2?C.amber:shade(C.steel,.7))).join('')+`<circle cx="150" cy="85" r="60" fill="none" stroke="${C.amber}" stroke-width="7"/>`),
 conflict:ico(person(60,58,.95,C.cyan),person(245,82,.65,C.amber),arrow(140,80,112,80,{w:7}),arrow(165,80,195,80,{w:7})),
 time:ico(pth('M95,20H205M95,170H205M108,22Q108,75 150,95Q192,115 192,168M192,22Q192,75 150,95Q108,115 108,168',C.cyan,8),fil('M122,52H178L150,88Z',C.amber),fil('M122,164Q150,120 178,164Z',C.amber)),
 safe:ico(ln(30,160,270,160,C.mute,5),[0,1,2,3].map(i=>`<rect x="${42+i*56}" y="${135-i*9}" width="42" height="${25+i*9}" fill="${C.steel}"/>`).join(''),pth('M50,90Q160,85 250,22',C.green,7,'stroke-dasharray="14 12"'),cross(250,30,14)),
 baby:ico(`<circle cx="105" cy="100" r="58" fill="#E8B796"/><circle cx="86" cy="92" r="7" fill="${C.dark}"/><circle cx="124" cy="92" r="7" fill="${C.dark}"/><ellipse cx="105" cy="126" rx="13" ry="9" fill="${C.dark}"/>`,text(225,105,'...',{size:70,color:C.mute})),
 owner:ico(person(90,60,1.1,C.amber),[0,1,2].map(i=>`<rect x="170" y="${30+i*46}" width="110" height="34" rx="6" fill="${i?C.steel:C.amber}"/>`).join('')),
 master:ico(person(90,60,1.1,C.violet),`<rect x="185" y="110" width="80" height="50" fill="${shade(C.red,.7)}"/>`,arrow(215,95,275,40,{color:C.green,w:8})),
 team:ico([C.cyan,C.green,C.amber].map((c,i)=>person(60+i*90,60+(i==1?-10:8),.95,c)).join('')),
 whole:ico(gear(115,95,55,10,C.cyan),gear(222,95,40,8,C.green)),
};

const big=k=>im[k].replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
const targets=svg(1800,806,[['clock','Reduce process\ncycle time','Cut needless stages\nand errors',C.cyan,'1+1.2'],['leaf','Reduce\npollution','Less scrap,\nless transport',C.green,'1+3.4'],['coin','Reduce\ncosts','Simplify and\nstandardise parts',C.amber,'2'],['smile','Increase customer\nsatisfaction','Reliable quality\nevery time',C.amber,'2+0.9'],['profit','Increase\nprofits','Lower costs,\nrepeat sales',C.green,'2+2.5']].map(([k,h,t,c,b],i)=>{const x=190+i*355;return g(`data-b="${b}" data-fx="fade"`,i?arrow(x-205,270,x-155,270,{w:8,head:26}):'',`<circle cx="${x}" cy="270" r="146" fill="${C.panel2}" stroke="${c}" stroke-width="6"/><g transform="translate(${x-124} ${270-79}) scale(.83)">${big(k)}</g>`,text(x,486,h,{size:34,weight:800,color:c}),text(x,594,t,{size:29}))}).join(''),text(900,745,'Fewer defects drive all five',{size:36,weight:800,attr:'data-b="2+3"'}));

// ---------- product life cycle ----------
const X0=170,Y0=560;
const herm=(P)=>{const n=P.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return x=>{let i=0;while(i<n-2&&x>P[i+1][0])i++;const h=P[i+1][0]-P[i][0],t=(x-P[i][0])/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*P[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*P[i+1][1]+(t3-t2)*h*m[i+1]}};
const Sal=herm([[170,0],[470,62],[660,220],[850,345],[1050,400],[1290,350],[1480,190],[1670,75]]),Pro=herm([[170,-35],[300,-62],[470,-30],[560,10],[850,125],[960,140],[1290,85],[1480,15],[1670,-22]]);
const cur=(f,a,b,k=1,ox=0,oy=Y0)=>{let d='M';for(let i=0;i<=24;i++){const x=a+(b-a)*i/24;d+=(i?' L':'')+(ox+x*k).toFixed(1)+','+(oy-f(x)*k).toFixed(1)}return d};
const ST=[['Introduction',170,470],['Growth',470,850],['Maturity',850,1290],['Decline',1290,1670]];
const plc=svg(1800,806,
 pth(`M170,100V640M170,${Y0}H1690`,C.ink,5),tri(1706,Y0,0,C.ink,24),text(1757,Y0+10,'Time',{size:28,color:C.mute}),
 `<text transform="translate(130 330) rotate(-90)" font-size="28" font-weight="600" text-anchor="middle" style="fill:${C.mute}">Money</text>`,text(130,640,'Loss',{size:26,color:C.red}),
 ST.map(([n,a,b],i)=>g(`data-b="${i+1}" data-fx="fade"`,`<rect x="${a}" y="100" width="${b-a}" height="540" fill="${[C.amber,C.green,C.cyan,C.red][i]}" opacity=".09"/>`,text((a+b)/2,82,n,{size:34,weight:800,color:[C.amber,C.green,C.cyan,C.red][i]}))).join(''),
 ST.map(([n,a,b],i)=>g(`data-b="${i+1}+0.4" data-fx="draw" data-dur="2.4"`,pth(cur(Sal,a,b),C.cyan,10),pth(cur(Pro,a,b),C.green,8))).join(''),
 ['Launch costs\nLow sales, a loss','Economies of scale\nProfit climbs','Saturated market\nTop profit, then squeezed','Outdated product\nCut prices, withdraw'].map((s,i)=>text((ST[i][1]+ST[i][2])/2,700,s,{size:28,attr:`data-b="${i+1}+1"`})).join(''),
 label(330,Y0-Sal(330),300,455,'Sales',{size:30,color:C.cyan,side:'t',attr:'data-b="1+1.8"'}),label(400,Y0-Pro(400),505,614,'Profit',{size:30,color:C.green,side:'r',attr:'data-b="1+1.8"'}));
const mk=.62,mx=70,my=300,mp=x=>[mx+x*.96,my-Sal(x)*mk];
const mini=(()=>{let d='M';for(let i=0;i<=60;i++){const [x,y]=mp(170+i*25);d+=(i?' L':'')+x.toFixed(1)+','+y.toFixed(1)}return d})();
const mid=[320,680,1060,1480].map(mp),row=(y,arr,c,off)=>arr.map((s,i)=>box(245+i*385,y,370,132,s,{size:27,stroke:c,attr:`data-b="${i+1}+${off}"`})).join('');
const impl=svg(1800,806,
 ln(230,302,1700,302,C.ink,4),pth(mini,C.cyan,9),
 g(`data-move="2:${(mid[1][0]-mid[0][0]).toFixed(0)},${(mid[1][1]-mid[0][1]).toFixed(0)},1.2;3:${(mid[2][0]-mid[0][0]).toFixed(0)},${(mid[2][1]-mid[0][1]).toFixed(0)},1.2;4:${(mid[3][0]-mid[0][0]).toFixed(0)},${(mid[3][1]-mid[0][1]).toFixed(0)},1.2"`,ball(mid[0][0],mid[0][1],24,C.amber)),
 ['Introduction','Growth','Maturity','Decline'].map((s,i)=>text(430+i*385,352,s,{size:32,weight:800,color:C.amber,attr:`data-b="${i+1}"`})).join(''),
 text(120,460,'Designer',{size:32,weight:800,color:C.violet}),text(120,640,'Manu-\nfacturer',{size:32,weight:800,color:C.cyan}),
 row(385,['Refine from early\nadopter feedback','Tweak features to\nbeat new rivals','Facelifts, and start\nthe replacement','Next product,\nend of life plan'],C.violet,.4),
 row(570,['Fund tooling, training,\nheavy advertising','Add capacity, expand\ndistribution','Defend share, prepare\nfor saturation','Clear stock, still\nsupply spares'],C.cyan,2),
 text(970,772,'Profit from mature products pays for the next launch',{size:32,weight:800,color:C.green,attr:'data-b="4+3"'}));
const ek=x=>[60+x*.6,600-Sal(x)*1.1];
const ep=(a,b)=>{let d='M';for(let i=0;i<=30;i++){const [x,y]=ek(a+(b-a)*i/30);d+=(i?' L':'')+x.toFixed(1)+','+y.toFixed(1)}return d};
const [sx,sy]=ek(1000);
const ext=svg(1130,806,axes(160,610,900,500,'Time','Sales',{size:30}),pth(ep(170,1000),C.cyan,10),
 g('data-b="1" data-fx="draw"',pth(ep(1000,1670),C.red,8)),text(985,585,'Without action',{size:27,color:C.red,attr:'data-b="1+0.6"'}),
 g('data-b="2" data-fx="draw" data-dur="2"',pth(`M${sx},${sy}C${sx+70},${sy-12} ${sx+110},${sy-52} ${sx+220},${sy-52}C${sx+320},${sy-52} ${sx+365},${sy-15} ${sx+405},${sy+50}`,C.green,11)),
 text(870,70,'Extended maturity',{size:30,color:C.green,weight:800,attr:'data-b="2+1"'}),
 label(sx,sy,640,330,'Facelift\nlaunched here',{size:28,side:'b',attr:'data-b="2"'}),
 text(565,725,'Act before sales fall, not after',{size:34,weight:800,color:C.amber,attr:'data-b="4"'}));

export default {num:12,title:'Further processes and techniques',chips:['User-centred design','Circular economy','Systems thinking','Critical path','Scrum','Six Sigma','Product life cycle'],
intro:'Topic twelve. How do professionals design the right thing, manage the project, and keep a product making money?',scenes:[
{type:'section',ref:'12.1',title:'Designing for people and planet',sub:'User-centred design, the circular economy and systems thinking',say:'First, three ways of thinking.'},
{type:'diagram',kicker:'12.1a User-centred design',title:'The framework process is a loop',svg:ucd,points:[{h:'Problem solving',t:'Observe and interview to find the **real** problem, then co-design and prototype.',b:'4'},{h:'Iterative',t:'ISO 9241-210: repeat until requirements are met.',b:'5'}],
 say:['User-centred design keeps the user at the heart of every decision.','Stage one: understand who they are, what they do, and where they do it.','Two: turn that into measurable requirements.','Three: solve the problem with sketches, models and prototypes.','Four: test with real users. If a requirement is not met, go round again.']},
{type:'diagram',kicker:'12.1a User-centred design',title:'Needs, wants and values',svg:kettle,points:[{h:'Needs',t:'What the product **must** do for this user: physical and safety needs.'},{h:'Wants',t:'What they would like: style, brand, extra features.'},{h:'Values',t:'What they believe in, such as **sustainability**.'}],
 say:['Take a kettle. A user with weak hands needs a secure grip, or they get scalded.','They want a finish they like, because emotion sells.','And they value repairability, so a sealed base could lose the sale.']},
{type:'cards',kicker:'12.1a User-centred design',title:'Limitations of end user consideration',cols:3,cards:[{h:'Cannot imagine it',t:'Users struggle to ask for technology they have never seen.',eg:'“Faster horses”, not cars',svg:im.horse,b:1},{h:'Biased sample',t:'A small group may not represent everyone.',eg:'Outliers get missed',svg:im.sample,b:'1+2'},{h:'Conflicting needs',t:'Parent and child want different things.',eg:'Buyer and user are not the same',svg:im.conflict,b:2},{h:'Slow and costly',t:'Research delays time to market.',eg:'Privacy rules apply too',svg:im.time,b:'2+2'},{h:'Too safe',t:'Small changes, not radical ideas.',eg:'Incremental, not breakthrough',svg:im.safe,b:3},{h:'No voice',t:'Babies cannot give feedback.',eg:'Observe them instead',svg:im.baby,b:'3+1.5'}],
 say:['But users have limits. They cannot always picture new technology, and a small sample can mislead you.','User groups conflict, and research takes time and money.','Follow feedback too closely and you only get safe, small improvements.']},
{type:'question',command:'Explain',marks:3,q:'Explain **one** limitation of relying on user feedback when designing a child’s car seat.',model:[{t:'The main user, a baby or toddler, cannot describe their own needs',mark:'1'},{t:'so the designer must rely on parents, who may put price or ease of fitting first',mark:'1'},{t:'which means comfort problems could be missed in the final design.',mark:'1'}],tip:'One limitation, developed twice. Not three limitations.'},
{type:'diagram',kicker:'12.1b Circular economy',title:'From a line to a loop',svg:linear,points:[{h:'Eliminate',t:'Design out waste and pollution **from the start**.',b:2},{h:'Circulate',t:'Keep products and materials in use at their **highest value**.',b:3},{h:'Regenerate',t:'Return biological material to nature and use renewable energy.',b:4}],
 say:['The linear economy takes, makes and dumps. Finite resources end up in landfill.','The circular economy designs waste and pollution out from the start.','Products come back to be repaired, reused and remade.','And nature is regenerated, because one process’s waste feeds the next.']},
{type:'diagram',kicker:'12.1b Circular economy',title:'The butterfly: two cycles',svg:butterfly,
 say:['Every material belongs to one of two cycles. Design so that they never get mixed.','Biological materials cascade through lower uses, then compost or anaerobic digestion returns nutrients to the soil.','Technical materials stay in use. Maintain first, then reuse, then remanufacture. Recycling comes last.','Why? Tighter loops keep more of the energy, labour and value already in the product.']},
{type:'diagram',kicker:'12.1b Circular economy',title:'Designing waste out: a modular phone',svg:phone,points:[{h:'Disassembly',t:'Users can swap parts, as on the **Fairphone**.',b:1},{h:'Take back or lease',t:'The maker keeps ownership of its materials.',b:2},{h:'Industrial symbiosis',t:'One firm’s waste is another’s raw material.',b:'2+2.5'},{h:'The catch',t:'Return logistics cost money and habits must change.',tip:1,b:3}],
 say:['How do you eliminate waste? Make it modular, so one dead battery does not kill the whole phone.','Lease it or take it back, and sell your waste to a firm that can use it.','The drawback: collecting old products costs money, and customers must join in.']},
{type:'question',command:'Discuss',marks:9,q:'A manufacturer of office chairs plans to move from a linear to a circular economy model. Discuss the implications for the manufacturer and its customers.',model:[
 {t:'Chairs must be redesigned for **disassembly**, using screws rather than glue, so parts can be replaced.',mark:'Point',say:'Chairs must be redesigned for disassembly, so parts can be replaced.'},
 {t:'Reusing frames cuts virgin material, so cost and exposure to price rises fall.',mark:'Link'},
 {t:'However, take-back needs return transport, sorting and trained staff: a high initial cost.',mark:'Counter'},
 {t:'Leasing brings steady income and keeps the materials in the firm’s hands.',mark:'Point'},
 {t:'Customers get longer-lasting, repairable chairs, but may pay more at first or distrust refurbished goods.',mark:'Customer'},
 {t:'Less landfill and extraction supports customers’ values and strengthens the brand.',mark:'Wider'}],
 tip:'Levels marked. Go beyond recycling, and cover both groups named.'},
{type:'diagram',kicker:'12.1c Systems thinking',title:'See the whole system, not the parts',svg:systems,
 say:['Systems thinking treats a business as one connected system: inputs, processes, outputs and the customer.','Shared software such as E R P lets design, purchasing, production and sales work from the same data.','Feedback loops send sales and fault data back, so the business corrects itself.','Change one part and the rest react. A cheaper material may mean more defects, then more warranty claims.']},
{type:'section',ref:'12.2',title:'Project management strategies',sub:'Critical path analysis, Scrum and Six Sigma',say:'Now, three ways to run a project.'},
{type:'diagram',kicker:'12.2a Critical path analysis',title:'Build the network: a desk lamp',svg:net1,
 say:['Critical path analysis handles complex, time-sensitive projects. Circles are events, arrows are activities. Design comes first.','The base and the shade both depend on the design, so the network splits.','Each branch has a second job.','Assembly must wait for both. Done one at a time, that is twenty days.']},
{type:'diagram',kicker:'12.2a Critical path analysis',title:'Forward pass, then backward pass',svg:net2,
 say:['Forward pass, for earliest starts. Begin at zero. Add three, and event two is day three.','Event three: three plus five is eight. Event four: three plus two is five.','At event five, two paths meet. Take the larger, twelve, because assembly needs both. The project ends on day fourteen.','Now go backwards for latest finishes. Fourteen, then twelve.','Take four from twelve on each branch: eight, and eight.','At event two take the smaller answer, three. Then zero.']},
{type:'diagram',kicker:'12.2a Critical path analysis',title:'Critical path and float',svg:net3,
 say:['The longest route is the critical path: fourteen days. It has zero float, so any delay here delays the launch.','Float is latest finish, minus earliest start, minus duration. For cutting the shade, that is three days.','Shaping the shade shows three too. But it is the same three days, shared along that branch.']},
{type:'question',command:'Calculate',marks:4,q:'Calculate the minimum project time and the float on activity C.',svg:qnet,model:[
 {t:'Path A, B, D, F: 4 + 6 + 5 + 2 = **17 days**',mark:'1',say:'Path A, B, D, F is seventeen days.'},{t:'Path A, C, E, F: 4 + 3 + 7 + 2 = 16 days, so the minimum time is **17 days**',mark:'1',say:'Path A, C, E, F is sixteen, so the longer path sets the minimum: seventeen days.'},
 {t:'Latest finish of C = 17 − 2 − 7 = 8.  Earliest start of C = 4',mark:'1',say:'C must finish by day eight, and can start on day four.'},{t:'Float = 8 − 4 − 3 = **1 day**',mark:'1',say:'Eight, minus four, minus three, leaves one day of float.'}]},
{type:'diagram',kicker:'12.2b Scrum',title:'Scrum: flexible, holistic development',svg:scrum,
 say:['Scrum starts with a product backlog: everything the product might need, most valuable first.','The team takes the top items into a sprint of one to four weeks.','A fifteen minute daily scrum clears obstacles fast.','Every sprint ends with something that works, reviewed by stakeholders.','Feedback reorders the backlog, so the plan can change every few weeks.']},
{type:'cards',kicker:'12.2b Scrum',title:'Three roles, one whole product',cards:[{h:'Product owner',t:'Speaks for users and **ranks the backlog** by value.',eg:'Asks: what matters most to the user?',svg:im.owner},{h:'Scrum master',t:'Coaches the team and removes obstacles.',eg:'Asks: what is blocking you today?',svg:im.master,b:'1+2.8'},{h:'Development team',t:'Designers, engineers and testers who organise **themselves**.',eg:'Asks: what can we finish this sprint?',svg:im.team,b:'2'},{h:'Why holistic?',t:'Everyone works on the **whole product together**, not in separate departments.',eg:'Used by Adobe, Boeing and Xerox',svg:im.whole,b:'2+2.5'}],
 say:['The product owner sets priorities. The scrum master clears the way.','The development team mixes skills, so nobody waits for another department. That makes it holistic.']},
{type:'question',command:'Outline',marks:4,q:'Outline how Scrum helps a team developing a new wearable fitness tracker to respond to change.',model:[{t:'Work is split into short, time-boxed sprints rather than one long plan.',mark:'1'},{t:'Daily stand-up meetings reveal problems early.',mark:'1'},{t:'Each sprint delivers a working prototype for users to review.',mark:'1'},{t:'The product owner then reorders the backlog, so new needs go into the next sprint.',mark:'1'}],tip:'Outline: one clear stage per mark, no conclusion.'},
{type:'diagram',kicker:'12.2c Six Sigma',title:'Shrink the variation, remove the defects',svg:sigma,points:[{h:'Data driven',t:'Developed at **Motorola**, then adopted by General Electric.',b:1},{h:'Remove the cause',t:'Prevents defects (QA) rather than just finding them (QC).',b:2},{h:'The goal',t:'Six standard deviations fit between the mean and each limit.',b:3}],
 say:['No process makes every part identical. Sizes spread out around a target.','Wide variation puts parts outside the limits: defects. Six Sigma finds the cause and removes it.','The spread narrows, until only three point four defects occur per million opportunities.']},
{type:'flow',kicker:'12.2c Six Sigma',title:'DMAIC: the improvement cycle',steps:[{h:'Define',t:'Set the problem, the scope and the project goals.',svg:im.define,b:1},{h:'Measure',t:'Collect data to show how bad the problem is now.',svg:im.measure,b:'1+2'},{h:'Analyse',t:'Trace the root cause with a fishbone diagram.',svg:im.analyse,b:2},{h:'Improve',t:'Fix it: **poka-yoke** means it only fits one way.',svg:im.improve,b:3},{h:'Control',t:'Monitor and keep records so the gains last.',svg:im.control,b:4}],
 say:['Define the problem, then measure it.','Analyse the data to find the root cause.','Improve it, perhaps with poka-yoke: a part that cannot be fitted the wrong way round.','Then control the new process, so the fault never creeps back.']},
{type:'diagram',kicker:'12.2c Six Sigma',title:'The five value targets',svg:targets,
 say:['Learn all five targets. Reduce process cycle time. Reduce pollution, because less scrap is made and moved.','Reduce costs. Increase customer satisfaction. And, as a result, increase profits.']},
{type:'question',command:'Explain',marks:3,q:'Explain **one** way in which Six Sigma could reduce the pollution caused by an injection moulding company.',model:[{t:'Measuring and analysing the process finds the cause of faulty mouldings',mark:'1'},{t:'so fewer rejects are made and less polymer is wasted',mark:'1'},{t:'which cuts the energy and emissions of making and transporting replacements.',mark:'1'}]},
{type:'table',kicker:'12.2 Compare',title:'Which strategy, and when?',head:['Strategy','Best for','Advantages','Disadvantages'],widths:[15,25,30,30],rows:[['Critical path','Complex jobs with deadlines','Shows what can run in parallel and where time is wasted','Only as good as its time estimates'],['Scrum','Fast-moving development','Quick response, constant feedback','No fixed end date; hard with large teams'],['Six Sigma','Repeated processes','Prevents defects, raises profit','Costly training, much data, can stifle ideas']],
 say:['Use critical path for a deadline. Its weakness? The time estimates.','Use Scrum when needs keep changing. But the whole team must commit.','Use Six Sigma for repeated processes. Small firms may not afford the training.']},
{type:'section',ref:'12.3',title:'The product life cycle',sub:'Cost, sales, profit and market implications',say:'Last part: the life and death of a product.'},
{type:'diagram',kicker:'12.3 Product life cycle',title:'Four stages, two curves',svg:plc,
 say:['Introduction. Research, tooling and advertising cost a fortune, and sales are slow. Expect a loss.','Growth. Sales surge and economies of scale cut unit cost. Profit climbs, and rivals notice.','Maturity. Sales peak as the market saturates. Total profit is highest, but competition squeezes margins.','Decline. The product looks dated. Sales and profit fall until it is withdrawn.']},
{type:'question',title:'Quick check',command:'Multiple choice',marks:1,q:'Most households now own an air fryer. Sales have levelled off and rivals are cutting prices. Which life cycle stage is this?',options:['Introduction','Growth','Maturity','Decline'],model:[{t:'**C**: maturity. The market is saturated, so sales level off.',mark:'1',say:'C. Maturity. The market is saturated, so sales level off.'}]},
{type:'diagram',kicker:'12.3 Product life cycle',title:'What it means for designer and maker',svg:impl,
 say:['At launch, the designer refines from early feedback, while the manufacturer funds tooling and advertising.','In growth, the designer adds features to beat rivals. The manufacturer expands capacity to meet demand.','In maturity, the designer gives it a facelift, and should already be working on the replacement.','In decline, clear the stock, keep supplying spares, and let profits from mature products pay for the next launch.']},
{type:'diagram',kicker:'12.3 Product life cycle',title:'Extension strategies stretch maturity',svg:ext,points:[{h:'Update the product',t:'Facelift, new features, new colours, software upgrades.',b:2},{h:'Find new buyers',t:'New markets, rebranding, social media, loyalty schemes.',b:3},{h:'Change the price',t:'Offers and bundles are possible once development is paid for.',b:'3+3'}],
 say:['Do nothing, and sales slide.','Launch a facelift at the right moment, and maturity lasts longer.','Or find a new market, or use offers, which you can afford once development costs are paid off.','The key is timing. Act before decline sets in.']},
{type:'question',command:'Explain',marks:4,q:'Explain **two** implications of the growth stage for the manufacturer of a new smart speaker.',model:[{t:'Output rises, so fixed costs are spread over more units',mark:'1'},{t:'which lowers unit cost and starts to recover development costs.',mark:'1'},{t:'Rivals see the success and launch competing speakers',mark:'1'},{t:'so the price or features must be adjusted to protect market share.',mark:'1'}],tip:'Write only about the stage you are given.'},
{type:'recap',kicker:'Recap',title:'Topic 12 in six lines',cards:[{h:'User-centred design',t:'Understand, specify, produce, evaluate, repeat.',b:1},{h:'Circular economy',t:'Biological and technical loops, no waste.',b:'1+1.5'},{h:'Systems thinking',t:'Everything connects, with feedback.',b:'1+3'},{h:'Critical path',t:'Longest path, zero float.',b:2},{h:'Scrum and Six Sigma',t:'Sprints for change. DMAIC for defects.',b:'2+1.5'},{h:'Life cycle',t:'Introduction, growth, maturity, decline.',b:'2+3'}],
 say:['Three ways to think: the user, the loop and the system.','Three ways to manage, and four stages to profit from. Topic twelve, done.']},
]};
