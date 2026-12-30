import {C,svg,g,text,box,arrow,label,iso,isoBox,cyl,ball,chain,hatch,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const b=(n,fx='fade')=>`data-b="${n}" data-fx="${fx}"`;
const rect=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const line=(x1,y1,x2,y2,c=C.ink,w=4,o='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${o}/>`;
const path=(d,f='none',s='none',w=4,o='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${o}/>`;
const circ=(x,y,r,f='none',s='none',w=4,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}" ${o}/>`;
const F=n=>n.toFixed(2);
const pg=(p,f='none',s='none',w=4,o='')=>`<polygon points="${p.map(q=>q.map(F).join()).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${o}/>`;
const panel=(x,w,t,at='')=>g(at,rect(x,10,w,786,'#111c33',`rx="18" stroke="${C.line}" stroke-width="3"`),text(x+w/2,64,t,{size:33,color:C.cyan,weight:800}));
const T=(x,y,s,o={})=>text(x,y,s,{size:27,...o});
const D='14 10';
const grain=(x,y,w,h,v=true,n=7,op=.35)=>Array.from({length:n},(_,i)=>{const k=(i+.6)/n;return v?path(`M${x+w*k},${y}q${i%2?9:-9},${h/2} 0,${h}`,'none','#7a5226',3,`opacity="${op}"`):path(`M${x},${y+h*k}q${w/2},${i%2?9:-9} ${w},0`,'none','#7a5226',3,`opacity="${op}"`)}).join('');
const wood=(x,y,w,h,v=true,n=7,c=C.wood)=>rect(x,y,w,h,c,`stroke="${C.dark}" stroke-width="3"`)+grain(x,y,w,h,v,n);
const FR=C.cyan,PL=C.violet,EN=C.amber; // colour code for front, plan, end
// ---------- stepped block 60 x 40 x 40 (mm); right half cut down to 20 ----------
const faces3=(Q,op=1)=>{const f=(p,c)=>pg(p.map(a=>Q(...a)),c,C.dark,3,`fill-opacity="${op}"`);return [
 f([[0,0,40],[30,0,40],[30,40,40],[0,40,40]],PL),f([[30,0,20],[60,0,20],[60,40,20],[30,40,20]],PL),
 f([[30,0,20],[30,40,20],[30,40,40],[30,0,40]],EN),f([[60,0,0],[60,40,0],[60,40,20],[60,0,20]],EN),
 f([[0,40,0],[60,40,0],[60,40,20],[30,40,20],[30,40,40],[0,40,40]],FR)].join('')};
const seg=(Q,a,c,col,w,o='')=>{const [x1,y1]=Q(...a),[x2,y2]=Q(...c);return line(F(x1),F(y1),F(x2),F(y2),col,w,o)};
// ---------- micrometer: exact scale positions ----------
const mic=(x0,cy,mm,R,Rs,reading,right,o={})=>{const xe=x0+reading*mm,th=Math.round((reading*2%1)*50),half=Math.floor(reading*2)/2;let s='';
 s+=rect(x0-70,cy-Rs,xe-x0+90,Rs*2,'#c3cfdf',`stroke="${C.dark}" stroke-width="3"`)+rect(x0-70,cy-Rs,xe-x0+90,Rs*.35,'#e6edf6');
 s+=line(x0-30,cy,xe,cy,C.dark,5);let a='',h='';
 for(let i=0;i<=reading;i++)a+=line(x0+i*mm,cy,x0+i*mm,cy-(i%5?34:52),C.dark,4)+(i%5?'':T(x0+i*mm,cy-60,String(i),{color:C.dark,size:o.z||28,weight:800}));
 for(let i=.5;i<=reading;i++)h+=line(x0+i*mm,cy,x0+i*mm,cy+34,C.dark,4);
 let t=path(`M${xe},${cy-R}H${right}V${cy+R}H${xe}Z`,'#8fa1bb',C.dark,3)+rect(xe+3,cy-R+4,right-xe-6,R*.4,'#b6c4d8')+rect(right-(o.kn||110),cy-R,o.kn||110,R*2,'#6d7f9a');
 for(let k=0;k<(o.kn||110)/14-1;k++)t+=line(right-(o.kn||110)+8+k*14,cy-R+4,right-(o.kn||110)+8+k*14,cy+R-4,'#55657e',4);
 for(let n=th-14;n<=th+14;n++){const an=(n-th)*7.2*Math.PI/180;if(Math.abs((n-th)*7.2)>68)continue;const y=cy-R*Math.sin(an),v=(n+50)%50;t+=line(xe,F(y),xe+(v%5?34:54),F(y),C.dark,4*Math.max(.5,Math.cos(an)));if(v%5==0&&Math.abs(an)<1)t+=T(xe+84,y+10,String(v),{color:C.dark,size:o.z||28,weight:800})}
 return {body:s+a+h+t,xe,th,half}};
const m1=mic(560,400,62,250,120,7.72,1400);
// ---------- vernier: 0.02 mm (50 divisions over 49 mm), drawn to scale ----------
const VM=64,vx=mm=>70+(mm-20)*VM;
const vern=()=>{let m='',v='';for(let i=20;i<=46;i++)m+=line(vx(i),330,vx(i),330-(i%10==0?90:i%5==0?74:52),C.dark,5)+(i%5==0?T(vx(i),225,String(i),{color:C.dark,size:34,weight:800}):'');
 for(let n=0;n<=24;n++){const x=vx(23.36+n*.98-3);v+=line(F(x),330,F(x),330+(n%5?52:74),C.dark,4)+(n%5?'':T(x,440,String(n/5),{color:C.dark,size:34,weight:800}))}return[m,v]};
const [vmain,vv]=vern();
// ---------- third-angle layout ----------
const OS=6,OX=900,OY=430; // front view left, top (z=40)
const fx=x=>OX+x*OS,fz=z=>OY+(40-z)*OS,px=x=>OX+x*OS,py=y=>OY-70-(40-y)*OS,ex=y=>OX+60*OS+70+(40-y)*OS;
// ---------- question object: base 80x50x20, back wall 20 thick to 60 high, notch x30-50 z40-60 ----------
const qobj=(Q)=>{const f=(p,c)=>pg(p.map(a=>Q(...a)),c,C.dark,3);return [
 f([[0,0,60],[30,0,60],[30,20,60],[0,20,60]],PL),f([[50,0,60],[80,0,60],[80,20,60],[50,20,60]],PL),f([[30,0,40],[50,0,40],[50,20,40],[30,20,40]],PL),
 f([[30,0,40],[30,20,40],[30,20,60],[30,0,60]],EN),
 f([[0,20,20],[80,20,20],[80,20,60],[50,20,60],[50,20,40],[30,20,40],[30,20,60],[0,20,60]],FR),
 f([[0,20,20],[80,20,20],[80,50,20],[0,50,20]],PL),
 f([[80,0,0],[80,50,0],[80,50,20],[80,20,20],[80,20,60],[80,0,60]],EN),f([[0,50,0],[80,50,0],[80,50,20],[0,50,20]],FR)].join('')};
// ---------- triangulation maths: square 100, circle r 36, height 60 ----------
const tri=(()=>{const c=[[-50,-50],[50,-50],[50,50],[-50,50]],q=i=>[36*Math.cos((-90+30*i)*Math.PI/180),36*Math.sin((-90+30*i)*Math.PI/180)],H=60;
 const d=(a,z)=>Math.hypot(a[0]-z[0],a[1]-z[1]),tl=(a,z)=>Math.hypot(d(a,z),H),arc=2*36*Math.sin(Math.PI/12);
 // place third point given two placed points and lengths, on the side s
 const put=(A,B,la,lb,s)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]),x=(la*la-lb*lb+L*L)/(2*L),y=s*Math.sqrt(Math.max(0,la*la-x*x)),ux=(B[0]-A[0])/L,uy=(B[1]-A[1])/L;return[A[0]+ux*x-uy*y,A[1]+uy*x+ux*y]};
 const out=[];let A=[-50,0],B=[50,0],q0=put(A,B,tl(c[0],q(0)),tl(c[1],q(0)),-1);out.push([A,B,q0]);
 let base=B,cur=q0,i=0;for(let k=1;k<=2;k++){for(let j=0;j<3;j++){const n=put(base,cur,tl(c[k],q(i+1)),arc,1);out.push([base,cur,n]);cur=n;i++}if(k<2){const nb=put(base,cur,100,tl(c[k+1],q(i)),1);out.push([base,nb,cur]);base=nb}else out.push([base,put(base,cur,50,Math.hypot(14,H),1),cur])}
 // mirror to the left for the other half of the pattern
 return{c,q,H,tl:tl(c[1],q(1)),pl:d(c[1],q(1)),out}})();
const S=300; // icon width
const ic=(...c)=>svg(300,190,...c);
// ---------- threaded screw ----------
const screw=(cx,y,L,r,col='#cbd5e1',o={})=>{let s='';const n=Math.floor((L-r*1.2)/16);s+=pg([[cx-r,y],[cx+r,y],[cx+r*(o.par?1:.8),y+L-(o.par?0:r*1.6)],[cx,y+L],[cx-r*(o.par?1:.8),y+L-(o.par?0:r*1.6)]],col,C.dark,2);
 for(let i=0;i<n;i++)s+=line(cx-r-3,y+(o.sh||10)+i*16+8,cx+r+3,y+(o.sh||10)+i*16,'#64748b',5,y+(o.sh||10)+i*16+8>y+L-r*1.6?'opacity="0"':'');return s};
const isoP=(ox,oy,k)=>iso(ox,oy,k);
let cid=0;const clipG=(pts,...c)=>{const id=`m3b-c${cid++}`;return `<defs><clipPath id="${id}"><polygon points="${pts.map(p=>p.map(F).join()).join(' ')}"/></clipPath></defs><g clip-path="url(#${id})">${c.join('')}</g>`};
const mv=(P,dx,dy,dz)=>{const a=P(0,0,0),z=P(dx,dy,dz);return `${F(z[0]-a[0])},${F(z[1]-a[1])}`};
const W1='#D29B5C',W2='#B67B40';
const flame=(x,y,k=1)=>path(`M${x-26*k},${y}Q${x-34*k},${y+70*k} ${x},${y+140*k}Q${x+34*k},${y+70*k} ${x+26*k},${y}Z`,C.amber,'none',0,'opacity=".75"')+path(`M${x-13*k},${y}Q${x-16*k},${y+34*k} ${x},${y+66*k}Q${x+16*k},${y+34*k} ${x+13*k},${y}Z`,'#e0f2fe');
const K=(s,t)=>({kicker:s,title:t});
const k2='3.2 Specialist measuring tools',k3='3.3 Drawing',k4a='3.4 Adhesives',k4b='3.4 Mechanical fixings',k4c='3.4 Joining with heat',k4d='3.4 Jointing',k5='3.5 Finishes',k5b='3.5 Paper and board';

const scenes=[];const add=s=>scenes.push(s);
// =============================== 3.2 ===============================
add({type:'section',ref:'3.2',title:'Measuring tools',sub:'Gauges, callipers, squares, micrometers, jigs and fixtures',say:'First, measuring tools.'});
const target=(cx,cy)=>[150,100,50].map((r,i)=>circ(cx,cy,r,i%2?'#1D2B4A':'#22345a',C.steel,3)).join('')+circ(cx,cy,9,C.red);
const dots=(cx,cy,l,n)=>l.map(([x,y],i)=>g(b(`${n}+${(i*.15).toFixed(2)}`,'pop'),circ(cx+x,cy+y,13,C.amber,C.dark,2))).join('');
add({type:'diagram',...K(k2,'Accuracy, precision and tolerance'),svg:svg(1800,806,
 panel(10,580,'Precise, not accurate',b(1)),g(b(1),target(300,330)),dots(300,330,[[80,-86],[104,-70],[92,-104],[74,-62],[108,-96]],1),g(b(1),T(300,560,'Repeatable, but every\nreading is wrong',{size:31})),
 panel(610,580,'Accurate and precise',b(2)),g(b(2),target(900,330)),dots(900,330,[[6,-10],[-14,6],[14,12],[-6,-18],[2,20]],2),g(b(2),T(900,560,'Close to the true value,\nevery time',{size:31,color:C.green})),
 panel(1210,580,'Tolerance',b(3)),g(b(3),rect(1290,300,420,130,C.steel,'rx="10"'),line(1270,250,1730,250,C.green,5),line(1270,480,1730,480,C.green,5),rect(1270,250,460,46,C.green,'opacity=".25"'),rect(1270,434,460,46,C.green,'opacity=".25"'),T(1500,376,'Shaft Ø20.00',{color:C.dark,size:32,weight:800}),T(1500,232,'Upper limit 20.05',{color:C.green}),T(1500,522,'Lower limit 19.95',{color:C.green}),T(1500,612,'20.00 ± 0.05 mm',{size:38,weight:800}),T(1500,672,'Permitted variation',{size:30,color:C.mute}))),
 say:['Precision means repeatable. The readings can still all be wrong.','Accuracy means close to the true value.','Tolerance is the variation you allow. Your tool must read finer than that.']});
// gauges
const gauge=(x,beat,pins,knife)=>g(`data-move="${beat}:0,400,2"`,rect(x-70,168,420,34,'#8a5a2b',`rx="8" stroke="${C.dark}" stroke-width="3"`),rect(x-62,120,60,130,'#a56b34',`rx="10" stroke="${C.dark}" stroke-width="3"`),pins.map(p=>knife?pg([[x+p-10,186],[x+p+10,186],[x+p,226]],C.ink,C.dark,2):circ(x+p,186,9,C.ink,C.dark,3)).join(''));
const gp=(x0,n,t,vert,pins,knife,l1,l2)=>panel(x0,580,t,b(n))+g(b(n),wood(x0+140,110,330,560,vert,8),gauge(x0+140,n,pins,knife),T(x0+290,720,l1,{size:30,weight:800}),T(x0+290,762,l2,{size:27,color:C.mute}))+pins.map(p=>g(`data-b="${n}" data-fx="draw" data-dur="2"`,line(x0+140+p,190,x0+140+p,586,C.dark,knife?7:5))).join('');
add({type:'diagram',...K(k2,'Three gauges: mark parallel to an edge'),svg:svg(1800,806,
 gp(10,1,'Marking gauge',true,[200],false,'Steel pin','Lines along the grain'),
 gp(610,2,'Cutting gauge',false,[200],true,'Small knife blade','Clean cut across the grain'),
 gp(1210,3,'Mortise gauge',true,[140,210],false,'Twin pins','Both sides of a mortise at once')),
 say:['A marking gauge slides down the edge, and its pin scratches a parallel line along the grain.','Across the grain a pin rips the fibres. So a cutting gauge uses a blade.','A mortise gauge has two pins, to mark both sides in one stroke.']});
