import {C,svg,g,text,box,arrow,label,cyl,ball,gear,hatch,axes,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const path=(d,o={})=>`<path d="${d}" fill="${o.fill||'none'}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}" stroke-linejoin="round" stroke-linecap="${o.cap||'round'}"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.op?` opacity="${o.op}"`:''}${o.attr?' '+o.attr:''}/>`;
const rect=(x,y,w,h,f,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??4}" fill="${f}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}"${o.attr?' '+o.attr:''}/>`;
const circ=(x,y,r,f,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}"${o.attr?' '+o.attr:''}/>`;
const line=(x1,y1,x2,y2,c=C.mute,w=4,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.attr?' '+o.attr:''}/>`;
/** elliptical arc arrow, degrees */
const curl=(cx,cy,rx,ry,a1,a2,c=C.amber,attr='')=>{const P=a=>[cx+rx*Math.cos(a*Math.PI/180),cy+ry*Math.sin(a*Math.PI/180)],n=16,p=[...Array(n+1)].map((_,i)=>P(a1+(a2-a1)*i/n)),[x,y]=p[n],[u,v]=p[n-2],t=Math.atan2(y-v,x-u),q=d=>`${x-22*Math.cos(t+d)},${y-22*Math.sin(t+d)}`;
 return g(attr,path('M'+p.slice(0,n).map(k=>k.map(z=>z.toFixed(1)).join()).join('L'),{stroke:c,w:6}),`<polygon points="${(x+8*Math.cos(t)).toFixed(1)},${(y+8*Math.sin(t)).toFixed(1)} ${q(.5)} ${q(-.5)}" fill="${c}"/>`)};
const ghost=(x,y,w,h,attr)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${C.mute}" stroke-width="3" stroke-dasharray="10 8"${attr?' '+attr:''}/>`;
const flame=(x,y,k=1,attr='')=>g(attr,path(`M${x},${y}C${x-46*k},${y-20*k} ${x-34*k},${y-70*k} ${x-6*k},${y-104*k}C${x},${y-76*k} ${x+44*k},${y-64*k} ${x+34*k},${y-22*k}C${x+28*k},${y-4*k} ${x+12*k},${y} ${x},${y}Z`,{fill:C.amber,stroke:'#B45309'}),path(`M${x},${y-2}C${x-22*k},${y-14*k} ${x-12*k},${y-36*k} ${x},${y-56*k}C${x+6*k},${y-38*k} ${x+22*k},${y-26*k} ${x+12*k},${y-8*k}Z`,{fill:'#FDE68A',w:0}));
// dog-bone tensile specimen, centre x, top y, total length L, half-width at the neck nw
const bone=(cx,y,L,nw,s=1)=>{const m=y+L/2,W=52*s,w=28*s;return `M${cx-W},${y}L${cx+W},${y}L${cx+W},${y+46}C${cx+W},${y+78} ${cx+w},${y+70} ${cx+w},${y+104}L${cx+w},${m-60}C${cx+w},${m-26} ${cx+nw},${m-22} ${cx+nw},${m}C${cx+nw},${m+22} ${cx+w},${m+26} ${cx+w},${m+60}L${cx+w},${y+L-104}C${cx+w},${y+L-70} ${cx+W},${y+L-78} ${cx+W},${y+L-46}L${cx+W},${y+L}L${cx-W},${y+L}L${cx-W},${y+L-46}C${cx-W},${y+L-78} ${cx-w},${y+L-70} ${cx-w},${y+L-104}L${cx-w},${m+60}C${cx-w},${m+26} ${cx-nw},${m+22} ${cx-nw},${m}C${cx-nw},${m-22} ${cx-w},${m-26} ${cx-w},${m-60}L${cx-w},${y+104}C${cx-w},${y+70} ${cx-W},${y+78} ${cx-W},${y+46}Z`};
const jaw=(cx,y,up)=>g('',rect(cx-120,y,240,64,'#475569',{r:8}),[...Array(7)].map((_,i)=>line(cx-110+i*34,y+10,cx-94+i*34,y+54,C.steel,4)).join(''));
const dent=(x,y,w,h,a,d,q=.7)=>`M${x},${y}L${x+w/2-a},${y}C${x+w/2-a*q},${y+d*1.3} ${x+w/2+a*q},${y+d*1.3} ${x+w/2+a},${y}L${x+w},${y}L${x+w},${y+h}L${x},${y+h}Z`;

