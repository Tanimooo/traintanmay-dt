import {C,svg,g,text,box,arrow,label,ball,gear,hatch,axes,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const HOT='#EF4444',MELT='#FB923C',PAPER='#F1F5F9',VOID='#0B1222',SAND='#B98B4E';
const R=(x,y,w,h,f,a='',st=C.dark,sw=3,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}" ${a}/>`;
const D=(d,f='none',a='',st=C.dark,sw=3)=>`<path d="${d}" fill="${f}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${a}/>`;
const O=(x,y,r,f,a='',st=C.dark,sw=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}" ${a}/>`;
const clip=(id,...c)=>`<defs><clipPath id="${id}">${c.join('')}</clipPath></defs>`;
const u=id=>`url(#${id})`;
const inClip=(id,...c)=>`<g clip-path="url(#${id})">${c.flat(9).join('')}</g>`;
const T=(x,y,s,o={})=>text(x,y,s,{size:27,...o});
const L=(x,y,tx,ty,s,b,o={})=>label(x,y,tx,ty,s,{...o,attr:`data-b="${b}"${o.out?` data-out="${o.out}"`:''}`});
const pol=(cx,cy,r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)].map(n=>+n.toFixed(1));
const arc=(cx,cy,r,a,b,col,w,at='')=>{const p=pol(cx,cy,r,a),q=pol(cx,cy,r,b);return `<path d="M${p} A${r},${r} 0 ${b-a>180?1:0} 1 ${q}" fill="none" stroke="${col}" stroke-width="${w}" ${at}/>`};
const flame=(x,y,s=1,a='')=>g(a,`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0C-34,-22 -30,-62 -4,-104C2,-74 34,-60 26,-24C22,-8 12,0 0,0Z" fill="${C.amber}"/><path d="M0,-2C-16,-16 -12,-36 0,-58C6,-40 18,-32 12,-14C10,-6 6,-2 0,-2Z" fill="#FDE68A"/></g>`);
const sand=id=>`<defs><pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#6B4F2A"/><circle cx="5" cy="6" r="2.4" fill="${SAND}"/><circle cx="16" cy="13" r="2" fill="#D9B47A"/><circle cx="8" cy="18" r="1.8" fill="${SAND}"/></pattern></defs>`;
/** hatched roller; spin deg/s, extra = things fixed to it */
const roll=(cx,cy,r,hid,spin,extra='',rim=C.steel,rw=8)=>g(`data-spin="${spin},${cx},${cy}"`,O(cx,cy,r,u(hid),'',rim,rw),extra)+O(cx,cy,r*.16,C.bg,'',C.ink,3);
const turn=(cx,cy,r,dir,col=C.ink)=>{const a=dir>0?-150:-30,b=dir>0?-30:-150,p=pol(cx,cy,r,a),q=pol(cx,cy,r,b),t=(b+(dir>0?90:-90))*Math.PI/180,h=16;return `<path d="M${p} A${r},${r} 0 0 ${dir>0?1:0} ${q}" fill="none" stroke="${col}" stroke-width="5"/><polygon points="${[0,2.5,-2.5].map((k,i)=>i?`${(q[0]+h*Math.cos(t+k)).toFixed(1)},${(q[1]+h*Math.sin(t+k)).toFixed(1)}`:`${(q[0]+h*Math.cos(t)).toFixed(1)},${(q[1]+h*Math.sin(t)).toFixed(1)}`).join(' ')}" fill="${col}"/>`};
const hex=(id,s,col,l)=>{const w=s*1.732;return `<defs><pattern id="${id}" width="${w}" height="${s*3}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${s*3}" fill="${col}"/><path d="M0,${s*.5}L${w/2},0L${w},${s*.5}V${s*1.5}L${w/2},${s*2}L0,${s*1.5}ZM${w/2},${s*2}V${s*3}" fill="none" stroke="${l}" stroke-width="3"/></pattern></defs>`};
/** two-part mould shared by die casting and injection moulding. parting line x, sprue centre y=420 */
const CAV=x=>`M${x},270H${x+60}V304H${x+32}V536H${x+60}V570H${x}Z`;
const twoPart=(k,{x,fw,mw,spH,fill,open,melt,solid,hf,hm})=>{const f=x-fw,s0=420-spH/2;return [
 clip(k+'cv',`<path d="${CAV(x)}"/>`,`<rect x="${f-2}" y="${s0}" width="${fw+4}" height="${spH}"/>`),
 R(f,190,fw,s0-190,u(hf)),R(f,s0+spH,fw,650-s0-spH,u(hf)),
 g(`data-move="${open}:130,0,1"`,R(x,190,mw,460,u(hm)),D(CAV(x),VOID),R(x+78,325,74,190,VOID),[[x+75,232],[x+75,608],[x+55,420]].map(p=>O(p[0],p[1],13,VOID,'',C.cyan,5))),
 g(`data-out="${open}"`,inClip(k+'cv',R(f-420,180,420,480,melt,`data-move="${fill}:${fw+72},0,1.4"`,melt,0))),
 g(`data-move="${open}:130,0,1;${open}+1.3:76,0,.7"`,[360,480].map(y=>R(x+34,y-8,100,16,C.steel)),R(x+134,335,16,170,C.steel)),
 g(`data-b="${open}" data-fx="fade" data-move="${open}+0.05:130,0,.95;${open}+1.3:74,0,.7"`,D(`${CAV(x)}M${x-30},412H${x}V428H${x-30}Z`,solid,'',C.ink,3))]};

// ---------- heat treatment ----------
const hardening=svg(1130,806,hatch('m3a1h',C.steel),hatch('m3a1b','#B45309'),
 g('',D('M60,560H470V690H60Z',u('m3a1b')),D('M60,560V470H96V560',u('m3a1b')),T(265,735,'Brazing hearth and fire bricks')),
 g('data-out="3"',flame(210,556,1.1),flame(268,558,1.3),flame(330,556,1.1),D('M60,420L190,500',"none",'',C.steel,20),D('M190,500L225,520','none','',C.amber,14)),
 g('',R(640,430,420,300,'#0E4A6B','',C.dark,0),D('M620,400H640V730H1060V400H1080V752H620Z',u('m3a1h')),D('M640,440Q675,428 710,440T780,440T850,440T920,440T990,440T1060,440','none','',C.cyan,5),T(850,790,'Quench tank: water, brine or oil')),
 g('data-move="3:582,-60,.9;3+1:582,120,.6"',D('M225,120L262,205M311,120L274,205','none','',C.steel,14),O(268,170,9,C.ink),D('M242,190H294V430H242Z',C.steel),D('M242,430H294V500L268,540L242,500Z',C.steel,`data-fill="1+0.6:#7F1D1D;2:#F04438;3+1.3:#64748B"`)),
 L(294,300,430,250,'Medium or high\ncarbon steel chisel','1',{out:'3'}),L(309,124,430,110,'Tongs','1',{out:'3'}),
 g('data-b="2" data-out="3"',T(640,340,'Cherry red: about 760 to 900 °C',{color:HOT,size:30,anchor:'start'}),arrow(630,345,298,468,{color:HOT})),
 g('data-b="3+1.3" data-out="4"',[[760,470],[950,480],[790,390],[930,380],[770,320],[960,310]].map((p,i)=>O(p[0],p[1],10+i*2,'none','',C.ink,4)),T(850,95,'Rapid cooling')),
 g('data-b="4"',box(660,110,400,120,'Very hard,\nbut brittle',{size:36,stroke:C.red,color:C.red}),D('M836,560L856,575L842,590L864,604','none','',C.red,6)),
);
const cols=[['#F2DB86','Pale straw','230 °C','Scribers,\nlathe tools'],['#C98F22','Dark straw','240 to 250 °C','Drills, punches'],['#8A5A34','Brown','260 °C','Wood chisels,\nplane blades'],['#8B5CF6','Purple','270 to 280 °C','Cold chisels,\naxes, knives'],['#3B66C4','Blue','300 °C','Springs,\nscrewdrivers']];
const tempering=svg(1800,806,hatch('m3a2h',C.steel),clip('m3a2c','<path d="M240,130H1290L1520,196V214L1290,280H240Z"/>'),
 D('M240,130H1290L1520,196V214L1290,280H240Z','#5B6B86'),
 g('data-b="1"',T(420,95,'Cleaned bright with emery cloth',{color:C.mute})),
 inClip('m3a2c',g('data-b="2" data-fx="fade" data-move="2:350,0,4.2"',[...cols].reverse().map((c,i)=>R(700+i*95,120,96,170,c[0],'',c[0],1)),R(-300,120,1001,170,'#5B6B86','','#5B6B86',1))),
 g('data-b="2"',flame(620,385,.95),flame(690,392,1.1),T(655,430,'Gentle heat behind the edge',{size:27})),
 g('data-b="2"',arrow(900,325,1230,325),T(1065,370,'Colours travel to the tip')),
 L(1512,205,1590,120,'Quench when the\nright colour arrives','2+4.5',{side:'t'}),
 cols.map((c,i)=>g(`data-b="1+${(i*.3).toFixed(2)}" data-fx="up"`,R(60+i*340,480,320,58,c[0],'',C.dark,2,10),T(220+i*340,520,c[2],{color:i<2?'#0F172A':'#fff',weight:800,size:28}),T(220+i*340,582,c[1],{size:30}))+g(`data-b="3+${(i*.45).toFixed(2)}" data-fx="up"`,T(220+i*340,626,c[3],{size:27,color:C.mute}))),
 g('data-b="4"',arrow(520,740,120,740,{color:C.red}),T(540,750,'Harder',{anchor:'start',size:32,color:C.red}),arrow(1280,740,1680,740,{color:C.green}),T(1260,750,'Tougher',{anchor:'end',size:32,color:C.green})),
);
const caseH=svg(1130,806,hatch('m3a3h',C.steel),hatch('m3a3k',C.cyan),
 O(480,420,250,u('m3a3h'),'',C.ink,4),
 O(480,420,252,HOT,'data-b="2" data-fx="fade" data-out="4" fill-opacity=".38"',HOT,8),
 g('data-b="3" data-fx="fade" data-out="4"',O(480,420,222,'none','',C.amber,56)),
 g('data-b="4" data-fx="fade"',O(480,420,222,'none','',u('m3a3k'),56)),
 g('data-b="2"',Array.from({length:30},(_,i)=>{const a=i*12,p=pol(480,420,310+(i%3)*24,a),q=pol(480,420,206+(i%4)*12,a);return O(p[0],p[1],10,'#020617',`data-move="2+0.8:${(q[0]-p[0]).toFixed(0)},${(q[1]-p[1]).toFixed(0)},3"`,C.ink,2.5)})),
 T(480,60,'Cross-section through a mild steel bar',{size:30}),
 L(480,420,900,170,'Low carbon core\nstays tough','1',{side:'t'}),
 L(692,470,880,560,'Carbon soaks\ninto the skin','2',{side:'b',out:'4'}),
 L(701,440,880,560,'High carbon\nskin goes hard','4',{side:'b',line:C.cyan}),
 g('data-b="4"',T(480,770,'Reheat, then quench in cold water',{color:C.cyan,size:32})));
const cooling=svg(1130,806,hex('m3a4f',11,'#0E7490',C.ink),hex('m3a4c',30,'#15803D',C.ink),
 axes(110,690,700,590,'Time','Temperature'),
 `<line x1="110" y1="250" x2="858" y2="250" stroke="${C.mute}" stroke-width="3" stroke-dasharray="12 10"/>`,T(520,240,'Upper critical temperature',{anchor:'start',size:25,color:C.mute}),
 g('data-b="1" data-fx="draw"',D('M112,680C150,420 190,170 240,170H310','none','',HOT,9)),
 g('data-b="1"',T(275,145,'Heat and soak',{color:HOT})),
 g('data-b="2" data-fx="draw"',D('M310,170C322,420 330,640 372,672','none','',C.red,9)),
 g('data-b="2"',T(385,630,'Quench:\nhardening',{anchor:'start',color:C.red,size:26})),
 g('data-b="3" data-fx="draw"',D('M310,170C370,340 440,520 640,600','none','',C.cyan,9)),
 g('data-b="4" data-fx="draw" data-dur="2.5"',D('M310,170C450,230 620,330 800,400','none','',C.green,9)),
 g('data-b="3"',O(950,600,72,u('m3a4f'),'',C.cyan,5),T(960,715,'Still air:\nnormalising, fine grain',{color:C.cyan,size:26}),`<line x1="650" y1="600" x2="872" y2="600" stroke="${C.cyan}" stroke-width="3" stroke-dasharray="8 8"/>`),
 g('data-b="4"',O(950,340,86,u('m3a4c'),'',C.green,5),T(950,150,'In the furnace:\nannealing',{color:C.green,size:26}),T(950,465,'soft, ductile grain',{color:C.green,size:26})));