// callipers
const piv=(x,y)=>circ(x,y,20,'#e2e8f0',C.dark,4)+circ(x,y,7,C.dark);
const leg=(d,c='#cbd5e1')=>path(d,'none',C.dark,24,'stroke-linecap="round" stroke-linejoin="round"')+path(d,'none',c,17,'stroke-linecap="round" stroke-linejoin="round"');
const rotIn=(a,cx,cy,n,s)=>`<g transform="rotate(${a} ${cx} ${cy})"><g data-rot="${n}+0.5:${-a},${cx},${cy},1.4">${s}</g></g>`;
add({type:'diagram',...K(k2,'Callipers and dividers'),svg:svg(1800,806,hatch('m3b-h1'),
 panel(10,435,'Odd-leg',b(1)),g(b(1),rect(130,330,270,330,'#7b8ba5',`stroke="${C.dark}" stroke-width="3"`),T(290,632,'Metal plate',{size:25})),g('data-b="1" data-fx="draw" data-dur="2"',line(268,430,268,550,C.amber,6)),g(b(1),`<g data-move="1:0,120,2">${leg('M200,130L262,400')+leg('M200,130L112,360V400H128')+pg([[254,392],[270,392],[268,430]],'#cbd5e1')+piv(200,130)}</g>`),g(b(1),T(227,712,'Scribes a line parallel\nto an edge')),
 panel(465,435,'External',b(2)),g(b(2),circ(682,560,80,'url(#m3b-h1)',C.steel,4),rotIn(9,682,150,2,leg('M682,150C500,240 520,470 593,560')),rotIn(-9,682,150,2,leg('M682,150C864,240 844,470 771,560')),piv(682,150),T(682,712,'Outside diameters')),
 panel(920,435,'Internal',b(3)),g(b(3),circ(1137,540,150,'url(#m3b-h1)',C.steel,4),circ(1137,540,100,'#111c33',C.steel,4),rotIn(-9,1137,150,3,leg('M1137,150L1078,520Q1074,540 1048,540')),rotIn(9,1137,150,3,leg('M1137,150L1196,520Q1200,540 1226,540')),piv(1137,150),T(1137,732,'Bores and inside sizes')),
 panel(1375,415,'Dividers',b(4)),g(b(4),rect(1405,360,355,320,'#7b8ba5',`stroke="${C.dark}" stroke-width="3"`),leg('M1642,130L1586,490')+pg([[1577,484],[1595,488],[1582,526]],'#cbd5e1')+leg('M1642,130L1684,490')+pg([[1676,488],[1694,484],[1690,526]],'#cbd5e1')+piv(1642,130),T(1582,732,'Circles and equal steps')),g('data-b="4+0.5" data-fx="draw" data-dur="1.6"',`<ellipse cx="1582" cy="526" rx="108" ry="108" fill="none" stroke="${C.amber}" stroke-width="6"/>`)),
 say:['Odd-leg callipers hook over an edge and scribe parallel to it.','External callipers curve inwards, for outside diameters.','Internal callipers turn out, for bores. Both transfer the size to a rule.','Dividers scribe circles, and step off equal spaces.']});
// squares
{const wd=(x,y,w,h)=>wood(x,y,w,h,true,6),ra=(x,y,d=1)=>path(`M${x},${y+40}H${x+40*d}V${y}`,'none',C.amber,6);
add({type:'diagram',...K(k2,'Four squares, four jobs'),svg:svg(1800,806,
 panel(10,435,'Set square',b(1)),g(b(1),rect(50,150,355,440,'#e8eef7','rx="4"'),rect(36,520,383,34,'#8a5a2b',`stroke="${C.dark}" stroke-width="3"`),pg([[110,250],[110,520],[266,520]],'#38BDF888','#0284c7',5),pg([[140,380],[140,490],[204,490]],'#e8eef7','#0284c7',4),T(310,506,'60°',{color:C.dark,size:28}),T(227,660,'Drawing board work',{size:28,weight:800}),T(227,704,'45° or 30/60° angles',{color:C.mute})),
  g('data-b="1+0.7" data-fx="draw"',line(110,520,110,190,'#e11d48',6),line(110,250,266,520,'#e11d48',6)),
 panel(465,435,'Try square',b(2)),g(b(2),wd(570,230,300,360),`<g data-move="2+0.2:0,130,1">${rect(518,170,52,250,'#8a5a2b',`rx="6" stroke="${C.dark}" stroke-width="3"`)+rect(570,190,290,50,'#cbd5e1',`stroke="${C.dark}" stroke-width="3"`)+ra(576,244)}</g>`,T(682,660,'Wood: mark, check 90°',{size:28,weight:800}),T(682,704,'Steel blade, wooden stock',{color:C.mute})),
  g('data-b="2+1.3" data-fx="draw"',line(572,374,860,374,C.dark,6)),
 panel(920,435,'Engineer’s square',b(3)),g(b(3),rect(1030,230,290,360,'#7b8ba5',`stroke="${C.dark}" stroke-width="3"`),`<g data-move="3+0.2:0,130,1">${rect(966,170,64,230,'#94a3b8',`stroke="${C.dark}" stroke-width="3"`)+rect(1030,192,270,30,'#e2e8f0',`stroke="${C.dark}" stroke-width="3"`)+ra(1036,226)}</g>`,T(1137,660,'Metal: 90°, precision ground',{size:28,weight:800}),T(1137,704,'All steel, more accurate',{color:C.mute})),
  g('data-b="3+1.3" data-fx="draw"',line(1032,356,1300,356,C.dark,5)),
 panel(1375,415,'Mitre square',b(4)),g(b(4),wd(1440,260,290,330),`<g transform="rotate(45 1500 235)">${rect(1500,217,330,36,'#cbd5e1',`stroke="${C.dark}" stroke-width="3"`)}</g>`,rect(1410,208,300,52,'#8a5a2b',`rx="6" stroke="${C.dark}" stroke-width="3"`),T(1672,312,'45°',{color:C.dark,size:32,weight:800}),T(1582,660,'Fixed 45° for mitre joints',{size:28,weight:800}),T(1582,704,'Picture frame corners',{color:C.mute}))),
 say:['Set squares are for drawing angles.','A try square marks ninety degrees on wood.','An engineer’s square does it on metal. Ground steel, so more accurate.','A mitre square is fixed at forty-five.']});}
// vernier
add({type:'diagram',...K(k2,'Read a vernier calliper'),svg:svg(1800,806,
 rect(30,170,1740,160,'#c3cfdf',`stroke="${C.dark}" stroke-width="3"`),vmain,
 g(`data-move="1:${3*VM},0,1.6"`,rect(vx(23.36-3)-60,330,1700,140,'#e8eef7',`stroke="${C.dark}" stroke-width="3"`),vv),
 T(1740,140,'Main scale (mm)',{anchor:'end',color:C.mute,size:30}),T(60,520,'Vernier scale (each line 0.02 mm)',{anchor:'start',color:C.mute,size:30}),
 g(b('2+0.2'),rect(vx(23)-7,170,14,160,C.amber,'opacity=".55"'),arrow(vx(23),80,vx(23),165),T(vx(23)+24,104,'Last mark before vernier zero: 23',{anchor:'start',color:C.amber,size:31,weight:800})),
 g(b('3+0.2'),rect(vx(41)-9,245,18,150,C.green,'opacity=".5"'),arrow(vx(41),570,vx(41),420,{color:C.green}),T(vx(41),612,'18th vernier line lines up',{color:C.green,size:31,weight:800})),
 g(b(4),box(330,670,1140,100,'23 mm + (18 × 0.02) = 23.36 mm',{size:46,stroke:C.green,weight:800}))),
 say:['The vernier slides as the jaws open.','Take the last whole mark before the vernier zero. Twenty-three.','Now find the vernier line that meets a main scale line exactly. The eighteenth.','Eighteen times nought point nought two is nought point three six. Total, twenty-three point three six.']});
// micrometer
add({type:'diagram',...K(k2,'Read a micrometer'),svg:svg(1800,806,
 path('M330,320H230V400M120,400','none','none'),
 path('M500,300H470V330H440V290H200V240H90V620Q90,700 170,700H400Q500,700 500,620Z M200,330V560Q200,590 230,590H410Q440,590 440,560V470H200Z','#33476F',C.dark,3,'fill-rule="evenodd" opacity="0"'),
 path('M490,280V520H440V560Q440,650 300,650Q90,650 90,400V340H180V440H130Q140,590 300,590Q400,590 400,520V280Z','#4b628c',C.dark,3),
 rect(180,365,44,70,'#dbe4f0',`stroke="${C.dark}" stroke-width="3"`),rect(300,375,110,50,'#dbe4f0',`stroke="${C.dark}" stroke-width="3"`),rect(224,340,76,120,C.violet,`rx="6" stroke="${C.dark}" stroke-width="3"`),
 m1.body,rect(1400,330,90,140,'#94a3b8',`stroke="${C.dark}" stroke-width="3"`),rect(1490,350,60,100,'#cbd5e1',`stroke="${C.dark}" stroke-width="3"`),
 g(b('1+0.2'),label(202,372,170,270,'Anvil',{side:'t'}),label(355,382,340,270,'Spindle',{side:'t'}),label(262,455,262,530,'Work',{side:'b'}),label(620,300,620,215,'Sleeve',{side:'t'}),label(1200,165,1200,110,'Thimble',{side:'t'}),label(1520,360,1600,280,'Ratchet',{side:'t'})),
 g(b('2+0.2'),rect(560+7*62-9,342,18,58,C.amber,'opacity=".7"'),T(1600,560,'7.00',{size:44,color:C.amber,weight:800})),
 g(b('2+2.5'),rect(560+7.5*62-9,400,18,44,C.violet,'opacity=".8"'),T(1600,612,'+ 0.50',{size:44,color:C.violet,weight:800})),
 g(b('3+0.2'),rect(m1.xe,391,150,18,C.green,'opacity=".6"'),line(m1.xe+148,400,m1.xe+176,400,C.dark,4)+T(m1.xe+206,413,'22',{color:C.dark,size:38,weight:800}),T(1600,664,'+ 0.22',{size:44,color:C.green,weight:800})),
 g(b('4'),line(1490,684,1710,684,C.ink,4),T(1600,742,'7.72 mm',{size:50,weight:800}),T(700,752,'Reads to 0.01 mm. Always close it with the ratchet.',{size:31,color:C.mute}))),
 say:['A micrometer closes a fine screw onto the work.','Sleeve first. Seven whole millimetres above the line, plus a half showing below.','Then the thimble. Twenty-two meets the line, so nought point two two.','Seven point seven two. The ratchet keeps the pressure the same every time.']});
const m2=mic(170,255,26,200,96,12.88,800,{z:27,kn:90});
add({type:'question',command:'Calculate',marks:3,q:'Calculate the reading on this micrometer, in mm. Show each part of your working.',svg:svg(1000,520,rect(30,215,90,80,'#dbe4f0',`stroke="${C.dark}" stroke-width="3"`),m2.body,rect(800,195,90,120,'#94a3b8',`stroke="${C.dark}" stroke-width="3"`),T(500,500,'Scale in millimetres',{color:C.mute})),
 say:'What does this micrometer read? Show each part of your working.',
 model:[{t:'Sleeve: 12 whole mm + 0.5 mm half line = 12.50 mm',mark:'1',say:'Sleeve: twelve, plus the half line, is twelve point five.'},{t:'Thimble: line 38 × 0.01 = 0.38 mm',mark:'1',say:'Thimble: thirty-eight hundredths.'},{t:'12.50 + 0.38 = **12.88 mm**',mark:'1',say:'Add them. Twelve point eight eight millimetres.'}],tip:'Look for the half line first. Missing it loses 0.5 mm.',tipSay:'Check for the half line. It is the classic mistake.'});
// jig fixture
const drill=(x,y,L)=>rect(x-34,y-160,68,50,'#64748b','rx="6"')+rect(x-16,y-110,32,L+110,'#cbd5e1',`stroke="${C.dark}" stroke-width="2"`)+Array.from({length:Math.floor(L/30)},(_,i)=>line(x-16,y+i*30+22,x+16,y+i*30,'#64748b',6)).join('')+pg([[x-16,y+L],[x+16,y+L],[x,y+L+18]],'#cbd5e1');
add({type:'diagram',...K(k2,'Jig or fixture?'),svg:svg(1800,806,hatch('m3b-h2',C.cyan),hatch('m3b-h3',C.violet),
 panel(10,880,'Jig: holds the work AND guides the tool',b(1)),g(b(1),rect(180,600,540,46,'#475569'),path('M210,600V330H690V600H640V390H260V600Z','url(#m3b-h2)',C.cyan,4),rect(262,470,376,130,C.violet,`stroke="${C.dark}" stroke-width="3"`),rect(400,470,100,0,C.bg),
  rect(418,470,64,130,'#0c1426','opacity="0"'),
  `<g data-move="1+1:0,172,1.6">${drill(450,250,162)}</g>`,rect(404,322,28,80,'#e2e8f0',`stroke="${C.dark}" stroke-width="3"`),rect(468,322,28,80,'#e2e8f0',`stroke="${C.dark}" stroke-width="3"`),label(490,340,610,270,'Guide bush',{side:'r'}),label(290,540,150,520,'Work',{side:'l'}),T(450,712,'Every hole lands in the same place, with no marking out',{size:29})),
 panel(910,880,'Fixture: only holds and locates the work',b(2)),g(b(2),rect(1010,600,680,46,'#475569'),rect(1170,440,360,160,C.violet,`stroke="${C.dark}" stroke-width="3"`),rect(1110,470,60,130,'url(#m3b-h2)',`stroke="${C.cyan}" stroke-width="4"`),rect(1530,470,60,130,'url(#m3b-h2)',`stroke="${C.cyan}" stroke-width="4"`),arrow(1060,535,1108,535,{color:C.cyan}),arrow(1640,535,1592,535,{color:C.cyan}),
  `<g data-scale="2+0.8:6,1,1167,440,2">${rect(1167,436,61,22,'#111c33')}</g><g data-move="2+0.8:300,0,2">${rect(1165,230,70,110,'#64748b','rx="6"')+rect(1172,340,56,118,'#cbd5e1',`stroke="${C.dark}" stroke-width="2"`)+[0,1,2].map(i=>line(1172,385+i*30,1228,365+i*30,'#64748b',6)).join('')}</g>`,arrow(1210,200,1490,200),T(1350,176,'Machine controls the path',{size:28,color:C.amber}),label(1140,500,1060,410,'Clamp',{side:'t'}),T(1350,712,'Welding, assembly and CNC machining',{size:29}))),
 say:['A jig holds the work and guides the tool. The drill can only go down the bush, so every part is identical.','A fixture only holds and locates. The machine decides where the cutter goes.','Both need less skill, and make parts interchangeable.']});