// ---------- 1 five forces ----------
const X=[190,545,900,1255,1610];
const nameUnder=(i,b,h,t)=>g(`data-b="${b}"`,text(X[i],650,h,{size:36,weight:800,color:C.cyan}),text(X[i],700,t,{size:26,color:C.mute}));
const forces=svg(1800,806,hatch('m02-h1',C.steel),hatch('m02-h2',C.violet),
 [1,2,3,4].map(i=>line(12+i*355,90,12+i*355,730,C.line,2)).join(''),
 // tension: steel cable
 g('data-b="1"',g('data-scale="1+1:0.86,1.22,190,340,1.6"',rect(160,220,60,240,C.steel,{r:6}),[0,1,2,3,4,5].map(i=>line(162,250+i*36,218,234+i*36,shade(C.steel,.6),4)).join('')),arrow(190,176,190,84),arrow(190,504,190,596)),nameUnder(0,1,'Tension','Crane cable: steel'),
 // compression: concrete column
 g('data-b="2"',g('data-scale="2+0.8:1.16,0.8,545,480,1.5"',rect(485,200,120,280,'#A8A29E',{r:4}),[[510,240],[570,270],[530,320],[580,360],[508,400],[560,440]].map(([x,y])=>circ(x,y,9,'#78716C',{w:0})).join('')),rect(440,480,210,26,'#475569'),g('data-move="2+0.8:0,56,1.5"',arrow(545,90,545,190)),arrow(545,596,545,512)),nameUnder(1,2,'Compression','Column: concrete'),
 // shear: riveted plates
 g('data-b="3"',g('data-move="3+1:-24,0,1.2"',rect(764,276,184,64,'url(#m02-h1)'),rect(872,250,56,90,'url(#m02-h2)',{r:0}),path('M856,276C856,226 944,226 944,276Z',{fill:'url(#m02-h2)'})),g('data-move="3+1:24,0,1.2"',rect(852,340,184,64,'url(#m02-h1)'),rect(872,340,56,64,'url(#m02-h2)',{r:0}),path('M856,404C856,454 944,454 944,404Z',{fill:'url(#m02-h2)'})),arrow(860,190,760,190),arrow(940,490,1040,490)),nameUnder(2,3,'Shear','Rivet: aluminium'),
 // torsion: shaft
 g('data-b="3+3"',cyl(1255,200,56,280,C.steel),[-40,-14,14,40].map((d,i)=>`<path d="M${1255+d},${212+(1-Math.abs(d)/56)*8}L${1255+d},${490+(1-Math.abs(d)/56)*8}" stroke="${C.dark}" stroke-width="4" data-morph="3+4:M${1255+[-52,-38,-6,26][i]},${212+(1-Math.abs(d)/56)*8}L${1255+[-14,14,40,52][i]},${490+(1-Math.abs(d)/56)*8}"/>`).join(''),curl(1255,166,92,24,10,170),curl(1255,560,92,24,170,10)),nameUnder(3,'3+3','Torsion','Drive shaft: steel'),
 // bending
 g('data-b="4"',path('M1455,300L1610,300L1765,300L1765,346L1610,346L1455,346Z',{fill:'none',w:0}),`<path d="M1455,300Q1610,300 1765,300L1765,344Q1610,344 1455,344Z" fill="${C.wood}" stroke="${C.dark}" stroke-width="3" data-morph="4+0.8:M1455,300Q1610,400 1765,300L1765,344Q1610,444 1455,344Z"/>`,`<polygon points="1475,350 1448,420 1502,420" fill="#475569"/><polygon points="1745,350 1718,420 1772,420" fill="#475569"/>`,g('data-move="4+0.8:0,50,1.4"',arrow(1610,190,1610,284))),
 g('data-b="4+2"',text(1610,466,'Top squashed',{size:26,color:C.amber}),text(1610,502,'underside stretched',{size:26,color:C.amber})),nameUnder(4,4,'Bending','Shelf: oak'));

// ---------- 2 elastic / plastic ----------
const strip=(y,L,neck)=>`M210,${y-34}L${210+L*.35},${y-34}Q${210+L/2},${y-34+neck} ${210+L*.65},${y-34}L${210+L},${y-34}L${210+L},${y+34}L${210+L*.65},${y+34}Q${210+L/2},${y+34-neck} ${210+L*.35},${y+34}L210,${y+34}Z`;
const elast=svg(1130,806,hatch('m02-w',C.steel),
 g('data-b="1"',text(60,70,'Elastic: springs back',{size:34,weight:800,anchor:'start',color:C.green}),rect(150,140,60,190,'url(#m02-w)',{r:0}),`<path d="${strip(235,400,0)}" fill="${C.cyan}" stroke="${C.dark}" stroke-width="3" data-morph="1+1.5:${strip(235,640,0)};1+4:${strip(235,400,0)}"/>`,g('data-move="1+1.5:240,0,1.4;1+4:0,0,1.4"',arrow(630,235,740,235,{attr:'data-out="1+4"'})),ghost(210,185,400,100)),
 g('data-b="1+5" data-fx="fade"',text(410,370,'Same length as before',{size:28,color:C.green})),
 line(40,405,1090,405,C.line,2),
 g('data-b="2"',text(60,460,'Plastic: stays stretched',{size:34,weight:800,anchor:'start',color:C.amber}),rect(150,525,60,190,'url(#m02-w)',{r:0}),`<path d="${strip(620,400,0)}" fill="${C.violet}" stroke="${C.dark}" stroke-width="3" data-morph="2+1:${strip(620,730,34)};2+4:${strip(620,690,32)}"/>`,g('data-out="2+4"',g('data-move="2+1:330,0,1.4"',arrow(630,620,740,620))),ghost(210,570,400,100)),
 g('data-b="2+5" data-fx="fade"',line(610,690,610,745,C.amber,4),line(900,690,900,745,C.amber,4),arrow(755,725,612,725),arrow(755,725,898,725),text(755,775,'Permanent extension',{size:28,color:C.amber})));