const atoms=(x,y,rows,odd)=>Array.from({length:7},(_,i)=>rows.map((r,j)=>{const big=odd&&[[1,1],[4,0],[5,2],[2,3]].some(k=>k[0]==i&&k[1]==j);return ball(x+i*58+(r%2)*29,y+r*50,big?35:27,big?C.violet:C.cyan)}));
const alloy=svg(1130,806,hatch('m3a5h','#B45309'),
 T(290,56,'Pure metal',{size:32}),g('data-move="1+1.2:75,0,1.4"',atoms(90,130,[0,1])),atoms(90,130,[2,3]),
 g('data-b="1+1.2"',arrow(60,90,250,90),T(290,350,'Layers slip easily: soft',{color:C.amber,size:28})),
 g('data-b="2"',T(840,56,'Alloy',{size:32}),atoms(640,130,[0,1,2,3],true),arrow(610,90,720,90),D('M740,72L770,108M770,72L740,108','none','',C.red,8),T(840,350,'Odd-sized atoms block slip',{color:C.violet,size:28})),
 g('data-b="1"',D('M330,460H365L385,690H605L625,460H660L630,725H360Z',u('m3a5h')),D('M371,530H619L606,688H384Z',MELT),
  [0,1,2,3].map(i=>[310,680].map(x=>O(x,500+i*62,20,'none','',C.cyan,8))),T(495,770,'Induction furnace and crucible')),
 g('data-b="3+0.5"',[[440,430,C.violet,130],[500,400,C.green,190],[550,430,C.violet,150]].map((p,i)=>g(`data-b="3+0.5" data-fx="fade" data-move="3+${1+i*.4}:0,${p[3]},.8"`,R(p[0]-17,p[1]-17,34,34,p[2],'',C.dark,2,6)))),
 L(552,585,760,440,'Added elements,\nexact proportions','3+2.6'),L(600,600,760,610,'Molten base metal','3'),g('data-b="4"',T(770,690,'Spectrometer checks\nthe composition',{anchor:'start',color:C.green})));

// ---------- printing ----------
const S3=(cx,cy,r,col,w,off=0)=>[0,120,240].map(a=>arc(cx,cy,r,a+off,a+off+56,col,w)).join('');
const litho=svg(1130,806,hatch('m3a6h',C.steel),hatch('m3a6v',C.violet),
 R(120,518,900,12,PAPER,'',C.dark,1),
 clip('m3a6p','<rect x="484" y="500" width="520" height="20"/>'),inClip('m3a6p',`<line x1="430" y1="514" x2="1000" y2="514" stroke="${C.amber}" stroke-width="10" stroke-dasharray="93 105" data-dash="99" data-b="3" data-fx="fade"/>`),
 roll(480,230,95,'m3a6h',60,S3(480,230,93,C.amber,14),C.cyan,6),roll(480,420,94,'m3a6v',-60,S3(480,420,92,C.amber,12,64),C.violet,16),roll(480,626,95,'m3a6h',60),
 roll(574,132,38,'m3a6h',-150,'',C.amber,10),roll(650,88,46,'m3a6h',120,'',C.amber,10),roll(386,132,38,'m3a6h',-150,'',C.cyan,10),roll(310,88,46,'m3a6h',120,'',C.cyan,10),
 L(690,90,790,90,'Ink rollers (oily ink)','1'),L(262,90,215,90,'Dampening\n(water)','1',{line:C.cyan}),
 L(576,230,790,230,'Plate cylinder: image\nholds ink, rest holds water','1',{size:25}),
 L(576,410,790,400,'Rubber blanket cylinder\n(image reversed)','2'),L(576,620,790,610,'Impression cylinder','3'),
 g('data-b="3"',T(220,500,'Paper or board'),arrow(130,560,330,560,{color:C.ink})),
 g('data-b="4"',['#22D3EE','#E879F9','#FACC15','#111827'].map((c,i)=>R(100+i*66,690,58,58,c,'',C.ink,3,8)+T(129+i*66,729,'CMYK'[i],{color:i==3?C.ink:'#0F172A',weight:800})),T(620,722,'Four colour units, lined up\nby registration marks',{anchor:'start',size:25})));
const flexo=svg(1130,806,hatch('m3a7h',C.steel),hatch('m3a7g',C.green),
 D('M50,470V600H250V470','none','',C.steel,12),R(56,520,188,74,C.amber,'',C.amber,0),
 roll(150,470,82,'m3a7h',-70),roll(318,470,82,'m3a7h',70,Array.from({length:36},(_,i)=>{const p=pol(318,470,78,i*10),q=pol(318,470,66,i*10);return D(`M${p}L${q}`,'none','',C.amber,4)}),C.steel,4),
 roll(530,470,104,'m3a7h',-47,[0,60,120,180,240,300].map(a=>arc(530,470,114,a,a+36,C.green,20)+arc(530,470,125,a,a+36,C.amber,5)),C.steel,4),
 roll(786,470,122,'m3a7h',47),
 R(652,110,8,650,C.wood,'',C.dark,0),R(656,110,8,650,'#E0B27A','',C.dark,0),
 clip('m3a7p','<rect x="640" y="100" width="20" height="368"/>'),inClip('m3a7p',`<line x1="650" y1="550" x2="650" y2="112" stroke="${C.amber}" stroke-width="8" stroke-dasharray="80 52" data-dash="103.4" data-b="3" data-fx="fade"/>`),
 D('M318,300L306,386L322,386L336,300Z',C.ink),
 L(110,560,150,660,'Ink pan and\nfountain roller','1',{side:'b'}),L(326,310,300,240,'Doctor blade','1',{side:'t'}),L(318,530,370,670,'Engraved\nanilox roller','1',{side:'b'}),
 L(520,360,470,130,'Raised photopolymer\nplate','2',{side:'t',line:C.green}),L(820,560,890,650,'Impression\ncylinder','3',{side:'b'}),
 g('data-b="3"',arrow(720,300,720,150,{color:C.ink}),T(745,220,'Card, film or foil',{anchor:'start'})));
const cells=(col)=>Array.from({length:40},(_,i)=>arc(400,500,151,i*9,i*9+5.4,col,i%5<2?20:11)).join('');
const gravure=svg(1130,806,hatch('m3a8h','#C2703D'),hatch('m3a8s',C.steel),
 D('M190,560V740H610V560','none','',C.steel,12),R(196,610,408,124,C.amber,'',C.amber,0),
 clip('m3a8k','<polygon points="400,500 400,320 180,320 180,700 620,700 540,600"/>'),
 roll(400,500,150,'m3a8h',-0+45,cells(VOID),'#E2A36F',4),inClip('m3a8k',g('data-spin="45,400,500"',cells(C.amber))),
 arc(400,500,164,60,186,C.amber,12),
 roll(400,240,92,'m3a8s',-72),R(120,334,560,9,PAPER,'',C.dark,1),
 `<line x1="402" y1="346" x2="680" y2="346" stroke="${C.amber}" stroke-width="7" stroke-dasharray="14 9" data-dash="118" data-b="3" data-fx="fade"/>`,
 D('M100,452L236,476L236,492L96,476Z',C.ink),
 L(130,466,130,560,'Doctor\nblade','2',{side:'b'}),T(400,712,'Ink trough',{color:'#0F172A',weight:800}),L(545,540,650,560,'Engraved copper\ncylinder','1'),L(470,210,560,150,'Impression roller','3'),
 g('data-b="3"',arrow(560,300,680,300,{color:C.ink})),
 g('data-b="2"',R(730,190,370,300,'#0B1222','',C.line,3,18),T(915,232,'Surface close-up',{color:C.mute,size:26}),
  D('M750,330H790V410H840V330H880V370H930V330H970V350H1020V330H1080V450H750Z',u('m3a8h')),R(792,332,46,76,C.amber,'',C.amber,0),R(882,332,46,36,C.amber,'',C.amber,0),R(972,332,46,16,C.amber,'',C.amber,0),
  g('data-out="2+3"',R(1040,316,38,12,C.amber,'',C.amber,0)),
  g('data-move="2+1:270,0,2"',D('M756,262L782,262L772,328L760,328Z',C.ink)),T(815,480,'dark',{size:25}),T(905,480,'mid',{size:25}),T(995,480,'pale',{size:25})));
const stencil=[[230,120],[430,110],[620,130],[830,110]];
const screen=svg(1130,806,hatch('m3a9h',C.wood),hatch('m3a9s',C.steel),
 g('data-move="3:0,-95,1"',R(170,360,60,80,u('m3a9h')),R(940,360,60,80,u('m3a9h')),`<line x1="230" y1="430" x2="940" y2="430" stroke="${C.ink}" stroke-width="7" stroke-dasharray="9 7"/>`,
  stencil.map(s=>R(s[0],434,s[1],20,C.green,'',C.dark,2)),
  g('data-b="2" data-fx="fade" data-move="2+1:560,0,2.4"',D('M262,426C262,392 292,380 326,396L342,426Z',C.amber),D('M246,424L336,312L358,330L268,426Z',C.violet),R(318,262,70,70,u('m3a9h'),'',C.dark,3,8)),
  ),
 g('data-b="1" data-out="2"',[0,1,2,3,4,5,6].map(i=>arrow(290+i*98,190,290+i*98,340,{color:C.violet,w:5})),T(585,165,'UV light hardens the emulsion where it hits',{color:C.violet,size:28}),stencil.slice(0,3).map((s,i)=>R(s[0]+s[1],350,stencil[i+1][0]-s[0]-s[1],14,'#020617','',C.ink,2))),
 D('M150,470H1020V520H150Z',u('m3a9s')),[[350,1.8],[540,2.3],[750,2.8]].map((p,i)=>R(p[0]+3,460,[80,80,80][i]-6,12,C.amber,`data-b="2+${p[1]}" data-fx="fade"`,C.amber,0)),
 L(290,446,300,610,'Photo-emulsion\nstencil','1',{side:'b',line:C.green,out:'3'}),L(585,432,590,610,'Polyester mesh','1',{side:'b',out:'3'}),L(970,420,960,610,'Frame','1',{side:'b',out:'3'}),
 g('data-b="2+0.6" data-out="3"',T(585,230,'Squeegee at 45°, firm pressure',{color:C.amber,size:30})),
 g('data-b="3"',T(585,600,'Ink left only where the mesh was open',{color:C.amber,size:30}),[430,585,740].map(x=>D(`M${x},690c-18,-14 18,-28 0,-44`,'none','',HOT,6)),T(585,740,'Dry or UV cure, then a new screen per colour',{size:28})));

// ---------- casting ----------
const boxW=(y)=>R(215,y,30,220,C.steel)+R(885,y,30,220,C.steel);
const PH='M430,440H700L670,540H460Z',PT='M430,440H700L670,340H460Z',SPR='M308,220H352L342,440H318Z',RIS='M778,220H822L812,440H788Z',GATES='M318,440H430V466H318ZM700,440H812V466H700Z';
const sand1=svg(1130,806,sand('m3a10s'),hatch('m3a10w',C.wood),
 g('data-b="1" data-fx="fade" data-out="2"',R(170,662,790,28,C.wood),T(565,735,'Moulding board')),
 g('data-move="2:0,-140,.6;2+0.9:0,0,.6"',g('data-rot="2:180,565,550,1.4"',boxW(440),D('M245,660H885V659H245Z',u('m3a10s'),'data-morph="1+6:M245,660H885V440H245Z"',C.dark,1),D('M430,660H700L670,560H460Z',VOID),D('M430,660H700L670,560H460Z',u('m3a10w'),'data-out="4+1.4"'))),
 D(GATES,VOID,'data-b="4+3.8" data-fx="fade"',C.dark,1),
 g('data-b="3" data-fx="fade"',g('data-move="4:0,-150,.9;4+6:0,0,.9"',boxW(220),D('M245,440H885V439H245Z',u('m3a10s'),'data-morph="3+5:M245,440H885V220H245Z"',C.dark,1),D(SPR+RIS+PT,VOID,'',C.dark,1),D(PT,u('m3a10w'),'data-out="4+1.4"'),
  g('data-move="4+0.7:0,-60,.6"',g('data-out="4+1.3"',D('M306,190H354L342,440H318Z',C.cyan),D('M776,190H824L812,440H788Z',C.cyan))))),
 L(230,560,150,600,'Drag','2+1.6',{side:'b'}),L(230,300,150,300,'Cope','3',{out:'4'}),L(230,300,150,300,'Cope','4+7'),L(330,196,330,120,'Sprue pin','3',{side:'t',out:'4'}),L(800,196,800,120,'Riser pin','3',{side:'t',out:'4'}),
 L(565,600,565,720,'Half pattern, dusted with parting powder','1+0.6',{side:'b',out:'2',size:1}).replace(/.*/s,''),
 g('data-b="1" data-out="2"',T(565,380,'Pattern half face down, sand rammed over it',{size:30,color:C.amber})),
 g('data-b="2+1.5" data-out="3"',T(565,380,'Turn it over: flat face now on top',{size:30,color:C.amber})),
 g('data-b="4+6.8"',L(565,490,565,715,'Cavity, with gates cut to the sprue and riser','4+6.8',{side:'b',line:C.green,size:28})));