// go no go + densitometer
const plug=(x,y,w,t,c)=>rect(x-w/2-30,y-150,w+60,100,'#64748b',`rx="10" stroke="${C.dark}" stroke-width="3"`)+rect(x-w/2,y-50,w,150,c,`stroke="${C.dark}" stroke-width="3"`)+T(x,y-88,t,{size:32,weight:800});
add({type:'diagram',...K(k2,'Go, no-go and the densitometer'),svg:svg(1800,806,hatch('m3b-h4'),
 panel(10,1080,'Go / no-go gauge: hole must be 20.00 to 20.10 mm',b(1)),
 g(b(1),rect(70,430,130,190,'url(#m3b-h4)',`stroke="${C.steel}" stroke-width="4"`),rect(364,430,130,190,'url(#m3b-h4)',`stroke="${C.steel}" stroke-width="4"`),`<g data-move="1+0.8:0,160,1.4">${plug(282,300,156,'GO 20.00',C.green)}</g>`,T(282,690,'Must enter',{size:32,color:C.green,weight:800})),
 g(b(2),rect(600,430,130,190,'url(#m3b-h4)',`stroke="${C.steel}" stroke-width="4"`),rect(894,430,130,190,'url(#m3b-h4)',`stroke="${C.steel}" stroke-width="4"`),`<g data-move="2+0.3:0,30,1">${plug(812,300,176,'NO-GO 20.10',C.red)}</g>`,T(812,690,'Must not enter',{size:32,color:C.red,weight:800}),T(550,752,'Both true: the part is within tolerance',{size:30})),
 panel(1110,680,'Densitometer',b(3)),g(b(3),rect(1170,590,560,26,'#f1f5f9'),[['#06b6d4',1190],['#d946ef',1325],['#eab308',1460],['#111827',1595]].map(([c,x])=>rect(x,570,115,22,c,`stroke="${C.steel}" stroke-width="2"`)).join(''),rect(1240,150,360,130,'#33476F',`rx="16" stroke="${C.cyan}" stroke-width="4"`),rect(1290,175,260,80,'#0B1222','rx="8"'),T(1420,230,'D 1.40',{size:42,color:C.green}),
  path('M1290,280H1340V330H1290Z M1470,280H1520V330H1470Z','#64748b')),g('data-b="3+0.6" data-fx="draw"',path('M1315,332L1400,568','none',C.amber,8),path('M1400,568L1492,334','none','#d946ef',6)),g(b(3),T(1296,450,'Light in',{size:26,color:C.amber,anchor:'end'}),T(1490,450,'Less light back',{size:26,anchor:'start'}),T(1450,690,'Measures ink density on the print',{size:30}),T(1450,740,'so colour stays consistent',{size:28,color:C.mute}))),
 say:['Checking thousands of holes? The go end must fit.','The no-go end must not. Pass or fail, in seconds.','A densitometer shines light on a print and measures what comes back. That is the density of the ink, not the paper.']});
add({type:'question',command:'Explain',marks:4,q:'A factory drills 5000 brackets a day. Explain **two** benefits of checking the holes with a go/no-go gauge.',say:'Explain two benefits of checking five thousand holes a day with a go, no-go gauge.',
 model:[{t:'There is no scale to read, only pass or fail',mark:'1',say:'There is no scale to read,'},{t:'so unskilled staff can check parts quickly on the line.',mark:'1',say:'so anyone can check parts quickly on the line.'},{t:'It tests the upper and lower tolerance limits directly',mark:'1',say:'It tests both tolerance limits directly,'},{t:'so out-of-tolerance brackets are rejected before assembly.',mark:'1',say:'so faulty brackets never reach assembly.'}]});
// =============================== 3.3 ===============================
add({type:'section',ref:'3.3',title:'Communicating design',sub:'One object, drawn every way the exam asks',say:'Next, drawing. One stepped block, drawn every way.'});
{const P=iso(470,380,7.2),cr=(a,c,o='')=>seg(P,a,c,C.steel,3,o);
add({type:'diagram',...K(k3,'Isometric: crate it, then cut it'),svg:svg(1130,806,
 g('data-b="1" data-fx="draw"',seg(P,[60,40,0],[60,40,40],C.amber,7),seg(P,[60,40,0],[60,-10,0],C.steel,3),seg(P,[60,40,0],[-10,40,0],C.steel,3)),
 g(b('1+0.6'),line(470,740,1010,740,C.mute,3,`stroke-dasharray="${D}"`),T(860,722,'30°',{size:32,color:C.amber}),T(330,722,'30°',{size:32,color:C.amber}),line(200,740,470,740,C.mute,3,`stroke-dasharray="${D}"`)),
 g('data-b="2" data-fx="draw"',cr([60,40,40],[0,40,40]),cr([60,40,40],[60,0,40]),cr([0,40,0],[0,40,40]),cr([60,0,0],[60,0,40]),cr([0,40,40],[0,0,40]),cr([60,0,40],[0,0,40])),
 g('data-b="3" data-fx="draw"',seg(P,[30,40,40],[30,40,20],C.amber,5),seg(P,[30,40,20],[60,40,20],C.amber,5),seg(P,[30,40,40],[30,0,40],C.amber,5),seg(P,[60,40,20],[60,0,20],C.amber,5),seg(P,[30,40,20],[30,0,20],C.amber,5),seg(P,[30,0,20],[60,0,20],C.amber,5),seg(P,[30,0,20],[30,0,40],C.amber,5)),
 g(b(4),faces3(P)),g(b('4+0.3'),T(300,60,'60 × 40 × 40 mm',{size:30,color:C.mute}))),
 points:[{h:'Leading corner',t:'Vertical edge first, then base lines at **30°** each way.'},{h:'Crate',t:'Box in the overall size. Measure **true lengths** along the axes.'},{h:'Cut away',t:'Plot the step with coordinates. Never measure an angle.'},{h:'Line in',t:'Firm outline, no hidden faces. Circles become ellipses.'}],
 say:['Start with the leading corner. Base lines leave it at thirty degrees.','Crate the overall size, with true lengths along the axes.','Plot the step, and cut it out.','Line in only what you can see.']});}
{const th=40*Math.PI/180,f=1620/(1/Math.tan(th)+Math.tan(th)),cx=90+f/Math.tan(th),hy=120,d0=86,eye=66;
 const P=(x,y,z)=>{const a=60-x,c=40-y,dp=d0+a*Math.sin(th)+c*Math.cos(th),lt=-a*Math.cos(th)+c*Math.sin(th);return[cx+f*lt/dp,hy+f*(eye-z)/dp]};
 const VL=[90,hy],VR=[1710,hy],to=(p,v,o)=>{const q=P(...p);return line(F(q[0]),F(q[1]),v[0],v[1],C.steel,2.5,o||'')};
 const cr=(a,c)=>seg(P,a,c,C.steel,3);
add({type:'diagram',...K(k3,'Two-point perspective: same block'),svg:svg(1800,806,
 g('data-b="1" data-fx="draw"',line(40,hy,1760,hy,C.cyan,4)),g(b('1+0.5'),circ(...VL,12,C.amber),circ(...VR,12,C.amber),T(90,84,'VP1',{size:30,color:C.amber}),T(1710,84,'VP2',{size:30,color:C.amber}),T(700,92,'Horizon line = eye level',{size:30,color:C.cyan})),
 g('data-b="2" data-fx="draw"',seg(P,[60,40,0],[60,40,40],C.amber,8),to([60,40,0],VL),to([60,40,40],VL),to([60,40,0],VR),to([60,40,40],VR)),
 g('data-b="3" data-fx="draw"',cr([0,40,0],[0,40,40]),cr([60,0,0],[60,0,40]),to([0,40,40],VR),to([60,0,40],VL)),
 g(b('4'),faces3(P)),g(b(2),label(...P(60,40,8),1330,720,'Nearest edge: true height',{size:29})),g(b('4+0.5'),T(300,700,'Verticals stay vertical.\nEverything else converges.',{size:30}))),
 say:['Two-point perspective needs a horizon and two vanishing points.','Draw the nearest edge. Take its top and bottom to both points.','Mark width and depth, drop verticals, and join back to the opposite point.','Cut the step. It looks real, so use it to sell an idea, not to make it.']});}
{const Q=iso(330,420,5.4);
const V=(d,c,o)=>path(d,c+'44',c,6,'stroke-linejoin="round" '+(o||''));
const front=`M${fx(0)},${fz(0)}V${fz(40)}H${fx(30)}V${fz(20)}H${fx(60)}V${fz(0)}Z`;
const pl=(x1,y1,x2,y2,c=C.mute)=>line(x1,y1,x2,y2,c,2.5,'');
add({type:'diagram',...K(k3,'Third-angle orthographic projection'),svg:svg(1800,806,
 faces3(Q),arrow(120,700,205,640,{color:FR}),T(110,742,'Front',{color:FR,size:30}),arrow(620,700,535,640,{color:EN}),T(630,742,'End',{color:EN,size:30}),arrow(330,80,330,170,{color:PL}),T(330,62,'Plan',{color:PL,size:30}),
 g(b(1),V(front,FR),T(fx(30),fz(0)+44,'Front elevation',{color:FR,size:29})),
 g('data-b="2" data-fx="draw"',[[0,40],[30,40],[60,20]].map(([x,z])=>pl(fx(x),fz(z),fx(x),py(40))).join('')),
 g(b('2+0.7'),V(`M${px(0)},${py(0)}H${px(60)}V${py(40)}H${px(0)}Z`,PL),line(px(30),py(0),px(30),py(40),PL,6),T(px(0)-24,py(20)+10,'Plan',{color:PL,size:29,anchor:'end'})),
 g('data-b="3" data-fx="draw"',[[60,0],[60,20],[30,40]].map(([x,z])=>pl(fx(x),fz(z),ex(40),fz(z))).join('')),
 g(b('3+0.7'),V(`M${ex(40)},${fz(40)}H${ex(0)}V${fz(0)}H${ex(40)}Z`,EN),line(ex(40),fz(20),ex(0),fz(20),EN,6),T(ex(20),fz(0)+44,'Right-hand end view',{color:EN,size:29})),
 g('data-b="4" data-fx="draw"',path(`M${px(60)},${py(40)}H${ex(40)}V${fz(40)}M${px(60)},${py(0)}H${ex(0)}V${fz(40)}`,'none',C.mute,2.5),line(px(60)+70-0,py(40)-0,ex(0),py(0),C.green,5)),
 g(b('4+0.8'),T(ex(0)+24,py(20)-10,'45° line\ncarries\ndepth\nacross',{color:C.green,size:27,anchor:'start'}))),
 say:['To make it, a workshop needs true views. Front elevation first.','In third angle, the plan goes directly above. Every edge projects straight up.','The right-hand view goes on the right, at the same heights.','A forty-five degree line carries depth from plan to end view, so all three agree.']});}