// ---------- 3 stress strain ----------
const sx=150,sy=690;
const ss=svg(1800,806,axes(sx,sy,980,590,'Strain (how far it stretches)','Stress (force on each unit of area)',{size:28}),
 g('data-b="5+1.2" data-fx="fade"',path(`M${sx},${sy}L290,330C310,350 330,342 360,342C470,340 560,180 740,176C860,176 930,210 990,290L990,${sy}Z`,{fill:C.green,w:0,op:.2}),text(640,560,'Area = energy absorbed = toughness',{size:30,color:C.green})),
 path(`M${sx},${sy}L290,330`,{stroke:C.cyan,w:9,attr:'data-b="2" data-fx="draw" data-dur="2"'}),
 path('M290,330C310,350 330,342 360,342',{stroke:C.amber,w:9,attr:'data-b="3" data-fx="draw" data-dur="0.8"'}),
 path('M360,342C470,340 560,180 740,176',{stroke:C.amber,w:9,attr:'data-b="3+0.9" data-fx="draw" data-dur="1.8"'}),
 path('M740,176C860,176 930,210 990,290',{stroke:C.red,w:9,attr:'data-b="5" data-fx="draw" data-dur="1"'}),
 g('data-b="2+1.5"',text(330,630,'Elastic region',{size:28,anchor:'start',color:C.cyan}),text(330,668,'steep = stiff',{size:26,anchor:'start',color:C.mute}),line(322,630,190,620,C.cyan,3)),
 g('data-b="3"',circ(290,330,12,C.amber),text(270,290,'Yield point',{size:28,color:C.amber})),
 g('data-b="4"',circ(740,176,12,C.ink),text(740,140,'Ultimate tensile strength',{size:28})),
 g('data-b="5+1"',`<path d="M974,274L1006,306M1006,274L974,306" stroke="${C.red}" stroke-width="8"/>`,text(1064,352,'Fracture',{size:28,color:C.red})),
 // tensometer
 text(1490,56,'Mild steel in a tensometer',{size:30,weight:800}),
 rect(1310,82,360,30,'#334155'),rect(1310,762,360,26,'#334155'),rect(1310,100,24,670,'#334155',{w:0}),rect(1646,100,24,670,'#334155',{w:0}),
 g('data-out="5+0.8"',`<path d="${bone(1490,150,380,28)}" fill="${C.steel}" stroke="${C.dark}" stroke-width="3" data-morph="2:${bone(1490,150,392,28)};3:${bone(1490,150,440,26)};4:${bone(1490,150,470,20)};5:${bone(1490,150,490,9)}"/>`),
 g('data-b="5+0.8" data-fx="fade"',
  path('M1438,150L1542,150L1542,196C1542,228 1518,220 1518,254L1518,335C1518,369 1499,380 1499,392L1492,386L1486,396L1481,388C1481,380 1462,369 1462,335L1462,254C1462,220 1438,228 1438,196Z',{fill:C.steel}),
  path('M1438,656L1542,656L1542,610C1542,578 1518,586 1518,552L1518,471C1518,437 1499,428 1499,416L1492,410L1486,420L1481,412C1481,424 1462,437 1462,471L1462,552C1462,586 1438,578 1438,610Z',{fill:C.steel})),
 jaw(1490,116),g('data-move="2:0,12,2;3:0,60,1.6;4:0,90,1.4;5:0,122,0.9"',jaw(1490,506),arrow(1490,582,1490,632)),
 g('data-b="4+1" data-fx="fade" data-out="5+0.7"',line(1512,385,1668,385,C.amber,3),text(1735,394,'Necking',{size:28,color:C.amber})));

// ---------- 4 compare curves ----------
const cmp=svg(1130,806,axes(130,700,930,600,'Strain','Stress',{size:28}),
 g('data-b="3" data-fx="fade"',path('M130,700L230,330C250,345 270,340 300,336C390,320 460,230 600,226C690,226 740,250 780,300L780,700Z',{fill:C.cyan,w:0,op:.22}),text(520,520,'Large area: tough',{size:30,color:C.cyan})),
 g('data-b="3+2" data-fx="fade"',path('M130,700L205,180L205,700Z',{fill:C.red,w:0,op:.4}),label(182,560,300,610,'Tiny area: brittle',{color:C.red})),
 path('M130,700L205,180',{stroke:C.red,w:9,attr:'data-b="1" data-fx="draw"'}),g('data-b="1+0.8"',`<path d="M192,167L218,193M218,167L192,193" stroke="${C.red}" stroke-width="7"/>`,text(236,150,'Ceramic',{size:30,color:C.red,anchor:'start'})),
 path('M130,700L230,330C250,345 270,340 300,336C390,320 460,230 600,226C690,226 740,250 780,300',{stroke:C.cyan,w:9,attr:'data-b="2" data-fx="draw" data-dur="1.6"'}),g('data-b="2+1.2"',text(610,195,'Mild steel',{size:30,color:C.cyan})),
 path('M130,700C300,650 520,640 700,620C860,600 960,560 1030,470',{stroke:C.violet,w:9,attr:'data-b="2+3" data-fx="draw" data-dur="1.6"'}),g('data-b="2+4"',text(960,440,'Rubber',{size:30,color:C.violet})));

const q1=svg(1000,520,axes(120,440,800,370,'Strain','Stress',{size:28}),path('M120,440L200,110',{stroke:C.red,w:8}),text(222,100,'Material X',{size:30,color:C.red,anchor:'start'}),path('M120,440L200,270C300,190 420,160 560,165C680,170 740,200 780,235',{stroke:C.cyan,w:8}),text(640,140,'Material Y',{size:30,color:C.cyan}));

// ---------- 5 rolling and drawing ----------
const roller=(x,y,dir)=>g('',g(`data-spin="${dir*60},${x},${y}"`,circ(x,y,120,'#64748B'),circ(x,y,96,C.steel),line(x-80,y,x+80,y,'#475569',8),line(x,y-80,x,y+80,'#475569',8),circ(x,y,20,C.bg)));
const roll=svg(1800,806,hatch('m02-die','#CBD5E1'),
 line(900,60,900,750,C.line,3),
 g('data-b="1"',text(450,70,'Malleability: squash it',{size:36,weight:800,color:C.cyan}),
  `<path d="M60,340L330,340L374,358L376,358L376,442L374,442L330,460L60,460Z" fill="#D97706" stroke="${C.dark}" stroke-width="3" data-morph="1+1.5:M60,340L330,340L450,382L820,382L820,418L450,418L330,460L60,460Z"/>`,
  roller(450,262,-1),roller(450,538,1),arrow(110,400,230,400,{color:C.ink}),g('data-b="1+3"',arrow(660,400,790,400,{color:C.ink,w:5,head:16})),
  g('data-b="1+2"',arrow(610,250,610,350),arrow(610,550,610,450),text(720,300,'Compression',{size:28,color:C.amber}))),
 g('data-b="2"',text(450,720,'Gold, copper, aluminium: sheet, foil, pressed panels',{size:28,color:C.mute})),
 g('data-b="3"',text(1350,70,'Ductility: draw it into wire',{size:36,weight:800,color:C.cyan}),
  `<path d="M950,360L1210,360L1222,362L1224,362L1224,438L1222,438L1210,440L950,440Z" fill="#D97706" stroke="${C.dark}" stroke-width="3" data-morph="3+1.5:M950,360L1210,360L1290,388L1600,388L1600,412L1290,412L1210,440L950,440Z"/>`,
  path('M1190,190L1330,190L1330,388L1290,388L1190,352Z',{fill:'url(#m02-die)'}),path('M1190,610L1330,610L1330,412L1290,412L1190,448Z',{fill:'url(#m02-die)'}),
  text(1260,170,'Hard die',{size:28}),
  g('data-b="3+3"',arrow(1590,400,1730,400),text(1650,360,'Pulled',{size:28,color:C.amber})),
  text(1070,335,'Thick rod',{size:28}),g('data-b="3+3"',text(1460,460,'Thin wire',{size:28}))),
 g('data-b="4"',text(1350,720,'Copper wire, mild steel wire. Cast iron just snaps.',{size:28,color:C.mute})));