const sand2=svg(1130,806,sand('m3a11s'),clip('m3a11c',`<path d="${SPR+RIS+PT+PH+GATES}"/>`),
 g('data-out="3"',R(245,220,640,440,u('m3a11s')),boxW(220),boxW(440),`<line x1="215" y1="440" x2="915" y2="440" stroke="${C.ink}" stroke-width="3" stroke-dasharray="10 8"/>`,D(SPR+RIS+PT+PH+GATES,VOID,'',VOID,2)),
 inClip('m3a11c',R(290,560,560,420,MELT,'data-move="1+0.8:0,-340,3.6" data-fill="3:#94A3B8"',MELT,0)),
 g('data-out="2+1"',R(317,107,14,345,MELT,'data-b="1+0.7" data-fx="fade"',MELT,0)),
 g('data-out="3"',g('data-rot="1:24,310,130,.8;2+1.2:0,310,130,.8"',D('M170,104H310L294,196H186Z',"#B45309"),D('M178,124L302,124L292,188L188,188Z',MELT,'data-morph="1:M182,163L305,108L292,188L188,188Z;2+1:M186,176L296,176L292,188L188,188Z"'),D('M170,140H90','none','',C.steel,12))),
 T(350,75,'Crucible: aluminium at about 700 °C',{anchor:'start',attr:'data-b="1" data-out="2"'}),
 g('data-b="2" data-out="3"',arrow(800,200,800,120,{color:C.ink}),T(800,105,'Metal appears in the riser',{size:28}),T(565,720,'Riser vents air and feeds metal as it shrinks',{size:29,color:C.amber})),
 g('data-b="3+0.5"',D('M424,425V480M706,425V480','none','stroke-dasharray="10 9"',C.red,7),T(565,150,'Knock out, then fettle',{size:32,color:C.amber}),T(330,195,'Sprue',{size:27}),T(800,195,'Riser',{size:27}),T(565,610,'Cut along the red lines, file off flash',{size:29,color:C.red})));
// investment: tree drawn cup down, later turned over
const TREE='M370,700H490L450,630H410ZM411,630V190H449V630ZM340,226H520V254H340ZM340,366H520V394H340ZM340,506H520V534H340Z',LOBES=[240,380,520].flatMap(y=>[[290,y],[570,y]]);
const tree=(f,st,sw,a='')=>g(a,D(TREE,f,'',st,sw),LOBES.map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="74" ry="40" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`));
const treeClip=`<path d="${TREE}"/>`+LOBES.map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="74" ry="40"/>`).join('');
const shell=(id,side)=>g(`data-move="5:${side*190},0,1"`,g('data-out="5+0.7"',inClip(id,[24,40,58].map((w,i)=>g(`data-b="2+${i*1.1}" data-fx="fade"`,tree(u('m3a12h'),u('m3a12h'),w))))));
const invest=svg(1130,806,hatch('m3a12h','#D6BC94'),clip('m3a12l','<rect x="0" y="0" width="430" height="700"/>'),clip('m3a12r','<rect x="430" y="0" width="500" height="700"/>'),clip('m3a12c',treeClip),
 g('data-rot="4:180,430,420,1"',shell('m3a12l',-1),shell('m3a12r',1),
  g('data-b="3" data-fx="fade" data-out="5"',tree(VOID,VOID,1)),
  g('data-out="3+2.6"',inClip('m3a12c',R(180,150,500,560,C.violet,'data-move="3+0.4:0,570,2.2"',C.violet,0))),
  g('data-b="4" data-fx="fade"',inClip('m3a12c',R(180,-420,500,560,MELT,'data-move="4+1:0,570,2.2" data-fill="5:#A9B8CC"',MELT,0)))),
 g('data-b="3+0.6" data-out="4"',[400,430,460].map((x,i)=>D(`M${x},716v${26+i%2*18}`,'none','',C.violet,12)),flame(150,640,1),flame(710,640,1),flame(100,420,.9),flame(760,420,.9)),
 g('data-b="4+0.9" data-out="4+3.3"',R(422,40,16,600,MELT,'',MELT,0)),
 g('data-b="1" data-out="2"',L(640,240,770,200,'Wax patterns\non a wax tree','1',{line:C.violet})),
 L(645,415,770,420,'Ceramic slurry and\nstucco, layer by layer','2',{out:'3'}),
 g('data-b="3" data-out="4"',T(820,560,'Wax melts out,\nshell hardens',{anchor:'start',color:C.violet,size:29})),
 g('data-b="4" data-out="5"',T(790,200,'Tree turned over,\nmetal poured in',{anchor:'start',color:C.amber,size:29})),
 g('data-b="5+0.8"',D('M352,300V340M508,300V340M352,440V480M508,440V480M352,580V620M508,580V620','none','stroke-dasharray="8 7"',C.red,7),T(790,330,'Shell broken away,\nparts cut from\nthe tree',{anchor:'start',size:29,color:C.green})));
const INK='#1E293B',fr=i=>50+i*430,sk=(d,w=5,c=INK)=>D(d,'none','',c,w),
 lab=(x,y,tx,ty,s,b,o={})=>L(x,y,tx,ty,s,b,{color:INK,line:'#B45309',size:25,...o});
const mini=(x,y)=>`M${x-14},${y+130}V${y-130}H${x+14}V${y+130}L${x+34},${y+172}H${x-34}ZM${x-14},${y-80}H${x-40}A46,28 0 1 1 ${x-40},${y-81}M${x-14},${y+30}H${x-40}A46,28 0 1 1 ${x-40},${y+29}M${x+14},${y-80}H${x+40}A46,28 0 1 0 ${x+40},${y-81}M${x+14},${y+30}H${x+40}A46,28 0 1 0 ${x+40},${y+29}`;
const outer=(x,y)=>`M${x-40},${y+172}L${x-32},${y+120}V${y+80}H${x-60}C${x-160},${y+80} ${x-160},${y-10} ${x-70},${y-16}V${y-32}C${x-160},${y-36} ${x-160},${y-130} ${x-40},${y-130}V${y-156}H${x+40}V${y-130}C${x+160},${y-130} ${x+160},${y-36} ${x+70},${y-32}V${y-16}C${x+160},${y-10} ${x+160},${y+80} ${x+60},${y+80}H${x+32}V${y+120}L${x+40},${y+172}`;
const flip=(x,y,s)=>`<g transform="rotate(180 ${x} ${y})">${s}</g>`;
const sketches=svg(1800,806,R(10,10,1780,786,'#F8FAFC','',C.line,3,14),
 [0,1,2,3].map(i=>g(`data-b="${i+1}"`,R(fr(i)-10,40,410,730,'none','','#CBD5E1',3,10),T(fr(i)+20,92,`${i+1}`,{color:'#B45309',size:40,weight:900,anchor:'start'}),T(fr(i)+215,90,['Wax pattern','Ceramic shell','Melt out wax','Pour, break out'][i],{color:INK,size:31,weight:800}))),
 g('data-b="1" data-fx="draw"',sk(mini(245,350))),lab(170,270,150,180,'wax copy','1+0.8',{side:'t'}),lab(258,470,290,600,'wax sprue','1+1.2',{side:'b'}),
 g('data-b="2" data-fx="draw"',sk(mini(675,350),4,'#94A3B8'),sk(outer(675,350),6)),lab(785,300,740,610,'slurry + stucco,\nmany layers','2+1',{side:'b'}),
 g('data-b="3" data-fx="draw"',sk(outer(1105,350),6),sk(mini(1105,350),4,'#94A3B8')),g('data-b="3+0.6" data-fx="draw"',sk('M1090,540v40M1105,545v55M1120,540v40',7,'#7C3AED')),g('data-b="3+0.8"',arrow(925,440,965,410,{color:'#DC2626'}),arrow(1285,440,1245,410,{color:'#DC2626'}),T(1105,650,'heat: wax runs out,\nshell hardens',{color:INK,size:25})),
 g('data-b="4" data-fx="draw"',flip(1535,350,sk(outer(1535,350),6)+sk(mini(1535,350),5,'#EA580C'))),g('data-b="4+0.8"',arrow(1535,120,1535,175,{color:'#EA580C'}),T(1652,150,'molten metal',{color:INK,size:25}),D('M1400,235l26,24l-16,14l30,22M1670,440l-26,-22l14,-16l-26,-20','none','',C.red,6)),g('data-b="4+1.4"',T(1535,620,'break off shell,\ncut parts from tree',{color:INK,size:25})));
const dieCast=svg(1130,806,hatch('m3a13f',C.steel),hatch('m3a13m',C.cyan),
 ...twoPart('m3a13',{x:700,fw:140,mw:150,spH:52,fill:'2',open:'3+2.2',melt:MELT,solid:'#CBD5E1',hf:'m3a13f',hm:'m3a13m'}),
 R(130,374,430,20,u('m3a13f')),R(130,446,430,20,u('m3a13f')),R(230,374,70,20,VOID,'',VOID,2),
 R(222,404,336,42,MELT,'data-b="1+4.7" data-fx="fade" data-scale="2:0.01,1,560,0,1.3" data-out="2+1.2"',MELT,0),
 g('data-move="2:330,0,1.3"',R(176,397,40,46,C.ink),R(-700,410,878,20,C.steel)),
 g('data-out="2"',g('data-rot="1+3.8:30,228,300,.7"',D('M108,230H238L224,310H124Z','#B45309'),D('M115,250L231,250L222,304L127,304Z',MELT,'data-morph="1+3.6:M126,294L234,234L222,304L127,304Z"')),R(266,247,14,173,MELT,'data-b="1+4.5" data-fx="fade"',MELT,0)),
 L(90,420,90,560,'Ram','1',{side:'b'}),L(420,456,400,560,'Shot sleeve','1',{side:'b'}),L(630,200,560,120,'Fixed steel die','1',{side:'t'}),L(790,200,860,120,'Moving steel die','1',{side:'t',out:'3+2.2'}),
 g('data-b="2" data-out="3"',T(565,730,'High pressure fills the thinnest walls',{size:31,color:C.amber})),
 g('data-b="3+3.6"',L(824,360,900,120,'Ejector pins','3+4.2',{side:'t'}),L(790,560,765,720,'Casting','3+4.2',{side:'b',line:C.green})),
 g('data-b="3" data-out="3+2.4"',T(330,280,'Water cooling:\nsolid in seconds',{color:C.cyan,size:28})));