// lines and symbol
{const L=(y,n,w,dash,h,u,c=C.ink)=>g(b(n),line(60,y,360,y,c,w,dash?`stroke-dasharray="${dash}"`:''),T(400,y-4,h,{anchor:'start',size:29,weight:800}),T(400,y+32,u,{anchor:'start',size:26,color:C.mute}));
add({type:'diagram',...K(k3,'BS 8888: the language of drawings'),svg:svg(1800,806,panel(10,870,'Line types',b(1)),
 L(150,1,9,'','Thick continuous','Visible outlines and edges'),L(260,1,3,'','Thin continuous','Dimension, projection and hatching'),L(370,'1+1',3,'22 12','Thin dashed','Hidden detail'),L(480,'1+1.3',3,'60 12 10 12','Thin chain','Centre lines and symmetry'),L(590,'1+1.6',8,'60 12 10 12','Thick chain','Cutting plane for a section'),
 g(b(2),T(445,690,'All dimensions in mm. Work from one datum.',{size:29,color:C.amber}),T(445,734,'Ø diameter, R radius. Never repeat a dimension.',{size:27})),
 panel(900,890,'Dimension it, then add the symbol',b(2)),
 g(b(2),path('M1080,400V200H1230V300H1380V400Z',FR+'33',FR,6)),
 g('data-b="2+0.5" data-fx="draw"',line(1080,412,1080,470,C.ink,2.5),line(1380,412,1380,470,C.ink,2.5),line(1392,300,1450,300,C.ink,2.5),line(1392,400,1450,400,C.ink,2.5)),
 g(b('2+1'),arrow(1230,455,1082,455,{color:C.ink,w:2.5,head:16}),arrow(1230,455,1378,455,{color:C.ink,w:2.5,head:16}),T(1230,445,'60',{size:28}),arrow(1435,350,1435,302,{color:C.ink,w:2.5,head:16}),arrow(1435,350,1435,398,{color:C.ink,w:2.5,head:16}),T(1456,360,'20',{size:28,anchor:'start'}),line(1068,200,1010,200,C.ink,2.5),line(1068,400,1010,400,C.ink,2.5),arrow(1025,300,1025,202,{color:C.ink,w:2.5,head:16}),arrow(1025,300,1025,398,{color:C.ink,w:2.5,head:16}),T(1010,310,'40',{size:28,anchor:'end'}),line(1080,188,1080,130,C.ink,2.5),line(1230,188,1230,130,C.ink,2.5),arrow(1155,145,1082,145,{color:C.ink,w:2.5,head:16}),arrow(1155,145,1228,145,{color:C.ink,w:2.5,head:16}),T(1155,134,'30',{size:28})),
 g(b(3),pg([[1150,560],[1150,720],[1310,680],[1310,600]],'none',C.green,6),circ(1480,640,80,'none',C.green,6),circ(1480,640,40,'none',C.green,6),line(1120,640,1580,640,C.green,2.5,'stroke-dasharray="40 10 8 10"'),line(1480,540,1480,740,C.green,2.5,'stroke-dasharray="40 10 8 10"'),T(1345,772,'Third-angle symbol',{size:28,color:C.green}))),
 say:['British Standard eight, eight, eight, eight fixes the line types, so everyone reads a drawing the same way.','Give enough sizes for a third party to make it.','The third-angle symbol is a cut-off cone, with the circles beside its small end.']});}
{const Q=iso(480,275,3.05);
add({type:'question',command:'Draw',marks:6,q:'Draw this bracket in **third-angle** projection: front, plan and right-hand end view. Show hidden detail.',svg:svg(1000,520,qobj(Q),
 arrow(210,480,270,440,{color:FR}),T(196,500,'Front',{color:FR,anchor:'end'}),
 T(60,60,'Overall 80 × 50 × 60',{anchor:'start',size:27}),T(60,98,'Base 20 high',{anchor:'start',size:25,color:C.mute}),T(60,134,'Back wall 20 thick',{anchor:'start',size:25,color:C.mute}),T(60,170,'Slot 20 wide,',{anchor:'start',size:25,color:C.mute}),T(60,202,'20 deep, central',{anchor:'start',size:25,color:C.mute}),T(960,498,'Dimensions in mm',{anchor:'end',size:25,color:C.mute})),
 say:'Draw this bracket in third-angle projection, with hidden detail.',
 model:[{t:'Front elevation: 80 × 60 outline with the slot at the top',mark:'1',say:'Front outline, with the slot.'},{t:'Line across the front, 20 up, for the top of the base',mark:'1',say:'A line for the base.'},{t:'Plan directly **above** the front, 80 × 50',mark:'1',say:'Plan directly above.'},{t:'Wall edge and slot edges shown in the plan',mark:'1',say:'Wall and slot edges.'},{t:'End view on the **right**: an L shape, 50 wide, 60 high',mark:'1',say:'End view, on the right.'},{t:'Slot floor dashed in the end view, because it is hidden',mark:'1',say:'And a dashed slot floor. Watch it built.'}]});}
{const s=5.2,X=930,Y=430,fX=x=>X+x*s,fZ=z=>Y+(60-z)*s,pY=y=>Y-50-(50-y)*s,eX=y=>X+80*s+60+(50-y)*s,Q=iso(360,330,4.3);
const V=(d,c)=>path(d,c+'44',c,6,'stroke-linejoin="round"'),pl=(x1,y1,x2,y2)=>line(x1,y1,x2,y2,C.mute,2.5);
add({type:'diagram',...K(k3,'The answer, view by view'),svg:svg(1800,806,qobj(Q),arrow(120,650,190,600,{color:FR}),T(100,690,'Front',{color:FR,size:29}),arrow(640,650,570,600,{color:EN}),T(655,690,'End',{color:EN,size:29}),
 g(b(1),V(`M${fX(0)},${fZ(0)}V${fZ(60)}H${fX(30)}V${fZ(40)}H${fX(50)}V${fZ(60)}H${fX(80)}V${fZ(0)}Z`,FR),line(fX(0),fZ(20),fX(80),fZ(20),FR,6),T(fX(0)-24,fZ(30),'Front',{color:FR,size:29,anchor:'end'})),
 g('data-b="2" data-fx="draw"',[0,30,50,80].map(x=>pl(fX(x),fZ(60),fX(x),pY(50))).join('')),
 g(b('2+0.7'),V(`M${fX(0)},${pY(0)}H${fX(80)}V${pY(50)}H${fX(0)}Z`,PL),line(fX(0),pY(20),fX(80),pY(20),PL,6),line(fX(30),pY(0),fX(30),pY(20),PL,6),line(fX(50),pY(0),fX(50),pY(20),PL,6),T(fX(0)-24,pY(25),'Plan',{color:PL,size:29,anchor:'end'})),
 g('data-b="3" data-fx="draw"',[[0,50],[20,50],[40,20],[60,20]].map(([z,y])=>pl(fX(80),fZ(z),eX(y),fZ(z))).join('')),
 g(b('3+0.7'),V(`M${eX(50)},${fZ(0)}V${fZ(20)}H${eX(20)}V${fZ(60)}H${eX(0)}V${fZ(0)}Z`,EN),T(eX(25),fZ(0)+40,'End',{color:EN,size:29})),
 g(b('4'),line(eX(20),fZ(40),eX(0),fZ(40),C.red,6,'stroke-dasharray="16 9"'),label(eX(10),fZ(40),eX(8),fZ(60)-110,'Hidden slot floor',{color:C.red,side:'t',size:27}))),
 say:['Front elevation. The base line runs right across.','Project up for the plan. The wall is at the back, so it sits at the top.','Project across for the end view. The front of the base faces left.','The slot floor is hidden, so it is dashed.']});}
// net
{const s=5,X=720,Y=300,x=v=>X+v*s,Q=iso(290,400,5),r=(a,w,c,n)=>g(b(n),rect(x(a),Y,w*s,40*s,c+'55')),Lf=(up)=>{const y=v=>up?Y-v*s:Y+40*s+v*s;return `M${x(0)},${y(0)}V${y(40)}H${x(30)}V${y(20)}H${x(60)}V${y(0)}`};
 const tab=(x1,y1,x2,y2,dx,dy)=>{const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L*26,uy=(y2-y1)/L*26;return pg([[x1,y1],[x1+ux+dx*26,y1+uy+dy*26],[x2-ux+dx*26,y2-uy+dy*26],[x2,y2]],'#33476F',C.mute,3)};
 const yb=Y+40*s;
add({type:'diagram',...K(k3,'Net: unfold the same block'),svg:svg(1800,806,faces3(Q),T(290,710,'Match the colours:\nsame face, new drawing',{size:29,color:C.mute}),
 g(b(3),tab(x(200),Y,x(200),yb,1,0),[[60,20],[80,30],[110,20],[130,30],[160,40]].map(([a,w])=>tab(x(a),Y,x(a+w),Y,0,-1)+tab(x(a),yb,x(a+w),yb,0,1)).join('')),
 g(b(1),rect(x(0),Y,60*s,40*s,'#64748b')),g(b(1),path(Lf(true)+'Z',FR+'66'),path(Lf(false)+'Z',FR+'66')),
 r(60,20,EN,2),r(80,30,PL,2),r(110,20,EN,2),r(130,30,PL,2),r(160,40,EN,2),
 g(b(1),T(x(30),Y+108,'Base',{size:28}),T(x(30),Y-40,'Front',{size:28}),T(x(30),yb+62,'Back',{size:28})),
 g(b(2),T(x(70),Y+108,'End',{size:26}),T(x(95),Y+108,'Step',{size:26}),T(x(120),Y+108,'Riser',{size:26}),T(x(145),Y+108,'Top',{size:26}),T(x(180),Y+108,'Side',{size:26})),
 g('data-b="1+0.2" data-fx="draw"',path(Lf(true),'none',C.ink,6),path(Lf(false),'none',C.ink,6),line(x(0),Y,x(0),yb,C.ink,6)),
 g(b('2+0.3'),line(x(60),Y,x(200),Y,C.ink,6),line(x(60),yb,x(200),yb,C.ink,6),line(x(200),Y,x(200),yb,C.ink,6)),
 g(b('3+0.4'),line(x(200),Y,x(200),yb,C.dark,8)+[60,80,110,130,160,200].map(v=>line(x(v),Y,x(v),yb,'#fff',5,'stroke-dasharray="16 10"')).join('')+line(x(0),Y,x(200),Y,C.dark,8)+line(x(0),Y,x(200),Y,'#fff',5,'stroke-dasharray="16 10"')+line(x(0),yb,x(200),yb,C.dark,8)+line(x(0),yb,x(200),yb,'#fff',5,'stroke-dasharray="16 10"')),
 g(b('3+0.6'),line(1130,150,1230,150,C.ink,6),T(1250,160,'Cut',{anchor:'start',size:28}),line(1360,150,1460,150,C.ink,5,'stroke-dasharray="16 10"'),T(1480,160,'Fold',{anchor:'start',size:28})),
 g(b('4'),T(1230,660,'Tabs angled 45° so they do not foul',{size:29,color:C.amber}),T(1230,710,'Then check: any overlaps? Any missing face?',{size:29}))),
 say:['Now a net. Hinge the front and back off the base.','The other faces run round as one strip. Each width matches an edge of the front view.','Solid lines cut, dashed lines fold, and tabs take the glue.','To translate any drawing, name each face, find its true size, and plot its corners.']});}
// triangulation
{const k=2.7,cx=250,cy=400,p=([x,y])=>[cx+x*k,cy+y*k],c=tri.c.map(p),q=i=>p(tri.q(i));const cor=[[1,[0,1,2,3]],[2,[3,4,5,6]],[3,[6,7,8,9]],[0,[9,10,11,12]]];
 const DX=1295,DY=600,kk=2.75;const all=[...tri.out,...tri.out.slice(1).map(t=>t.map(([x,y])=>[-x,y]))];const dp=([x,y])=>[DX+x*kk,DY+y*kk];
 const tx=620,ty=540,hs=4.2;
add({type:'diagram',...K(k3,'Triangulation: develop awkward shapes'),svg:svg(1800,806,
 panel(10,480,'Plan: square to round',b(1)),g(b(1),pg(c,'#38BDF822',C.cyan,6),circ(cx,cy,36*k,'#111c33',C.violet,6),T(250,620,'A duct joining a square\nhole to a round pipe',{size:28})),
 g('data-b="1+0.8" data-fx="draw"',cor.map(([a,l])=>l.map(i=>line(...c[a].map(F),...q(i).map(F),C.steel,3)).join('')).join('')),
 g(b('2'),line(...c[1].map(F),...q(1).map(F),C.amber,8)),
 panel(510,270,'True length',b(2)),g('data-b="2+0.4" data-fx="draw"',line(560,ty,560+tri.pl*hs,ty,C.amber,8),line(560,ty,560,ty-tri.H*hs,C.cyan,8),line(560,ty-tri.H*hs,560+tri.pl*hs,ty,C.green,8)),
 g(b('2+1'),T(645,ty+44,'Plan length',{size:26,color:C.amber}),T(560,ty-tri.H*hs-22,'Height',{size:26,color:C.cyan,anchor:'start'}),T(645,650,'Sloping side =\ntrue length',{size:27,color:C.green})),
 panel(800,990,'Development: triangles side by side',b(3)),g('',all.map((t,i)=>{const n=i==0?0:i<tri.out.length?i:i-tri.out.length+1;return g(b(`3+${(.3+n*.28).toFixed(2)}`),pg(t.map(dp),i%2?'#38BDF844':'#38BDF822',C.cyan,4))}).join('')),g(b('4'),T(1295,745,'Cut the outline, bend along the lines, join the seam',{size:28}))),
 say:['What about a square duct meeting a round pipe? Split the surface into triangles.','Sloping edges look short in plan. Set plan length against height, and the third side is the true length.','Build each triangle from its true lengths, side by side.','That flat pattern bends into the exact shape.']});}
add({type:'question',command:'Explain',marks:3,q:'A house roof is pitched at 45°. Explain why the slope must **not** be measured as 45° on an isometric drawing.',say:'Explain why a forty-five degree roof must not be measured as forty-five degrees in isometric.',
 model:[{t:'Only lengths along the three isometric axes are true',mark:'1',say:'Only lengths along the three axes are true,'},{t:'so angles are distorted, and 45° would draw the wrong slope',mark:'1',say:'so angles are distorted, and the slope would be wrong.'},{t:'therefore plot the ridge and eaves by coordinates and join them.',mark:'1',say:'So plot the ridge and eaves by coordinates.'}]});
const doc=(l)=>svg(300,190,rect(75,8,150,174,'#e8eef7','rx="8"'),l);
const tl=(y,w=110,c='#64748b')=>line(95,y,95+w,y,c,7);
add({type:'flow',...K(k3,'Report writing: the order that works'),steps:[
 {h:'Summary',t:'Title, then the key finding in brief.',svg:doc(tl(38,110,'#0F172A')+tl(70)+tl(92)+tl(114,70))},
 {h:'Aim and method',t:'What was tested, and how.',b:'1+0.8',svg:doc(tl(38,60,'#0F172A')+circ(130,110,34,'none','#0284c7',8)+line(130,110,130,86,'#0284c7',7)+line(130,110,148,110,'#0284c7',7))},
 {h:'Results',t:'Tables, charts, annotated images.',b:'1+1.6',svg:doc(rect(100,110,24,50,'#0284c7')+rect(136,76,24,84,'#d97706')+rect(172,48,24,112,'#059669')+line(92,162,208,162,'#0F172A',5))},
 {h:'Analysis',t:'What the data means.',b:2,svg:doc(path('M95,150L130,110L160,125L205,50','none','#e11d48',8)+line(92,162,208,162,'#0F172A',5))},
 {h:'Recommend',t:'Conclude, advise, list references.',b:'2+1.6',svg:doc(path('M100,100L135,135L200,60','none','#059669',14))}],
 say:['Reports explain a design too. Summary, aim and method, then results as charts and tables.','Say what they mean, then recommend. Stay formal, and back every claim with data.']});
// =============================== 3.4 adhesives ===============================
add({type:'section',ref:'3.4',title:'Joining techniques',sub:'Adhesives, mechanical fixings, heat and joints',say:'Now, joining. Start with seven adhesives.'});
add({type:'diagram',...K(k4a,'PVA and contact adhesive'),svg:svg(1800,806,
 panel(10,880,'PVA: wood, paper, card, fabric',b(1)),
 g(b(1),`<g data-move="2:0,24,1">${wood(230,240,440,140,false,5)}</g>`,`<g data-move="2:0,-24,1">${wood(230,440,440,140,false,5)}</g>`),
 g(b('1+0.6'),rect(230,404,440,12,'#f8fafc')),g(b('2+0.8'),Array.from({length:14},(_,i)=>path(`M${250+i*31},404v${-20-(i*7)%26}M${259+i*31},416v${20+(i*11)%24}`,'none','#f8fafc',5)).join('')),
 g(b('2'),arrow(450,140,450,232),arrow(450,690,450,592),T(490,186,'Cramp: 30 to 60 min',{anchor:'start',color:C.amber,size:28}),T(490,668,'Full cure: 24 hours',{anchor:'start',color:C.amber,size:28}),label(300,392,150,392,'Glue\nsoaks\ninto\nfibres',{side:'l',size:26})),
 g(b(2),T(450,752,'Strong, but interior grade is not waterproof',{size:29})),
 panel(910,880,'Contact adhesive: laminates, leather, rubber, foam',b(3)),
 g(b(3),rect(1080,520,540,110,C.wood,`stroke="${C.dark}" stroke-width="3"`),grain(1080,520,540,110,false,4),rect(1080,508,540,12,C.amber),
  `<g data-move="4:0,150,0.6">${rect(1080,320,540,26,C.violet)+rect(1080,346,540,12,C.amber)}</g>`,T(1350,295,'Laminate',{size:28,color:C.violet,attr:'data-out="4"'}),T(1350,445,'Coat both, wait until touch dry',{size:29,color:C.amber,attr:'data-out="4"'})),
 g(b('4+0.7'),`<g data-move="4+1:380,0,1.4">${circ(1160,416,52,'#64748b',C.dark,4)+circ(1160,416,12,C.dark)+line(1160,416,1110,300,'#94a3b8',14)}</g>`,T(1350,690,'Instant bond: no second chance to move it',{size:29}),T(1350,740,'Solvent fumes: ventilate, no flames',{size:27,color:C.red}))),
 say:['P V A is water based, and soaks into wood or card.','Cramp it while it sets. The joint ends up stronger than the wood, but interior grade is not waterproof.','Contact adhesive goes on both surfaces. Leave it until touch dry.','Then roll it down. It grabs instantly, so you cannot reposition it.']});