// ---------- 6 hardness ----------
const hs=(x,col,a,d,q)=>`<path d="${dent(x,400,400,190,a,2,q)}" fill="${col}" stroke="${C.dark}" stroke-width="3" data-morph="1+1.8:${dent(x,400,400,190,a,d,q)}"/>`;
const hard=svg(1130,806,
 g('data-b="1"',hs(100,C.steel,39,14,.41),hs(630,'#CBD5E1',60,46,.73),text(300,520,'Tool steel',{size:32,weight:800,color:C.dark}),text(830,550,'Aluminium',{size:32,weight:800,color:C.dark})),
 g('data-b="1" data-fx="fade"',g('data-move="1+1:0,136,1.6;2:0,0,1"',rect(270,40,60,140,'#475569'),ball(300,215,62,C.amber),arrow(400,60,400,170,{attr:'data-out="2"'})),g('data-move="1+1:0,168,1.6;2:0,0,1"',rect(800,40,60,140,'#475569'),ball(830,215,62,C.amber),arrow(930,60,930,170,{attr:'data-out="2"'}))),
 g('data-b="2+1"',line(261,404,261,350,C.green,4),line(339,404,339,350,C.green,4),text(300,335,'Small dent: hard',{size:30,color:C.green}),line(770,404,770,350,C.red,4),line(890,404,890,350,C.red,4),arrow(830,365,772,365,{color:C.red,w:4,head:14}),arrow(830,365,888,365,{color:C.red,w:4,head:14}),text(830,325,'Wide dent: soft',{size:30,color:C.red})),
 g('data-b="3"',box(100,650,930,110,'Hard is NOT the same as tough\nGlass and cast iron are hard, but they shatter',{size:28,stroke:C.amber})));

// ---------- 7 impact ----------
const px=560,py=130;
const tough=svg(1130,806,
 rect(300,690,520,40,'#334155'),path(`M${px-16},${py}L${px-150},690M${px+16},${py}L${px+150},690`,{stroke:'#475569',w:18}),
 // swing arcs
 g('data-b="2+1.1" data-fx="fade" data-out="3"',curl(px,py,500,500,80,38,C.red),text(960,300,'Swings high:',{size:28,color:C.red}),text(960,336,'little energy lost',{size:28,color:C.red})),
 g('data-b="3+2.7" data-fx="fade"',curl(px,py,500,500,84,70,C.green),text(935,540,'Barely rises:',{size:28,color:C.green}),text(935,576,'energy absorbed',{size:28,color:C.green})),
 // specimen brittle
 g('data-b="1" data-fx="fade" data-out="2+0.45"',path('M540,560L580,560L580,690L540,690L540,628L552,620L540,612Z',{fill:C.red})),
 g('data-b="2+0.45" data-fx="fade" data-out="3+0.6"',path('M540,630L556,622L564,634L580,624L580,690L540,690Z',{fill:C.red}),g('data-move="2+0.5:110,-30,0.35;2+0.85:150,64,0.45"',path('M600,560L640,560L640,616L624,626L616,614L600,622Z',{fill:C.red}))),
 // specimen tough
 g('data-b="3+0.7" data-fx="fade"',`<path d="M540,560L580,560L580,640L580,690L540,690L540,628L552,620L540,612Z" fill="${C.green}" stroke="${C.dark}" stroke-width="3" data-morph="3+2.1:M604,578L634,604L582,652L580,690L540,690L540,640L556,628L562,616Z"/>`),
 `<g transform="rotate(78 ${px} ${py})">`+g(`data-rot="2:-122,${px},${py},0.9;3:0,${px},${py},0.7;3+1.6:-94,${px},${py},0.9"`,rect(px-9,py,18,410,C.steel),path(`M${px-62},${py+400}L${px+62},${py+400}L${px+62},${py+470}Q${px},${py+500} ${px-62},${py+470}Z`,{fill:C.amber}))+'</g>',circ(px,py,24,'#CBD5E1'),
 g('data-b="1" data-out="3+0.6"',label(540,645,400,770,'Notched cast iron',{color:C.red,side:'l'})),g('data-b="3+0.8"',label(545,665,400,770,'Notched mild steel',{color:C.green,side:'l'})),
 text(60,70,'Izod impact test',{size:34,weight:800,anchor:'start'}));