const cupMould=(x,h)=>D(`M${x},380H${x+70}L${x+95},560H${x+305}L${x+330},380H${x+400}V640H${x}Z`,u(h));
const resin=svg(1130,806,hatch('m3a14v',C.violet),hatch('m3a14g',C.green),`<line x1="565" y1="40" x2="565" y2="770" stroke="${C.line}" stroke-width="3"/>`,
 clip('m3a14a','<path d="M148,380L173,560H383L408,380Z"/>'),clip('m3a14b','<path d="M718,380L743,560H953L978,380Z"/>'),
 T(280,70,'Resin',{size:34,color:C.amber}),T(850,70,'Plaster of Paris',{size:34,color:C.ink}),
 g('data-move="2+2.4:0,70,.9"',cupMould(78,'m3a14v')),
 inClip('m3a14a',g('data-out="2"',R(140,560,280,190,C.amber,'data-move="1+2.2:0,-160,1.8"',C.amber,0))),
 g('data-out="2"',R(312,158,12,392,C.amber,'data-b="1+1.9" data-fx="fade" data-out="1+4"',C.amber,0),g('data-rot="1+1.3:35,250,230,.7;1+4.2:0,250,230,.7"',D('M130,130H262L250,240H142Z',C.panel2,'',C.ink,4),D('M136,180L257,180L250,238L143,238Z',C.amber,'data-morph="1+1.1:M140,217L261,133L250,238L143,238Z;1+3.6:M142,228L251,228L250,238L143,238Z"'))),
 g('data-b="1+4.2" data-out="2"',[[220,500],[270,470],[330,510],[360,450]].map(p=>O(p[0],p[1],8,'none','data-move="1+4.8:0,-46,1.4"',C.ink,3))),
 g('data-b="2" data-fx="fade" data-move="2+2.4:0,-110,.9"',D('M155,402L177,560H379L401,402Z',C.amber,'',C.ink,4)),
 L(110,600,180,730,'Flexible silicone mould','1',{side:'b',line:C.violet}),T(345,140,'Resin plus\nhardener',{size:26,anchor:'start',attr:'data-b="1" data-out="2"'}),g('data-b="2+3.2"',T(280,220,'Mould flexes, part lifts out',{size:27,color:C.green})),
 cupMould(648,'m3a14g'),g('data-b="3"',g('data-rot="3+0.4:35,820,230,.7;3+3.2:0,820,230,.7"',D('M700,130H832L820,240H712Z',C.panel2,'',C.ink,4),D('M706,180L827,180L820,238L713,238Z',PAPER,'data-morph="3+0.2:M710,217L831,133L820,238L713,238Z;3+2.7:M712,228L821,228L820,238L713,238Z"')),R(882,158,12,392,PAPER,'data-b="3+0.9" data-fx="fade" data-out="3+3"',PAPER,0)),
 inClip('m3a14b',R(700,560,290,190,PAPER,'data-b="3" data-fx="fade" data-move="3+1.2:0,-160,1.8"',PAPER,0)),
 L(690,600,850,730,'Rubber, plastic or clay mould','1',{side:'b',line:C.green}),T(915,140,'Plaster\nplus water',{size:26,anchor:'start',attr:'data-b="3"'}));

// ---------- machining ----------
const flutes=(x,y,w,h,id,b)=>clip(id,`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`)+R(x,y,w,h,C.steel)+inClip(id,g(`data-move="${b}:0,-168,4"`,Array.from({length:Math.ceil((h+260)/42)},(_,i)=>D(`M${x-4},${y+i*42}L${x+w+4},${y-30+i*42}`,'none','',C.dark,9))));
const milling=svg(1130,806,hatch('m3a15s',C.steel),hatch('m3a15w',C.wood),hatch('m3a15c',C.cyan),
 [385,755].map(x=>`<line x1="${x}" y1="40" x2="${x}" y2="770" stroke="${C.line}" stroke-width="3"/>`),
 T(200,70,'Milling',{size:34,color:C.cyan}),R(70,450,260,160,u('m3a15s')),D('M70,450H330V500H70Z',VOID,'',VOID,2),D('M70,450H330V500H70Z',u('m3a15s'),'data-morph="1+1:M329,450H330V500H329Z"',C.dark,1),
 R(30,560,40,120,C.steel),R(330,560,40,120,C.steel),R(30,650,340,50,C.steel),
 g('data-move="1+1:262,0,1.4"',R(26,150,90,120,C.panel2,'',C.steel,4,8),flutes(46,270,50,230,'m3a15k','1')),
 g('data-b="1"',arrow(150,350,290,350,{color:C.ink}),T(230,335,'feed',{size:26}),T(200,745,'Metal held in a vice',{size:26})),
 g('data-b="1+0.6"',T(570,70,'Routing',{size:34,color:C.wood}),R(415,470,310,130,u('m3a15w')),D('M415,470H505C505,500 490,540 466,545H415Z',VOID,'',VOID,2),D('M415,470H505C505,500 490,540 466,545H415Z',u('m3a15w'),'data-out="2+1.6"'),
  '<g transform="translate(20 -80)">',g('data-move="2+0.8:10,80,1"',R(385,210,130,130,C.violet,'',C.dark,3,18),R(395,340,110,18,C.dark,'',C.steel,3),R(438,358,24,100,C.steel),D('M425,455H475V470C475,500 460,540 436,545H425Z',C.ink)),'</g>',T(570,650,'Moulded edge on\nwood, MDF, polymer',{size:26})),
 g('data-b="1+1.2"',T(945,70,'Drilling',{size:34,color:C.green}),R(800,470,290,150,u('m3a15c')),D('M922,470H968V471H922Z',VOID,'data-morph="3+1:M922,470H968V622H922Z"',VOID,1),
  g('data-move="3+1:0,190,1.4;3+3:0,0,1"',R(900,150,90,70,C.panel2,'',C.steel,4,8),flutes(924,220,42,200,'m3a15d','3'),D('M924,420H966L945,444Z',C.ink)),
  D('M770,430H850V470H770Z',C.steel),T(945,680,'Centre punch first,\nclamp, never hand hold',{size:26})));
const lathe=svg(1130,806,hatch('m3a16h',C.steel),clip('m3a16b','<path d="M272,157H418V187H762V253H418V283H272Z"/>'),
 R(40,90,150,300,C.panel2,'',C.steel,4,12),T(115,130,'Headstock',{size:24}),R(190,110,80,220,C.steel,'',C.dark,3,8),
 D('M270,155H420V185H764V255H420V285H270Z',C.steel),
 D('M420,153H762V185H420Z',u('m3a16h'),'data-morph="2:M420,153H421V185H420Z"',C.dark,1),D('M420,255H762V287H420Z',u('m3a16h'),'data-morph="2:M420,255H421V287H420Z"',C.dark,1),
 g('data-b="1"',inClip('m3a16b',g('data-move="1:0,120,6"',Array.from({length:8},(_,i)=>D(`M270,${-60+i*46}H765`,'none','',shade(C.steel,1.35),5)))),D('M590,132A34,88 0 0 1 598,306','none','',C.amber,6),D('M588,308L612,293L611,318Z',C.amber,'',C.amber,2)),
 [126,204,282].map(y=>R(250,y,50,32,C.ink)),D('M764,220L800,190H980V250H800Z',C.panel2,'',C.steel,4),R(900,150,170,240,C.panel2,'',C.steel,4,12),T(985,300,'Tailstock',{size:26}),
 g('data-move="2:-342,0,1.4"',D('M764,256L806,300V360H764Z',C.amber),R(740,350,110,60,C.steel)),
 L(240,320,240,420,'Three-jaw chuck','1',{side:'b'}),L(442,335,560,436,'Single-point cutting tool','2+1.4',{side:'r'}),
 g('data-b="1+1"',T(70,530,'One bar, many operations',{anchor:'start',size:28,color:C.amber}),`<line x1="60" y1="665" x2="1080" y2="665" stroke="${C.mute}" stroke-width="2" stroke-dasharray="22 8 5 8"/>`,
  D('M110,595H330V735H110Z',C.steel),Array.from({length:14},(_,i)=>D(`M${114+i*15.5},597l14,136M${128+i*15.5},597l-14,136`,'none','',C.dark,2)),D('M330,615H352V715H330Z',C.steel),D('M352,595H560V735H352Z',C.steel),D('M560,595L760,630V700L560,735Z',C.steel),D('M760,630H1000V700H760Z',u('m3a16h')),D('M850,650H1000V680H850Z',VOID)),
 g('data-b="3"',T(220,775,'knurl'),T(456,775,'parallel'),T(660,775,'taper'),T(925,775,'bore, then face'),L(341,625,400,562,'parting groove','3+0.9',{size:25})));
const pressing=svg(1130,806,hatch('m3a18s',C.steel),hatch('m3a18c',C.cyan),
 g('data-rot="1:-360,140,130,5"',O(140,130,90,C.steel),[70,52,34].map(r=>O(140,130,r,'none','stroke-dasharray="60 8"',C.dark,4))),
 D('M140,220H1060','none','',C.ink,10),[330,400,470,540].map((x,i)=>g(`data-rot="1:${i%2?360:-360},${x},${i%2?250:190},4"`,O(x,i%2?250:190,24,u('m3a18s'),'',C.ink,3))),
 g('data-b="1"',T(300,70,'Steel coil',{size:28}),T(640,170,'Straightening rollers',{size:28,anchor:'start'}),arrow(850,265,1040,265,{color:C.ink})),
 g('data-b="1+0.5"',T(280,350,'Stamping (blanking)',{size:31,color:C.amber}),R(50,590,160,120,u('m3a18s')),R(350,590,160,120,u('m3a18s')),
  R(50,574,160,14,C.ink),R(350,574,160,14,C.ink),g('data-move="2+1.35:0,130,.7"',R(212,574,136,14,C.cyan)),g('data-move="2+1:0,146,.5;2+1.9:0,0,.6"',R(212,400,136,46,C.steel),R(214,446,132,0.1,C.steel)),
  L(120,650,120,745,'Die','2',{side:'b'}),L(280,420,440,430,'Punch','2+2.6'),L(280,712,400,745,'Blank','2+2.1',{side:'r',line:C.cyan})),
 g('data-b="1+0.8"',T(845,350,'Pressing',{size:31,color:C.cyan}),D('M620,590H700C730,590 730,680 770,680H920C960,680 960,590 990,590H1070V745H620Z',u('m3a18c')),
  D('M640,582H700C735,582 740,582 775,582H915C950,582 955,582 990,582H1050','none','data-morph="3+1:M640,582H700C738,582 738,672 776,672H914C952,672 952,582 990,582H1050"',C.ink,13),
  g('data-move="3+1:0,98,1.4;3+3.4:0,0,.8"',D('M640,390H1050V474H980C945,474 945,566 908,566H782C745,566 745,474 710,474H640Z',u('m3a18s'))),T(845,790,'Bent to shape, not cut',{size:27})));

// ---------- moulding ----------
const screw=(x0,x1,b,s1=5,s2=8,col=C.steel)=>clip(`m3asc${x1}`,`<rect x="${x0-30}" y="380" width="${x1-x0+30}" height="80"/>`)+R(x0,408,x1-x0,24,col)+inClip(`m3asc${x1}`,g(`data-move="${b}:180,0,${s1};2:360,0,${s2}"`,Array.from({length:Math.ceil((x1-x0+420)/45)},(_,i)=>D(`M${x0-390+i*45},386L${x0-366+i*45},454L${x0-356+i*45},454L${x0-380+i*45},386Z`,col,'',C.dark,2))))+D(`M${x1},408L${x1+34},420L${x1},432Z`,col);
const hopper=(x,b)=>D(`M${x-70},210H${x+70}L${x+26},360H${x-26}Z`,C.panel2,'',C.steel,5)+clip(`hp${b.replace(/\W/g,'')}`,`<path d="M${x-66},212H${x+66}L${x+24},384H${x-24}Z"/>`)+inClip(`hp${b.replace(/\W/g,'')}`,g(`data-move="1:0,70,5"`,Array.from({length:40},(_,i)=>O(x-60+(i%7)*20,150+Math.floor(i/7)*24+(i%2)*8,8,C.cyan,'',C.dark,1))));
const barrel=(k,x0,x1,hop)=>R(x0,362,hop-26-x0,24,u(k))+R(hop+26,362,x1-hop-26,24,u(k))+R(x0,454,x1-x0,24,u(k));
const heaters=(xs,b)=>g(`data-b="${b}"`,xs.map(x=>R(x,338,66,22,HOT)+R(x,480,66,22,HOT)));
const inject=svg(1130,806,hatch('m3a19f',C.steel),hatch('m3a19m',C.violet),`<defs><linearGradient id="m3a19g" x1="0" x2="1"><stop offset=".25" stop-color="${C.cyan}" stop-opacity=".15"/><stop offset=".65" stop-color="${MELT}"/></linearGradient></defs>`,
 ...twoPart('m3a19',{x:760,fw:110,mw:150,spH:22,fill:'3+6.2',open:'4+4.8',melt:MELT,solid:C.green,hf:'m3a19f',hm:'m3a19m'}),
 clip('m3a19s','<rect x="60" y="386" width="530" height="68"/>'),R(60,386,530,68,VOID,'',VOID,0),R(60,386,530,68,'url(#m3a19g)','data-b="2" data-fx="fade"',VOID,0),
 inClip('m3a19s',g('data-move="2+6:-110,0,3.4;3+6:0,0,1.4"',screw(40,548,'1'))),
 barrel('m3a19f',60,590,160),D('M590,362L650,408V432L590,478V446L622,428V412L590,394Z',u('m3a19f')),D('M590,396L648,412V428L590,444Z',MELT,'data-b="3+6" data-fx="fade"',MELT,0),R(40,362,20,116,C.steel),hopper(160,'19'),heaters([260,360,460],'2'),
 L(160,240,60,140,'Granules\nin hopper','1',{side:'t'}).replace(/x="60"/g,'x="110"'),L(300,420,270,590,'Rotating Archimedean screw','1',{side:'b'}),L(393,346,400,270,'Heaters','2',{side:'t',line:HOT}),
 L(700,210,640,130,'Fixed half','3',{side:'t'}),L(840,210,900,130,'Moving half','3',{side:'t',out:'4+4.8'}),
 g('data-b="3+6" data-out="4"',arrow(90,720,320,720),T(340,730,'Screw rams the melt in under high pressure',{anchor:'start',size:28,color:C.amber})),
 g('data-b="4" data-out="4+4.8"',L(835,608,800,740,'Water channels cool the mould','4',{side:'b',line:C.cyan})),
 g('data-b="4+6"',L(884,360,960,130,'Ejector pins','4+6.7',{side:'t'}),L(850,560,825,730,'Moulding','4+6.7',{side:'b',line:C.green})));