add({type:'diagram',...K(k4a,'Solvent cements weld plastic to itself'),svg:svg(1800,806,
 panel(10,880,'Acrylic cement (Tensol)',b(1)),g(b(1),rect(120,560,640,60,'#38BDF866',`stroke="${C.cyan}" stroke-width="4"`),rect(410,200,60,356,'#38BDF866',`stroke="${C.cyan}" stroke-width="4"`),
  `<g transform="rotate(38 480 548)">${rect(462,330,36,150,'#e2e8f0',`rx="6" stroke="${C.dark}" stroke-width="3"`)+rect(468,380,24,96,C.amber)+rect(474,300,12,34,'#94a3b8')+rect(462,292,36,10,'#94a3b8')+rect(477,480,6,62,'#cbd5e1')}</g>`,label(560,440,650,420,'Fine syringe',{size:27})),
 g('data-b="1+0.7" data-fx="draw"',line(478,557,404,557,C.amber,10)),
 g(b('2'),label(420,557,300,480,'Capillary action\npulls it in',{side:'l',size:27,color:C.amber}),T(450,690,'Surfaces soften and fuse: strong, clear joint',{size:29}),T(450,740,'Acrylic to acrylic only. Gloves and ventilation.',{size:27,color:C.mute})),
 panel(910,880,'Polystyrene cement (HIPS)',b(3)),
 g(b(3),rect(990,170,720,440,'#0c1426','rx="16"'),T(1350,650,'Magnified joint',{size:27,color:C.mute}),
  g('data-move="3+1:0,100,1.8"',[210,255,300].map((y,i)=>chain(1020,1690,y,{phase:i,r:11})).join('')),g('data-move="3+1:0,-100,1.8"',[475,520,565].map((y,i)=>chain(1020,1690,y,{phase:i+1.5,r:11,color:C.violet})).join(''))),
 g('data-b="3" data-fx="fade" data-out="3+2.4"',rect(1000,372,700,28,C.amber,'opacity=".5"')),
 g(b('3+2'),T(1350,706,'Solvent frees the chains, they mix, it evaporates',{size:29}),T(1350,752,'Model kits, vacuum formed parts',{size:27,color:C.mute}))),
 say:['Acrylic cement is a solvent. Run it along a tight joint.','Capillary action pulls it in. The surfaces dissolve together, and set clear.','Polystyrene cement does the same on H I P S. Chains from both sides tangle, the solvent evaporates, and it is one piece.']});
add({type:'diagram',...K(k4a,'Epoxy, hot melt and superglue'),svg:svg(1800,806,hatch('m3b-h5'),
 panel(10,580,'Epoxy resin',b(1)),g(b(1),rect(150,130,70,150,C.cyan,'rx="10"'),rect(380,130,70,150,C.amber,'rx="10"'),T(185,315,'Resin',{size:26}),T(415,315,'Hardener',{size:26})),g('data-b="1+0.3" data-fx="draw"',path('M185,330Q200,430 288,480','none',C.cyan,12),path('M415,330Q400,430 312,480','none',C.amber,12)),
  g(b('1+1.2'),rect(100,500,200,70,'url(#m3b-h5)',`stroke="${C.steel}" stroke-width="4"`),wood(300,500,200,70,false,4),path('M240,500Q300,440 360,500Z',C.green),rect(294,500,12,70,C.green),T(200,612,'Metal',{size:26}),T(400,612,'Wood',{size:26}),T(300,690,'Joins almost anything,\nfills gaps, waterproof',{size:29})),
 panel(610,580,'Hot melt glue',b(2)),g(b(2),`<g data-move="2+0.4:150,0,1.8">${path('M640,240H820L860,270L820,300H760L745,390H700L712,300H640Z','#33476F',C.cyan,4)+rect(600,258,60,24,'#f8fafc')+line(858,272,858,470,C.amber,9)}</g>`,rect(780,476,330,34,'#c9a27a'),T(945,556,'Card packaging',{size:26,color:C.mute})),
  g('data-b="2+0.4" data-fx="draw" data-dur="1.8"',line(858,470,1008,470,C.amber,18)),g(b('2+0.6'),T(900,650,'Sets in seconds, no clamps,\neasily automated.\nWeak if it gets hot.',{size:29})),
 panel(1210,580,'Cyanoacrylate',b(3)),g(b(3),g('data-out="3+1.2"',path('M1470,150H1530V230L1512,290H1488L1470,230Z','#e2e8f0',C.dark,3)),`<g data-move="3+0.2:0,150,0.7">${path('M1500,300Q1482,336 1500,344Q1518,336 1500,300Z',C.cyan)}</g>`,rect(1370,494,260,50,'url(#m3b-h5)',`stroke="${C.steel}" stroke-width="4"`),g(b('3+2'),rect(1410,484,180,10,C.cyan)),ball(1330,430,10,C.cyan),ball(1365,400,8,C.cyan),ball(1655,420,10,C.cyan),ball(1625,385,8,C.cyan),T(1330,380,'Moisture',{size:26,color:C.cyan}),g('data-b="3+1.4" data-fx="fade"',`<g data-move="3+1.6:0,190,0.7">${rect(1410,214,180,80,C.violet,`stroke="${C.dark}" stroke-width="3"`)}</g>`),T(1500,650,'Moisture triggers it: seconds.\nBrittle, poor at gaps.\nBonds skin.',{size:29}))),
 say:['Epoxy is two parts, mixed equally. It fills gaps, and joins unlike materials such as metal to wood.','Hot melt sets as it cools, so no clamping. But heat softens it again.','Cyanoacrylate, or superglue, reacts with moisture in seconds. Great on small, tight parts, but brittle.']});
add({type:'question',command:'Explain',marks:3,q:'A manufacturer bonds a melamine laminate to a chipboard worktop. Name a suitable adhesive and explain why it is suitable.',say:'Name an adhesive to bond laminate to a chipboard worktop, and explain why it is suitable.',
 model:[{t:'Contact adhesive',mark:'1'},{t:'It bonds instantly over a large area when pressed',mark:'1',say:'It bonds instantly,'},{t:'so the sheet needs no cramps while the glue sets.',mark:'1',say:'so there is no need for cramps.'}],tip:'State a property, then what it means for this product.',tipSay:'Property first, then why it matters here.'});
// =============================== mechanical ===============================
add({type:'diagram',...K(k4b,'Screws: cut a thread or fit one'),svg:svg(1800,806,hatch('m3b-h6'),
 panel(10,760,'Wood screw',b(1)),g(b(1),wood(60,330,440,120,false,4),wood(60,452,440,240,false,6,'#A8743C'),
  rect(256,330,48,120,C.bg),pg([[236,330],[324,330],[304,366],[256,366]],C.bg),rect(268,452,24,190,C.bg)),
  g(b('1+0.4'),label(300,420,520,410,'Clearance hole',{size:27}),label(290,600,520,590,'Pilot hole',{size:27}),label(312,342,520,300,'Countersink',{size:27})),
  g(b(2),`<g data-move="2+0.2:0,210,1.8">${pg([[236,120],[324,120],[302,156],[258,156]],'#e2e8f0',C.dark,3)+rect(262,154,36,86,'#cbd5e1',`stroke="${C.dark}" stroke-width="2"`)+screw(280,240,190,16)}</g>`,T(390,752,'Stops splitting, head sits flush',{size:29})),
 panel(790,480,'Machine screw',b(3)),g(b(3),rect(850,420,360,220,'url(#m3b-h6)',`stroke="${C.steel}" stroke-width="4"`),rect(1006,420,48,170,C.bg),Array.from({length:10},(_,i)=>line(1002,430+i*16,1010,438+i*16,C.steel,4)+line(1050,438+i*16,1058,430+i*16,C.steel,4)).join(''),`<g data-move="3+0.3:0,180,1.4">${rect(980,176,100,56,'#e2e8f0',`rx="10" stroke="${C.dark}" stroke-width="3"`)+screw(1030,232,150,20,'#cbd5e1',{par:1})}</g>`,T(1030,690,'Parallel thread',{size:29,weight:800}),T(1030,732,'Fits a tapped hole or nut',{size:27,color:C.mute})),
 panel(1290,500,'Self-tapping screw',b(4)),g(b(4),rect(1340,430,172,18,C.steel),rect(1568,430,172,18,C.steel),rect(1340,450,176,18,shade(C.steel,.7)),rect(1564,450,176,18,shade(C.steel,.7)),`<g data-move="4+0.3:0,180,1.4">${path('M1486,250Q1486,206 1540,206Q1594,206 1594,250Z','#e2e8f0',C.dark,3)+screw(1540,250,150,23,'#cbd5e1',{sh:4})}</g>`,T(1540,690,'Hardened: cuts its own thread',{size:28,weight:800}),T(1540,732,'Sheet metal and plastic',{size:27,color:C.mute}))),
 say:['A wood screw needs a clearance hole, a pilot hole and a countersink.','The thread bites the lower board, and pulls the top one tight.','A machine screw has a parallel thread. It needs a nut, or a tapped hole.','A self-tapping screw is hardened, so it cuts its own thread in sheet.']});
{const nut=(x,y,w=130,h=54,c='#cbd5e1')=>rect(x-w/2,y,w,h,c,`rx="6" stroke="${C.dark}" stroke-width="3"`)+line(x-w/5,y,x-w/5,y+h,'#64748b',3)+line(x+w/5,y,x+w/5,y+h,'#64748b',3);
add({type:'diagram',...K(k4b,'Bolts, nuts and washers'),svg:svg(1800,806,hatch('m3b-h7'),hatch('m3b-h8',C.violet),
 panel(10,760,'Strong, but can be undone',b(1)),g(b(1),rect(110,440,560,60,'url(#m3b-h7)',`stroke="${C.steel}" stroke-width="4"`),rect(110,502,560,60,'url(#m3b-h8)',`stroke="${C.violet}" stroke-width="4"`),rect(362,438,56,126,C.bg),rect(370,230,40,340,'#cbd5e1',`stroke="${C.dark}" stroke-width="3"`),Array.from({length:10},(_,i)=>line(368,246+i*16,412,238+i*16,'#64748b',5)).join(''),nut(390,564,140,54)),
  g(b('1+0.4'),`<g data-move="1+0.6:0,190,1.4">${nut(390,190)+rect(300,246,180,14,C.amber,`stroke="${C.dark}" stroke-width="2"`)}</g>`),g(b('1+2'),label(470,442,590,370,'Washer',{size:28}),label(450,410,560,290,'Nut',{size:28})),
  g(b(2),T(390,690,'Washer spreads load, protects the surface',{size:29}),T(390,736,'Tools: spanner, socket, torque wrench',{size:27,color:C.mute})),
 panel(790,1000,'Choose the right washer and nut',b(2)),
 g(b(2),circ(960,220,66,C.steel,C.dark,3),circ(960,220,32,'#111c33'),T(960,336,'Plain',{size:28})),
 g(b('2+0.6'),path('M1322,198A66,66 0 1 0 1332,226L1300,234A33,33 0 1 1 1294,208Z',C.amber,C.dark,3),T(1270,336,'Spring: resists vibration',{size:28,color:C.amber})),
 g(b('2+1'),path(Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,r=i%2?54:70;return(i?'L':'M')+F(1590+r*Math.cos(a))+','+F(220+r*Math.sin(a))}).join('')+'Z',C.steel,C.dark,3),circ(1590,220,30,'#111c33'),T(1590,336,'Shakeproof',{size:28})),
 g(b(3),line(830,392,1720,392,C.line,3),pg([0,1,2,3,4,5].map(i=>[900+62*Math.cos(i*Math.PI/3),520+62*Math.sin(i*Math.PI/3)]),C.steel,C.dark,3),circ(900,520,26,'#111c33'),T(900,640,'Hex',{size:28}),
  path('M1040,480Q1012,440 1040,440Q1078,460 1080,500H1160Q1162,460 1200,440Q1228,440 1200,480Q1180,520 1160,560H1080Q1060,520 1040,480Z',C.steel,C.dark,3),T(1120,640,'Wing: by hand',{size:28}),
  nut(1370,500,130,70),rect(1325,478,90,24,C.cyan,`rx="6" stroke="${C.dark}" stroke-width="3"`),T(1370,640,'Nyloc: locks',{size:28,color:C.cyan}),
  nut(1610,520,130,54),path('M1556,520A54,58 0 0 1 1664,520Z',C.steel,C.dark,3),T(1610,640,'Dome: tidy',{size:28}),T(1290,732,'Taps cut internal threads, dies cut external threads',{size:28,color:C.mute}))),
 say:['A nut and bolt clamps both parts. Strong, and you can take it apart.','Washers spread the load. Spring washers stop vibration loosening the nut.','Wing nuts tighten by hand. A nyloc nut has a nylon ring that grips the thread.']});}