// ---------- 8 conduction ----------
const seg=(y,n,b)=>[...Array(12)].map((_,i)=>`<rect x="${230+i*66}" y="${y}" width="66" height="44" fill="${n}"${b&&i<11?` data-fill="${b}+${(i*.28).toFixed(2)}:${['#EF4444','#F05A3C','#F26E34','#F4812E','#F59429','#E9943A','#DD9147','#D28D50','#C98A52','#C28549','#BE7F42'][i]}"`:''}/>`).join('');
const pin=(x,y,m)=>g(m?`data-move="${m}"`:'',circ(x,y+10,12,C.ink,{w:2}),path(`M${x-3},${y+20}L${x+3},${y+20}L${x},${y+54}Z`,{fill:C.steel,w:0}));
const cond=svg(1130,806,
 g('data-b="1"',text(60,60,'Heat',{size:36,weight:800,anchor:'start',color:C.amber}),flame(262,250,.8),flame(262,450,.8),seg(118,'#B87333','2'),`<rect x="230" y="118" width="792" height="44" fill="none" stroke="${C.dark}" stroke-width="3"/>`,seg(318,C.wood),`<rect x="230" y="318" width="66" height="44" fill="#7C2D12" opacity=".7"/><rect x="230" y="318" width="792" height="44" fill="none" stroke="${C.dark}" stroke-width="3"/>`.replace(' opacity=".7"','')),
 g('data-b="1"',text(180,150,'Copper',{size:28,anchor:'end'}),text(180,350,'Wood',{size:28,anchor:'end'})),
 g('data-b="1"',[430,560,690,820,950].map((x,i)=>pin(x,162,`2+${(1+i*.6).toFixed(1)}:0,64,0.4`).replace('<g','<g data-out="2+'+(1.4+i*.6).toFixed(1)+'"')+pin(x,362)).join(''),label(950,176,1010,238,'Pins held by wax',{side:'b',attr:'data-out="2"'})),
 line(40,470,1090,470,C.line,2),
 g('data-b="3"',text(60,530,'Electricity',{size:36,weight:800,anchor:'start',color:C.amber}),
  ...[[60,'#B87333','Copper wire',1],[620,C.violet,'Polymer strip',0]].map(([x,c,n,on])=>g('',path(`M${x+70},680L${x+70},580L${x+150},580M${x+290},580L${x+380},580L${x+380},640M${x+380},716L${x+380},750L${x+70},750L${x+70},712`,{stroke:C.mute,w:6}),line(x+36,680,x+104,680,C.ink,7),line(x+52,712,x+88,712,C.ink,7),rect(x+150,560,140,40,c),on?circ(x+380,678,62,C.amber,{attr:'data-b="3+1.2" data-fx="fade" opacity="0"',w:0}).replace('r="62"','r="58"').replace(`fill="${C.amber}"`,'fill="#7A5514"'):'',circ(x+380,678,38,on?'#FDE68A':'#1D2B4A',{stroke:C.ink}),path(`M${x+354},652L${x+406},704M${x+406},652L${x+354},704`,{stroke:on?'#92400E':C.ink,w:5}),text(x+220,645,n,{size:28}),text(x+220,690,on?'Conductor':'Insulator',{size:28,color:on?C.green:C.red})))));

// ---------- 9 durability icons ----------
const drop=(x,y,k=1,c=C.cyan)=>path(`M${x},${y-16*k}C${x+14*k},${y+2*k} ${x+10*k},${y+14*k} ${x},${y+14*k}C${x-10*k},${y+14*k} ${x-14*k},${y+2*k} ${x},${y-16*k}Z`,{fill:c,w:1});
const ic={
 rust:svg(300,190,rect(20,110,260,50,C.steel),g('data-b="1+1.5" data-fx="fade"',path('M20,110L280,110L280,124Q262,140 240,124Q214,146 188,126Q160,142 132,124Q104,144 76,126Q48,138 20,124Z',{fill:'#B45309',w:0})),g('data-move="1:0,30,1.5"',drop(70,50),drop(150,40),drop(230,50))),
 uv:svg(300,190,circ(50,45,30,C.amber),[0,20,40,60,80].map(a=>{const r=a*Math.PI/180;return line(50+42*Math.cos(r),45+42*Math.sin(r),50+66*Math.cos(r),45+66*Math.sin(r),C.amber,5)}).join(''),`<path d="M130,60L150,120L250,120L262,136L240,136L250,180L236,180L224,136L168,136L158,180L144,180L152,136L138,126L114,64Z" fill="#DC2626" stroke="${C.dark}" stroke-width="3" data-fill="2+0.8:#E9B3AF"/>`,g('data-b="2+1.6" data-fx="fade"',path('M176,120L186,128L180,136M214,120L208,130L216,136M138,84L146,92L136,100',{stroke:C.dark,w:4}))),
 rot:svg(300,190,rect(110,20,80,130,C.wood),path('M130,20V150M150,20V150M172,20V150',{stroke:shade(C.wood,.7),w:3}),`<rect x="10" y="126" width="280" height="54" rx="6" fill="#4B3621"/>`,g('data-b="3+0.8" data-fx="fade"',path('M110,126L110,92Q126,104 138,88Q152,108 166,90Q178,104 190,94L190,126Z',{fill:'#3F2A14',w:0}),[[104,112],[200,104],[196,122]].map(([x,y])=>path(`M${x-18},${y}Q${x},${y-26} ${x+18},${y}Z`,{fill:'#E7D7B5',w:2})).join(''))),
 gal:svg(300,190,rect(10,96,280,60,'#CBD5E1'),path('M112,72H188L170,96H130Z',{fill:'#64748B'}),rect(136,96,28,78,'#64748B',{r:0}),path('M96,96Q104,70 124,84M204,96Q196,70 176,84',{stroke:C.cyan,w:9}),g('data-b="4+1.2" data-fx="fade"',path('M108,96L136,96L136,142Q118,136 108,96ZM192,96L164,96L164,142Q182,136 192,96Z',{fill:C.bg,w:2}),),text(52,136,'Al',{size:28,color:C.dark}),text(150,56,'Steel',{size:26})),
};