const bot=(n,w,y=0)=>{const c=440,e=Math.min(25,w*.5);return `M${c-n},170L${c-n},300C${c-n},340 ${c-w},340 ${c-w},400L${c-w},640C${c-w},655 ${c-w+e*.4},664 ${c-w+e},664L${c+w-e},664C${c+w-e*.4},664 ${c+w},655 ${c+w},640L${c+w},400C${c+w},340 ${c+n},340 ${c+n},300L${c+n},170`};
const HB=(s)=>{const c=440,w=138,n=42,e=c+s*250;return `M${c},220H${e}V720H${c}V676L${c+s*(w-28)},676C${c+s*(w-10)},676 ${c+s*w},660 ${c+s*w},640V400C${c+s*w},334 ${c+s*n},336 ${c+s*n},296V220H${c}Z`.replace(`M${c},220H${e}V720H${c}V676`,`M${c+s*n},220H${e}V720H${c}V676`).replace(`V220H${c}Z`,'Z')};
const blow=svg(1130,806,hatch('m3a20h',C.steel),
 R(330,60,220,90,C.panel2,'',C.steel,4,10),T(440,115,'Extruder',{size:28}),R(395,150,90,20,C.steel),
 clip('m3a20c','<rect x="60" y="168" width="760" height="620"/>'),
 g('data-move="4+0.5:0,0,1"',inClip('m3a20c',g('',D(bot(30,30),'#7C2D12','data-morph="3+0.6:'+bot(30,128)+'" data-fill="4:#14532D"',MELT,13)),D(bot(30,128),'none','data-b="4+0.2" data-fx="fade"',C.green,13),
  g('data-out="2+0.7"',R(410,630,60,110,'#7C2D12','','#7C2D12',0),D('M410,630V740M470,630V740','none','stroke-linecap="butt"',MELT,13)),g('data-out="1+2.4"',R(380,170,120,600,'#0d1629','data-move="1:0,600,2.2"','#0d1629',0)))),
 [-1,1].map(s=>g(`data-move="2:${-s*100},0,1;4+0.6:${s*30},0,1"`,`<g transform="translate(${s*100} 0)">${D(HB(s),u('m3a20h'))}${[330,450,570].map(y=>O(440+s*205,y,12,VOID,'',C.cyan,5)).join('')}</g>`)),
 L(470,560,640,765,'Parison: hot tube','1+1.6',{side:'r',line:MELT,out:'2'}),L(684,440,850,440,'Split mould','1',{out:'4'}),
 g('data-b="2+0.8" data-out="4"',arrow(365,700,424,700,{color:C.red}),arrow(515,700,456,700,{color:C.red}),T(440,765,'Base pinched shut',{size:27,color:C.red})),
 g('data-b="3"',R(431,150,18,130,C.cyan,'data-out="4"'),[[440,320,440,560],[425,470,345,470],[455,470,535,470]].map(a=>g('data-out="4"',arrow(...a,{color:C.cyan,w:7}))),L(442,200,850,230,'Compressed air','3',{line:C.cyan,out:'4'})),
 g('data-b="2+0.8" data-out="4+1.4"',g('data-move="4+1:0,30,.5"',D('M440,672V722','none','',MELT,9),D('M426,722H454L450,738H430Z',MELT,'',MELT,2))),D('M392,214H488','none','data-b="4+1" data-fx="fade" stroke-dasharray="10 8"',C.red,6),
 L(775,570,860,640,'Water channels','4+1.8',{line:C.cyan,side:'r'}),g('data-b="4+1.9"',T(440,765,'Mould opens, flash trimmed',{size:27,color:C.green})));
const pl=(a)=>'M'+a.map(p=>p.join()).join('L');
const shp=(x,ys)=>pl(x.map((v,i)=>[v,ys[i]])),X0=[170,205,300,385,420,480,524,545,585,606,650,710,745,830,925,960],X3=[170,206,372,387,424,480,524,540,590,606,650,706,743,758,924,960];
const vac=svg(1130,806,hatch('m3a21h',C.steel),hatch('m3a21w',C.wood),
 D('M150,330H180V730H950V330H980V760H150Z',u('m3a21h')),
 clip('m3a21i','<rect x="180" y="400" width="770" height="330"/>'),inClip('m3a21i',g('data-move="2:0,-130,1.4;4+1.5:0,0,1.2"',R(520,676,18,190,C.steel),R(592,676,18,190,C.steel))),
 g('data-move="2:0,-130,1.4;4+1.5:0,0,1.2"',R(190,650,750,26,C.steel),D('M390,650L430,500H530L545,540H585L600,500H700L740,650Z',u('m3a21w')),[480,565,650].map(x=>D(`M${x},${x==565?540:500}V674`,'none','',VOID,7)),[270,340,790,860].map(x=>D(`M${x},652V674`,'none','',VOID,7))),
 D(shp(X0,X0.map(()=>326)),'none','data-morph="1+1.4:'+shp(X0,[326,330,342,350,354,359,363,364,364,363,359,354,350,342,330,326])+';2:'+shp(X0,[326,333,350,360,363,363,363,363,363,363,363,363,360,350,333,326])+';3:'+shp(X3,[326,505,512,500,362,362,362,402,402,362,362,362,500,512,505,326])+'"',C.violet,13),
 R(130,286,70,30,C.steel),R(930,286,70,30,C.steel),
 g('data-b="1" data-fx="fade" data-move="1+0.4:0,0,1;2:0,-300,1" data-out="2+0.6"',R(230,130,670,46,C.panel2,'',C.steel,4,8),[0,1,2,3,4,5,6,7].map(i=>O(275+i*83,188,15,HOT)),[0,1,2,3].map(i=>D(`M${320+i*165},220c-16,14 16,28 0,44`,'none','',HOT,6)),T(565,110,'Heater',{size:28})),
 L(165,296,130,220,'Clamp','1',{side:'t'}),L(880,330,1010,220,'Thermoplastic\nsheet','1',{side:'t',line:C.violet,out:'3'}),
 L(700,600,820,440,'Mould\non platen','1',{side:'t',out:'2',size:26}),
 g('data-b="3" data-out="4"',[280,430,700,850].map(x=>arrow(x,565,x,655,{color:C.cyan})),T(565,794,'Vacuum pump sucks the air out',{size:28,color:C.cyan})),
 g('data-b="3+1"',L(424,362,330,200,'Thins at\ncorners','3+1',{side:'t',line:C.red,color:C.red}),L(480,430,620,200,'Vent holes','3+1',{side:'t',out:'4+1.3'})),
 g('data-b="4+2.6"',[245,885].map(x=>D(`M${x},470V545`,'none','stroke-dasharray="10 8"',C.red,6)+T(x,455,'Trim',{color:C.red,size:26})),T(565,794,'Mould drops away, waste trimmed off',{size:28,color:C.green})),
 );
const extr=svg(1130,806,hatch('m3a22h',C.steel),hatch('m3a22g',C.green),`<defs><linearGradient id="m3a22m" x1="0" x2="1"><stop offset=".2" stop-color="${C.cyan}" stop-opacity=".15"/><stop offset=".6" stop-color="${MELT}"/></linearGradient></defs>`,clip('m3a22s','<rect x="50" y="386" width="410" height="68"/>'),clip('m3a22p','<rect x="560" y="380" width="560" height="80"/>'),
 R(50,386,410,68,'url(#m3a22m)','',VOID,0),inClip('m3a22s',screw(30,420,'1',3.2,6)),barrel('m3a22h',50,460,140),R(30,362,20,116,C.steel),hopper(140,'22'),heaters([210,290,370],'1'),
 D('M460,340H560V404H510L460,386Z',u('m3a22h')),D('M460,500H560V436H510L460,454Z',u('m3a22h')),D('M460,388L510,406H560V434H510L460,452Z',MELT,'',MELT,0),
 D('M600,384V520H850V384','none','',C.steel,10),R(605,452,240,64,'#0E4A6B','data-b="3" data-fx="fade"',C.dark,0),
 inClip('m3a22p',R(0,406,560,28,C.green,'data-move="2+2.6:480,0,2.6;3+1:560,0,2"')),
 g('data-b="3"',R(605,398,240,56,C.cyan,'fill-opacity=".35"',C.cyan,0),[380,460].map((y,i)=>g(`data-rot="3:${i?360:-360},920,${y},4"`,O(920,y,25,u('m3a22h'),'',C.ink,4)))),
 g('data-b="3+2.6" data-fx="fade" data-move="3+2.8:0,90,.5;3+3.5:0,0,.5"',D('M1008,290H1030V356L1019,372L1008,356Z',C.red)),
 R(1016,404,7,32,'#0d1629','data-b="3+3.3" data-fx="fade"',VOID,0),
 L(500,360,470,260,'Shaped steel die','2',{side:'t'}),L(760,500,770,560,'Water bath','3',{side:'b',line:C.cyan}),L(935,362,880,250,'Haul-off rollers','3',{side:'t'}),L(1019,300,1030,170,'Cutter','3+2.6',{side:'t',line:C.red}),
 g('data-b="2+4"',R(330,590,330,190,VOID,'',C.line,3,14),`<path fill-rule="evenodd" d="M360,620H560V660H600V750H360ZM376,636V734H452V636ZM468,636V734H584V676H544V636Z" fill="${u('m3a22g')}" stroke="${C.ink}" stroke-width="3"/>`,T(690,680,'Same cross-section all the way\nalong: a window frame profile',{anchor:'start',size:27,color:C.green})),L(250,420,180,590,'Rotating screw','1',{side:'b'}));