// rivets
{const X=360,top=430;
add({type:'diagram',...K(k4b,'Rivets: permanent joints in sheet'),svg:svg(1800,806,hatch('m3b-h9'),hatch('m3b-h10',C.violet),
 panel(10,1080,'Pop (blind) rivet: only one side needed',b(1)),
 g(b(1),rect(70,top,X-30-70,34,'url(#m3b-h9)',`stroke="${C.steel}" stroke-width="3"`),rect(X+30,top,260,34,'url(#m3b-h9)',`stroke="${C.steel}" stroke-width="3"`),rect(70,top+36,X-30-70,34,'url(#m3b-h10)',`stroke="${C.violet}" stroke-width="3"`),rect(X+30,top+36,260,34,'url(#m3b-h10)',`stroke="${C.violet}" stroke-width="3"`),T(560,top+118,'Blind side',{size:27,color:C.mute})),
 g(b('1+0.4'),`<path d="M${X-28},${top} L${X-28},${top+70} L${X-28},${top+110} L${X-28},${top+160} L${X-12},${top+160} L${X-12},${top} Z" fill="${C.amber}" stroke="${C.dark}" stroke-width="3" data-morph="2+0.4:M${X-28},${top} L${X-28},${top+72} L${X-66},${top+84} L${X-44},${top+108} L${X-12},${top+108} L${X-12},${top} Z"/>`,`<path d="M${X+28},${top} L${X+28},${top+70} L${X+28},${top+110} L${X+28},${top+160} L${X+12},${top+160} L${X+12},${top} Z" fill="${C.amber}" stroke="${C.dark}" stroke-width="3" data-morph="2+0.4:M${X+28},${top} L${X+28},${top+72} L${X+66},${top+84} L${X+44},${top+108} L${X+12},${top+108} L${X+12},${top} Z"/>`,
  path(`M${X-62},${top}Q${X-50},${top-24} ${X-14},${top-24}V${top}Z M${X+62},${top}Q${X+50},${top-24} ${X+14},${top-24}V${top}Z`,C.amber,C.dark,3),
  g('data-move="2+0.4:0,-52,1.4"',rect(X-10,top+30,20,135,'#e2e8f0',`stroke="${C.dark}" stroke-width="2"`),path(`M${X-26},${top+162}H${X+26}Q${X+22},${top+190} ${X},${top+190}Q${X-22},${top+190} ${X-26},${top+162}Z`,'#e2e8f0',C.dark,3)),
  g('data-move="2+0.4:0,-52,1.4;3:0,-125,0.6"',rect(X-10,top-190,20,222,'#e2e8f0',`stroke="${C.dark}" stroke-width="2"`)),
  g('data-move="3:0,-50,0.8"',path(`M${X-60},180H${X+60}V${top-90}L${X+30},${top-30}H${X+14}V180H${X-14}V${top-30}H${X-30}L${X-60},${top-90}Z`,'#33476F',C.cyan,4))),
 g(b('1+0.8'),label(X+46,250,520,220,'Rivet gun',{size:27}),label(X+44,top-12,540,340,'Rivet body',{size:27}),label(X-14,top+176,200,660,'Mandrel head',{size:27,side:'b',attr:'data-out="2"'})),
 g(b('2'),T(760,300,'1  Drill and insert',{anchor:'start',size:27,color:C.mute}),T(760,360,'2  Gun pulls mandrel',{anchor:'start',size:27,color:C.amber}),T(760,420,'3  Tail bulges',{anchor:'start',size:27,color:C.amber})),
 g(b('3'),T(760,480,'4  Mandrel snaps',{anchor:'start',size:27,color:C.green}),T(550,740,'Fast, permanent, joins unlike sheets. Drill out to remove.',{size:29})),
 panel(1110,680,'Snap head (solid) rivet',b(4)),g(b(4),rect(1160,430,580,40,'url(#m3b-h9)',`stroke="${C.steel}" stroke-width="3"`),rect(1160,472,580,40,'url(#m3b-h10)',`stroke="${C.violet}" stroke-width="3"`),rect(1422,400,56,114,C.amber),path('M1390,512A60,56 0 0 0 1510,512Z',C.amber,C.dark,3),
  path('M1360,512H1388A62,60 0 0 0 1512,512H1540V640H1360Z','#64748b',C.dark,3),g('data-out="4+0.95"',rect(1422,366,56,66,C.amber,`stroke="${C.dark}" stroke-width="3"`)),g(b('4+0.95'),path('M1390,430A60,56 0 0 1 1510,430Z',C.amber,C.dark,3)),`<g data-move="4+0.3:0,110,0.8">${path('M1392,320V170H1508V320A60,56 0 0 0 1392,320Z','#94a3b8',C.dark,3)}</g>`,g(b('4+1.1'),label(1500,340,1570,260,'Rivet set',{size:27})),label(1535,600,1590,610,'Dolly',{size:27}),T(1450,700,'Needs access to both sides',{size:29}),T(1450,744,'Stronger: bridges, aircraft',{size:27,color:C.mute}))),
 say:['A pop rivet needs access from one side only. Drill, and push it through.','Squeeze the gun. It pulls the mandrel, and the head crushes the tail into a bulge.','The mandrel snaps off, and the sheets are clamped for good.','A solid rivet is stronger. A dolly supports one head while you hammer the other to shape.']});}
add({type:'diagram',...K(k4b,'Press fit: held by friction alone'),svg:svg(1130,806,hatch('m3b-h11'),hatch('m3b-h12',C.violet),
 rect(200,680,730,40,'#475569'),rect(270,450,195,230,'url(#m3b-h11)',`stroke="${C.steel}" stroke-width="4"`),rect(665,450,195,230,'url(#m3b-h11)',`stroke="${C.steel}" stroke-width="4"`),
 g('data-move="2:0,228,2"',rect(463,220,204,230,'url(#m3b-h12)',`stroke="${C.violet}" stroke-width="4"`),rect(500,70,130,146,'#64748b',`rx="8" stroke="${C.dark}" stroke-width="3"`)),
 g(b(1),label(660,280,760,240,'Pin: 20.02',{size:30,color:C.violet,attr:'data-out="2"'}),label(662,460,800,370,'Hole: 20.00',{size:30})),g(b('1+0.5'),label(520,140,400,130,'Press ram',{size:30,side:'l',attr:'data-out="2"'})),
 g(b('2+1.8'),label(480,470,390,370,'Pin pressed in',{size:30,side:'l',color:C.violet})),g(b('3'),arrow(370,560,456,560),arrow(760,560,674,560),T(565,770,'The squeeze creates the grip',{size:30,color:C.amber}))),
 points:[{h:'Interference',t:'The part is made slightly **bigger** than its hole.'},{h:'Force it in',t:'Arbor or hydraulic press. Bearings, bushes, gears.'},{h:'Or shrink it',t:'Heat the housing or chill the shaft, then let it settle.'}],
 say:['A press fit makes the part a fraction bigger than its hole.','An arbor press forces it in, and the housing squeezes back.','Friction does the holding. Bearings are fitted like this.']});
// =============================== heat ===============================
add({type:'diagram',...K(k4c,'Welding melts the parent metal'),svg:svg(1800,806,hatch('m3b-h13'),
 panel(10,880,'Oxy-acetylene: flame about 3200 °C',b(1)),
 g(b(1),rect(70,520,760,90,'url(#m3b-h13)',`stroke="${C.steel}" stroke-width="4"`)),
 g(b('1+0.4'),`<g data-scale="1+0.5:9,1,200,520,5">${rect(200,506,50,44,'#cbd5e1')}</g>`,
  `<g data-move="1+0.5:400,0,5">${path('M216,520Q250,578 296,520Z',C.amber)+`<g transform="rotate(-24 200 390)">${flame(200,390,.98)+rect(186,214,28,176,'#b7791f',`stroke="${C.dark}" stroke-width="3" rx="6"`)}</g>`+line(302,512,410,350,'#e2e8f0',10)}</g>`),
 g(b('1+1'),T(230,150,'Oxygen + acetylene\nmixed in the torch',{size:27}),T(770,250,'Filler rod\nadded\nby hand',{size:27})),
 g(b(2),T(450,690,'Repairs, thin steel, pipework',{size:29}),T(450,740,'Flashback arrestors, goggles, chained cylinders',{size:27,color:C.red})),
 panel(910,880,'MIG: electric arc, wire feeds itself',b(3)),
 g(b(3),rect(970,520,760,90,'url(#m3b-h13)',`stroke="${C.steel}" stroke-width="4"`)),
 g(b('3+0.4'),`<g data-scale="3+0.5:9,1,1100,520,5">${rect(1100,504,45,46,'#cbd5e1')}</g>`,`<g data-move="3+0.5:360,0,5">${path('M1112,404H1188L1206,518H1094Z','#A78BFA55')+path('M1112,520Q1150,582 1192,520Z',C.amber)+path('M1100,230H1200V350L1188,404H1112L1100,350Z','#b7791f',C.dark,3)+rect(1144,180,12,280,'#e2e8f0')+path('M1150,460L1136,480L1158,492L1146,516','none','#fef08a',8)}</g>`),
 g(b('4'),T(1350,130,'Wire is both electrode and filler',{size:27}),T(1200,400,'Gas shield\nkeeps air out',{size:27,color:C.violet}),T(1350,690,'Fast, no slag, ideal for robots: car bodies',{size:29}),T(1350,740,'Auto-darkening helmet, gauntlets, extraction',{size:27,color:C.red}))),
 say:[{say:'Welding melts the edges so they fuse into one piece. In oxy-acetylene, a flame makes the pool, and you add filler by hand.',hold:.5},'Good for repairs. Fit flashback arrestors.','M I G strikes an electric arc. The wire feeds automatically, melting as it goes.','Argon or carbon dioxide shields the pool from air. It is quick, and robots do it well.']});
{const y=t=>700-t*.37;
add({type:'diagram',...K(k4c,'Brazing and soldering: only filler melts'),svg:svg(1800,806,hatch('m3b-h14'),
 panel(10,980,'Capillary action fills the joint',b(1)),
 g(b(1),rect(420,150,120,384,'url(#m3b-h14)',`stroke="${C.steel}" stroke-width="4"`),rect(120,546,720,80,'url(#m3b-h14)',`stroke="${C.steel}" stroke-width="4"`),rect(420,534,120,12,'#0c1426')),
 g(b('1+0.5'),label(436,540,280,470,'Flux stops\noxide forming',{side:'l',size:27})),
 g(b(2),`<g transform="rotate(180 480 722)">${flame(480,722,.64)}</g>`,T(600,690,'Heat the joint, not the filler',{size:28,color:C.amber,anchor:'start'}),line(556,530,740,360,C.amber,14),T(760,350,'Filler rod',{anchor:'start',size:27})),
 g('data-b="2+1" data-fx="draw"',line(546,540,414,540,C.amber,12)),g(b('2+2'),path('M540,546V512Q548,540 574,546Z',C.amber),path('M420,546V512Q412,540 386,546Z',C.amber)),
 T(500,770,'Clean, fit closely, flux, heat, feed, cool',{size:28,color:C.mute}),
 panel(1010,780,'Melting temperatures, to scale',b(3)),
 g(b(3),line(1130,y(0),1130,y(1600),C.ink,5),[0,500,1000,1500].map(t=>line(1118,y(t),1142,y(t),C.ink,4)+T(1106,y(t)+9,String(t),{anchor:'end',size:26})).join(''),T(1130,752,'°C',{size:27}),
  rect(1160,y(250),110,70*.37,C.green),T(1290,y(215)+9,'Soft solder 180 to 250: PCBs',{anchor:'start',size:27})),
 g(b(4),rect(1160,y(800),110,200*.37,C.cyan),T(1290,y(690)+16,'Hard (silver) solder\n600 to 800: jewellery',{anchor:'start',size:27}),rect(1160,y(900),110,50*.37,C.amber),T(1290,y(960)-14,'Brazing 850 to 900:\nbrass filler, bike frames',{anchor:'start',size:27})),
 g(b(5),line(1130,y(1500),1760,y(1500),C.red,4,`stroke-dasharray="${D}"`),T(1290,y(1500)+42,'Steel melts: welding',{anchor:'start',size:27,color:C.red}))),
 say:['Brazing and soldering never melt the parent metal. Clean it, fit it closely, add flux.','Heat the joint, not the rod. The filler melts, and capillary action draws it in.','Soft solder melts lowest. Weak, but it conducts, so it suits circuit boards.','Hard soldering uses silver alloy. Brazing uses brass, and is stronger.','Welding is far hotter. Strongest, but it can distort thin parts.']});}