const inner=x=>x.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const dur=svg(1800,806,[[ic.rust,'Rusting','Steel + oxygen\n+ moisture','Fix: galvanise, paint\nor use stainless'],[ic.uv,'UV light','Polymers fade\nand turn brittle','Fix: add a\nUV stabiliser'],[ic.rot,'Rot and insects','Fungi and insects\nattack damp wood','Fix: preservative,\nor choose oak'],[ic.gal,'Galvanic corrosion','Two different metals\ntouching + moisture','Fix: keep the\nmetals apart']].map(([v,h,t,f],i)=>g(`data-b="${i+1}"`,`<rect x="${24+i*444}" y="60" width="420" height="686" rx="20" fill="#16213A" stroke="#33476F" stroke-width="2"/>`,`<g transform="translate(${54+i*444} 100) scale(1.2)">${inner(v)}</g>`,text(234+i*444,410,h,{size:38,weight:800,color:C.cyan}),text(234+i*444,480,t,{size:32}),text(234+i*444,620,f,{size:32,color:C.green}))).join(''));

// ---------- 10 biodegradability ----------
const mic=(x,y,b)=>g(`data-b="${b}" data-fx="pop"`,`<ellipse cx="${x}" cy="${y}" rx="22" ry="12" fill="${C.green}" stroke="${C.dark}" stroke-width="2"/>`,path(`M${x-22},${y}q-10,-10 -18,0M${x+22},${y}q10,10 18,0`,{stroke:C.green,w:3}));
const bio=svg(1130,806,`<rect x="0" y="250" width="1130" height="556" fill="#3B2A1A"/><rect x="0" y="240" width="1130" height="20" fill="#4D7C0F"/>`,[[60,330],[70,770],[500,690],[560,320],[700,770],[1060,330],[1040,720],[560,600],[80,560]].map(([x,y])=>circ(x,y,14,'#5B4430',{w:0})).join(''),
 text(300,745,'Uncoated paper cup',{size:32,weight:800}),text(830,745,'Polyethylene bottle',{size:32,weight:800}),
 g('data-out="2+1.6"',path('M200,360L400,360L370,620L230,620Z',{fill:'#E7D7B5'}),path('M194,350H406V376H194Z',{fill:'#D6C296'})),
 g('data-b="2+1.4" data-fx="fade"',path('M214,440L260,420L282,470L240,500ZM310,400L372,430L340,480L300,450ZM230,560L300,530L310,600L244,612ZM330,540L364,560L350,610L322,600Z',{fill:'#A98F5E'})),
 [[190,420],[410,470],[300,500],[210,600],[390,590],[280,390]].map(([x,y],i)=>mic(x,y,`2+${(.2+i*.2).toFixed(1)}`)).join(''),
 g('data-b="2+2.4"',arrow(300,330,300,140,{color:C.green}),text(300,70,'Carbon dioxide, water',{size:30,color:C.green}),text(300,108,'and biomass',{size:30,color:C.green})),
 g('',path('M800,330L860,330L860,390C860,420 910,420 910,460L910,650L750,650L750,460C750,420 800,420 800,390Z',{fill:C.cyan}),rect(792,306,76,34,'#0369A1'),rect(750,490,160,80,'#0369A1',{r:0})),
 g('data-b="3"',box(620,60,420,110,'Still there after\nhundreds of years',{size:30,stroke:C.red}),arrow(830,180,830,290,{color:C.red})));

// ---------- 11 saucepan ----------
const pan=svg(1800,806,hatch('m02-ss','#CBD5E1'),hatch('m02-al',C.violet),
 // body section
 path('M470,250L500,250L500,520L1100,520L1100,250L1130,250L1130,548L470,548Z',{fill:'url(#m02-ss)'}),rect(500,548,600,44,'url(#m02-al)',{r:0}),rect(490,592,620,20,'url(#m02-ss)',{r:0}),
 `<rect x="500" y="330" width="600" height="190" fill="#0E4A6B"/>`,path('M500,330Q550,318 600,330T700,330T800,330T900,330T1000,330T1100,330',{stroke:C.cyan,w:5}),
 path('M1130,280L1230,262L1230,310L1130,312Z',{fill:'url(#m02-ss)'}),path('M1200,246L1560,196Q1600,200 1596,236L1590,250L1210,326Z',{fill:'#292524',stroke:C.steel}),
 [600,720,880,1000].map(x=>flame(x,720,.85)).join(''),rect(560,722,480,24,'#475569'),
 g('data-b="1"',label(485,400,350,330,'Stainless steel\nhard + durable',{size:30,color:C.cyan})),
 g('data-b="2"',label(520,570,350,570,'Aluminium core\nconductive',{size:30,color:C.violet})),
 g('data-b="2+1" data-fx="fade"',[560,680,800,920,1040].map(x=>g('data-move="2+1.2:0,-40,2"',arrow(x,500,x,420))).join('')),
 g('data-b="3"',label(1420,260,1420,400,'Phenolic handle\nthermal insulator',{size:30,color:C.amber,side:'b'})),
 g('data-b="4"',box(70,40,480,80,'Property: it conducts well',{size:30}),arrow(556,80,626,80),box(630,40,540,80,'Explain: heat spreads evenly',{size:30,stroke:C.amber}),arrow(1176,80,1246,80),box(1250,40,480,80,'Effect: no burnt patches',{size:30,stroke:C.green})));

