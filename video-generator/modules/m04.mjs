import {C,svg,g,text,box,arrow,label,iso,isoBox,cyl,gear,hatch,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const path=(d,o={})=>`<path d="${d}" fill="${o.fill||'none'}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}" stroke-linejoin="round" stroke-linecap="${o.cap||'round'}"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.op?` opacity="${o.op}"`:''}${o.attr?' '+o.attr:''}/>`;
const rect=(x,y,w,h,f,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??4}" fill="${f}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}"${o.attr?' '+o.attr:''}/>`;
const circ=(x,y,r,f,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${o.stroke||C.dark}" stroke-width="${o.w??3}"${o.attr?' '+o.attr:''}/>`;
const line=(x1,y1,x2,y2,c=C.mute,w=4,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${o.dash?` stroke-dasharray="${o.dash}"`:''}${o.attr?' '+o.attr:''}/>`;
const f1=n=>+n.toFixed(1);
const pts=(...p)=>'M'+p.map(q=>q.map(f1).join()).join('L');
/** iso displacement string "dx,dy" for a move of (x,y,z) at scale k */
const mv=(x,y,z,k=1)=>`${f1((x-y)*.866*k)},${f1((x+y)*.5*k-z*k)}`;
const triad=(ox,oy,names,attrs=['','',''],L=100)=>{const P=iso(ox,oy,1),o=P(0,0,0),E=[P(L,0,0),P(0,L,0),P(0,0,L)],cs=[C.red,C.green,C.cyan],T=[[24,14],[-24,14],[0,-14]];return E.map((e,i)=>g(attrs[i],arrow(o[0],o[1],e[0],e[1],{color:cs[i],w:7}),text(e[0]+T[i][0],e[1]+T[i][1],names[i],{size:34,weight:800,color:cs[i]}))).join('')};

// ---------- 1 CAD 2D and 3D ----------
const Q=iso(1340,395,1.1);
const slices=[...Array(9)].map((_,j)=>g(`data-b="3+${(.8+j*.18).toFixed(2)}" data-fx="fade"`,isoBox(Q,0,j*20,0,260,20,50,C.cyan,{sw:0}),isoBox(Q,0,j*20,50,50,20,170,C.cyan,{sw:0}))).join('');
const hx=(c,r,n=20)=>'M'+[...Array(n)].map((_,i)=>{const a=i/n*6.2832,q=Q(c+r*Math.cos(a),90+r*Math.sin(a),50);return q.map(f1).join()}).join('L')+'Z';
const cad=svg(1800,806,line(900,50,900,756,C.line,3),
 text(450,70,'2D CAD',{size:38,weight:800,color:C.cyan}),
 rect(80,110,740,520,'#0F1D38',{stroke:C.line,r:10}),
 path('M200,520L200,200L275,200L275,445L620,445L620,520Z',{stroke:C.cyan,w:7,attr:'data-b="1" data-fx="draw" data-dur="2.2"'}),
 g('data-b="1+1.8" data-fx="fade"',g('data-move="2+0.8:130,0,1.2"',path('M385,435V530M425,435V530',{stroke:C.amber,w:4,dash:'10 7'}),path('M405,415V550',{stroke:C.amber,w:2,dash:'20 6 4 6'}))),
 g('data-b="1+2.2"',line(200,540,200,605,C.mute,3),line(620,540,620,605,C.mute,3),arrow(410,590,202,590,{color:C.mute,w:4,head:16}),arrow(410,590,618,590,{color:C.mute,w:4,head:16})),
 g('data-b="1+2.2"',text(690,597,'120 mm',{size:28,color:C.mute})),
 g('data-b="2"',box(400,170,360,80,'Edit: drag the hole',{stroke:C.amber,size:30}),arrow(580,258,560,390)),
 g('data-b="1"',text(450,700,'Drawings, nets, laser and vinyl profiles',{size:30,color:C.mute})),
 g('data-b="3"',text(1350,70,'3D CAD',{size:38,weight:800,color:C.cyan})),slices,
 g('data-b="3+2.6" data-fx="fade"',path(hx(205,24),{fill:C.dark,w:2}),path(pts(Q(0,180,0),Q(260,180,0),Q(260,180,50),Q(50,180,50),Q(50,180,220),Q(0,180,220))+'Z',{stroke:C.dark,w:3}),path(pts(Q(260,180,50),Q(260,0,50)),{stroke:C.dark,w:3}),path(pts(Q(50,180,220),Q(50,0,220),Q(50,0,50)),{stroke:C.dark,w:3})),
 g('data-b="3+0.8"',arrow(...Q(-60,0,120),...Q(-60,170,120)),text(1080,380,'Extrude',{size:30,color:C.amber})),
 g('data-b="3+2.6"',text(1350,700,'One model: any view, drawings, parts list',{size:30,color:C.mute})));

// ---------- 2 virtual product (exploded speaker) ----------
const V=iso(565,500,1.05);
const ell=(P,x,y,z,r,f,o={})=>path('M'+[...Array(32)].map((_,i)=>{const a=i/32*6.2832;return P(x+r*Math.cos(a),y+r*Math.sin(a),z).map(f1).join()}).join('L')+'Z',{fill:f,...o});
const parts=[['#334155',0,40],['#15803D',40,16],['#0EA5E9',56,110],['#F59E0B',166,26]];
const wire=parts.map(([c,z,h])=>isoBox(V,-130,-130,z,260,260,h,'#38BDF8',{op:.08,stroke:C.cyan,sw:3})).join('');
const solid=parts.map(([c,z,h],i)=>{const d=[-90,-30,45,130][i];return g(`data-move="3+0.5:0,${-d},1.6"`,isoBox(V,-130,-130,z,260,260,h,c),i==1?[[-70,-60],[30,-20],[-30,50]].map(([x,y])=>isoBox(V,x,y,56,50,40,14,'#111827')).join(''):'',i==0?'':'' ,i==3?ell(V,0,0,z+h,92,'#1F2937')+ell(V,0,0,z+h,60,'#475569',{w:2})+ell(V,0,0,z+h,24,'#94A3B8',{w:2}):'')}).join('');
const virt=svg(1130,806,`<ellipse cx="565" cy="640" rx="330" ry="110" fill="#000" opacity=".35"/>`,
 g('data-b="1" data-out="2+0.6" data-fx="fade"',wire,text(565,70,'Wireframe model',{size:34,color:C.cyan})),
 g('data-b="2" data-fx="fade"',solid),
 g('data-b="2+0.8" data-out="3"',text(565,70,'Photorealistic render',{size:34,color:C.amber})),
 g('data-b="3+2"',...['Base','Circuit','Case','Driver'].map((n,i)=>{const [,z,h]=parts[i],y=f1(V(130,-130,z+h/2)[1]-[-90,-30,45,130][i]);return label(799,y,880,y-10,n,{size:30,line:C.ink})})));

// ---------- 3 FEA ----------
const NX=12,x0=230,Lx=680,defl=(x,a)=>a*(x/Lx)**2*(3-x/Lx)/2;
const heat=t=>t>.8?'#EF4444':t>.6?'#F97316':t>.42?'#FACC15':t>.24?'#4ADE80':'#38BDF8';
const quad=(i,j,a)=>{const w=Lx/NX,xs=[i*w,(i+1)*w],h=[-60,-20,20,60];return pts([x0+xs[0],320+h[j]+defl(xs[0],a)],[x0+xs[1],320+h[j]+defl(xs[1],a)],[x0+xs[1],320+h[j+1]+defl(xs[1],a)],[x0+xs[0],320+h[j+1]+defl(xs[0],a)])+'Z'};
const fea=svg(1130,806,hatch('m04-wall',C.steel),rect(130,150,100,520,'url(#m04-wall)',{r:0}),
 g('data-b="3" data-fx="fade"',path('M230,370L230,620L650,386Z',{fill:'#38BDF8',stroke:C.dark}),path('M230,500L440,382M230,440L340,380M300,380L300,580M400,384L400,524M500,388L500,468',{stroke:C.dark,w:2}),label(330,520,560,600,'Rib added',{color:C.green,size:30})),
 [...Array(NX)].flatMap((_,i)=>[0,1,2].map(j=>{const t=(1-(i+.5)/NX)*(j==1?.35:1);return `<path d="${quad(i,j,0)}" fill="#38BDF8" stroke="${C.dark}" stroke-width="2" data-morph="2:${quad(i,j,130)};3+0.8:${quad(i,j,24)}" data-fill="2+0.6:${heat(t)};3+1.2:${heat(t*.38)}"/>`})).join(''),
 g('data-b="1+1" data-fx="fade"',g('data-move="2:0,120,1.4;3+0.8:0,22,1.4"',arrow(885,110,885,250,{w:9,head:28}),text(885,90,'Load',{size:32,color:C.amber}))),
 g('data-b="2+1.4" data-out="3"',label(262,270,360,190,'Red = weak point',{color:C.red,size:30})),
 g('data-b="2"',['#38BDF8','#4ADE80','#FACC15','#F97316','#EF4444'].map((c,i)=>rect(560+i*80,720,80,30,c,{r:0,w:1})).join(''),text(480,745,'Low',{size:28}),text(1020,745,'High',{size:28}),text(760,700,'Stress',{size:28,color:C.mute})));

// ---------- 4 CAD to CAM icons ----------
const ico={
 cad:svg(300,190,rect(40,10,220,140,'#0F1D38',{stroke:C.steel,w:6,r:10}),rect(120,150,60,20,C.steel),rect(90,168,120,12,C.steel),path('M90,110L90,50L150,50L150,80L210,80L210,110Z',{stroke:C.cyan,w:6})),
 path:svg(300,190,rect(40,20,220,150,C.wood),path('M80,60H220V130H80V80H200V112H104',{stroke:C.dark,w:7}),path('M80,60H220V130H80V80H200V112H104',{stroke:C.amber,w:4,attr:'data-b="2+0.6" data-fx="draw" data-dur="2"'})),
 code:svg(300,190,rect(30,10,240,170,C.dark,{stroke:C.line}),text(50,62,'G01 X40',{size:32,anchor:'start',color:C.green}),text(50,107,'Y20 Z-3',{size:32,anchor:'start',color:C.green}),text(50,152,'F300',{size:32,anchor:'start',color:C.green})),
 mach:svg(300,190,rect(60,140,180,30,C.steel),rect(90,112,120,28,C.cyan),g('data-move="4+0.8:50,0,1;4+2:0,0,1"',rect(105,10,50,56,'#475569'),path('M120,66H140V98L130,112L120,98Z',{fill:C.amber}))),
};

// ---------- 5 lathe ----------
const turn=x=>`M282,290L${x},290L${x},325L850,325L850,435L${x},435L${x},470L282,470Z`;
const curl=(cx,cy,rx,ry,a1,a2,c=C.amber,attr='')=>{const P=a=>[cx+rx*Math.cos(a*Math.PI/180),cy+ry*Math.sin(a*Math.PI/180)],n=16,p=[...Array(n+1)].map((_,i)=>P(a1+(a2-a1)*i/n)),[x,y]=p[n],[u,v]=p[n-2],t=Math.atan2(y-v,x-u),q=d=>`${f1(x-24*Math.cos(t+d))},${f1(y-24*Math.sin(t+d))}`;return g(attr,path(pts(...p.slice(0,n)),{stroke:c,w:7}),`<polygon points="${f1(x+8*Math.cos(t))},${f1(y+8*Math.sin(t))} ${q(.5)} ${q(-.5)}" fill="${c}"/>`)};
const lathe=svg(1130,806,`<defs><linearGradient id="m04-bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#475569"/><stop offset=".35" stop-color="#E2E8F0"/><stop offset="1" stop-color="#334155"/></linearGradient></defs>`,
 rect(60,190,130,380,'#334155'),rect(190,220,90,320,'url(#m04-bar)'),[232,470].map(y=>rect(280,y,70,58,'#64748B')).join(''),
 `<path d="${turn(849)}" fill="url(#m04-bar)" stroke="${C.dark}" stroke-width="3" data-morph="2+1:${turn(500)}"/>`,
 curl(400,380,46,130,-70,70,C.amber,'data-b="1"'),g('data-b="1"',text(400,220,'Work spins',{size:30,color:C.amber})),
 g('data-move="2+1:-350,0,1.4"',g('data-move="1+1:0,-50,1;3+1:0,0,1"',path('M850,485L872,512L872,600L838,600L838,512Z',{fill:C.amber}),rect(800,570,120,110,'#475569'),circ(860,625,26,'#64748B'),text(860,720,'Turret of tools',{size:30}),g('data-b="2+1.2" data-fx="fade" data-out="3"',path('M862,480c30,-14 44,14 24,24c-20,10 -4,34 20,24c22,-8 34,14 16,26',{stroke:'#CBD5E1',w:6})))),
 g('data-b="2"',arrow(780,130,980,130,{color:C.cyan,w:7}),arrow(980,130,780,130,{color:C.cyan,w:7}),text(880,100,'Z: along the bar',{size:30,color:C.cyan})),
 g('data-b="1+1"',arrow(1010,560,1010,440,{color:C.red,w:7}),arrow(1010,440,1010,560,{color:C.red,w:7}),text(1010,400,'X: in, out',{size:30,color:C.red})),
 label(235,540,235,620,'Chuck',{side:'b',size:30}));

// ---------- 6 router ----------
const K=1.0,R=iso(560,305,K),Z0=30;
const tip=(x,y)=>R(x,y,Z0+22);
const cut=(b,a,c)=>`<path d="${pts(a,a)}" stroke="#4A2F12" stroke-width="13" stroke-linecap="round" fill="none" data-b="${b}" data-fx="fade" data-morph="${b}:${pts(a,c)}"/>`;
const A1=tip(330,260),A2=tip(110,260),A3=tip(110,80),A4=tip(330,80);
const router=svg(1130,806,isoBox(R,-20,-20,0,520,420,Z0,'#475569'),isoBox(R,20,20,Z0,440,320,22,C.wood),
 g('data-b="2" data-fx="fade"',cut('2+0.4',A1,A2),cut('2+1.9',A2,A3),cut('2+3.4',A3,A4),cut('2+4.9',A4,A1)),
 g('data-move="1+1:'+mv(220,0,0)+',1.2;2+0.4:0,0,1.4;2+3.4:'+mv(220,0,0)+',1.4"',
  isoBox(R,60,-40,Z0,50,20,190,'#64748B'),
  isoBox(R,60,400,0,50,20,Z0+190,'#64748B'),
  isoBox(R,60,-40,Z0+190,50,460,50,'#94A3B8'),
  g('data-move="1+2.6:'+mv(0,180,0)+',1.2;2+1.9:0,0,1.4;2+4.9:'+mv(0,180,0)+',1.4"',g('data-move="1+4.2:0,46,0.9"',
   path(pts([tip(110,80)[0]-5,tip(110,80)[1]-46-60],[tip(110,80)[0]+5,tip(110,80)[1]-46-60],[tip(110,80)[0]+5,tip(110,80)[1]-46],[tip(110,80)[0]-5,tip(110,80)[1]-46])+'Z',{fill:C.amber}),cyl(tip(110,80)[0],tip(110,80)[1]-236,26,130,C.cyan)))),
 triad(160,640,['X','Y','Z'],['data-b="1+1"','data-b="1+2.6"','data-b="1+4.2"']),
 label(...R(480,200,15),930,690,'Vacuum bed\nholds sheet',{size:28,side:'b',attr:'data-b="2"'}));

// ---------- 7 mill ----------
const M=iso(560,500,1),W=240;
const slot=x=>pts(M(0,70,120),M(x,70,120),M(x,110,120),M(0,110,120))+'Z';
const slotIn=x=>pts(M(0,70,120),M(x,70,120),M(x,70,92),M(0,70,92))+'Z';
const MT=([x,y])=>[140+.75*x,110+.75*y];
const mill=svg(1130,806,'<g transform="translate(140 110) scale(.75)">',
 isoBox(M,-190,-120,-60,120,120,480,'#334155'),
 g('data-move="1+1:'+mv(80,0,0)+',0.9;1+2:'+mv(80,40,0)+',0.8;1+3:0,0,0.8;2+1:'+mv(-W,0,0)+',1.4"',
  isoBox(M,-120,-30,-30,520,240,40,'#64748B'),isoBox(M,-20,-10,10,280,40,70,'#1E40AF'),
  isoBox(M,0,30,10,W,120,110,C.steel),
  `<path d="${slot(1)}" fill="#1E293B" data-morph="2+1:${slot(W)}"/><path d="${slotIn(1)}" fill="#64748B" data-morph="2+1:${slotIn(W)}"/>`,
  isoBox(M,-20,150,10,280,30,70,'#1E40AF')),
 (()=>{const [a,b]=M(0,90,92);return g('data-move="1+4:0,-60,0.7;1+5:0,0,0.7"',rect(a-16,b-150,32,150,C.amber),path(`M${a-16},${b-110}L${a+16},${b-130}M${a-16},${b-70}L${a+16},${b-90}M${a-16},${b-30}L${a+16},${b-50}`,{stroke:'#92400E',w:4}),cyl(a,b-250,44,100,C.cyan),cyl(a,b-360,62,110,'#475569'))})(),isoBox(M,-190,-120,420,260,240,60,'#475569'),
 curl(M(0,90,92)[0],M(0,90,92)[1]-170,86,24,150,30,C.amber),'</g>',
 triad(980,560,['X','Y','Z'],['data-b="1+1"','data-b="1+2"','data-b="1+4"'],90),
 g('data-b="2+2.6"',label(...MT(M(-130,90,110)),230,300,'Slot cut to depth',{size:30,side:'t'})));

// ---------- 8 laser ----------
const laser=svg(1130,806,
 rect(90,600,950,26,'#475569'),[...Array(23)].map((_,i)=>path(`M${100+i*41},626V690`,{stroke:'#475569',w:6})).join(''),text(565,740,'Honeycomb bed',{size:28,color:C.mute}),
 rect(90,520,950,80,'#7DD3FC',{r:0}),`<path d="M250,520L252,520L252,600L250,600Z" fill="${C.dark}" data-morph="2:M250,520L650,520L650,600L250,600Z"/>`,
 g('data-b="2+1.6" data-fx="fade"',[...Array(13)].map((_,i)=>line(270+i*28,524,266+i*28,596,'#334155',3)).join('')),
 text(870,586,'Acrylic sheet',{size:30,color:C.dark}),
 `<path d="M800,520L802,520L802,528L800,528Z" fill="${C.dark}" data-b="3+1.9" data-fx="fade" data-morph="3+2:M800,520L960,520L960,534L800,534Z"/>`,
 g('data-move="2:400,0,1.4;3+0.4:550,0,1.4;3+2:710,0,1.4"',
  g('data-b="1"',rect(175,70,150,60,'#334155'),path('M205,130H295V330L268,440H232L205,330Z',{fill:'#1D2B4A',stroke:C.steel}),
   `<path d="M228,60L272,60L272,240L251,516L249,516L228,240Z" fill="${C.red}" opacity=".85"/>`,`<ellipse cx="250" cy="240" rx="62" ry="17" fill="#BAE6FD" stroke="${C.ink}" stroke-width="3"/>`),
  g('data-b="1+1.4" data-out="2"',label(312,240,420,240,'Lens focuses the beam',{size:30})),circ(250,518,13,'#FDE68A',{w:0})),
 g('data-b="2+1.4" data-out="3"',label(400,560,330,450,'Vaporised: cut right through',{side:'t',size:30,color:C.amber})),
 g('data-b="3+3.4"',label(880,528,700,440,'Engrave: less power, shallow',{side:'l',size:30,color:C.green})));

// ---------- 9 vinyl ----------
const vk=(x)=>x;
const vinyl=svg(1130,806,rect(90,560,950,46,'#E7D7B5',{r:0}),text(565,650,'Backing paper: not cut',{size:30,color:'#E7D7B5'}),
 g('data-move="3+0.6:-40,-230,1.4"',g('',rect(90,506,280,54,C.violet,{r:0}))),rect(370,506,370,54,C.violet,{r:0}),g('data-move="3+0.6:40,-230,1.4"',g('',rect(740,506,300,54,C.violet,{r:0}))),
 [[362,'1+1.8'],[732,'2+2.4']].map(([x,o])=>`<rect x="${x}" y="507.5" width="16" height="51" fill="${C.violet}" data-b="0" data-out="${o}" data-fx="fade"/>`).join(''),text(555,543,'Vinyl film',{size:30,color:C.dark}),
 g('data-out="3"',g('data-move="1+1:0,60,0.8;2:0,0,0.5;2+0.6:370,0,1;2+1.7:370,60,0.8"',rect(310,120,120,200,'#475569'),rect(340,320,60,60,C.steel),path('M352,380H388V450L370,500L352,456Z',{fill:'#CBD5E1'}),label(420,230,500,190,'Drag knife',{size:30}))),
 g('data-b="3+1.6"',text(555,440,'Finished shape stays on the backing',{size:30,color:C.green}),arrow(555,455,555,500,{color:C.green}),text(565,240,'Waste vinyl weeded away',{size:30,color:C.mute})));

// ---------- 10 rapid prototyping ----------
const N=6,H=30,STEP=.85;
const fdm=(()=>{const x=130,w=300,y=560;let m=[];return g('data-b="1"',rect(60,y+15,440,30,'#475569'),text(280,y+90,'Heated bed',{size:28,color:C.mute}),
 [...Array(N)].map((_,i)=>path(i%2?`M${x+w},${y-i*H}H${x}`:`M${x},${y-i*H}H${x+w}`,{stroke:i%2?C.cyan:'#7DD3FC',w:H-3,attr:`data-b="1+${(.6+i*STEP).toFixed(2)}" data-fx="draw" data-dur="${STEP}"`})).join(''),
 g(`data-move="${[...Array(N)].map((_,i)=>`1+${(.6+i*STEP).toFixed(2)}:${i%2?0:w},${-i*H-(i?0:0)},${STEP}`).join(';')};1+${(.6+N*STEP).toFixed(2)}:${w/2},-200,0.8"`,rect(x-36,y-150,72,70,'#475569'),path(`M${x-28},${y-80}H${x+28}V${y-52}L${x+8},${y-18}H${x-8}L${x-28},${y-52}Z`,{fill:C.amber}),path(`M${x},${y-150}V${y-205}`,{stroke:C.cyan,w:12})))})();
const bath=(ox,b,col,op,sls)=>{const S=330,cx=ox+280,x=cx-120,w=240;const mvs=[...Array(N-1)].map((_,i)=>`${b}+${(1.3+i*.95).toFixed(2)}:0,${(i+1)*H},0.4`).join(';');
 return g(`data-b="${b}"`,`<defs><clipPath id="m04-c${b}"><rect x="${ox+70}" y="${S-3}" width="420" height="300"/></clipPath></defs>`,`<rect x="${ox+70}" y="${S}" width="420" height="290" fill="${col}" opacity="${op}"/>`,sls?[...Array(60)].map((_,i)=>circ(ox+82+(i*67)%398,S+14+(i*41)%268,4,'#F8FAFC',{w:0})).join(''):'',
 `<g clip-path="url(#m04-c${b})">`,g(`data-move="${mvs}"`,sls?'':rect(x-40,S+H,w+80,18,'#94A3B8'),[...Array(N)].map((_,i)=>rect(x+(i>3?40:0),S-i*H,i>3?w-80:w,H,sls?C.amber:C.cyan,{r:2,w:2,attr:`data-b="${b}+${(.6+i*.95).toFixed(2)}" data-fx="fade"`})).join('')),'</g>',
 path(`M${ox+64},${S-30}V${S+296}H${ox+496}V${S-30}`,{stroke:C.steel,w:10}),
 rect(cx-60,110,120,50,'#475569'),g(`data-rot="${b}+0.4:14,${cx},150,0.3;${b}+1:-14,${cx},150,0.8;${b}+2:14,${cx},150,0.8;${b}+3:-14,${cx},150,0.8;${b}+4:14,${cx},150,0.8;${b}+5:-10,${cx},150,0.8;${b}+6:0,${cx},150,0.8"`,line(cx,160,cx,S,sls?C.red:C.violet,7)),
 sls?g(`data-move="${[...Array(N-1)].map((_,i)=>`${b}+${(1.35+i*.95).toFixed(2)}:${i%2?0:340},0,0.45`).join(';')}"`,circ(ox+110,S-26,26,C.steel),circ(ox+110,S-26,8,C.dark)):'')};
const rp=svg(1800,806,line(600,40,600,766,C.line,3),line(1200,40,1200,766,C.line,3),
 fdm,bath(620,2,'#7C3AED',.35,0),bath(1220,3,'#64748B',.5,1),
 ...[[280,1,'FDM','Melted filament, layer by layer','Cheap: PLA, ABS'],[900,2,'SLA','UV laser cures liquid resin','Smooth, fine detail'],[1500,3,'SLS','Laser fuses powder','Strong nylon, no supports']].map(([x,b,h,t,u])=>g(`data-b="${b}"`,text(x,70,h,{size:42,weight:800,color:C.cyan}),text(x,706,t,{size:30}),text(x,752,u,{size:30,color:C.green}))));

// ---------- 11 set-up icons (scaled down in a six-step flow, so no text) ----------
const si=[
 svg(300,190,rect(40,20,220,150,'#0F1D38',{stroke:C.steel,w:6}),path('M80,130L80,60L170,60L220,130Z',{stroke:C.cyan,w:7}),path('M190,50L214,74L254,24',{stroke:C.green,w:14,attr:'data-b="1+1" data-fx="draw"'})),
 svg(300,190,rect(30,90,240,46,'#7DD3FC'),path('M30,150V176M270,150V176M34,163H266',{stroke:C.amber,w:6}),path('M130,20V80M170,20V80M110,60L130,84L150,60M150,60L170,84L190,60',{stroke:C.mute,w:6})),
 svg(300,190,rect(30,110,240,60,'#475569'),rect(80,80,140,30,C.wood),path('M40,110V60H96V80M260,110V60H204V80',{stroke:C.red,w:12}),circ(80,80,14,C.amber)),
 svg(300,190,rect(40,20,220,150,'#0F1D38',{stroke:C.steel,w:6}),path('M80,60H220V130H100V90H180',{stroke:C.amber,w:7,attr:'data-b="3+0.4" data-fx="draw" data-dur="2"'})),
 svg(300,190,rect(60,90,180,80,'#334155'),path('M60,90C60,10 240,10 240,90Z',{fill:'#0E4A6B',stroke:C.cyan}),circ(150,130,26,C.red),path('M250,60C270,40 250,30 270,10',{stroke:C.mute,w:7})),
 svg(300,190,path('M40,40H260V70H110V130H70V70H40Z',{fill:C.steel}),path('M160,70H190V130H160Z',{fill:'#64748B'}),rect(114,96,42,60,C.cyan),path('M200,140L222,162L262,108',{stroke:C.green,w:14,attr:'data-b="4+1" data-fx="draw"'})),
];

export default {num:4,title:'Digital technologies',chips:['2D and 3D CAD','Simulation','CNC machines','Rapid prototyping','Safe set-up','Pros and cons'],
intro:'Digital technologies. From an idea on screen to a finished part, with a computer steering the tool.',scenes:[
{type:'section',ref:'4.1',title:'CAD, CAM and prototyping',sub:'How each one works, how to set it up, and when it is worth it',say:'CAD designs it. CAM makes it. Know both.'},
{type:'diagram',kicker:'4.1 CAD',title:'CAD: from 2D profile to 3D model',svg:cad,say:['Two D CAD gives you accurate profiles and working drawings, which can go straight to a laser cutter.','Modifying is instant. Drag the hole, and there is no redrawing.','Three D CAD extrudes that profile into a solid model. Change the model, and every linked drawing updates with it.']},
{type:'diagram',kicker:'4.1 CAD',title:'Virtual products',svg:virt,points:[{h:'Model it',t:'Accurate geometry, plus libraries of **standard parts**.'},{h:'Render it',t:'Photorealistic views for **clients and focus groups**.'},{h:'Explode it',t:'Check fit, animate it, and generate a **parts list**.'}],
 say:['A virtual product exists only on screen. It starts as geometry.','Add materials and lighting, and clients can judge the look before anything physical is made. That saves time and money.','Explode the assembly to check that parts fit. The file can be shared instantly with teams worldwide.']},
{type:'diagram',kicker:'4.1 CAD',title:'Simulation: break it on screen',svg:fea,points:[{h:'FEA',t:'**Finite element analysis** splits the model into a mesh.'},{h:'Find the weak point',t:'Colours show **stress** under load.'},{h:'Modify and retest',t:'No material wasted. Also test motion and **airflow**.'}],
 say:['Finite element analysis splits the part into small elements, then applies a virtual load.','Red shows high stress. This bracket would fail beside the wall.','So add a rib and run it again. The stress falls, and nobody has cut any metal.']},
{type:'question',command:'Explain',marks:4,q:'Explain **two** benefits to a chair manufacturer of using CAD simulation before making a prototype.',model:[{t:'Virtual loads reveal weak points in the frame',mark:'1'},{t:'so it can be strengthened before anyone is injured.',mark:'1'},{t:'Fewer physical prototypes are needed',mark:'1'},{t:'which cuts material cost and gets the chair to market sooner.',mark:'1'}],tip:'Two benefits, each with its own reason.'},
{type:'table',kicker:'4.1 CAD',title:'CAD: is it worth it?',widths:[50,50],head:['Advantages','Disadvantages'],rows:[{cells:['Accurate, repeatable, easy to edit','Costly software, hardware and training'],b:1},{cells:['Virtual testing cuts prototype costs','Regular updates, licences and support'],b:1},{cells:['Files go directly to CAM machines','Compatibility problems between companies'],b:2},{cells:['Shared instantly with teams worldwide','Data loss, corruption and cyber-attack'],b:2}],
 say:['CAD is accurate and easy to edit. The price is software, powerful computers and training.','Files travel worldwide in seconds, but they can also be corrupted, hacked or simply not open.']},
{type:'flow',kicker:'4.1 CAM',title:'From CAD file to moving cutter',steps:[{h:'CAD file',t:'The finished 2D or 3D design.',svg:ico.cad},{h:'CAM software',t:'Plans the **toolpath** and the order of cuts.',svg:ico.path},{h:'G-code',t:'Coordinates, speeds and feeds.',svg:ico.code},{h:'CNC machine',t:'Follows the code from the **datum**.',svg:ico.mach}],
 say:['Start with the finished design.','CAM software plans the path the tool will take.','That becomes G code, a list of coordinates, speeds and feeds.','The CNC machine follows it, measuring everything from one origin, called the datum.']},
{type:'diagram',kicker:'4.1 CAM',title:'CNC lathe: the work spins',svg:lathe,points:[{h:'Work rotates',t:'The bar is gripped in a **chuck**.'},{h:'Tool moves in X and Z',t:'A turret swaps tools automatically.'},{h:'Use it for',t:'Round parts: **shafts, bolts, knobs**.'}],
 say:['On a CNC lathe the work spins and the tool moves. X sets the depth of cut.','Z runs along the bar, peeling it down to an exact diameter.','So it suits anything round, in metal, polymer or wood.']},
{type:'diagram',kicker:'4.1 CAM',title:'CNC router: big flat sheets',svg:router,points:[{h:'Three axes',t:'Gantry is **X**, spindle slides in **Y**, cutter plunges in **Z**.'},{h:'Use it for',t:'**MDF, plywood, foam, aluminium:** furniture parts, signs.'}],
 say:['A router has a fast spindle on a moving gantry. X, then Y, then Z plunges the cutter into the sheet.','Now it follows the toolpath. Nest the parts tightly and one sheet of plywood becomes a whole chair with little waste.']},
{type:'diagram',kicker:'4.1 CAM',title:'CNC milling machine: precise blocks',svg:mill,points:[{h:'Cutter rotates',t:'The work is clamped, and the **table and head** move.'},{h:'Use it for',t:'**Moulds, dies, engine parts.** Up to five axes.'}],
 say:['On a mill, the cutter spins and the work is clamped. The table moves in X and Y. The head moves in Z.','Feed the block past the cutter and it machines slots, pockets and flat faces to fine tolerances, even in steel.']},
{type:'diagram',kicker:'4.1 CAM',title:'CNC laser cutter: no contact',svg:laser,points:[{h:'How it cuts',t:'A focused beam **vaporises** the material.'},{h:'Good for',t:'**Acrylic, plywood, MDF, card, fabric.**'},{h:'Never cut PVC',t:'Releases **toxic chlorine-based** fumes. Avoid polycarbonate too.',tip:1}],
 say:['A lens focuses the beam to a tiny, intense spot.','It vaporises a narrow slot, leaving a crisp edge. There is no tool to wear out and no force on the work.','Lower the power and it engraves instead. But never put P V C in it, because the fumes are toxic.']},
{type:'diagram',kicker:'4.1 CAM',title:'CNC vinyl cutter: the kiss cut',svg:vinyl,points:[{h:'Set the depth',t:'Cut the **vinyl**, not the backing.'},{h:'Before cutting',t:'Right colour and width, **no creases**.'},{h:'Use it for',t:'**Stickers, signs, stencils, T-shirts.**'}],
 say:['A vinyl cutter drags a small knife. It must slice the film, but never the backing paper.','So blade depth and pressure are the critical settings. Test cut a corner first.','Then weed away the waste, and the graphic is ready to transfer.']},
{type:'question',command:'State',marks:3,q:'State the most suitable CNC machine for making: (i) a round aluminium knob, (ii) an engraved acrylic sign, (iii) full-size plywood bed panels.',say:'State the most suitable CNC machine for making: one, a round aluminium knob. Two, an engraved acrylic sign. Three, full-size plywood bed panels.',model:[{t:'(i) **CNC lathe**: the part is round, so the work must spin.',mark:'1',say:'One: the lathe, because the part is round.'},{t:'(ii) **CNC laser cutter**: it cuts and engraves acrylic.',mark:'1',say:'Two: the laser, which cuts and engraves.'},{t:'(iii) **CNC router**: its large bed takes full sheets.',mark:'1',say:'Three: the router, because it takes full sheets.'}]},
{type:'diagram',kicker:'4.1 Rapid prototyping',title:'Rapid prototyping: grown in layers',svg:rp,say:['Rapid prototyping is additive: it adds material in layers. F D M melts a filament and lays it down through a nozzle. It is the cheap, common option.','S L A uses an ultraviolet laser to cure liquid resin. The platform sinks, and the next layer sets on top. Detail is superb.','S L S fuses powder with a laser, then a roller spreads the next layer. The loose powder supports nylon parts, so no support structures are needed.']},
{type:'question',command:'Multiple choice',marks:1,q:'Which process builds nylon parts **without** separate support structures?',say:'Which process builds nylon parts without separate support structures?',options:['FDM','SLA','SLS','CNC milling'],model:[{t:'**C**: SLS. The unfused powder holds the part up.',mark:'1',say:'C. S L S. The unfused powder holds the part up.'}]},
{type:'table',kicker:'4.1 CAM and rapid prototyping',title:'Advantages and disadvantages',widths:[20,42,38],head:['Process','Advantages','Disadvantages'],rows:[{cells:['CAM','Accurate, repeatable, runs 24/7','High capital and maintenance cost'],b:1},{cells:['CAM','Complex shapes, nested to cut waste','Programming skill, fewer jobs'],b:1},{cells:['CAM','Quick changeover, enclosed so safer','One breakdown stops production'],b:1},{cells:['Rapid prototyping','Complex forms in one go, no tooling','Slow for large parts'],b:2},{cells:['Rapid prototyping','Fast, cheap design changes','Limited materials, visible layer lines'],b:2}],
 say:['CAM never gets tired, so part one thousand matches part one. But it costs a lot, and one breakdown halts the line.','Rapid prototyping needs no tooling, so changes are cheap. It is too slow for mass production.']},
{type:'flow',kicker:'4.1 Set-up',title:'Set up safely, cut accurately',steps:[{h:'Check file',t:'Scale, units, closed lines.',svg:si[0],b:1},{h:'Material',t:'Safe type, right thickness.',svg:si[1],b:'1+3'},{h:'Secure it',t:'Clamp it, then set the datum.',svg:si[2],b:2},{h:'Dry run',t:'Simulate to avoid clashes.',svg:si[3],b:3},{h:'Guard',t:'Lid shut, extraction on.',svg:si[4],b:'3+3.5'},{h:'Inspect',t:'Measure the first part.',svg:si[5],b:4}],
 say:['Check scale and units, then confirm that the material is safe, and set speed, power and depth to suit.','Clamp the work and set the datum, or every cut will be in the wrong place.','Simulate the toolpath so the cutter misses the clamps. Then close the guard and switch on extraction.','Measure the first part before running the batch.']},
{type:'question',command:'Describe',marks:4,q:'Describe how to set up and safely operate a laser cutter to cut a 3 mm acrylic key ring.',say:'Describe how to set up and safely operate a laser cutter to cut a three millimetre acrylic key ring.',model:[{t:'Lay the acrylic flat on the bed and focus the lens.',mark:'1'},{t:'Set the power and speed for 3 mm acrylic.',mark:'1',say:'Set power and speed for that thickness.'},{t:'Turn on the extraction and close the lid.',mark:'1'},{t:'Stay with it, ready to press the emergency stop if it ignites.',mark:'1'}],tip:'Describe means steps, in the correct order.'},
{type:'question',command:'Evaluate',marks:12,q:'Evaluate the use of **rapid prototyping** instead of **CNC machining** when developing the casing for a new cordless drill.',model:[
 {t:'FDM needs no tooling or clamping, so models are made overnight.',mark:'For',say:'For: no tooling, so models are made overnight.'},{t:'Grip and screw positions are tested early, so errors are cheap to fix.',mark:'For',say:'Grip and fit are tested early, so errors are cheap.'},
 {t:'Internal ribs are printed in one piece; a cutter may not reach them.',mark:'For',say:'Internal ribs print in one piece.'},{t:'Additive wastes less than machining a solid block.',mark:'For',say:'It wastes less material.'},
 {t:'FDM parts are weak between layers, so drop tests may mislead.',mark:'Against',say:'Against: layers are weak, so drop tests may mislead.'},{t:'CNC can cut solid ABS to finer tolerances and a better finish.',mark:'Against',say:'CNC cuts real A B S, more accurately.'},
 {t:'Layer lines need sanding before a client sees the model.',mark:'Against',say:'Layer lines need finishing.'},{t:'Print for form and fit; machine one ABS casing for final strength tests.',mark:'Judge',say:'Judgement: print the early models, then machine one casing for strength tests.'}],tip:'Levels marked. Reach a judgement that fits this product.',tipSay:'Evaluate needs a judgement that fits this product.'},
{type:'recap',kicker:'Recap',title:'Topic 4 in four lines',cards:[{h:'CAD',t:'Draw, **modify, simulate** and render a virtual product.',eg:'Test before you make'},{h:'Subtractive CNC',t:'Lathe, router, mill, laser and vinyl cutter.',eg:'Match the machine to the part'},{h:'Additive',t:'**FDM** filament, **SLA** resin, **SLS** powder.',eg:'No tooling needed'},{h:'Set-up',t:'File, material, datum, dry run, guard, inspect.',eg:'Safe and accurate'}],
 say:['CAD lets you test before you make.','CNC removes material. Match the machine to the part.','Rapid prototyping adds it, in layers.','And good set-up keeps you accurate and safe.']},
]};