add({type:'question',command:'Explain',marks:3,q:'Explain why soft soldering is used to fix components to a circuit board, instead of brazing.',model:[{t:'Soft solder melts at only about 180 to 250 °C',mark:'1',say:'Soft solder melts at around two hundred degrees,'},{t:'so the heat does not damage the board or components',mark:'1',say:'so the heat does not damage the components.'},{t:'whereas brazing, at over 850 °C, would destroy them.',mark:'1',say:'Brazing, at over eight hundred and fifty, would destroy them.'}],tip:'For soldering and brazing, always say the parent metal does not melt.',tipSay:'Always say the parent metal does not melt.'});
// =============================== wood joints ===============================
{
// mortise and tenon
const mt=(ox)=>{const P=iso(ox,480,1.05),D0=110;const face=(y1,y2,z1,z2)=>[[70,y1,z1],[70,y2,z1],[70,y2,z2],[70,y1,z2]];const f=face(22,48,95,185),ext=[P(70,22,185),P(70+300,22,185),P(70+300,22,95),P(70+300,48,95),P(70,48,95),P(70,48,185)];
 return isoBox(P,0,0,0,70,70,280,W1)+pg(f.map(a=>P(...a)),'#3b2410',C.dark,2)+clipG(ext,`<g data-move="1+0.8:${mv(P,-D0,0,0)},1.6">${isoBox(P,70+D0-62,22,95,64,26,90,'#E6B878')}</g>`)+`<g data-move="1+0.8:${mv(P,-D0,0,0)},1.6">${isoBox(P,70+D0,8,80,90,54,120,W2)}</g>`};
const br=(ox)=>{const P=iso(ox,480,1.05),D0=110,m=`data-move="2+0.3:${mv(P,-D0,0,0)},1.6"`;return isoBox(P,0,0,0,70,70,160,W1)+isoBox(P,0,0,160,70,22,120,W1)+`<g ${m}>${isoBox(P,D0,22,160,72,26,120,'#E6B878')}</g>`+isoBox(P,0,48,160,70,22,120,W1)+`<g ${m}>${isoBox(P,70+D0,0,160,80,70,120,W2)}</g>`};
const hv=(ox)=>{const P=iso(ox,430,1.1),f=(l,c)=>pg(l.map(a=>P(...a)),c,C.dark,2),z=130;
 const up=f([[-32,-32,z],[32,-32,z],[32,-32,z+30],[-32,-32,z+30]],shade(W2,.6))+f([[-32,130,z],[32,130,z],[32,130,z+60],[-32,130,z+60]],shade(W2,.72))+f([[32,-130,z],[32,-32,z],[32,-32,z+30],[32,32,z+30],[32,32,z],[32,130,z],[32,130,z+60],[32,-130,z+60]],shade(W2,.5))+f([[-32,-130,z+60],[32,-130,z+60],[32,130,z+60],[-32,130,z+60]],W2);
 return isoBox(P,-130,-32,0,98,64,60,W1)+isoBox(P,-32,-32,0,64,64,30,W1)+`<g data-move="3+0.3:${mv(P,0,0,-z)},1.6">${up}</g>`+isoBox(P,32,-32,0,98,64,60,W1)};
const dw=(ox)=>{const P=iso(ox,480,1.05),D0=110,m=`data-move="4+0.3:${mv(P,-D0,0,0)},1.6"`;const hole=z=>{const c=P(70,35,z);return `<ellipse cx="${F(c[0])}" cy="${F(c[1])}" rx="11" ry="15" fill="#3b2410"/>`};const dl=z=>{const a=P(70+D0-52,35,z),c=P(70+D0,35,z),h=P(70,35,z),e=P(400,35,z);return clipG([[h[0]-2,h[1]-15],[e[0],e[1]-15],[e[0],e[1]+15],[h[0]-2,h[1]+15]],`<g ${m}>${line(F(a[0]),F(a[1]),F(c[0]),F(c[1]),C.dark,26,'stroke-linecap="round"')+line(F(a[0]),F(a[1]),F(c[0]),F(c[1]),'#F0CB93',21,'stroke-linecap="round"')}</g>`)};
 return isoBox(P,0,0,0,70,70,280,W1)+hole(110)+hole(170)+dl(110)+dl(170)+`<g ${m}>${isoBox(P,70+D0,5,80,90,60,120,W2)}</g>`};
const cap=(x,a,c)=>T(x,640,a,{size:28,weight:800})+T(x,684,c,{size:26,color:C.mute});
add({type:'diagram',...K(k4d,'Frame joints: see them go together'),svg:svg(1800,806,
 panel(10,435,'Mortise and tenon',b(1)),g(b(1),mt(172),cap(227,'Very strong, big glue area','Tables, chairs,\ndoors')),
 panel(465,435,'Bridle',b(2)),g(b(2),br(627),cap(682,'Open slot over a tongue','Frames, table legs')),
 panel(920,435,'Halving',b(3)),g(b(3),hv(1137),cap(1137,'Half cut from each part','Crossing rails, flush faces')),
 panel(1375,415,'Dowel',b(4)),g(b(4),dw(1525),cap(1582,'Pins in matching holes','Flat-pack, with a\ndowelling jig'))),
 say:['In a mortise and tenon, the tongue fits a slot. A large glue area makes it very strong.','A bridle is similar, but the slot is open.','Halving removes half of each piece, so the faces finish flush.','Dowels are glued pins, quick and invisible. A dowelling jig lines up the holes.']});}
{const o=`stroke="${C.dark}" stroke-width="3"`;
const tile=(i,n,t,l,u,art)=>{const x=10+(i%4)*447.5,y=i>3?407:10;return g(b(n,'up'),`<rect x="${x}" y="${y}" width="435" height="389" rx="18" fill="#111c33" stroke="${C.line}" stroke-width="3"/>`,T(x+217,y+48,t,{size:32,color:C.cyan,weight:800}),`<g transform="translate(${x+37} ${y+66}) scale(1.2)">${art}</g>`,T(x+217,y+322,l,{size:27}),T(x+217,y+362,u,{size:26,color:C.mute}))};
const slide=(at,d,c)=>`<g transform="translate(${-d})"><g data-move="${at}:${d}">${c}</g></g>`;
const dv='130,45 180,33 180,87 130,75 130,115 180,103 180,157 130,145',fg='130,50 180,50 180,80 130,80 130,110 180,110 180,140 130,140';
const jn=(z)=>`<polygon points="20,20 130,20 ${z} 130,170 20,170" fill="${W1}" ${o}/><polygon points="280,20 130,20 ${z} 130,170 280,170" fill="${W2}" ${o}/>`;
add({type:'diagram',...K(k4d,'Box and board joints'),svg:svg(1800,806,
 tile(0,1,'Dovetail','Tails lock against pulling','Drawers, quality boxes',jn(dv)),
 tile(1,'1+1.5','Finger (comb)','Large glue area','Machine-cut boxes',jn(fg)),
 tile(2,2,'Housing','Groove across the grain','Shelves',path('M20,110H110V135H190V110H280V175H20Z',W1,C.dark,3)+`<g transform="translate(0 -30)"><g data-move="2+0.5:0,30,0.9">${rect(112,14,76,120,W2,o)}</g></g>`),
 tile(3,'2+1.5','Lap or rebate','Hides some end grain','Cheap drawers',path('M20,85H165V125H235V175H20Z',W1,C.dark,3)+path('M167,20H235V123H167Z',W2,C.dark,3)),
 tile(4,3,'Mitre','Neat 45° cuts, but weak','Picture frames',path('M40,20H240L190,70H40Z',W1,C.dark,3)+path('M242,22V180H192V72Z',W2,C.dark,3)),
 tile(5,'3+1.2','Butt','Glued ends: weakest','Simple boxes',rect(50,65,130,60,W1,o)+rect(182,20,60,150,W2,o)),
 tile(6,4,'Biscuit','Lines up and strengthens','Worktops, carcasses',rect(20,50,130,90,W1,o)+`<ellipse cx="150" cy="95" rx="62" ry="24" fill="#F0CB93" ${o}/>`+`<g transform="translate(80 0)"><g data-move="4+0.6:-80,0,1.2">${rect(152,50,110,90,W2,o)+path('M152,71A62,24 0 0 1 212,95A62,24 0 0 1 152,119Z','#7a4f22',C.dark,2,'stroke-dasharray="7 5"')}</g></g>`),
 tile(7,'4+1.2','Tools','Saws, chisels, mallet,','router, sash cramps',path('M20,70H210V122'+'l-5,9l-5,-9'.repeat(19)+'Z','#cbd5e1',C.dark,2)+rect(20,58,192,14,'#b7791f',o)+path('M212,55H280V150H212Z M232,82V124H260V82Z','#8a5a2b',C.dark,3,'fill-rule="evenodd"'))),
 say:['Dovetails cannot pull apart, so they suit drawers. Finger joints give a big glue area.','A housing carries a shelf. A lap joint hides some end grain.','Mitres look neat but are weak. Butt joints are weakest.','Biscuits line up and strengthen boards.']});}
// KD
{const cam=(cx,cy)=>circ(cx,cy,62,'#cbd5e1',C.dark,4)+path(`M${cx-64},${cy-16}H${cx+4}A20,20 0 0 1 ${cx+4},${cy+16}H${cx-64}Z`,'#0c1426')+line(cx+18,cy-20,cx+18,cy+20,C.dark,8)+line(cx-2+18-20,cy,cx+40,cy,C.dark,8);
add({type:'diagram',...K(k4d,'Knock-down fittings'),svg:svg(1800,806,hatch('m3b-h15',C.wood),
 panel(10,800,'Cam lock',b(1)),
 g(b(1),rect(90,150,110,480,'url(#m3b-h15)',`stroke="${C.wood}" stroke-width="4"`),T(145,664,'Side panel',{size:26,color:C.mute}),
  `<g data-move="1+1:-60,0,1.2">${rect(266,310,470,160,'url(#m3b-h15)',`stroke="${C.wood}" stroke-width="4"`)+rect(264,372,140,36,'#0c1426')+circ(460,390,72,'#0c1426')}</g>`,
  rect(130,378,74,24,'#e2e8f0',`stroke="${C.dark}" stroke-width="2"`),[0,1,2,3].map(i=>line(140+i*16,404,146+i*16,376,'#64748b',5)).join(''),rect(202,380,156,20,'#e2e8f0',`stroke="${C.dark}" stroke-width="2"`),circ(367,390,15,'#e2e8f0',C.dark,3),
  `<g data-move="1+1:-60,0,1.2"><g data-rot="2:-180,460,390,1.4">${circ(460,390,66,'#94a3b8',C.dark,4)+path('M394,372H440A60,60 0 0 1 440,408H394Z','#0c1426')+line(440,390,500,390,C.dark,10)+line(470,360,470,420,C.dark,10)}</g></g>`,
  g('data-out="2+0.2"',circ(367,390,15,'#e2e8f0',C.dark,3),rect(300,381,60,18,'#e2e8f0'))),
 g(b('1+0.4'),label(290,383,300,240,'Cam dowel',{side:'t',size:27}),label(400,340,520,240,'Cam disc',{side:'t',size:27})),
 g(b('2'),path('M480,280A110,110 0 0 1 505,440','none',C.amber,0),arrow(420,520,240,520),T(520,580,'Half turn grips the dowel head',{size:28,color:C.amber}),T(520,622,'and pulls the panel tight',{size:28,color:C.amber}),T(410,745,'Wardrobes and bookcases',{size:28,color:C.mute})),
 panel(830,310,'Barrel nut',b(3)),g(b(3),rect(870,170,80,400,'url(#m3b-h15)',`stroke="${C.wood}" stroke-width="4"`),rect(953,300,160,140,'url(#m3b-h15)',`stroke="${C.wood}" stroke-width="4"`),rect(848,346,22,48,'#e2e8f0'),rect(868,360,190,20,'#cbd5e1',`stroke="${C.dark}" stroke-width="2"`),circ(1035,370,34,C.amber,C.dark,3),circ(1035,370,12,C.dark),T(985,630,'Bolt meets a\ncross dowel.\nBeds, desks',{size:27})),
 panel(1160,310,'Corner block',b('3+0.8')),g(b('3+0.8'),rect(1200,170,60,400,'url(#m3b-h15)',`stroke="${C.wood}" stroke-width="4"`),rect(1262,510,170,60,'url(#m3b-h15)',`stroke="${C.wood}" stroke-width="4"`),path('M1262,508V380H1300L1390,470V508Z',C.cyan,C.dark,3),line(1295,420,1216,420,'#e2e8f0',12),line(1355,480,1355,556,'#e2e8f0',12),T(1315,630,'Plastic block\nscrewed to\nboth panels',{size:27})),
 panel(1490,300,'Insert',b('3+1.6')),g(b('3+1.6'),rect(1540,340,200,230,'url(#m3b-h15)',`stroke="${C.wood}" stroke-width="4"`),rect(1606,340,68,130,C.amber,`stroke="${C.dark}" stroke-width="3"`),[0,1,2,3,4,5].map(i=>line(1600,362+i*18,1680,352+i*18,'#92400e',4)).join(''),rect(1624,230,32,220,'#e2e8f0',`stroke="${C.dark}" stroke-width="2"`),rect(1596,196,88,36,'#cbd5e1',`rx="8" stroke="${C.dark}" stroke-width="3"`),T(1640,630,'Metal thread\nin chipboard,\nplus bolt',{size:27}))),
 say:['Knock-down fittings let customers build flat-pack. In a cam lock, a dowel screws into one panel and slides into the next.','Turn the cam. It grips the dowel head and draws the panels tight.','A barrel nut takes a bolt through a cross dowel. Corner blocks screw to both panels. Inserts and connector bolts suit chipboard.']});}
add({type:'question',command:'Discuss',marks:9,q:'Discuss the use of knock-down fittings, rather than traditional glued joints, in a mass-produced wardrobe.',
 model:[{t:'Ships flat-packed, so more units fit in each lorry',mark:'Point',say:'It ships flat, so more fit on each lorry,'},{t:'cutting transport cost, storage and emissions per unit.',mark:'Link',say:'which cuts transport cost and emissions.'},{t:'Holes are CNC drilled, so no skilled joiner is needed',mark:'Point',say:'Holes are machine drilled, so no skilled joiner is needed,'},{t:'and the customer does the assembly, lowering the price.',mark:'Link',say:'and the customer does the assembly.'},{t:'It comes apart for moving, repair or recycling.',mark:'Point',say:'It also comes apart.'},{t:'But fittings work loose, so the carcass is less rigid than glued dowels or housings.',mark:'Counter',say:'But fittings work loose, so it is less rigid.'},{t:'Chipboard holes crumble if it is rebuilt often, shortening its life.',mark:'Counter',say:'And chipboard holes crumble.'},{t:'Overall they suit price and volume; glued joints suit premium pieces.',mark:'Judge',say:'So they suit volume and price. Glued joints suit premium furniture.'}],
 tip:'Levels marked. Balance both sides, with linked chains.',tipSay:'This is levels marked, so balance both sides.'});
// =============================== 3.5 ===============================
add({type:'section',ref:'3.5',title:'Finishes',sub:'Protect it, improve it, stop it degrading',say:'Last, finishes. They protect, and they sell.'});
{const col=(i,n,t,draw,l1,l2)=>{const x=10+i*358;return panel(x,346,t,b(n))+g(b(n),wood(x+43,360,260,220,false,6),draw(x+43),T(x+173,650,l1,{size:27,weight:700}),T(x+173,724,l2,{size:26,color:C.mute}))};
add({type:'diagram',...K(k5,'Finishes that coat or soak into timber'),svg:svg(1800,806,
 col(0,1,'Paint',x=>g(b('1+0.3'),rect(x,338,260,22,'#94a3b8'),T(x+130,240,'Primer, undercoat,\ntop coat',{size:26}))+g(b('1+1'),rect(x,316,260,22,'#cbd5e1'))+g(b('1+1.7'),rect(x,294,260,22,C.red)),'Opaque colour,\nbut can chip','Doors, toys'),
 col(1,2,'Varnish',x=>rect(x,336,260,24,'#fde68a','opacity=".65"')+line(x+20,230,x+90,358,'#fde68a',5)+line(x+90,358,x+160,230,'#fde68a',5)+T(x+130,200,'Light passes through',{size:26}),'Clear and tough,\nshows the grain','Floors, boat decks'),
 col(2,'2+3','Oil',x=>g('data-b="2+3.4" data-fx="fade"',rect(x,360,260,70,C.amber,'opacity=".45"'),[40,130,220].map(d=>arrow(x+d,300,x+d,400)).join(''),T(x+130,250,'Rubbed in',{size:26})),'Natural look,\nneeds re-oiling','Teak, steel tools'),
 col(3,3,'Sealant',x=>rect(x+116,360,28,220,'#111c33')+`<g data-scale="3+0.3:1,20,${x+130},580,1.2">${rect(x+116,569.5,28,10.5,'#f1f5f9')}</g>`+T(x+130,280,'Fills gaps, seals pores',{size:26}),'Keeps water and\nair out','Baths, MDF edges'),
 col(4,4,'Preservative',x=>g('data-b="4+0.3" data-fx="fade"',rect(x,360,260,220,C.green,'opacity=".4"'),[50,130,210].map(d=>arrow(x+d,270,x+d,352,{color:C.green})).join(''),T(x+130,240,'Forced in by pressure',{size:26})),'Stops rot, fungi\nand insects','Fences, decking')),
 say:['Paint builds in coats: primer, undercoat, top coat.','Varnish is clear, so the grain shows. Oil soaks in, and on steel tools it repels water.','Sealants fill gaps and close pores, so moisture stays out.','Preservatives are forced deep into timber, to stop rot and insects.']});}