export default {num:2,title:'Performance characteristics',chips:['Strength','Elasticity and plasticity','Malleability and ductility','Hardness and toughness','Conductivity','Durability','Biodegradability'],
intro:'Performance characteristics. Ten words that explain why every product is made from what it is made from.',scenes:[
{type:'section',ref:'2.1',title:'Characteristics of materials',sub:'Name it, picture the test, link it to a product',say:'For each one, picture the test, then link it to a product.'},
{type:'diagram',kicker:'2.1 Strength',title:'Strength: five ways to load a material',svg:forces,say:['Strength means resisting a force without breaking. Tension pulls, so crane cables are steel.','Compression squashes. Concrete columns love it.','Shear slides layers past each other, which is how a rivet fails. Torsion twists, like a drive shaft.','Bending does two at once: the top is squashed while the underside stretches.']},
{type:'diagram',kicker:'2.1 Elasticity and plasticity',title:'Does it spring back?',svg:elast,points:[{h:'Elasticity',t:'Returns to its original shape. **Rubber, spring steel.**'},{h:'Plasticity',t:'Permanently reshaped without breaking. **Clay, hot thermoplastics.**'}],
 say:['Elasticity means the material deforms under load, then returns to its original shape. Think of a spring in a clothes peg.','Pull past the elastic limit and you reach plasticity. The change is permanent, which is exactly what you want when pressing a car door.']},
{type:'diagram',kicker:'2.1 Stress and strain',title:'The stress-strain graph',svg:ss,say:['A tensometer grips a sample, pulls it apart, and plots stress against strain.','First, a straight line. This is elastic, and its gradient is stiffness, called Young\'s modulus.','At the yield point it starts to stretch permanently. From here on it is plastic.','The peak is the ultimate tensile strength. Now the sample begins to neck.','It thins, it snaps. The area under the curve is the energy absorbed, so it tells you toughness.']},
{type:'diagram',kicker:'2.1 Stress and strain',title:'Same test, different materials',svg:cmp,points:[{h:'Short and steep',t:'Stiff but **brittle**: snaps with no warning.'},{h:'Long curve',t:'Stretches a long way first. In metals, that is **ductility**.'},{h:'Big area',t:'Absorbs lots of energy: **tough**.'}],
 say:['A technical ceramic is steep, then it simply snaps. Stiff, but brittle.','Mild steel stretches a long way before it breaks. Rubber stretches furthest, at very low stress.','Compare the areas. Mild steel soaks up far more energy, which is why it makes safer car bodies.']},
{type:'question',command:'Explain',marks:3,q:'The graph shows two metals tested to fracture. Explain which is more suitable for the crumple zone of a car.',svg:q1,model:[{t:'Material Y, because it has the larger area under its curve',mark:'1'},{t:'so it absorbs more energy as it deforms plastically',mark:'1'},{t:'which means less impact force reaches the passengers.',mark:'1'}],tip:'Use the graph as your evidence.'},
{type:'diagram',kicker:'2.1 Malleability and ductility',title:'Squash it or stretch it',svg:roll,say:['Malleability is about compression. Rollers squeeze a slab into thin sheet, and it does not crack.','Gold is the champion, but copper and aluminium are excellent too.','Ductility is about tension. A rod is pulled through a hard die and comes out as long, thin wire.','That is why cables are copper. Try it with cast iron and it breaks.']},
{type:'question',command:'Calculate',marks:2,q:'A 200 mm copper test piece measures 250 mm when it breaks. Calculate its percentage elongation.',say:'A two hundred millimetre copper test piece measures two hundred and fifty millimetres when it breaks. Calculate its percentage elongation.',model:[{t:'Extension = 250 − 200 = **50 mm**',mark:'1',say:'Extension is fifty millimetres.'},{t:'50 ÷ 200 × 100 = **25%**, so the copper is ductile',mark:'1',say:'Divide by the original length, two hundred. Twenty-five per cent.'}],tip:'Divide by the original length, not the final length.'},
{type:'diagram',kicker:'2.1 Hardness',title:'Hardness: the Brinell test',svg:hard,points:[{h:'Hardness',t:'Resists **scratching, wear and indentation**.'},{h:'Read the dent',t:'Smaller dent = harder. Vickers uses a diamond pyramid.'},{h:'Hard is not tough',t:'Hard materials are often **brittle**.',tip:1}],
 say:['Hardness is resistance to scratching, wear and indentation. Press a hard ball into each sample with the same force.','Tool steel barely marks. Aluminium dents deeply, so it is softer.','Do not mix up hard and tough. Glass resists scratches, yet one knock shatters it.']},
{type:'diagram',kicker:'2.1 Toughness',title:'Toughness: the impact test',svg:tough,points:[{h:'Toughness',t:'Absorbs **sudden impact** without fracturing.'},{h:'Brittle sample',t:'Snaps and takes little energy from the pendulum.'},{h:'Tough sample',t:'Bends and absorbs it. **ABS and polycarbonate** too.'}],
 say:['Toughness is absorbing impact without fracture. The Izod test swings a pendulum at a notched sample.','Cast iron snaps. The pendulum hardly slows, so little energy was absorbed.','Mild steel bends and swallows the energy. That is why helmets and power tool cases use tough polymers.']},
{type:'question',command:'Multiple choice',marks:1,q:'A steel file cuts other metals but snaps when dropped. Which describes it?',options:['Hard and brittle','Tough and ductile','Malleable and soft','Hard and tough'],model:[{t:'**A**: hard, so it resists wear, but brittle, so it cannot absorb impact.',mark:'1',say:'A. Hard, so it resists wear, but brittle, so it cannot absorb impact.'}]},
{type:'diagram',kicker:'2.1 Conductivity',title:'Conductivity: heat and electricity',svg:cond,points:[{h:'Conductors',t:'**Copper, aluminium, silver.** Pans, heat sinks, cables.'},{h:'Insulators',t:'**Wood, polymers, ceramics.** Handles, plugs, mugs.'}],
 say:['Conductivity is how well heat or electricity passes through. Heat copper and wood, with pins stuck on by wax.','Heat races along the copper and the pins drop one by one. The wood keeps its pins, so it is an insulator.','Electricity is the same story. Copper lights the bulb. The polymer blocks it, so it makes a safe cable sleeve.']},
{type:'question',command:'Explain',marks:4,q:'Explain **two** reasons why copper is used for the core of an electrical cable.',model:[{t:'It is an excellent electrical conductor',mark:'1'},{t:'so little energy is wasted as heat in the cable.',mark:'1'},{t:'It is ductile',mark:'1'},{t:'so it can be drawn into fine strands that flex without snapping.',mark:'1'}]},
{type:'diagram',kicker:'2.1 Durability',title:'Durability: what attacks materials?',svg:dur,
 say:['Durability is withstanding wear, weather and decay over time. Unprotected steel rusts when it meets oxygen and moisture.','Ultraviolet light makes polymers fade and go brittle.','Fungi and insects attack damp wood.','And two different metals touching in moisture cause galvanic corrosion.']},
{type:'diagram',kicker:'2.1 Biodegradability',title:'Biodegradability: food for microbes',svg:bio,points:[{h:'Biodegradable',t:'**Wood, paper, board, cotton, wool.**'},{h:'What is left?',t:'Water, carbon dioxide and biomass.'},{h:'PLA',t:'Needs **industrial composting** to break down properly.',tip:1,b:'3+3.5'}],
 say:['Biodegradability is a different question: does nature break it down?','Bacteria and fungi digest the uncoated paper cup. All that remains is water, carbon dioxide and biomass.','The polyethylene bottle just sits there. PLA is a biopolymer, but it needs the heat of industrial composting.']},
{type:'table',kicker:'2.1 Testing',title:'Test it: workshop versus industry',widths:[22,40,38],head:['Property','In the workshop','In industry'],rows:[{cells:['Hardness','Centre punch dent or file scratch','Brinell, Vickers, Rockwell'],b:1},{cells:['Toughness','Hammer a sample held in a vice','Izod or Charpy pendulum'],b:1},{cells:['Tensile strength','Hang weights, measure extension','Tensometer to failure'],b:2},{cells:['Ductility','Bend it over 90° and look for cracks','Bend test, percentage elongation'],b:2},{cells:['Conductivity','Multimeter, or time heat along a bar','Resistivity and thermal rigs'],b:3},{cells:['Durability','Leave it outside or in salt water','Salt-spray and UV cabinets'],b:3}],
 say:['Hardness: compare centre punch dents. Toughness: hit it with a hammer.','For strength, hang weights. For ductility, bend it and look for cracks.','For conductivity, use a multimeter. For durability, use salt water and patience. Keep every test fair.']},
{type:'table',kicker:'2.1 Applied',title:'Every material family has a job',widths:[25,42,33],head:['Family','Characteristic','So it suits'],rows:[{cells:['Woods','Ash: tough and elastic','Hammer handles'],b:1},{cells:['Metals','Mild steel: malleable and tough','Pressed car panels'],b:1},{cells:['Polymers','Polycarbonate: very tough','Safety visors'],b:2},{cells:['Smart and modern','Nitinol: superelastic','Spectacle frames'],b:2},{cells:['Papers and boards','Corrugated: strong for its weight','Biodegradable packaging'],b:3},{cells:['Textiles','Nylon: high tensile strength, elastic','Climbing ropes'],b:3},{cells:['Composites','CFRP: huge tensile strength, light','Racing bike frames'],b:4}],
 say:['Ash absorbs shock, so it makes hammer handles. Mild steel presses into panels.','Polycarbonate visors survive impact. Nitinol frames spring back when bent.','Corrugated board is light, strong and biodegradable. Nylon rope stretches to catch a fall.','Carbon fibre gives huge tensile strength for very little weight.']},
{type:'diagram',kicker:'2.1 Applied',title:'One pan, three materials',svg:pan,say:['Now apply it. Stainless steel is hard and will not rust, so the pan stays hygienic.','But it conducts heat poorly, so an aluminium core spreads the heat.','The handle is a thermoset polymer. It insulates, so nobody gets burnt.','For the marks, chain it: property, explanation, effect on the user.']},
{type:'question',command:'Discuss',marks:9,q:'Discuss the performance characteristics that matter when selecting materials for a **public outdoor climbing frame**.',model:[
 {t:'Durability: rain and oxygen rust bare steel, so galvanise it.',mark:'Point',say:'Durability. Rain rusts bare steel, so galvanise it.'},{t:'So maintenance is lower and the frame stays safe.',mark:'Link',say:'That cuts maintenance.'},
 {t:'Strength: steel posts resist bending, so many children can climb at once.',mark:'Point',say:'Strength. Rails must resist bending.'},{t:'Toughness: HDPE panels absorb kicks without sharp fractures.',mark:'Point',say:'Toughness. Panels absorb kicks without shattering.'},
 {t:'Hardness: surfaces resist scratches and wear from shoes.',mark:'Point',say:'Hardness. It resists wear from shoes.'},{t:'Elasticity: rubber matting deforms and recovers, cushioning falls.',mark:'Point',say:'Elasticity. Rubber matting cushions falls.'},
 {t:'Conductivity: metal slides get hot in sun, so polymer is safer.',mark:'Point',say:'Conductivity. Metal slides can burn in the sun.'},{t:'Trade-off: timber is biodegradable, but the same trait means it can rot.',mark:'Judge',say:'And a trade-off. Timber is biodegradable, but that means it can rot.'}],tip:'Levels marked. Link every property to the user and the setting.'},
{type:'recap',kicker:'Recap',title:'Pairs that students mix up',cards:[{h:'Elastic or plastic',t:'Springs back, or stays **changed**.',eg:'Spring steel, or clay'},{h:'Malleable or ductile',t:'**Squashed** into sheet, or **drawn** into wire.',eg:'Gold leaf, or copper cable'},{h:'Hard or tough',t:'Resists **scratches and dents**, or absorbs **impact**.',eg:'Glass, or polycarbonate'},{h:'Durable or biodegradable',t:'Lasts for years, or **breaks down naturally**.',eg:'Stainless steel, or paper'}],
 say:['Elastic springs back. Plastic stays changed.','Malleable means squash. Ductile means draw.','Hard resists scratches. Tough absorbs impact.','Durable lasts. Biodegradable breaks down. Learn the pairs and the marks follow.']},
]};