const TANK='M300,300Q300,240 360,240H620Q680,240 680,300V500Q680,560 620,560H360Q300,560 300,500Z';
const coat=c=>`<g transform="translate(490 400) scale(.79 .75) translate(-490 -400)">${D(TANK,'none','',c,30)}</g>`;
const half=(id,dy)=>g(`data-move="4:0,${dy},1"`,inClip(id,`<path d="${TANK}" fill="none" stroke="${u('m3a23h')}" stroke-width="56"/>`,`<path d="${TANK}" fill="none" stroke="${C.ink}" stroke-width="3" transform="translate(490 400) scale(1.13 1.15) translate(-490 -400)"/>`));
const roto=svg(1130,806,hatch('m3a23h',C.steel),hatch('m3a23o','#B45309'),clip('m3a23t','<rect x="200" y="100" width="580" height="300"/>'),clip('m3a23u','<rect x="200" y="400" width="580" height="320"/>'),clip('m3a23i',`<path d="${TANK}"/>`),
 g('data-b="2" data-fx="fade" data-out="3"',D('M130,50H850V750H130ZM165,85V715H815V85Z',u('m3a23o'),'fill-rule="evenodd"'),[230,400,580,750].map(x=>flame(x,712,.62)),T(490,125,'Oven',{size:30,color:C.amber})),
 g('data-scale="2+0.3:-1,1,490,400,2.6;3+0.2:1,1,490,400,2.2"',g('data-rot="2:360,490,400,3.6;3:720,490,400,3"',
  g('data-b="2+1" data-fx="fade" data-out="3+1"',coat(MELT)),g('data-b="3+0.4" data-fx="fade"',coat(C.green)),R(238,384,34,32,C.ink,'data-out="4"'),R(708,384,34,32,C.ink,'data-out="4"'),half('m3a23t',-120),half('m3a23u',100))),
 g('data-out="2+2.4"',g('data-b="1" data-fx="fade"',Array.from({length:46},(_,i)=>O(385+(i%16)*14+(i%3)*3,530-Math.floor(i/16)*13,6,C.cyan,`data-b="1+${(.5+(i%9)*.12).toFixed(2)}" data-fx="fade"`,C.dark,1)))),
 L(610,535,870,640,'Weighed charge\nof polymer powder','1',{line:C.cyan,out:'2'}),L(684,330,870,300,'Hollow aluminium\nmould','1',{out:'2'}),
 g('data-b="2" data-out="4"',turn(490,400,238,1,C.amber),D('M900,170V640','none','stroke-dasharray="20 8 5 8"',C.mute,3),D('M860,230A40,14 0 1 0 940,230','none','',C.amber,6),D('M930,216l12,14l-20,6Z',C.amber,'',C.amber,4),T(925,420,'Turns about\ntwo axes',{anchor:'start',size:28,color:C.amber})),
 g('data-b="3" data-out="4"',[200,780].map((x,i)=>[250,400,550].map(y=>D(`M${x-(i?-40:40)},${y}L${x+(i?-10:10)},${y-26}M${x-(i?-40:40)},${y}H${x+(i?-10:10)}M${x-(i?-40:40)},${y}L${x+(i?-10:10)},${y+26}`,'none','stroke-dasharray="9 8"',C.cyan,5))),T(490,770,'Cooling station: air or water spray',{size:29,color:C.cyan})),
 g('data-b="4+0.8"',L(640,400,860,400,'Seamless\nhollow tank','4+0.8',{line:C.green})));

// ---------- lamination, marking out ----------
const Vn=(y,c)=>`M180,${y}Q555,${y-c} 930,${y}`;
const lam=svg(1130,806,hatch('m3a24a','#D6A15F'),hatch('m3a24b','#A16B35'),
 D('M180,620Q555,360 930,620V730H180Z',u('m3a24a')),D('M180,616Q555,356 930,616','none','',C.cyan,6),
 g('data-move="2:0,200,1.4;3+4.4:0,0,1"',D('M180,330Q555,70 930,330V100H180Z',u('m3a24b')),D('M180,336Q555,76 930,336','none','',C.cyan,6)),
 [0,1,2,3,4].map(i=>g(`data-b="1+${(4.6+i*.3).toFixed(1)}" data-fx="fade"`,D(`M180,${476-i*16}Q555,${476-i*16} 930,${476-i*16}`,'none',`data-morph="2:M180,${608-i*16}Q555,${348-i*16} 930,${608-i*16}"`,i%2?'#F0C58B':C.wood,14))),
 L(230,690,300,770,'Former in MDF','1',{side:'r'}),L(900,604,1034,650,'Release film','1',{side:'b',line:C.cyan}),
 L(900,430,1000,380,'Veneers\nplus glue','1+5.8',{side:'t',out:'2'}),
 g('data-b="2+1.3" data-fx="fade" data-out="3"',[[555,1],[350,2],[760,2],[215,3],[895,3]].map(p=>g(`data-b="2+${(1.1+p[1]*.5).toFixed(1)}" data-fx="fade"`,arrow(p[0],195,p[0],290,{w:9}),O(p[0],165,25,C.amber),T(p[0],175,''+p[1],{color:'#0F172A',weight:900}))),T(555,110,'Clamp from the centre outwards',{size:30,color:C.amber})),
 g('data-b="3+5.2"',T(555,375,'Cured curve stays put once trimmed',{size:30,color:C.green})));
const lam2=svg(1130,806,hatch('m3a25w',C.wood),clip('m3a25c','<path d="M90,330Q500,-10 910,330V390Q500,60 90,390Z"/>'),
 T(500,70,'Cut from solid',{size:34,color:C.red}),D('M90,330Q500,-10 910,330V390Q500,60 90,390Z',C.wood),inClip('m3a25c',Array.from({length:22},(_,i)=>D(`M60,${130+i*14}H940`,'none','',shade(C.wood,.55),4))),
 g('data-b="1"',arrow(190,150,190,225,{color:C.red}),D('M172,262L200,274L188,292L216,310','none','data-b="1+4.8" data-fx="fade"',C.red,8),L(216,312,300,372,'Short grain here: it snaps','1+5',{side:'r',line:C.red,color:C.red,size:29})),
 g('data-b="2"',T(500,460,'Laminated',{size:34,color:C.green}),[0,1,2,3,4].map(i=>D(`M90,${730-i*15}Q500,${390-i*15} 910,${730-i*15}`,'none',`data-b="2+${(i*.25).toFixed(2)}" data-fx="fade"`,i%2?'#F0C58B':C.wood,13)),[0,1,2,3,4].map(i=>D(`M95,${730-i*15}Q500,${390-i*15} 905,${730-i*15}`,'none','data-b="2+1.2" data-fx="fade"',shade(C.wood,.55),2.5)),T(500,740,'Grain follows the curve all the way round',{size:29,color:C.green})));
const marking=svg(1130,806,
 T(290,56,'Wood',{size:34,color:C.amber}),T(840,56,'Metal',{size:34,color:C.cyan}),T(290,496,'Polymers',{size:34,color:C.violet}),T(840,496,'Paper and board',{size:34,color:C.green}),
 D('M60,150H520V360H60Z',C.wood),[180,215,250,285,320].map(y=>D(`M60,${y}q110,-14 230,0t230,0`,'none','',shade(C.wood,.75),3)),
 g('data-b="1"',D('M60,360H520','none','',C.green,10),T(290,430,'Datum edge',{size:27,color:C.green})),
 g('data-b="2"',D('M352,120H386V360H352Z',C.steel),R(300,354,170,34,'#5B3A1E','',C.dark,3,6)),D('M349,352V152','none','data-b="2+0.7" data-fx="draw"',C.dark,6),
 L(369,132,400,116,'Try square, knife line','2',{side:'t',size:26}),
 D('M62,250H252','none','data-b="2+7" data-fx="draw"',C.dark,5),g('data-b="2+6.4" data-fx="fade" data-move="2+7:155,0,1.2"',R(80,236,18,160,'#E0B27A'),R(58,362,62,40,'#8A5A34','',C.dark,3,6)),L(244,262,125,124,'Marking gauge','2+7.9',{side:'t',size:26}),
 R(620,150,440,210,C.steel,'data-fill="3:#1D4ED8"'),
 L(1000,190,980,116,'Engineer’s blue','3',{side:'t',size:26}),D('M622,250H1058','none','data-b="3+1.2" data-fx="draw"',C.ink,4),D('M760,152V358','none','data-b="3+1.8" data-fx="draw"',C.ink,4),
 g('data-b="3+4.4"',D('M752,150L768,150L768,206L760,244L752,206Z',C.panel2,'',C.ink,3),D('M744,104H776V150H744Z',C.panel2,'',C.ink,3),L(748,130,718,120,'Centre punch','3+4.4',{side:'l',size:25})),O(760,250,7,C.ink,'data-b="3+4.9" data-fx="pop"'),T(840,400,'Scribed lines',{size:26,attr:'data-b="3+1.8"'}),
 R(80,520,420,170,C.violet,'fill-opacity=".45"',C.ink,3,6),D('M80,520H500V690H80Z','none','stroke-dasharray="14 9"',C.ink,4),D('M130,650C180,540 290,540 330,600S430,660 460,560','none','data-b="4+0.4" data-fx="draw"',VOID,7),T(290,745,'Marker on the protective film',{size:26,attr:'data-b="4"'}),
 D('M640,560H760V520H920V560H1040V690H640Z',PAPER),D('M760,562V688M920,562V688M762,560H918','none','stroke-dasharray="14 9" data-b="4+3.8" data-fx="fade"','#475569',5),T(840,745,'Pencil net, folds scored',{size:26,attr:'data-b="4+3.8"'}));

// ---------- question figures ----------
const fTorsion=svg(1000,520,R(60,210,280,100,C.violet,'',C.dark,3,40),R(340,240,370,40,C.steel),D('M710,240H790L880,215V305L790,280H710Z','#3B66C4'),R(858,175,44,170,C.steel,'',C.dark,3,8),R(902,232,78,56,C.steel),D('M912,232l10,56M930,232l10,56M948,232l10,56M966,232l10,56','none','',C.dark,4),D('M150,170A130,60 0 0 1 290,170','none','',C.amber,9),D('M278,150L300,178L264,182Z',C.amber),T(200,410,'Twisting force',{color:C.amber,size:30}),L(800,250,760,140,'Blade tempered to blue','0',{side:'t',size:30}),T(850,410,'Screw head',{size:30}));
const fSink=svg(1000,520,hatch('m3a30h',C.steel),D('M120,170H270C300,170 290,380 330,380H670C710,380 700,170 730,170H880V186H748C716,186 726,398 676,398H324C274,398 284,186 252,186H120Z',u('m3a30h'),'',C.ink,3),T(500,280,'Stainless steel\nsink bowl',{size:32}),T(500,470,'100 000 per year',{size:32,color:C.amber}),`<line x1="500" y1="90" x2="500" y2="430" stroke="${C.mute}" stroke-width="3" stroke-dasharray="22 8 5 8" opacity="0"/>`);
const fTray=svg(1000,430,hatch('m3a31h',C.violet),D('M100,120H300L340,300H460L490,190H540L570,300H690L730,120H900V134H742L702,314H558L530,204H500L472,314H328L288,134H100Z',u('m3a31h'),'',C.ink,3),T(500,380,'Tray section: one-piece thin shell',{size:30}));
const fBracket=svg(1000,520,D('M140,120H860V400H140Z',C.steel),[[280,200],[500,200],[720,200],[280,320],[720,320]].map(p=>O(p[0],p[1],26,VOID,'',C.ink,3)),D('M140,120V400M140,400H860','none','',C.green,12),T(500,465,'Datum edges in green',{size:30,color:C.green}),T(500,80,'Batch of 40 brackets, five holes each',{size:30}));