// electro
{const SP='M643,330H657V432C702,450 702,548 650,556C598,548 598,450 643,432Z';const tank=(x,w,c)=>path(`M${x},300V600H${x+w}V300`,'none',C.steel,8)+rect(x+4,350,w-8,246,c,'opacity=".3"');
const wire=(x1,x2,y)=>path(`M${x1},300V${y}H${(x1+x2)/2-70}M${x2},300V${y}H${(x1+x2)/2+70}`,'none',C.ink,5)+box((x1+x2)/2-70,y-34,140,68,'DC',{size:30,r:8});
add({type:'diagram',...K(k5,'Electroplating and anodising'),svg:svg(1800,806,
 panel(10,880,'Electroplating: product is the cathode (−)',b(1)),g(b(1),tank(130,640,C.green),wire(250,650,170),rect(215,300,70,240,'#d6d3c4',`stroke="${C.dark}" stroke-width="3"`),T(250,272,'',{}),T(180,272,'+',{size:44,color:C.red,weight:800}),T(720,272,'−',{size:44,color:C.cyan,weight:800}),line(650,300,650,340,C.steel,10)),
 g(b('2+2.2'),path(SP,'none','#e7e5d8',22)),g(b(1),path(SP,'#7b8ba5',C.dark,3),T(250,580,'Nickel anode',{size:26}),T(716,410,'Spoon',{size:25})),
 g(b('2'),[455,480,505,530].map((y,i)=>`<g data-out="2+${(2.2+i*.35).toFixed(2)}"><g data-move="2+${(.1+i*.35).toFixed(2)}:290,0,2.2">${ball(310,y,12,'#e7e5d8')}</g></g>`).join(''),T(450,690,'Thin, bright metal skin: cutlery, taps, jewellery',{size:29}),T(450,740,'Toxic chemicals need careful disposal',{size:27,color:C.red})),
 panel(910,880,'Anodising: product is the anode (+)',b(3)),g(b(3),tank(980,360,C.cyan),wire(1050,1270,170),rect(1025,300,50,240,C.steel,`stroke="${C.dark}" stroke-width="3"`),rect(1250,300,40,240,'#475569',`stroke="${C.dark}" stroke-width="3"`),T(1000,272,'+',{size:44,color:C.red,weight:800}),T(1320,272,'−',{size:44,color:C.cyan,weight:800}),T(1160,440,'Sulfuric\nacid',{size:26}),T(1056,576,'Aluminium',{size:25}),
  rect(1400,150,350,450,'#0c1426','rx="14"'),T(1575,190,'Surface, magnified',{size:26,color:C.mute}),rect(1420,460,310,120,C.steel),T(1575,532,'Aluminium',{size:27,color:C.dark})),
 g(b('3+1'),`<g data-scale="3+1:1,9,1575,460,2">${[0,1,2,3,4,5].map(i=>rect(1420+i*54,440,40,20,'#e2e8f0')).join('')}</g>`,T(1575,250,'Oxide grows, with pores',{size:26})),
 g(b('4'),`<g data-scale="4:1,17,1575,458,1.4">${[0,1,2,3,4].map(i=>rect(1460+i*54,448,14,10,C.violet)).join('')}</g>`),g(b('4+1.4'),rect(1420,266,310,14,C.cyan)),g(b('4'),T(1350,690,'Dye fills the pores, hot water seals them',{size:29}),T(1350,740,'Hard, will not peel: bike parts, phone cases',{size:27,color:C.mute}))),
 say:['In electroplating, the product is the cathode. The plating metal is the anode.','Direct current carries metal ions across, building a thin, bright coat.','Anodising flips it. Aluminium is the anode, in sulfuric acid, so its own oxide layer grows.','The pores take dye, and hot water seals them. It is part of the surface, so it cannot peel.']});}
// powder
add({type:'diagram',...K(k5,'Powder coating, step by step'),svg:svg(1800,806,
 panel(10,1080,'Charged powder is attracted to earthed metal',b(1)),
 g(b(1),path('M90,330H270L340,360V400L270,430H200L180,540H120L140,430H90Z','#33476F',C.cyan,4),T(200,300,'Electrostatic gun',{size:27}),rect(760,190,60,400,C.steel,`stroke="${C.dark}" stroke-width="3"`),line(790,130,790,190,C.ink,5),path('M700,130H1000V230M960,230H1040M974,246H1026M988,262H1012','none',C.ink,5),T(1000,310,'Earth',{size:27}),T(900,450,'Steel\nframe',{size:27,anchor:'start'})),
 g(b(2),Array.from({length:16},(_,i)=>{const side=i%4==3,y=205+i*24,tx=side?836:744,sx=360+(i*37)%60,sy=370+(i%5)*6;return `<g data-move="2+${(i%8*.12).toFixed(2)}:${tx-sx},${y-sy},1.4">${circ(sx,sy,15,C.amber,C.dark,2)+line(sx-7,sy,sx+7,sy,C.dark,3)}</g>`}).join(''),T(540,640,'Like charges repel: an even cloud that wraps round',{size:29}),T(540,690,'Overspray is collected and reused',{size:27,color:C.green})),
 panel(1110,680,'Cured in an oven at about 200 °C',b(3)),
 g(b(3),rect(1200,170,500,380,'#3b1f12',`rx="18" stroke="${C.amber}" stroke-width="6"`),rect(1420,210,60,290,C.steel),`<rect x="1408" y="198" width="84" height="314" rx="12" fill="none" stroke="${C.amber}" stroke-width="16" stroke-dasharray="1 20" stroke-linecap="round" data-out="3+1.4"/>`,[1270,1330,1560,1620].map(x=>path(`M${x},500q-18,-35 0,-70t0,-70t0,-70`,'none',C.red,7)).join('')),
 g(b('3+1.4'),`<rect x="1408" y="198" width="84" height="314" rx="12" fill="none" stroke="${C.green}" stroke-width="16"/>`,T(1450,620,'Melts into one tough skin',{size:29}),T(1450,668,'No runs, no solvent fumes',{size:27,color:C.green}),T(1450,740,'Bike frames, radiators, garden furniture',{size:27,color:C.mute}))),
 say:['Powder coating uses dry polymer, charged at the gun. The clean metal part is earthed.','So the powder is attracted, and wraps round the back too.','Heat melts it into a thick, even skin. No runs, no solvents. But the part must fit the oven.']});
// galvanise cathodic
add({type:'diagram',...K(k5,'Zinc that corrodes so steel does not'),svg:svg(1800,806,hatch('m3b-h16'),
 panel(10,880,'Galvanising: hot-dip in zinc at 450 °C',b(1)),
 g(b(1),`<g data-move="1+0.4:0,210,1.6;2:0,0,1.4">${line(190,90,190,190,C.ink,5)+rect(150,190,80,190,C.steel,`stroke="${C.dark}" stroke-width="3"`)+g(b('1+2'),rect(146,186,88,198,'#e2e8f0',`stroke="${C.dark}" stroke-width="2"`))}</g>`,path('M80,390V620H300V390','none',C.steel,8),rect(84,420,212,196,'#cbd5e1','opacity=".7"'),T(190,662,'Molten zinc',{size:27})),
 g(b(2),rect(370,190,480,430,'#0c1426','rx="14"'),rect(390,430,440,170,'url(#m3b-h16)'),box(550,500,120,52,'Steel',{size:27,sw:0,fill:C.panel}),path('M390,380H570L600,430H390Z M690,380H830V430H660Z','#e2e8f0'),T(480,362,'Zinc',{size:27}),T(640,250,'Scratch',{size:27,color:C.red}),arrow(630,268,630,416,{color:C.red}),T(610,662,'Zinc still corrodes first',{size:27,color:C.green}),T(450,712,'Barriers, lamp posts, nails, buckets',{size:29}),T(450,756,'Durable, but a dull grey finish',{size:27,color:C.mute})),
 panel(910,880,'Cathodic protection: sacrificial anode',b(3)),
 g(b(3),rect(930,250,840,370,'#0e4a6b','opacity=".55"'),path('M960,150H1740V330Q1740,460 1580,460H1120Q960,460 960,330Z','url(#m3b-h16)',C.steel,5),box(1240,250,220,56,'Steel hull',{size:27,sw:0,fill:C.panel}),`<g data-scale="4:0.55,0.45,1350,462,2.5">${rect(1260,462,180,66,'#e2e8f0',`rx="6" stroke="${C.dark}" stroke-width="3"`)}</g>`,T(1350,590,'Zinc or magnesium anode',{size:27})),
 g(b(4),[1190,1510].map((x,i)=>`${arrow(1350+(i?100:-100),430,x+(i?60:-60),380,{color:C.green})}`).join(''),box(1075,322,70,48,'e−',{size:28,color:C.green,sw:0,fill:C.panel}),box(1555,322,70,48,'e−',{size:28,color:C.green,sw:0,fill:C.panel}),T(1350,690,'The anode wastes away, so replace it',{size:29}),T(1350,740,'Ships, pipelines, rigs. Or use an impressed current.',{size:27,color:C.mute}))),
 say:['Galvanising dips clean steel into molten zinc.','Scratch it, and the zinc corrodes first. That is sacrificial protection.','Cathodic protection does this for huge structures. Bolt on a block of more reactive metal.','It gives up electrons and wastes away, so the steel stays sound. An impressed current does the same job.']});
add({type:'question',command:'Explain',marks:4,q:'Motorway barriers are made from steel. Explain **two** reasons why galvanising is a better finish for them than paint.',
 model:[{t:'Zinc is more reactive, so it corrodes before the steel',mark:'1',say:'Zinc is more reactive, so it corrodes first.'},{t:'so scratches from stones or impacts do not start rust.',mark:'1',say:'So scratches do not start rust.'},{t:'The coating is tough and bonded to the steel',mark:'1',say:'The coating is tough and bonded to the steel,'},{t:'so it lasts for decades without lane closures to repaint.',mark:'1',say:'so no lanes shut for repainting.'}]});
// paper
{const bd=(x,y,w,c='#e8d5b5')=>rect(x,y,w,24,c,`stroke="${C.dark}" stroke-width="2"`);
add({type:'diagram',...K(k5b,'Four finishes for paper and board'),svg:svg(1800,806,
 panel(10,435,'Laminating',b(1)),g(b(1),bd(40,408,375),line(228,404,415,404,C.cyan,9),path('M228,404L90,220','none',C.cyan,8),circ(90,200,44,'#0c1426',C.cyan,10),circ(262,340,60,'#94a3b8',C.dark,4),circ(262,492,60,'#64748b',C.dark,4),arrow(300,580,390,580),T(80,130,'Film',{size:27,color:C.cyan}),T(270,250,'Heated rollers',{size:27,color:C.amber}),T(227,650,'Resists water, scuffs\nand tearing',{size:27}),T(227,740,'Harder to recycle',{size:26,color:C.red})),
 panel(465,435,'Varnishing',b(2)),g(b(2),bd(500,470,365),rect(610,450,140,20,'#a5f3fc'),rect(600,160,160,56,'#475569',`rx="8" stroke="${C.violet}" stroke-width="4"`),pg([[620,220],[740,220],[770,446],[590,446]],'#A78BFA33'),T(682,320,'UV lamp',{size:27}),T(682,540,'Glossy spot only',{size:26,color:C.cyan}),T(682,650,'Spot UV makes a logo\nstand out',{size:27}),T(682,740,'Needs exact registration',{size:26,color:C.mute})),
 panel(920,435,'Hot foil blocking',b(3)),g(b(3),bd(955,470,365)),g(b(3),`<g data-move="3+0.3:0,136,0.9;3+1.7:0,0,0.9">${path('M1060,180H1214V270H1180V310H1094V270H1060Z','#b45309',C.dark,3)+T(1137,236,'Hot die',{size:27})}</g>`,`<g data-out="3+1.6">${line(960,452,1315,452,'#fde047',6)}</g>`,T(1137,540,'Metallic foil transfers',{size:26,color:'#fde047'}),T(1137,650,'Luxury look: perfume,\nchocolate, book spines',{size:27}),T(1137,740,'Die adds cost',{size:26,color:C.mute})),g(b('3+1.5'),rect(1094,461,86,11,'#fde047')),
 panel(1375,415,'Embossing',b(4)),g(b(4),`<g data-move="4+0.3:0,92,0.9;4+2:0,0,0.9">${path('M1440,240H1724V350H1642L1626,318H1538L1522,350H1440Z','#64748b',C.dark,3)+T(1582,290,'Female die',{size:27})}</g>`,path('M1440,468H1522L1538,436H1626L1642,468H1724V570H1440Z','#94a3b8',C.dark,3),T(1582,530,'Male die',{size:27,color:C.dark}),`<path d="M1410,428 L1520,428 L1538,428 L1626,428 L1644,428 L1755,428 L1755,448 L1644,448 L1626,448 L1538,448 L1520,448 L1410,448 Z" fill="#e8d5b5" stroke="${C.dark}" stroke-width="2" data-morph="4+0.6:M1410,446 L1520,446 L1536,414 L1628,414 L1644,446 L1755,446 L1755,466 L1644,466 L1628,434 L1536,434 L1520,466 L1410,466 Z"/>`,T(1582,650,'Raised, tactile logo.\nDebossing sinks it.',{size:27}),T(1582,740,'No ink needed',{size:26,color:C.mute}))),
 say:['Laminating bonds plastic film to paper. Tough, but harder to recycle.','Varnish can cover the sheet, or just one spot, cured by U V light.','In hot foil blocking, a heated die presses metallic foil onto the board.','Embossing squeezes the sheet between two dies, raising the image.']});}
add({type:'question',command:'Multiple choice',marks:1,q:'A letterhead has a raised logo with no ink or foil. Which process made it?',options:['Spot UV varnishing','Hot foil blocking','Laminating','Blind embossing'],say:'Which process raises a logo with no ink or foil?',model:[{t:'**D**: blind embossing. Two dies raise the board itself.',mark:'1',say:'D. Blind embossing.'}]});
add({type:'recap',...K('Recap','Lock these in'),cards:[
 {h:'Measure',t:'Vernier 0.02 mm. Micrometer 0.01 mm. A jig **guides**, a fixture only **holds**.'},{h:'Draw',t:'Isometric at 30°. Third angle: plan above, right view on the right.',b:'1+3'},{h:'Glue and fix',t:'Match the adhesive to the material. Pop rivets need one side only.',b:2},{h:'Heat',t:'Welding melts the parent metal. Brazing and soldering do not.',b:'2+2.5'},{h:'Joints',t:'Mortise and tenon for frames, dovetail for drawers, cam locks for flat-pack.',b:3},{h:'Finish',t:'Zinc is sacrificial. Anodise aluminium. Foil and emboss for luxury.',b:'3+2.5'}],
 say:['Measure finer than your tolerance. Put the plan above the front.','Match glue to material. Only welding melts the parent metal.','Choose joints for the load, and finishes for the environment. Then say why.']});
export default {num:3,badge:'Topic 3 · Part 2',title:'Tools, drawing, joining, finishing',chips:['Measuring tools','Technical drawing','Adhesives','Fixings','Welding','Wood joints','Finishes'],intro:'Topic three, part two. Measure it, draw it, join it, finish it.',scenes};
