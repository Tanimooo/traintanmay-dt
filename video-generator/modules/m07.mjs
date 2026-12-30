import {C,svg,g,text,box,arrow,label,iso,isoBox,cyl,gear,hatch,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const path=(d,o={})=>`<path d="${d}" fill="${o.fill||'none'}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}" stroke-linejoin="round" stroke-linecap="${o.cap||'round'}"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.op?` opacity="${o.op}"`:''}${o.attr?' '+o.attr:''}/>`;
const rect=(x,y,w,h,f,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??4}" fill="${f}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}"${o.attr?' '+o.attr:''}/>`;
const circ=(x,y,r,f,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}"${o.attr?' '+o.attr:''}/>`;
const line=(x1,y1,x2,y2,c=C.mute,w=4,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.attr?' '+o.attr:''}/>`;
/** pictogram person, feet at (x,y), height h */
const person=(x,y,h,c=C.cyan,o={})=>{const k=h/200;return `<g${o.attr?' '+o.attr:''}>${path(`M${x-14*k},${y-90*k}L${x-(o.walk?34:16)*k},${y-6*k}M${x+14*k},${y-90*k}L${x+(o.walk?34:16)*k},${y-6*k}`,{stroke:shade(c,.7),w:24*k})}${path(`M${x-30*k},${y-138*k}L${x-(o.walk?52:42)*k},${y-84*k}M${x+30*k},${y-138*k}L${x+(o.walk?58:42)*k},${y-(o.walk?92:84)*k}`,{stroke:c,w:18*k})}${rect(x-32*k,y-150*k,64*k,72*k,c,{r:16*k,w:0})}${circ(x,y-176*k,22*k,'#E8C9A8',{w:0})}</g>`};
const tick=(x,y,c=C.green,k=1)=>path(`M${x},${y}l${10*k},${11*k}l${20*k},${-24*k}`,{stroke:c,w:7*k});
const cross=(x,y,c=C.red)=>path(`M${x},${y-12}l24,24m0,-24l-24,24`,{stroke:c,w:7});

// ---------- 1 hazard versus risk ----------
const hz=svg(1130,806,rect(40,560,1050,30,'#475569',{r:0}),
 rect(70,300,120,260,'#1D2B4A',{stroke:C.steel}),rect(110,430,40,50,C.dark),
 g('data-out="3+0.4"',path('M130,455C180,470 200,552 280,552C420,552 470,470 560,470C640,470 690,552 790,552L960,552',{stroke:C.red,w:12})),
 g('data-b="3+0.4" data-fx="fade"',path('M130,455C160,460 215,440 215,380L215,215L960,215L960,552',{stroke:C.green,w:12}),[300,500,700,900].map(x=>rect(x,202,34,28,C.steel)).join(''),text(580,180,'Cable rerouted overhead',{size:32,color:C.green})),
 rect(900,500,130,60,'#334155'),text(965,540,'Tool',{size:28}),
 g('data-b="1"',g('data-out="3+0.4"',label(560,470,420,300,'Hazard: trailing cable',{size:32,color:C.red,side:'t'}))),
 g('data-b="2+4.2" data-fx="fade"',g('data-move="2+4.2:250,0,1.4;3+1:470,0,1.6"',g('data-rot="2+5.6:58,330,560,0.6;3+0.3:0,330,560,0.6"',person(300,560,230,C.cyan,{walk:1})))),
 text(180,690,'Risk',{size:34,weight:800}),rect(270,660,740,44,'#0F1D38',{stroke:C.steel,r:22}),
 g('data-b="1"',`<path d="M292,664L420,664L420,700L292,700A18,18 0 0 1 292,664Z" fill="${C.amber}" data-morph="2+5:M292,664L960,664L960,700L292,700A18,18 0 0 1 292,664Z;3+1:M292,664L350,664L350,700L292,700A18,18 0 0 1 292,664Z" data-fill="2+5:${C.red};3+1:${C.green}"/>`),
 g('data-b="2+1"',text(640,756,'Likelihood of harm combined with severity',{size:30,color:C.mute})));

// ---------- 2 safe workshop ----------
const W=iso(900,250,1);
const poly=(p,f,o={})=>path('M'+p.map(q=>W(...q).map(n=>n.toFixed(1)).join()).join('L')+'Z',{fill:f,...o});
const shop=svg(1800,806,
 poly([[0,0,0],[560,0,0],[560,0,190],[0,0,190]],'#1B2A48'),poly([[0,0,0],[0,520,0],[0,520,190],[0,0,190]],'#223458'),poly([[0,0,0],[560,0,0],[560,520,0],[0,520,0]],'#334155'),
 poly([[230,20,1],[330,20,1],[330,510,1],[230,510,1]],'#3F5273',{stroke:C.amber,dash:'14 10',attr:'data-b="1" data-fx="fade"'}),
 // wall items
 g('data-b="2" data-fx="pop"',poly([[0,210,70],[0,260,70],[0,260,130],[0,210,130]],'#FACC15'),circ(...W(0,235,100),16,C.red)),
 g('data-b="2+2" data-fx="pop"',poly([[0,350,60],[0,410,60],[0,410,125],[0,350,125]],'#15803D'),path(`M${W(0,380,93)[0]},${W(0,380,93)[1]-16}v32m-14,-9l28,-14`,{stroke:'#fff',w:7}),(()=>{const [x,y]=W(0,450,20);return rect(x-13,y-70,26,70,C.red,{r:8})+rect(x-6,y-84,12,14,C.dark)})()),
 // bench and vice, back
 isoBox(W,40,60,0,14,14,70,C.wood),isoBox(W,40,190,0,14,14,70,C.wood),isoBox(W,170,60,0,14,14,70,C.wood),isoBox(W,170,190,0,14,14,70,C.wood),isoBox(W,30,50,70,170,170,16,'#D9A566'),isoBox(W,150,120,86,34,44,28,'#1E40AF'),
 // machine right with hood
 isoBox(W,390,60,0,120,120,80,'#475569'),isoBox(W,410,80,80,80,40,90,'#0EA5E9'),
 g('data-b="3" data-fx="fade"',(()=>{const [x,y]=W(450,100,170);return path(`M${x},${y}V${y-110}L${x-190},${y-220}`,{stroke:C.steel,w:26})+path(`M${x},${y}V${y-110}L${x-190},${y-220}`,{stroke:'#CBD5E1',w:16})})()),
 // people
 g('data-b="3+2.5"',person(...W(300,390,0),150,C.green),person(...W(390,300,0),150,C.cyan)),
 // labels
 g('data-b="1"',label(...W(280,470,1),560,740,'Clear, clutter-free floor',{size:32,color:C.amber,side:'l'})),
 g('data-b="2"',label(...W(0,235,100),470,170,'Emergency stop known',{size:32,color:C.red,side:'l'})),
 g('data-b="2+2"',label(...W(0,412,95),400,330,'First aid and fire kit',{size:32,color:C.green,side:'l'})),
 g('data-b="3"',label(...(([x,y])=>[x-20,y-122])(W(450,100,170)),1340,130,'Extraction and good light',{size:32,color:C.cyan})),
 g('data-b="3+2.5"',label(...(([x,y])=>[x+22,y-100])(W(390,300,0)),1330,620,'Trained and supervised',{size:32,color:C.cyan})));

// ---------- 3 before during after ----------
const panel=(i,b,h,ic,ls)=>{const x=24+i*592;return g(`data-b="${b}"`,`<rect x="${x}" y="40" width="568" height="726" rx="20" fill="#16213A" stroke="#33476F" stroke-width="2"/>`,`<g transform="translate(${x+59} 64) scale(1.5)">${ic}</g>`,text(x+284,410,h,{size:40,weight:800,color:C.cyan}),ls.map((l,j)=>g(`data-b="${b}+${(.8+j*1.1).toFixed(1)}" data-fx="left"`,tick(x+44,478+j*72),text(x+96,488+j*72,l,{size:31,anchor:'start'}))).join(''))};
const use=svg(1800,806,
 panel(0,1,'Before',rect(30,60,90,100,'#475569')+rect(50,20,50,40,'#64748B')+circ(75,110,20,C.red)+path('M120,130C170,130 160,60 210,60',{stroke:C.amber,w:8})+rect(210,44,44,32,C.ink)+rect(180,100,96,60,C.green,{r:8})+text(228,141,'PAT',{size:30,color:C.dark}),['Right tool for the material','Guards and cables checked','Hair back, no loose sleeves','Work clamped, speed set']),
 panel(1,2,'During',g('',rect(20,130,260,30,'#475569'),path('M96,30L112,30L112,130L96,130Z',{fill:C.steel}),path('M112,40l12,8l-12,8l12,8l-12,8l12,8l-12,8l12,8l-12,8l12,8l-12,8',{stroke:C.steel,w:4}),g('data-move="2+1:-14,0,1.2"',rect(140,96,120,34,C.wood),path('M210,96L280,30',{stroke:C.amber,w:14}))),['Guard set close to the work','Push stick, fingers clear','Extraction on, PPE worn','One user, no distractions']),
 panel(2,3,'After',rect(60,20,180,150,'#334155',{r:12})+circ(110,95,30,'#14532D')+circ(190,95,38,C.red)+text(190,106,'OFF',{size:30}),['Switch off and isolate','Wait until it stops','Clear swarf with a brush','Report any damage']));

// ---------- 4 bandsaw ----------
const band=svg(1130,806,
 path('M250,30H770Q790,30 790,50V140Q790,160 770,160H350V640H770Q790,640 790,660V760Q790,780 770,780H250Q230,780 230,760V50Q230,30 250,30Z',{fill:'#334155'}),text(510,108,'Bandsaw',{size:36,weight:800}),
 rect(380,560,620,36,C.steel),
 path('M640,150V650',{stroke:'#E2E8F0',w:14,cap:'butt'}),`<path d="M650,150V650" stroke="${C.red}" stroke-width="7" stroke-dasharray="9 9" data-dash="120"/>`,
 g('data-b="1"',arrow(560,260,560,380,{color:C.red}),text(480,330,'Blade',{size:30,color:C.red})),
 g('data-move="2:0,190,1.4"',rect(612,130,56,130,C.amber),rect(592,250,96,46,C.amber)),
 g('data-move="3+0.6:-40,0,1.4"',rect(700,496,230,64,C.wood),text(815,540,'Work',{size:28,color:C.dark})),
 g('data-b="1" data-out="2"',label(646,400,760,340,'Exposed blade',{size:30,color:C.red})),
 g('data-b="2+1.2"',label(690,460,780,400,'Guard just above work',{size:30,color:C.green})),
 g('data-b="3" data-fx="fade"',g('data-move="3+0.6:-40,0,1.4"',path('M938,496L1050,444',{stroke:C.green,w:22}),path('M905,487H939V540',{stroke:C.green,w:16}))),
 g('data-b="3+1"',text(960,650,'Push stick, not fingers',{size:30,color:C.green})),
 circ(290,690,34,C.red,{stroke:'#FACC15',w:10}),g('data-b="3+2.4"',label(320,705,420,725,'Emergency stop',{size:30})));

// ---------- 5 people at risk ----------
const ppl=svg(1130,806,
 g('data-b="3" data-fx="pop"',circ(500,420,365,'#172747',{stroke:C.cyan,w:4})),g('data-b="2" data-fx="pop"',circ(500,420,245,'#3B2F14',{stroke:C.amber,w:4})),g('data-b="1" data-fx="pop"',circ(500,420,125,'#4A1D2B',{stroke:C.red,w:4})),
 rect(520,400,70,80,'#64748B'),gear(555,385,26,10),
 g('data-b="1"',person(465,480,140,C.red),label(478,346,890,120,'Operator',{size:32,color:C.red})),
 g('data-b="2"',person(330,400,130,C.amber),person(500,661,112,C.amber),person(680,545,130,C.amber),label(716,480,875,480,'Others\nnearby',{size:32,color:C.amber})),
 g('data-b="3"',person(210,560,125,C.cyan),person(322,222,115,C.cyan),person(712,695,115,C.cyan),label(736,645,875,645,'Visitors,\ncleaners',{size:32,color:C.cyan})));

// ---------- 6 matrix ----------
const mx=210,my=60,cs=124,lv=p=>p>=15?C.red:p>=6?C.amber:C.green;
const cell=(l,s)=>[mx+(l-1)*cs*1.35,my+(5-s)*cs];
const matrix=svg(1130,806,
 g('data-b="1" data-fx="fade"',[1,2,3,4,5].flatMap(l=>[1,2,3,4,5].map(s=>{const [x,y]=cell(l,s);return rect(x+4,y+4,cs*1.35-8,cs-8,C.panel,{stroke:C.line,r:12})}))),
 [1,2,3,4,5].flatMap(l=>[1,2,3,4,5].map(s=>{const [x,y]=cell(l,s),p=l*s;return g(`data-b="2+${((l+s-2)*.16).toFixed(2)}" data-fx="pop"`,rect(x+4,y+4,cs*1.35-8,cs-8,shade(lv(p),.42),{stroke:lv(p),r:12}),text(x+cs*.675,y+cs/2+12,p,{size:34,weight:800,color:lv(p)}))})).join(''),
 g('data-b="1"',[1,2,3,4,5].map(n=>text(mx+(n-.5)*cs*1.35,my+5*cs+38,n,{size:30,weight:800})+text(mx-32,my+(5.5-n)*cs+10,n,{size:30,weight:800})).join(''),text(630,770,'Likelihood: 1 highly unlikely, 5 almost certain',{size:28,color:C.mute}),
 `<text transform="translate(96 370) rotate(-90)" font-size="28" font-weight="600" text-anchor="middle" style="fill:${C.mute}">Severity: 1 negligible, 5 fatal</text>`),
 g('data-b="3+6.6" data-fx="pop"',(()=>{const [x,y]=cell(3,4);return `<rect x="${x-2}" y="${y-2}" width="${cs*1.35+4}" height="${cs+4}" rx="16" fill="none" stroke="#fff" stroke-width="9"/>`})()));

// ---------- 7 hierarchy ----------
const tier=[['Eliminate','Buy sheet pre-cut: no sawing at all',C.green],['Substitute','Water-based adhesive, not solvent','#A3E635'],['Engineering controls','Guards, extraction, interlocks',C.amber],['Administrative controls','Training, signs, safe systems','#FB923C'],['PPE','Goggles, mask, ear defenders',C.red]];
const hier=svg(1800,806,tier.map(([h,e,c],i)=>{const w=[860,760,660,560,460][i],n=w-100,y=50+i*142,cx=500;return g(`data-b="${i+1}"`,path(`M${cx-w/2},${y}H${cx+w/2}L${cx+n/2},${y+126}H${cx-n/2}Z`,{fill:shade(c,.45),stroke:c,w:4}),text(cx,y+76,h,{size:i==3?32:38,weight:800,color:C.ink}),line(cx+w/2-14,y+63,1010,y+63,C.line,3),text(1040,y+74,e,{size:33,anchor:'start',color:c}))}).join(''),
 g('data-b="1"',arrow(40,740,40,60,{color:C.green,w:8})),g('data-b="1"',text(180,776,'Up: more effective',{size:28,color:C.green})),g('data-b="5+1"',text(1370,776,'PPE only protects the wearer',{size:30,color:C.red})));

// ---------- 8 and 9 pillar drill ----------
const drill=(safe)=>[rect(250,730,440,46,'#334155'),rect(300,90,54,640,'#64748B'),rect(240,60,420,130,'#1E40AF',{r:18}),rect(290,540,360,34,'#64748B'),
 path('M655,120L730,170M655,120L740,100M655,120L690,190',{stroke:C.steel,w:10}),
 rect(520,190,60,90,C.steel),path('M512,280H588L574,340H526Z',{fill:'#CBD5E1'}),path('M540,340H560V486L550,502L540,486Z',{fill:C.steel}),path('M541,370L559,356M541,400L559,386M541,430L559,416M541,460L559,446',{stroke:'#334155',w:4})].join('');
const haz=svg(1130,806,drill(),
 g('data-scale="2+0.4:0.25,1,550,520,0.35;2+0.75:-0.9,1,550,520,0.35;2+1.1:0.25,1,550,520,0.35;2+1.45:1,1,550,520,0.35"',rect(420,502,240,38,C.wood)),
 g('data-b="1"',path('M572,296C650,306 640,350 690,340M568,316C640,342 650,380 700,372',{stroke:'#7C4A21',w:7}),label(690,340,770,310,'Hair caught in chuck',{size:30,color:C.red})),
 g('data-b="2"',path('M690,490C730,470 730,580 684,560',{stroke:C.red,w:7}),label(714,515,790,470,'Unclamped\nwork spins',{size:30,color:C.red})),
 g('data-b="3"',[[0,0],[1,-30],[2,14]].map(([i,d])=>path(`M${500-i*34},${470+d}c-10,-14 -30,-4 -22,10c6,10 -8,18 -20,8`,{stroke:'#CBD5E1',w:6})).join(''),label(410,494,215,400,'Swarf in\neyes',{size:30,color:C.red,side:'l'})),
 g('data-b="4"',box(745,560,350,170,'4 × 4 = 16\nHIGH risk',{size:44,weight:800,stroke:C.red,fill:'#4A1D2B'})));
const ctl=svg(1130,806,drill(1),rect(420,484,240,36,C.wood),
 g('data-b="1"',g('data-move="1+0.4:30,0,0.9"',rect(360,466,36,58,'#1D4ED8')),g('data-move="1+0.4:-30,0,0.9"',rect(684,466,36,58,'#1D4ED8')),rect(370,520,340,20,'#1D4ED8'),label(676,496,790,470,'Clamped in a vice',{size:30,color:C.green})),
 g('data-b="2"',`<rect x="488" y="262" width="124" height="190" rx="10" fill="#38BDF8" fill-opacity=".28" stroke="${C.cyan}" stroke-width="5"/>`,label(612,330,770,310,'Chuck guard down',{size:30,color:C.green})),
 g('data-b="2+2"',path('M140,470H60M100,470V540',{stroke:C.steel,w:14}),text(130,590,'Chuck key out',{size:30,color:C.green})),
 g('data-b="3"',path('M60,300Q130,270 200,300L196,346Q168,362 140,336Q130,326 120,336Q92,362 64,346Z',{fill:'#0E4A6B',stroke:C.cyan,w:6}),text(135,408,'Goggles',{size:30,color:C.green})),
 g('data-b="4"',box(745,560,350,170,'1 × 4 = 4\nLOW risk',{size:44,weight:800,stroke:C.green,fill:'#0f2a2b'})));

// ---------- 10 record ----------
const rows=[['Hazard','Work spins in pillar drill'],['Who','Operator, students nearby'],['Risk rating','4 × 4 = 16, high'],['Controls','Vice, chuck guard, training'],['Residual risk','1 × 4 = 4, low'],['Owner','Workshop technician'],['Review date','Every September']];
const rec=svg(1130,806,rect(60,30,800,746,'#F1F5F9',{r:12}),text(460,90,'Risk assessment',{size:38,weight:800,color:C.dark}),
 rows.map(([a,b],i)=>{const y=120+i*90;return rect(90,y,740,80,i%2?'#DCE5F0':'#E8EEF6',{w:0,r:6})+text(110,y+50,a,{size:28,weight:800,anchor:'start',color:'#334155'})+g(`data-b="1+${(.5+i*1.05).toFixed(2)}" data-fx="left"`,text(335,y+50,b,{size:28,anchor:'start',color:'#1D4ED8'}))}).join(''),
 g('data-b="2"',arrow(870,300,915,300),rect(930,230,160,150,'#64748B',{r:8}),rect(945,246,130,54,'#94A3B8'),rect(945,310,130,54,'#94A3B8'),rect(992,268,36,10,C.dark),rect(992,332,36,10,C.dark),text(1005,420,'Stored',{size:28,color:C.cyan})),
 g('data-b="3"',path('M1055,560A56,56 0 1 1 1010,520',{stroke:C.green,w:10}),`<polygon points="1006,500 1006,542 1040,520" fill="${C.green}"/>`,text(1000,664,'Reviewed',{size:28,color:C.green})));

// ---------- five-step icons ----------
const st=[
 svg(300,190,path('M150,20L270,170H30Z',{fill:C.amber}),path('M150,70V120M150,142V146',{stroke:C.dark,w:16})),
 svg(300,190,person(80,175,130,C.cyan),person(150,175,160,C.red),person(220,175,130,C.cyan)),
 svg(300,190,[0,1,2].flatMap(i=>[0,1,2].map(j=>rect(75+i*52,18+j*52,46,46,[C.green,C.amber,C.red][Math.max(0,Math.min(2,i+(2-j)-1))],{r:8}))).join('')),
 svg(300,190,rect(80,10,140,170,C.ink,{r:8}),[0,1,2].map(i=>tick(98,52+i*48,C.green,.8)+line(140,50+i*48,200,50+i*48,'#64748B',8)).join('')),
 svg(300,190,path('M206,60A68,68 0 1 0 218,110',{stroke:C.green,w:16}),`<polygon points="232,30 226,86 178,64" fill="${C.green}"/>`,path('M150,60V100L176,116',{stroke:C.ink,w:9})),
];

export default {num:7,title:'Safe working practices',chips:['Safe use of machines','Hazard or risk','Five steps','Risk matrix','Control hierarchy','Recording'],
intro:'Safe working practices. How to keep yourself, and everyone around you, in one piece.',scenes:[
{type:'section',ref:'7.1',title:'Safety and risk assessment',sub:'Recognise hazards, judge the risk, control it, record it',say:'Spot it, judge it, control it, record it.'},
{type:'diagram',kicker:'7.1 Hazards',title:'Hazard or risk? Know the difference',svg:hz,points:[{h:'Hazard',t:'Anything with the **potential** to cause harm.'},{h:'Risk',t:'How **likely** harm is, and how **severe** it would be.'},{h:'Control measure',t:'Removes the hazard or **reduces the risk**.'}],
 say:['A hazard is anything that could cause harm. This trailing cable is a hazard, even in an empty room.','Risk is the chance that it hurts someone, combined with how badly. Add people, and the risk shoots up.','Reroute the cable overhead, and nobody trips. That is a control measure.']},
{type:'diagram',kicker:'7.1 Safe environment',title:'A workshop that protects everyone',svg:shop,say:['Safety begins with the room. Clear floors mean nobody stumbles towards a blade.','Everyone must know where the emergency stop is, and where to find first aid and fire equipment.','Extraction removes dust, and good light shows you the cut. Never work alone, untrained or unsupervised.']},
{type:'diagram',kicker:'7.1 Machinery and tools',title:'Before, during and after',svg:use,say:['Before you start, choose the correct tool and inspect it. Check that portable electrical tools have been P A T tested, then clamp the work.','During the cut, set the guard close and use a push stick, so your fingers never go near the blade.','Afterwards, switch off and wait for it to stop. A blade that is slowing down still cuts.']},
{type:'diagram',kicker:'7.1 Machinery and tools',title:'In action: the bandsaw',svg:band,points:[{h:'The hazard',t:'A fast, **exposed blade** beside your fingers.'},{h:'Set the guard',t:'Lower it to **just above the work**. Check blade tension.'},{h:'Push stick',t:'Keeps hands away. Know the **emergency stop**.'}],
 say:['On a bandsaw, the hazard is the blade, and it runs right next to your hands.','So lower the guard until it sits just above the work. Less blade is exposed, so there is less to touch.','Feed the last part with a push stick, and know where the emergency stop is.']},
{type:'table',kicker:'7.1 Machinery and tools',title:'Match the control to the hazard',widths:[27,33,40],head:['Equipment','Key hazards','Key controls'],rows:[{cells:['Pillar drill','Entanglement, spinning work','Machine vice, chuck guard, goggles'],b:1},{cells:['Centre lathe','Flying chuck key, swarf','Key removed, guard, no gloves'],b:1},{cells:['Casting, brazing, welding','Burns, fumes, UV light','Leathers, face shield, sand tray'],b:2},{cells:['Laser cutter','Fire, fumes, eye damage','Lid interlock, never unattended'],b:2},{cells:['Sanders and routers','Dust, noise, abrasion','Extraction, mask, ear defenders'],b:3},{cells:['Solvents and resins','Toxic, flammable vapour','COSHH, ventilation, fire cabinet'],b:3}],
 say:['Rotating machines grab things. So clamp the work, remove the chuck key, and never wear gloves near them.','Hot processes burn, so use leathers, a face shield and a sand tray for spills. Never leave a laser cutter unattended.','Dust needs extraction. Solvents need a C O S H H assessment, ventilation and a fire-proof cabinet.']},
{type:'question',command:'State',marks:2,q:'State **two** safe working practices, other than wearing PPE, when using a centre lathe.',say:'State two safe working practices, other than wearing P P E, when using a centre lathe.',model:[{t:'Remove the chuck key before switching on.',mark:'1'},{t:'Tie back long hair and secure loose clothing.',mark:'1'}],tip:'It says other than PPE, so goggles score zero.',tipSay:'Other than P P E means goggles score zero.'},
{type:'flow',kicker:'7.1 Risk assessment',title:'Risk assessment in five steps',steps:[{h:'Hazards',t:'Walk round and check records.',svg:st[0]},{h:'People',t:'Who might be harmed, and how?',svg:st[1]},{h:'Evaluate',t:'Rate the risk, then choose controls.',svg:st[2]},{h:'Record',t:'Write it down and put controls in place.',svg:st[3]},{h:'Review',t:'Regularly, and after any accident.',svg:st[4]}],
 say:['Risk assessment is a legal duty for employers. Step one: identify the hazards.','Step two: identify who is at risk, and how.','Step three: evaluate each risk and choose control measures.','Step four: record the findings and implement them.','Step five: review, because machines, people and processes change.']},
{type:'diagram',kicker:'7.1 People at risk',title:'Step two: who could be harmed?',svg:ppl,points:[{h:'Operator',t:'Closest to the hazard, so usually **most at risk**.'},{h:'Others nearby',t:'Flying swarf, noise and dust **travel**.'},{h:'Visitors, cleaners',t:'They may not **recognise** the danger. Protect vulnerable people.'}],
 say:['Start with the operator, who is closest to the machine.','But noise, dust and flying swarf reach other students, teachers and technicians.','Visitors and cleaners never had the training, so they may not even recognise the danger.']},
{type:'diagram',kicker:'7.1 Evaluating risk',title:'Step three: score the risk',svg:matrix,points:[{h:'Two scores',t:'Likelihood and severity, each from **1 to 5**.'},{h:'Risk rating',t:'**Likelihood × severity.** Red means stop and act.'},{h:'Bandsaw cut',t:'Possible, 3, times major injury, 4: rating **12**.'}],
 say:['Score likelihood from one to five, then severity from one to five.','Multiply them. Green is acceptable, amber needs more control, and red means do not start.','A bandsaw cut is possible, so three. It is a major injury, so four. Three times four is twelve.']},
{type:'question',command:'Calculate',marks:2,q:'A sanding task has likelihood 5 and severity 3. Extraction cuts the likelihood to 2. Calculate the percentage reduction in the risk rating.',say:'A sanding task has likelihood five and severity three. Extraction cuts the likelihood to two. Calculate the percentage reduction in the risk rating.',model:[{t:'Before: 5 × 3 = **15**. After: 2 × 3 = **6**.',mark:'1',say:'Before, fifteen. After, six.'},{t:'(15 − 6) ÷ 15 × 100 = **60%**',mark:'1',say:'A fall of nine out of fifteen is sixty per cent.'}]},
{type:'diagram',kicker:'7.1 Control measures',title:'The hierarchy of control',svg:hier,say:['Now control it, starting at the top. Eliminate the hazard completely.','If you cannot, substitute something safer.','Next, engineering controls: guards and extraction protect everyone.','Then administrative controls, such as training and signs.','P P E is the last resort, because it only works if it is worn, and only protects the wearer.']},
{type:'question',command:'Explain',marks:3,q:'Explain why dust extraction is a better control measure than dust masks in a school workshop.',model:[{t:'Extraction is an engineering control that removes dust at source',mark:'1'},{t:'so it protects everyone in the room, not just the mask wearer',mark:'1'},{t:'and it does not rely on students fitting a mask correctly.',mark:'1'}],tip:'Use the hierarchy to justify your choice.'},
{type:'diagram',kicker:'7.1 Worked example',title:'Pillar drill: find the hazards',svg:haz,points:[{h:'Entanglement',t:'Hair and sleeves wrap round the **chuck**.'},{h:'Spinning work',t:'The bit grabs, and the work hits your **hand**.'},{h:'Swarf',t:'Sharp chips fly into **eyes**.'}],
 say:['Try a real one. Long hair can be dragged into a spinning chuck.','If the work is loose, the bit grabs it and it whips round like a propeller.','Swarf flies off the cutter, straight towards your eyes.','Injury is likely, four, and major, four. That is sixteen. Too high to start.']},
{type:'diagram',kicker:'7.1 Worked example',title:'Pillar drill: control the risk',svg:ctl,points:[{h:'Clamp it',t:'**Machine vice**, bolted to the table.'},{h:'Guard and key',t:'Chuck guard down, **key removed**, hair tied back.'},{h:'Then PPE',t:'**Goggles** for the swarf that is left.'},{h:'Residual risk',t:'The risk that **remains** after controls.',tip:1}],
 say:['Clamp the work in a machine vice, so it cannot spin.','Lower the chuck guard, tie back hair, and take the chuck key out.','Add goggles for whatever is left.','Severity is still four, but likelihood drops to one. The residual risk is four, so you can drill.']},
{type:'diagram',kicker:'7.1 Recording',title:'Steps four and five: record and review',svg:rec,points:[{h:'Record',t:'Legally required with **five or more employees**.'},{h:'Store and share',t:'Paper or digital, easy to **find and inspect**.'},{h:'Review',t:'After an **accident, near miss or change**.'}],
 say:['Write it down: the hazard, who is at risk, the rating, the controls, who is responsible, and a review date.','Store it where staff and inspectors can find it. It proves that you acted, and it tells everyone what to do.','Then review it, especially after an accident, a near miss or a new machine.']},
{type:'question',command:'Discuss',marks:9,q:'Discuss how a school should manage the risks of **casting aluminium** in its workshop.',model:[
 {t:'Hazards: molten metal at about 700 °C, fumes, and steam from damp sand.',mark:'Point',say:'Hazards: molten metal, fumes, and steam from damp sand.'},{t:'So burns could be severe, and severity scores 4 or 5.',mark:'Link',say:'So severity is high.'},
 {t:'People: the teacher pouring, nearby students and visitors.',mark:'Point',say:'People: the teacher, students and visitors.'},{t:'A screen and exclusion zone keep them out of splash range.',mark:'Link',say:'Keep them behind a screen.'},
 {t:'Engineering: fume extraction, and a sand floor that contains spills.',mark:'Point',say:'Engineering: extraction, and a sand floor for spills.'},{t:'Administrative: only a trained teacher pours, using proper tongs.',mark:'Point',say:'Administrative: only a trained teacher pours.'},
 {t:'PPE: leather apron, gauntlets, face shield. It is the last barrier.',mark:'Point',say:'P P E: leathers and a face shield, as the last barrier.'},{t:'Recorded and reviewed, so every teacher works to the same standard.',mark:'Link',say:'Record and review it, so every teacher follows it.'}],tip:'Levels marked. Link each control to the hazard it reduces.'},
{type:'recap',kicker:'Recap',title:'Topic 7 in four lines',cards:[{h:'Hazard and risk',t:'A hazard **could** harm. Risk is **likelihood × severity**.',eg:'Cable, or tripping on it'},{h:'Five steps',t:'Hazards, people, evaluate, record, review.',eg:'In that order'},{h:'Hierarchy',t:'Eliminate, substitute, engineer, administrate, **PPE last**.',eg:'Protect everyone first'},{h:'Records',t:'Stored, shared, and **reviewed** after any change.',eg:'A legal duty'}],
 say:['A hazard could harm you. Risk is how likely, and how bad.','Five steps: hazards, people, evaluate, record, review.','Eliminate first. P P E comes last.','And keep the record up to date.']},
]};