export default {num:3,badge:'Topic 3 · Part 1',title:'Processes and techniques',chips:['Heat treatment','Alloying','Printing','Casting','Machining','Moulding','Lamination and marking out'],
intro:'Topic three, part one. Learn each process as stages in order, because that is where the marks are.',scenes:[
{type:'section',ref:'3.1',title:'Heat treatment and alloying',sub:'Change the grain, change the metal',say:"First, changing a metal without changing its shape."},
{type:'diagram',kicker:'3.1 Heat treatment',title:'Hardening: heat, then quench',svg:hardening,points:[
 {h:'Which steels?',t:'Medium and high carbon, above about **0.4%** carbon.',b:1},{h:'Heat and soak',t:'Just above the upper critical temperature.',b:2},{h:'Quench fast',t:'Rapid cooling locks in a hard structure.',b:3},{h:'Used on',t:'Chisels, punches, drills and files.',b:4}],
 say:["Hardening needs carbon, so only medium and high carbon steels respond.", "Heat to cherry red, and let it soak right through.", "Then plunge it in water or oil, moving it to clear steam pockets.", "Now it is very hard, but one knock could chip it."]},
{type:'diagram',kicker:'3.1 Heat treatment',title:'Tempering: read the oxide colours',svg:tempering,
 say:["So temper it. Clean it bright first, to see the colours.", "Reheat gently behind the edge. Oxide colours creep to the tip. Quench when the right one arrives.", "Pale straw for lathe tools, purple for cold chisels, blue for springs.", "The hotter you go, the more hardness you trade for toughness."]},
{type:'diagram',kicker:'3.1 Heat treatment',title:'Case hardening mild steel',svg:caseH,points:[
 {h:'The problem',t:'Mild steel has too little carbon to harden by quenching alone.',b:1},{h:'Add carbon',t:'Cherry red, dip in carbon powder, **repeat two or three times**.',b:2},{h:'In industry',t:'Packed in a carburising box in a furnace for hours.',b:3},{h:'Used on',t:'Gears, cams, axles: the skin resists wear, the core absorbs shock.',b:4}],
 say:["Mild steel has too little carbon, so we add some.", "Heat it to cherry red and dip it in carbon powder. Carbon soaks into the surface.", "Repeat, and the case gets deeper.", "Reheat and quench. Hard skin, tough core. Ideal for gears."]},
{type:'diagram',kicker:'3.1 Heat treatment',title:'Annealing and normalising',svg:cooling,points:[
 {h:'Normalising',t:'Steel in still air. Refines grain and relieves stress after forging or welding.',b:3},{h:'Annealing',t:'Slowest cooling. Softest state, removes **work hardening**.',b:4},{h:'Other metals',t:'Copper: dull red. Aluminium: until a soap mark turns black.',b:5},{h:'Specialist tools',t:'Muffle furnace, brazing hearth, tongs, pyrometer.',b:'5+1.5',tip:1}],
 say:["Steel starts above its critical temperature. Cooling rate decides the result.", "Quench it, and it goes hard.", "Still air normalises it, giving a fine, even grain.", "Cool it slowly in the furnace, and it is annealed. Soft, ready to bend.", "Copper and aluminium anneal too."]},
{type:'question',command:'Explain',marks:3,q:'Explain why the blade of a flat screwdriver is tempered to a **blue** oxide colour rather than pale straw.',svg:fTorsion,model:[{t:'Blue shows a higher tempering temperature, about 300 °C',mark:'1',say:'Blue shows a higher tempering temperature, about three hundred degrees,'},{t:'so the steel gives up some hardness but gains toughness',mark:'1'},{t:'which means the blade can twist under load without snapping.',mark:'1'}]},
{type:'diagram',kicker:'3.1 Alloying',title:'Alloying: mixing metals on purpose',svg:alloy,points:[
 {h:'Strength',t:'Copper in aluminium makes **duralumin**.',b:2},{h:'Corrosion resistance',t:'Chromium and nickel make **stainless steel**.',b:3},{h:'Lower melting point',t:'Solder and pewter.',b:4},{h:'Machinability and looks',t:'Free-cutting steel. Brass and 9 ct gold for colour.',b:'4+1.4'}],
 say:["In a pure metal, layers of atoms slide easily, so it is soft.", "Atoms of a different size jam the layers, so an alloy is stronger.", "Melt the base metal, and add other elements in exact proportions.", "A spectrometer checks the mix. Alloying also tunes corrosion, melting point and colour."]},

{type:'section',ref:'3.1',title:'Printing',sub:'Offset lithography, flexography, gravure, screen',say:"Four processes. For each, ask how the ink knows where to go."},
{type:'diagram',kicker:'3.1 Printing',title:'Offset lithography',svg:litho,points:[
 {h:'Principle',t:'**Oil and water do not mix.** The plate surface is flat.',b:1},{h:'Products',t:'Books, magazines, leaflets, posters on smooth paper and board.',b:3},{h:'Pros',t:'Sharp, high quality, economical for medium to long runs.',b:4},{h:'Cons',t:'Plates to set up, so poor value for tiny runs. Needs a smooth surface.',b:'4+1.5'}],
 say:["Oil and water do not mix. Water wets the blank areas, so oily ink sticks only to the image.", "The plate transfers it to a rubber blanket. That is the offset part.", "The impression cylinder presses paper against the blanket.", "Full colour needs four units, lined up with registration marks."]},
{type:'diagram',kicker:'3.1 Printing',title:'Flexography',svg:flexo,points:[
 {h:'Principle',t:'**Relief**: ink sits on a raised, flexible plate, like a rubber stamp.',b:2},{h:'Products',t:'Corrugated boxes, carrier bags, labels, food film.',b:3},{h:'Pros',t:'Cheap plates, quick change, fast-drying inks, uneven surfaces.',b:4},{h:'Cons',t:'Finest detail is not as sharp as gravure or litho.',b:'4+1.6'}],
 say:["A fountain roller feeds the anilox roller. Its tiny cells carry an exact film, and a doctor blade scrapes off the rest.", "That coats the raised parts of a flexible plate.", "The impression cylinder pushes the packaging onto the plate.", "Plates are cheap and quick to swap, so designs can change often."]},
{type:'diagram',kicker:'3.1 Printing',title:'Gravure',svg:gravure,points:[
 {h:'Principle',t:'**Intaglio**: the image is cut below the surface as tiny cells.',b:1},{h:'Products',t:'Glossy magazines, stamps, wallpaper, decorative laminates.',b:3},{h:'Pros',t:'Superb, consistent quality over millions of copies.',b:4},{h:'Cons',t:'Engraved cylinders cost a fortune and take a long time to make.',b:'4+1.6'}],
 say:["Gravure is the opposite. The image is engraved into a copper cylinder as tiny cells.", "A doctor blade wipes the surface, so ink stays only in the cells. Deeper cells print darker.", "The impression roller presses the paper on and draws the ink out.", "The cylinder lasts for millions of prints, so long runs pay for it."]},
{type:'diagram',kicker:'3.1 Printing',title:'Screen printing',svg:screen,points:[
 {h:'Principle',t:'**Stencil**: ink is pushed through open mesh.',b:1},{h:'Products',t:'T-shirts, signs, circuit boards, printed glassware.',b:3},{h:'Pros',t:'Low set-up cost, thick vivid ink, prints on almost anything.',b:4},{h:'Cons',t:'One screen and one drying time per colour. Slow for long runs.',b:'4+1.6'}],
 say:["U V light hardens the emulsion. The masked image washes out, leaving a stencil.", "Pull a squeegee across, and ink goes through the open mesh only.", "Lift the screen and cure the ink.", "Cheap set-up suits short runs. But every colour needs its own screen."]},
{type:'question',command:'Explain',marks:4,q:'A company prints 5 million metres of one wallpaper pattern a year. Explain **two** reasons why gravure is suitable.',say:'A company prints five million metres of one wallpaper pattern a year. Explain two reasons why gravure is suitable.',model:[{t:'The chrome-faced cylinder is very hard wearing',mark:'1'},{t:'so the last metre matches the first, with no plate changes.',mark:'1'},{t:'The cylinder is expensive, but the cost is spread over a huge run',mark:'1'},{t:'so the unit cost of each roll becomes low.',mark:'1'}]},

{type:'section',ref:'3.1',title:'Casting',sub:'Sand, investment, die, resin and plaster of Paris',say:"Casting. Pour it, let it set, take it out."},
{type:'diagram',kicker:'3.1 Casting',title:'Sand casting: making the mould',svg:sand1,points:[
 {h:'Pattern',t:'Jelutong or MDF. Slightly **oversized**, because metal shrinks.',b:1},{h:'Parting powder',t:'French chalk, so halves separate cleanly.',b:2},{h:'Green sand',t:'Sand, clay and water. Holds its shape but lets gas escape.',b:3},{h:'Draft angle',t:'Tapered sides, so the pattern lifts out without breaking the sand.',b:4}],
 say:["Put half the pattern face down in the drag. Dust it, and ram sand round it.", "Strike off level, and turn the box over.", "Add the cope, the other half of the pattern, and sprue and riser pins. Ram again.", {"say": "Lift the cope, draw out the pattern and pins, cut the gates, and put it back together.", "hold": 1.6}]},
{type:'diagram',kicker:'3.1 Casting',title:'Sand casting: pour and fettle',svg:sand2,points:[
 {h:'Safety',t:'Visor, gauntlets, leather apron, spats, sand floor, extraction.',b:1,tip:1},{h:'Products',t:'Vices, engine blocks, drain covers in aluminium, iron, bronze, steel.',b:4},{h:'Pros',t:'Cheap tooling, large parts, almost any metal, sand reused.',b:'4+1.2'},{h:'Cons',t:'Rough surface, less accurate, needs machining. Slow.',b:'4+2.4'}],
 say:["Pour steadily into the sprue. Keep tools dry, because trapped moisture explodes into steam.", "Stop when metal shows in the riser, which tops up the casting as it shrinks.", "Knock it out, saw off the sprue and riser, file the flash.", "Cheap tooling suits one-offs and batches, but the finish is rough."]},
{type:'diagram',kicker:'3.1 Casting',title:'Investment casting: lost wax',svg:invest,points:[
 {h:'Materials',t:'Steels, precious metals, superalloys.',b:1},{h:'Products',t:'Jewellery, turbine blades, golf club heads, dental crowns.',b:2},{h:'Pros',t:'Very accurate, fine detail, smooth, complex shapes.',b:5},{h:'Cons',t:'Slow, many stages, new wax pattern for every part.',b:'5+1.4'}],
 say:["Start with wax copies of the part, fixed to a wax tree.", "Dip it in ceramic slurry, again and again, to build a shell.", "Heat it. The wax runs out, and the shell hardens.", "Molten metal fills the space.", "Break off the shell and cut the parts free. Slow, but superb detail."]},
{type:'question',command:'Describe',marks:4,q:'Describe, using labelled sketches, how a batch of 50 silver pendants would be made by investment casting.',say:'Describe, using labelled sketches, how a batch of fifty silver pendants would be made by investment casting.',think:12,model:[{t:'Make wax copies of the pendant and join them to a wax sprue.',mark:'1'},{t:'Dip the tree in ceramic slurry and stucco until a shell builds up.',mark:'1'},{t:'Heat it so the wax melts out and the shell hardens.',mark:'1'},{t:'Pour in molten silver, cool, break off the shell, cut off and polish.',mark:'1'}]},
{type:'diagram',kicker:'Model sketches',title:'What the four-mark sketch looks like',svg:sketches,
 say:["Sketch one. Wax pattern on its sprue. Label, do not shade.", "Sketch two. A thick shell round it.", "Sketch three. Heat arrows, wax running out.", "Sketch four. Metal in, shell broken off. Every stage is there."]},
{type:'diagram',kicker:'3.1 Casting',title:'High-pressure die casting',svg:dieCast,points:[
 {h:'Materials',t:'Aluminium, zinc, magnesium: **non-ferrous**, lower melting points.',b:1},{h:'Products',t:'Gearbox housings, toy cars, door handles.',b:2},{h:'Pros',t:'Fast, precise, thin walls, good finish, reusable die.',b:4},{h:'Cons',t:'Dies are very expensive. Molten steel would wreck them.',b:'4+1.6'}],
 say:["Die casting uses a permanent steel mould. Molten zinc or aluminium goes into the sleeve.", "A ram fires it into the die at high pressure.", "Water cooling sets it in seconds. The die opens, and ejector pins push the casting out.", "Volume pays for the die. Gravity die casting just pours the metal in."]},
{type:'diagram',kicker:'3.1 Casting',title:'Resin and plaster of Paris',svg:resin,points:[
 {h:'Resin materials',t:'Polyester, polyurethane or epoxy, for models and jewellery.',b:1},{h:'Resin: for and against',t:'Fine detail, cheap moulds. But fumes, slow cure, can be brittle.',b:2},{h:'Plaster uses',t:'Mould making, sculpture, mouldings, medical casts.',b:3},{h:'Plaster: for and against',t:'Cheap, safe, detailed. But heavy, fragile, absorbs water.',b:4}],
 say:["Mix resin with hardener, pour it into a silicone mould, and tap out the bubbles.", "It cures at room temperature, and the mould flexes to free it.", "Plaster of Paris just needs water.", "It is cheap and picks up detail, but it chips easily."]},
{type:'question',command:'Multiple choice',marks:1,q:'Which process best suits 200 000 zinc bathroom tap handles a year?',say:'Which process best suits two hundred thousand zinc bathroom tap handles a year?',options:['Sand casting','Investment casting','High-pressure die casting','Resin casting'],model:[{t:'**C**: high-pressure die casting. Zinc melts at a low temperature, and the volume pays for the steel die.',mark:'1',say:'C. High pressure die casting. Zinc melts at a low temperature, and the volume pays for the steel die.'}]},

{type:'section',ref:'3.1',title:'Machining and pressing',sub:'Milling, routing, drilling, turning, stamping, pressing',say:"Next, cutting it away, or forcing it into shape."},
{type:'diagram',kicker:'3.1 Machining',title:'Milling, routing and drilling',svg:milling,points:[
 {h:'Milling',t:'Slots, steps, pockets and flat faces in metal and polymer.',b:1},{h:'Routing',t:'High speed. Grooves, rebates and profiles, such as skirting.',b:2},{h:'Drilling',t:'Twist drill, Forstner bit, hole saw. Bigger hole, slower speed.',b:3},{h:'Pros and cons',t:'Very accurate, no moulds. But slow, and waste leaves as swarf.',b:4}],
 say:["Milling uses a rotating cutter with several teeth, fed across metal held in a vice.", "Routing is the same idea, much faster, for wood, M D F and plastics.", "Drilling cuts round holes. A centre punch dent stops the tip wandering.", "All three are accurate, but they turn good material into waste."]},
{type:'diagram',kicker:'3.1 Machining',title:'Turning on a centre lathe',svg:lathe,points:[
 {h:'Work holding',t:'Three-jaw chuck for round or hex bar, four-jaw for irregular.',b:1},{h:'Products, pros, cons',t:'Shafts, bushes, knobs. Accurate, but only round forms, one at a time.',b:2},{h:'Wood lathe',t:'Mark diagonals, plane to an octagon, mount, gouge, skew chisel.',b:'3+4'},{h:'Safety',t:'**Chuck key out**, guard down, goggles, hair tied back.',b:4,tip:1}],
 say:["In turning, the work spins, and the tool does not.", "Feed the tool along the bar for parallel turning.", "You can also face, taper, knurl, bore, or part off. On a wood lathe, plane it to an octagon first.", "Take the chuck key out first, or it becomes a missile."]},
{type:'diagram',kicker:'3.1 Sheet metal',title:'Stamping and pressing',svg:pressing,points:[
 {h:'Materials',t:'Sheet steel, stainless steel, aluminium.',b:1},{h:'Products',t:'Stamped: washers, coins. Pressed: car panels, sinks, cans.',b:3},{h:'Pros',t:'Seconds per part, identical, strong, easily automated.',b:4},{h:'Cons',t:'Matched steel dies cost a fortune, so mass production only.',b:'4+1.4'}],
 say:["Both start with sheet, often straightened from a coil.", "Stamping cuts. A punch shears a blank through a die.", "Pressing bends. Two dies come together, and permanently deform the blank.", "Seconds per part, but the dies need huge volume to pay back."]},
{type:'question',command:'Explain',marks:4,q:'Explain **one** advantage and **one** disadvantage of pressing for making this sink bowl.',svg:fSink,model:[{t:'Advantage: one press stroke forms the whole bowl',mark:'1'},{t:'so there are no joints to leak or trap dirt.',mark:'1'},{t:'Disadvantage: matched steel dies are very expensive',mark:'1'},{t:'so any design change means costly new tooling and delay.',mark:'1'}],tip:'Never write just quick or cheap. Say why.',tipSay:'Never write just quick, or cheap. Say why.'},

{type:'section',ref:'3.1',title:'Moulding polymers',sub:'Injection, blow, vacuum forming, extrusion, rotational',say:"Five processes. The product shape tells you which to pick."},
{type:'diagram',kicker:'3.1 Moulding',title:'Injection moulding',svg:inject,points:[
 {h:'Materials',t:'Thermoplastics such as ABS, PP and HIPS.',b:1},{h:'Products',t:'Bricks, caps, casings, chair shells: solid, detailed 3D parts.',b:3},{h:'Pros',t:'Complex part in one shot, seconds per cycle, low unit cost.',b:5},{h:'Cons',t:'Steel moulds: huge cost, long lead time, hard to change.',b:'5+1.5'}],
 say:["Granules drop from the hopper, and a screw drags them along.", "Heaters and friction melt them, and melt collects in front of the screw.", "The screw then acts as a ram, and injects the melt at high pressure.", "Water cools the mould under pressure. It opens, and ejector pins push the part out.", "LEGO makes A B S bricks this way. Billions of parts pay for the moulds."]},
{type:'diagram',kicker:'3.1 Moulding',title:'Blow moulding',svg:blow,points:[
 {h:'Materials',t:'HDPE for milk bottles, PET for fizzy drinks.',b:1},{h:'PET route',t:'Starts from an injection-moulded **preform**, stretched and blown.',b:2},{h:'Pros',t:'Fast, automated, one-piece hollow bottle, little waste.',b:4},{h:'Cons',t:'Hollow forms only, costly moulds, walls thin at corners.',b:'4+1.6'}],
 say:["A hot tube, called a parison, is extruded down between two mould halves.", "The halves shut, and pinch off the bottom.", "Compressed air inflates it like a balloon, against the cold walls.", "It sets, the mould opens, and the flash is trimmed. No joint, so no leak."]},
{type:'diagram',kicker:'3.1 Moulding',title:'Vacuum forming',svg:vac,points:[
 {h:'Materials',t:'Thermoplastic sheet: HIPS, ABS, acrylic, PETG.',b:1},{h:'Products',t:'Trays, blister packs, bath liners: thin, open shells.',b:2},{h:'Pros',t:'Cheap MDF mould, quick, fine for one-off and batch.',b:4},{h:'Cons',t:'Thin corners, webbing, trimming waste, no undercuts.',b:'4+1.6'}],
 say:["Clamp a thermoplastic sheet and heat it, until it softens and sags.", "Raise the platen, so the mould pushes up into the sheet.", "Switch on the vacuum. Air leaves through the vent holes, and the sheet pulls tight.", "Cool, release and trim. An M D F mould keeps tooling cheap."]},
{type:'question',command:'State',marks:2,q:'State **two** features the mould for this tray needs so that it vacuum forms successfully.',svg:fTray,think:7,model:[{t:'A draft angle, so the tray releases easily.',mark:'1'},{t:'Vent holes in the recesses, so no air is trapped.',mark:'1'}],tip:'Also: rounded corners, smooth surface, no undercuts.',tipSay:'Rounded corners would also score.'},
{type:'diagram',kicker:'3.1 Moulding',title:'Extrusion',svg:extr,points:[
 {h:'Materials',t:'uPVC, HDPE. Aluminium is pushed hot by a **ram** instead.',b:1},{h:'Products',t:'Pipe, guttering, window frames, cable sheath, heat sinks.',b:3},{h:'Pros',t:'Continuous, any length, little waste, simple die.',b:4},{h:'Cons',t:'One constant cross-section only. Needs cutting and joining.',b:'4+1.5'}],
 say:["Extrusion uses the same hopper, screw and heaters.", "But the melt is forced through a shaped die, as one endless profile.", "A water bath sets it, haul-off rollers pull it, and a cutter chops it to length.", "If the cross-section never changes, the answer is extrusion."]},
{type:'diagram',kicker:'3.1 Moulding',title:'Rotational moulding',svg:roto,points:[
 {h:'Materials',t:'Polymer powder, usually polyethylene, sometimes PVC.',b:1},{h:'Products',t:'Kayaks, water tanks, slides, traffic cones.',b:3},{h:'Pros',t:'Large, hollow, seamless, even walls, fairly cheap moulds.',b:4},{h:'Cons',t:'Slow cycle, limited polymers, less precise.',b:'4+1.6'}],
 say:["For big hollow shapes, put a measured charge of powder in an aluminium mould.", {"say": "Heat it while it turns slowly about two axes. The powder melts and coats the walls evenly.", "hold": 0.4}, "Keep turning while air or water cools it, or the melt would sag.", "Open it up. Hollow, seamless and stress free."]},
{type:'question',command:'Discuss',marks:9,q:'A start-up sells 300 seedling trays a year but expects to sell 300 000. Discuss the suitability of **vacuum forming** and **injection moulding** as sales grow.',say:'A start-up sells three hundred seedling trays a year, but expects to sell three hundred thousand. Discuss the suitability of vacuum forming and injection moulding as sales grow.',
 model:[{t:'Vacuum forming needs only one simple MDF mould',mark:'Point',say:'Vacuum forming needs only one simple M D F mould,'},{t:'so 300 trays are affordable, and easy to redesign.',mark:'Link',say:'so three hundred trays are affordable, and easy to redesign.'},{t:'Walls thin at corners and every sheet needs trimming',mark:'Point'},{t:'so trays may split, with waste and labour in each.',mark:'Link'},{t:'Injection moulds cost thousands and take months',mark:'Point'},{t:'so at 300 a year the tooling cost per tray is too high.',mark:'Link',say:'so at three hundred a year, the tooling cost per tray is too high.'},{t:'At 300 000 that cost is spread, with fast cycles',mark:'Point',say:'At three hundred thousand that cost is spread, with fast cycles,'},{t:'so unit cost falls and ribs add strength.',mark:'Link'},{t:'Vacuum form first; invest once demand is proven.',mark:'Judge',say:'Overall, vacuum form first, and invest once demand is proven.'}],
 tip:'Levels marked. Compare both, and keep using the numbers.',tipSay:'It is levels marked, so compare both, using the numbers.'},

{type:'section',ref:'3.1',title:'Lamination and marking out',sub:'Strong curves and accurate lines',say:"Last stretch. Strong curves and accurate lines."},
{type:'diagram',kicker:'3.1 Lamination',title:'Laminating a curve',svg:lam,points:[
 {h:'Adhesives',t:'PVA indoors, urea formaldehyde or epoxy for damp.',b:1},{h:'Specialist tools',t:'Former, G-cramps or sash cramps, or a **vacuum bag press**.',b:2},{h:'Finish',t:'Wipe surplus glue, cure fully, then trim and plane.',b:3},{h:'In industry',t:'Heated hydraulic presses and radio-frequency gluing.',b:'3+2.5'}],
 say:["Cover a former with release film. Glue oversize veneers, and stack them.", "Shut it, and clamp from the centre outwards to squeeze out air and glue.", "Wipe off the surplus and let it cure fully, or it springs back. Then trim and plane it."]},
{type:'diagram',kicker:'3.1 Lamination',title:'Why laminate instead of cutting solid?',svg:lam2,points:[
 {h:'Short grain',t:'Fibres run across the thin part, so it breaks.',b:1},{h:'Pros',t:'Strong, stable, less waste, decorative face veneers.',b:2},{h:'Products',t:'Chair frames, rockers, skis, staircase handrails.',b:3},{h:'Cons',t:'Needs a former, slow to cure, labour intensive as a one-off.',b:'3+1.5'}],
 say:["Saw a curve from solid wood, and the short grain at the ends snaps.", "Laminate it, and the grain follows the curve.", "So chairs and skis are laminated, even though it takes longer."]},
{type:'diagram',kicker:'3.1 Marking out',title:'Marking out four materials',svg:marking,points:[
 {h:'Wood',t:'Pencil, try square, marking, mortise and cutting gauges, **knife**.',b:2},{h:'Metal',t:'Scriber, engineer’s square, odd-leg callipers, dividers.',b:3},{h:'Polymers',t:'Marker or chinagraph pencil. Leave the film on.',b:4},{h:'Paper and board',t:'Pencil, set square, compass, craft knife, creasing tool.',b:'4+3.8'}],
 say:["Always work from a datum, so errors cannot build up.", "On wood, a knife line cuts the fibres, so the saw does not splinter them. A gauge marks parallel to the edge.", "On metal, brush on engineer’s blue so scribed lines show, then punch the hole centres.", "On polymers, draw on the protective film. On card, light pencil, and score the folds."]},
{type:'question',command:'Explain',marks:3,q:'Explain why a **template** would be used to mark out the holes in this batch of brackets.',svg:fBracket,model:[{t:'The hole positions are measured once, when the template is made',mark:'1'},{t:'so every bracket is marked identically, with less chance of error',mark:'1'},{t:'which makes marking out faster, and the parts interchangeable.',mark:'1'}]},
{type:'recap',kicker:'Recap',title:'Pick the process in ten seconds',cards:[{h:'Heat treatment',t:'Quench hardens, temper toughens, anneal softens, still air normalises.'},{h:'Printing',t:'Flat is litho, raised is flexo, engraved is gravure, stencil is screen.'},{h:'Casting',t:'Sand for one-offs, wax for detail, steel die for volume.'},{h:'Machining',t:'Milling and turning cut. Stamping shears, pressing forms.'},{h:'Moulding',t:'Detail: inject. Bottle: blow. Tray: vacuum. Profile: extrude. Tank: rotate.'},{h:'Curves and lines',t:'Laminate for strong curves. Mark from a datum.'}],
 say:["Quench to harden, temper to toughen, anneal to soften.", "Litho is flat, flexo raised, gravure engraved, screen a stencil.", "Sand for one-offs, wax for detail, dies for volume.", "Stamping cuts, pressing forms.", "Match the moulding process to the product shape.", "And always mark out from a datum. Now sketch each one from memory."]}
]};
