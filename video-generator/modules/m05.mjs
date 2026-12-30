import {C,svg,g,text,box,arrow,label,cyl,ball,axes,shade} from '../lib/draw.mjs';
// ---------- local helpers ----------
const ln=(d,c=C.ink,w=6,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const fl=(d,f,a='')=>`<path d="${d}" fill="${f}" ${a}/>`;
const rr=(x,y,w,h,r,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const ci=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const at=(x,y,s,...c)=>`<g transform="translate(${x} ${y}) scale(${s})">${c.flat(9).join('')}</g>`;
const rad=d=>d*Math.PI/180;
/** heading + small text panel, with optional leader to (px,py) */
const tag=(x,y,w,h,hd,t,o={})=>{const n=t.split('\n').length,c=o.color||C.cyan,sx=o.px>x+w?x+w:o.px<x?x:x+w/2;return g(o.attr,
 o.px?ln(`M${sx},${y+h/2}L${o.px},${o.py}`,C.mute,3)+ci(o.px,o.py,8,C.amber):'',
 `<g data-box><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${C.panel2}" stroke="${c}" stroke-width="3"/>${text(x+w/2,y+(h-n*33)/2+16,hd,{size:32,weight:800,color:c})}${text(x+w/2,y+(h-n*33)/2+52,t,{size:26,lh:33,weight:500})}</g>`)};
/** front-view person: feet at y, height h */
const person=(x,y,h,c=C.cyan,o={})=>{const u=h/8;return g(o.attr,ci(x,y-7.38*u,.6*u,c),rr(x-.9*u,y-6.6*u,1.8*u,2.95*u,.55*u,c),
 [-1,1].map(s=>ln(`M${x+s*.45*u},${y-4*u}V${y-.36*u}`,c,.76*u)).join(''),
 (o.arms||[-1,1]).map(s=>ln(`M${x+s*1.0*u},${y-6.1*u}L${x+s*1.38*u},${y-3.7*u}`,c,.46*u)).join(''))};
const dim=(x1,y1,x2,y2,c=C.amber,attr='')=>{const v=x1==x2;return g(attr,ln(`M${x1},${y1}L${x2},${y2}`,c,4),[[x1,y1],[x2,y2]].map(([x,y])=>ln(v?`M${x-14},${y}h28`:`M${x},${y-14}v28`,c,4)).join(''))};
const CREAM='#EFE6D2',OAK='#B0793C',INK='#1B2236',PINK='#D9839B',CHR='#C3D0E0';
// ---------- products ----------
const kettle=()=>g('',
 rr(660,640,460,34,14,C.steel),fl('M1062,268C1230,240 1262,330 1240,440C1225,540 1180,590 1092,596L1090,556C1150,548 1176,510 1190,430C1206,340 1180,300 1068,312Z','#2B3654',`stroke="${C.steel}" stroke-width="4"`),
 fl('M740,300L618,268C612,266 610,276 616,284L716,420Z',shade(C.cyan,.62)),
 fl('M742,240H1058C1066,240 1072,246 1074,254L1112,626C1113,634 1106,640 1098,640H702C694,640 687,634 688,626L726,254C728,246 734,240 742,240Z',C.cyan),
 fl('M742,240H820L770,640H702C694,640 687,634 688,626L726,254C728,246 734,240 742,240Z',shade(C.cyan,.78)),
 fl('M772,240C790,196 1010,196 1028,240Z',shade(C.cyan,.6)),rr(870,170,60,34,14,INK,`stroke="${C.steel}" stroke-width="3"`),
 rr(966,330,54,240,22,C.dark,`stroke="${C.ink}" stroke-width="4"`),rr(972,440,42,124,16,'#7DD3FC'),[0,1,2].map(i=>ln(`M1024,${460+i*40}h22`,C.dark,4)).join(''),
 ci(1040,606,22,C.dark),ci(1040,606,10,C.green));
/** juicer standing with feet at y=640, centre x */
const juicer=x=>g('',ln(`M${x-20},330C${x-150},330 ${x-140},420 ${x-150},640`,CHR,17),ln(`M${x+20},330C${x+150},330 ${x+140},420 ${x+150},640`,CHR,17),ln(`M${x+4},360C${x+44},400 ${x+36},500 ${x+42},616`,shade(CHR,.6),15),
 fl(`M${x},450C${x-20},380 ${x-86},330 ${x-86},262C${x-86},200 ${x-40},180 ${x},176C${x+40},180 ${x+86},200 ${x+86},262C${x+86},330 ${x+20},380 ${x},450Z`,CHR),
 [-56,-28,0,28,56].map(k=>ln(`M${x+k*.75},188Q${x+k*1.3},280 ${x+k*.08},428`,shade(CHR,.62),4)).join(''));
const leaf=(x,y,r,c,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0,0C14,-26 50,-30 78,0C50,30 14,26 0,0Z" fill="${c}"/><path d="M4,0H66M24,0L36,-12M24,0L36,12M42,0L52,-9M42,0L52,9" stroke="${INK}" stroke-width="2.5" fill="none"/></g>`;
const morrisTile=(x,y,m)=>`<g transform="translate(${x} ${y})${m?' translate(250 0) scale(-1 1)':''}">`+rr(0,0,250,250,0,'#1F3A4D')+ln('M20,250C10,170 60,150 90,120C120,90 90,40 130,0','#7FA06A',7)+ln('M90,120C130,140 190,130 250,90','#7FA06A',6)
 +leaf(40,190,-40,'#7FA06A')+leaf(100,130,60,'#93B57A',.95)+leaf(104,66,-20,'#7FA06A',.9)+leaf(170,122,-70,'#93B57A',.8)+leaf(30,60,20,'#6E8F5B',.8)
 +[0,72,144,216,288].map(a=>`<ellipse cx="${200+22*Math.cos(rad(a))}" cy="${196+22*Math.sin(rad(a))}" rx="19" ry="15" fill="#C8553D"/>`).join('')+ci(200,196,12,'#EBC36A')
 +[[66,226],[84,214],[60,206]].map(p=>ci(...p,10,'#C8553D')).join('')+'</g>';
const bird=(x,y,m)=>`<g transform="translate(${x} ${y})${m?' scale(-1 1)':''}"><path d="M0,40C-8,0 26,-26 56,-14L84,-6L60,8C62,50 30,74 -4,72L-70,108L-52,66C-30,66 -10,60 0,40Z" fill="#D8B98A"/><path d="M-34,70C-14,34 14,24 34,34C24,60 4,68 -34,70Z" fill="#9C6B3F"/><circle cx="48" cy="-2" r="4" fill="${INK}"/></g>`;
const oakChair=()=>g('',
 [90,370].map(x=>rr(x,120,34,600,8,OAK)+ci(x+17,112,22,shade(OAK,1.15))).join(''),
 [180,270,360].map((y,i)=>fl(`M124,${y}Q247,${y-28} 370,${y}V${y+44}Q247,${y+18} 124,${y+44}Z`,shade(OAK,1.12))).join(''),
 fl('M247,220C236,196 206,206 214,226C220,242 238,250 247,262C256,250 274,242 280,226C288,206 258,196 247,220Z',INK,'transform="translate(0 -36)"'),
 fl('M70,470H424L446,530H48Z','#D9BE86'),[0,1,2,3].map(i=>ln(`M${70-i*5},${484+i*13}H${424+i*5}`,'#A98A50',3)).join(''),ln('M70,470L247,500L424,470M48,530L247,500L446,530','#A98A50',4),
 rr(40,530,414,34,6,shade(OAK,.85)),[48,412].map(x=>rr(x,564,36,170,8,shade(OAK,.92))).join(''),rr(84,640,328,24,6,OAK),
 [[66,547],[430,547],[66,652],[430,652]].map(p=>ci(...p,8,'#5B3A18')).join(''));
const rose=(x,y,s)=>at(x,y,s,ci(0,0,80,PINK),ln('M-78,-10C-40,-70 40,-70 60,-18C74,30 10,62 -24,34C-52,10 -20,-34 14,-22C36,-12 26,18 4,14',INK,9),ln('M-60,40C-20,84 60,70 76,12',INK,9),ln('M-30,-70C0,-50 40,-60 60,-46',INK,7));
const macChair=(x)=>g('',rr(x,60,24,680,3,INK),rr(x+236,60,24,680,3,INK),rr(x,60,260,22,3,INK),
 [0,1,2,3].map(r=>[0,1,2].map(c=>rr(x+60+c*50,100+r*50,40,40,2,(r+c)%2?PINK:INK)).join('')).join(''),
 [0,1,2,3].map(i=>rr(x+50+i*46,316,12,190,2,INK)).join(''),rr(x+24,300,212,18,2,INK),rr(x-14,500,288,52,6,'#8A6FA8'),rr(x-14,548,288,16,2,INK),rr(x+24,650,212,12,2,INK));
const teapot=(x,y,s,gl)=>at(x,y,s,
 g('',rr(-150,150,300,24,4,'#3A4358'),rr(-12,110,24,64,2,'#3A4358')),
 g('',fl('M-170,-20A170,170 0 0 0 170,-20Z',CHR),fl('M-170,-20A170,170 0 0 0 -60,122C-120,80 -128,20 -128,-20Z',shade(CHR,.75)),rr(-170,-34,340,16,2,shade(CHR,.7)),fl('M150,8L240,-40L240,-14L146,46Z',shade(CHR,.85))),
 g('',ci(-20,-62,30,CHR),rr(-58,-46,86,12,2,CHR)),
 g('',ln('M-160,-22C-262,-46 -274,84 -150,70',C.steel,30)+ln('M-160,-22C-262,-46 -274,84 -150,70',INK,22)));
const fan=(x,y,r,n,a0,a1,c1,c2,ri=0)=>{let s='';for(let i=0;i<n;i++){const a=rad(a0+(a1-a0)*i/n),b=rad(a0+(a1-a0)*(i+1)/n),p=(q,t)=>`${(x+q*Math.cos(t)).toFixed(1)},${(y+q*Math.sin(t)).toFixed(1)}`;s+=fl(`M${p(ri,a)}L${p(r,a)}A${r},${r} 0 0 1 ${p(r,b)}L${p(ri,b)}Z`,i%2?c1:c2)}return s};
const chev=(x,y,n,w,c,sw=8,h=w*.6)=>ln('M'+x+','+y+Array.from({length:n*2},(_,i)=>`l${w/2},${i%2?h:-h}`).join(''),c,sw);
const GOLD='#E0B04A',JADE='#1F8A78';
const louis=(c,op,st,deco)=>g('',
 fl('M-86,-190C-86,-300 86,-300 86,-190C86,-90 60,-60 0,-60C-60,-60 -86,-90 -86,-190Z',c,`fill-opacity="${op}" stroke="${st}" stroke-width="8"`),
 deco?`<ellipse cx="0" cy="-172" rx="54" ry="78" fill="#7C3F4E"/>`:'',
 ln('M-52,-66L-60,20M52,-66L60,20',st,11),
 ln('M-84,-140C-130,-130 -140,-110 -136,-86M84,-140C130,-130 140,-110 136,-86',st,11),ln('M-136,-86C-140,-40 -118,-20 -112,26M136,-86C140,-40 118,-20 112,26',st,11),
 fl('M-104,14H104L124,58H-124Z',c,`fill-opacity="${Math.min(1,op+.12)}" stroke="${st}" stroke-width="8" stroke-linejoin="round"`),
 fl('M-124,58H-94L-102,250H-116ZM124,58H94L102,250H116Z',c,`fill-opacity="${op}" stroke="${st}" stroke-width="6"`),fl('M-74,58H-54L-62,212H-70ZM74,58H54L62,212H70Z',c,`fill-opacity="${op}" stroke="${st}" stroke-width="5"`),
 deco?[-60,-30,0,30,60].map(k=>ci(k,-288+Math.abs(k)*.26,9,GOLD)).join('')+[-90,-45,0,45,90].map(k=>ci(k,38,8,GOLD)).join(''):fl('M-60,-210C-50,-262 -10,-272 14,-272C-20,-250 -42,-220 -46,-150Z','#fff','opacity=".55"'));
const squig=(x,y,w,h,f,c)=>{let s=rr(x,y,w,h,4,f);for(let a=x+16,i=0;a<x+w-34;a+=44,i++)for(let b=y+18+(i%2)*16;b<y+h-10;b+=34)s+=ln(`M${a},${b}q7,-12 14,0t14,0`,c,5);return s};
const teardrop=(x,y,s)=>at(x,y,s,fl('M-200,0C-200,-96 -110,-128 -10,-116C120,-100 240,-40 330,0C240,40 120,100 -10,116C-110,128 -200,96 -200,0Z',CHR),
 fl('M-200,0C-200,96 -110,128 -10,116C120,100 240,40 330,0C200,20 60,50 -40,48C-130,46 -196,30 -200,0Z',shade(CHR,.62)),
 fl('M-150,-56C-120,-96 -60,-100 0,-94C-50,-84 -110,-76 -150,-56Z','#fff','opacity=".8"'),[-30,0,30].map(k=>ln(`M${-60+Math.abs(k)},${k}H${250-Math.abs(k)*2.2}`,C.red,8)).join(''));
const memphis=(pop)=>{const a=(b,...c)=>pop?g(`data-b="${b}" data-fx="pop"`,...c):g('',...c);return [
 a('1',squig(370,650,390,86,'#F8FAFC',INK)),
 a('1+0.4',rr(500,500,130,150,0,'#F5C518')),a('1+0.8',rr(250,470,630,32,0,'#EF4444')),
 a('1+1.2',`<polygon points="300,470 352,470 250,290 198,290" fill="#22C1A5"/><polygon points="830,470 778,470 880,290 932,290" fill="#3B82F6"/>`,rr(505,340,120,130,0,'#F472B6')),
 a('1+1.6',rr(170,262,790,30,0,'#F5C518')),a('1+2',ci(565,196,66,'#EF4444'),squig(300,150,110,112,'#22C1A5',INK),`<polygon points="720,262 850,262 785,140" fill="#A78BFA"/>`)]};
const col=(x,y,s)=>at(x,y,s,rr(-120,-20,240,34,6,'#F9A8D4'),rr(-96,14,192,26,4,'#EC7FB9'),ci(-88,40,30,'#F9A8D4'),ci(88,40,30,'#F9A8D4'),ci(-88,40,12,'#9D3F74'),ci(88,40,12,'#9D3F74'),rr(-64,40,128,240,0,'#F9A8D4'),[-40,-14,12,38].map(k=>rr(k-4,48,9,226,4,'#C65C97')).join(''),rr(-90,280,180,28,6,'#EC7FB9'),rr(-116,308,232,28,6,'#F9A8D4'));
const deskFig=()=>g('',
 // chair
 rr(640,520,190,34,14,'#3B4A70'),rr(610,290,40,220,18,'#3B4A70'),rr(722,554,20,110,4,C.steel),ln('M650,690L732,660L814,690',C.steel,12),ci(650,694,12,C.steel),ci(814,694,12,C.steel),ln('M628,500L680,530','#3B4A70',22),
 // person
 ci(752,196,56,C.cyan),ln('M722,300L714,478',C.cyan,92),ln('M724,482L904,486',shade(C.cyan,.85),68),ln('M906,492L910,662',shade(C.cyan,.85),54),ln('M910,684H966',shade(C.cyan,.7),42),
 // desk
 rr(930,424,350,24,6,C.wood),rr(1236,448,24,262,2,shade(C.wood,.7)),rr(964,408,110,16,5,C.steel),
 ln('M734,300L760,408L960,396',C.ink,34),
 rr(1140,160,26,190,8,C.steel),rr(1130,168,14,174,4,'#7DD3FC'),ln('M1166,260H1190V414H1140H1226',C.steel,12),ln('M560,710H1290',C.line,6));
const M=t=>({t,mark:'1'});
// ---------- timeline geometry ----------
const yx=y=>70+(y-1850)*10.4;
const tl=(i,a,b,c,nm,left,beat)=>{const y=54+i*92,w=yx(b)-yx(a);return g(`data-b="${beat}" data-fx="left"`,rr(yx(a),y,w,60,10,c),rr(left?yx(a)-18-nm.length*15.4:yx(b)+10,y+8,nm.length*15.4+8,46,0,C.dark),text(left?yx(a)-18:yx(b)+18,y+41,nm,{size:30,anchor:left?'end':'start'}))};
// ---------- bell ----------
const bx=z=>565+z*130,by=z=>620-430*Math.exp(-z*z/2);
const bell=(a,b)=>{let s='';for(let z=a;z<=b+.001;z+=.05)s+=(s?'L':'M')+bx(z).toFixed(1)+','+by(z).toFixed(1);return s};
const area=(a,b,c,attr)=>fl(bell(a,b)+`L${bx(b)},620L${bx(a)},620Z`,c,attr);
const pLine=(z,s,c,b)=>g(`data-b="${b}"`,ln(`M${bx(z)},620V${by(z)-(z?70:0)}`,c,4,'stroke-dasharray="12 12"'),text(bx(z),668,s,{size:32,color:c,weight:800}));

const loopPos=[0,1,2,3,4].map(i=>[565+300*Math.cos(rad(-90+72*i)),410+290*Math.sin(rad(-90+72*i))]);

export default {num:5,title:'Factors influencing product development',chips:['User centred design','Anthropometrics','Ergonomics','Form and function','Seven movements'],
intro:'Topic five: why products look and work the way they do.',scenes:[
{type:'section',ref:'5.1',title:'User centred design',sub:'Needs, wants and values, purpose, functionality, innovation, authenticity',say:'Start with the user, not the product.'},
{type:'diagram',kicker:'5.1 User centred design',title:'Keep the user at the centre of every stage',svg:svg(1130,806,
 `<ellipse cx="565" cy="410" rx="300" ry="290" fill="none" stroke="${C.amber}" stroke-width="7" stroke-dasharray="26 18" data-dash="60"/>`,
 ci(565,410,122,C.panel2,`stroke="${C.cyan}" stroke-width="4"`),person(565,474,140),text(565,512,'USER',{size:26,weight:800}),
 ['Research','Specify','Design','Make','Evaluate'].map((s,i)=>box(loopPos[i][0]-105,loopPos[i][1]-40,210,80,s,{size:32,stroke:[C.cyan,C.cyan,C.cyan,C.amber,C.green][i],attr:`data-b="1+${(.3+i*.25).toFixed(2)}" data-hi="${i<3?2:i-0}"`}))),
 points:[{h:'Iterative',t:'Test, learn, refine, and go round again.'},{h:'Designing',t:'Research writes the specification; users react to **sketches and models**.'},{h:'Making',t:'Prototypes are tested and **refined** before tooling.'},{h:'Evaluating',t:'Real users test **every specification point**.'}],
 say:['User centred design is a loop, so faults show up while they are cheap to fix.','Designing: interviews and observation shape the specification and first ideas.','Making: each prototype goes back to users, then gets refined.','Evaluating: real users test every specification point, proving it is fit for purpose.']},
{type:'diagram',kicker:'5.1 User centred design',title:'One kettle, seven user centred factors',svg:svg(1800,806,kettle(),
 tag(30,60,450,160,'Needs','Essential: cool handle,\nautomatic switch-off',{px:1190,py:315,attr:'data-b="1"',color:C.amber}).replace('M480,140L1190,315','M480,140L1110,140L1190,315'),
 tag(30,322,450,160,'Wants','Desirable extras:\nblue finish, soft light',{px:760,py:470,attr:'data-b="2"'}),
 tag(30,584,450,160,'Values','Beliefs: repairable,\nfair price, recycled steel',{px:680,py:658,attr:'data-b="3"'}),
 tag(1320,20,450,160,'Purpose','Boils water every day\nin a small kitchen',{attr:'data-b="4"'}),
 tag(1320,222,450,160,'Functionality','Clear level window,\nclean pour, one-hand use',{px:1018,py:400,attr:'data-b="5"'}),
 tag(1320,424,450,160,'Innovation','Sensor heats only\nthe water you need',{px:1040,py:606,attr:'data-b="6"',color:C.green}),
 tag(1320,626,450,160,'Authenticity','Genuine answer to user\nresearch, not a copy',{attr:'data-b="7"',color:C.violet})),
 say:['Needs are essential. A cool handle stops burns.','Wants are desirable, like a colour.','Values are beliefs: ethics, culture, price.','Purpose is the intended job, user and place.','Functionality is how well it does that job.','Innovation is a new approach that works better.','Authenticity is a genuine answer to real users, not a gimmick.']},
{type:'question',command:'Explain',marks:3,q:'Explain **one** benefit of watching older gardeners use a prototype pair of secateurs before production begins.',model:[M('Observation shows problems users may not mention, such as a stiff safety catch'),M('so the catch can be redesigned while it is still only a prototype'),M('which avoids costly tooling changes and gives a product that is fit for purpose.')],tip:'point, because, so what.'},

{type:'section',ref:'5.2',title:'Anthropometrics and ergonomics',sub:'Body data, and how to use it',say:'Now make it fit the body.'},
{type:'diagram',kicker:'5.2 Anthropometrics',title:'Measuring bodies: static and dynamic data',svg:svg(1130,806,
 ln('M60,730H1070',C.line,6),
 g('data-b="1"',person(290,726,580),text(290,784,'At rest',{size:30,color:C.mute})),
 g('data-b="2"',dim(110,150,110,726),text(100,120,'Stature',{size:28,color:C.amber,anchor:'middle'}),dim(212,96,368,96),text(290,74,'Shoulder width',{size:28,color:C.amber}),dim(440,268,440,474),text(462,394,'Arm',{size:28,color:C.amber,anchor:'start'})),
 '<g transform="translate(-75 0)">',g('data-b="1"',person(740,726,580,C.violet,{arms:[-1]}),text(740,784,'In movement',{size:30,color:C.mute})),
 g('data-b="1" data-fx="fade"',g('data-rot="3:-115,812,290,2.4"',ln('M812,290L842,470',C.violet,34),ci(845,486,22,C.violet))),
 g('data-b="3+0.2" data-fx="draw" data-dur="2.2"',ln('M851,484A198,198 0 0 0 970,172',C.amber,6)),
 '</g>',g('data-b="3+1.6"',text(1040,330,'Reach\nenvelope',{size:28,color:C.amber}))),
 points:[{h:'Anthropometrics',t:'The **measurements** of the human body.'},{h:'Static data',t:'Body at rest: height, hand breadth, sitting height.'},{h:'Dynamic data',t:'Body moving: **reach**, grip strength, joint range.'},{h:'Ergonomics',t:'**Using** that data so products are comfortable, efficient and safe.'}],
 say:['Anthropometrics is the data: measurements of the human body.','Static data is taken at rest, like stature.','Dynamic data is taken in movement, like arm reach.','Ergonomics applies that data for comfort, efficiency and safety.']},
{type:'diagram',kicker:'5.2 Anthropometrics',title:'Percentiles: who fits, who does not',svg:svg(1130,806,
 area(-1.645,1.645,C.green,'fill-opacity=".3" data-b="3" data-fx="fade"'),area(-3.2,-1.645,C.red,'fill-opacity=".65" data-b="4" data-fx="fade"'),area(1.645,3.2,C.red,'fill-opacity=".65" data-b="4" data-fx="fade"'),
 `<path d="${bell(-3.2,3.2)}" fill="none" stroke="${C.cyan}" stroke-width="8" data-b="1" data-fx="draw" data-dur="1.8"/>`,
 ln('M110,620H1020',C.ink,5),text(565,740,'Body measurement, such as stature',{size:28,color:C.mute}),
 pLine(0,'50th',C.ink,'1+1.2'),pLine(-1.645,'5th',C.amber,'2'),pLine(1.645,'95th',C.amber,'2+0.4'),
 g('data-b="3+0.3"',`<g data-box><rect x="465" y="420" width="200" height="110" rx="14" fill="${C.panel}" stroke="${C.green}" stroke-width="3"/>${text(565,496,'90%',{size:58,weight:900,color:C.green})}</g>`),
 g('data-b="4+0.3"',text(200,520,'5% too small',{size:28,color:C.red}),text(930,520,'5% too large',{size:28,color:C.red}))),
 points:[{h:'50th percentile',t:'The average. Most people cluster around it.'},{h:'Percentile',t:'The percentage of people **below** that size.'},{h:'Design for 5th to 95th',t:'Fits **90%** of the target market at a sensible cost.'},{h:'Outliers',t:'Outside the range. They may need a special size.'}],
 say:['Plot a body measurement and you get a bell curve, with the average in the middle.','A percentile is the share of people who are smaller.','Designing from the fifth to the ninety-fifth fits ninety per cent of users.','The extremes are left out, because fitting everyone is bulky and expensive.']},
{type:'diagram',kicker:'5.2 Anthropometrics',title:'Which percentile do you choose?',svg:svg(1800,806,
 [20,615,1210].map((x,i)=>g(`data-b="${i+1}" data-fx="fade"`,rr(x,20,570,766,18,C.panel,`stroke="${C.line}" stroke-width="3"`),text(x+285,76,['Clearance: doorway','Reach: high shelf','Adjustable: seat'][i],{size:36,weight:800,color:C.cyan}),ln(`M${x+30},640H${x+540}`,C.line,6))),
 // door
 g('data-b="1" data-fx="fade"',rr(210,130,300,510,0,C.wood),rr(240,164,240,476,0,C.dark),ln('M60,190H480',C.amber,4,'stroke-dasharray="14 12"'),
  g('data-move="1+0.8:225,0,2"',person(135,638,438,C.cyan)),person(515,638,1,C.cyan)),
 box(50,672,510,84,'95th: the tallest get through',{size:30,stroke:C.green,attr:'data-b="1+1.4"'}),
 // shelf
 g('data-b="2" data-fx="fade"',rr(900,238,250,18,4,C.wood),rr(1040,172,60,66,8,C.violet),ln('M1150,120V640',C.line,10),
  person(820,638,340,C.cyan,{arms:[-1]}),g('data-rot="2+0.7:-158,862,378,1.6"',ln('M862,378L880,484',C.cyan,20),ci(882,492,13,C.cyan)),
  ln('M690,256H900',C.amber,4,'stroke-dasharray="14 12"')),
 box(645,672,510,84,'5th: the shortest can reach',{size:30,stroke:C.green,attr:'data-b="2+1.4"'}),
 // seat
 g('data-b="3" data-fx="fade"',ln('M1270,360H1620M1270,480H1620',C.amber,4,'stroke-dasharray="14 12"'),text(1690,370,'95th',{size:30,color:C.amber}),text(1690,490,'5th',{size:30,color:C.amber}),
  rr(1433,520,34,96,4,C.steel),ln('M1350,634L1450,606L1550,634',C.steel,16),
  g('data-move="3+0.6:0,-120,1.4;3+2.4:0,-50,1"',rr(1441,512,18,190,2,CHR,'visibility="hidden"'),rr(1442,506,16,130,2,CHR),rr(1330,480,240,34,14,C.cyan),rr(1318,300,34,190,14,C.cyan)),rr(1433,560,34,60,4,C.steel)),
 box(1240,672,510,84,'5th to 95th: cover the range',{size:30,stroke:C.green,attr:'data-b="3+1.4"'})),
 say:['For clearance, use the ninety-fifth percentile. If tall people fit, everyone does.','For reach, use the fifth. If short arms get there, long arms can too.','For anything adjustable, like a seat, cover the fifth to the ninety-fifth.']},
{type:'question',command:'Calculate',marks:2,q:'A rowing machine suits users from the 5th to the 95th percentile for leg length. A gym has 1,240 members. Calculate how many members are likely to fall **outside** this range.',think:9,
 say:'A rowing machine suits users from the fifth to the ninety-fifth percentile for leg length. A gym has twelve hundred and forty members. Calculate how many are likely to fall outside this range.',
 model:[{t:'5% below + 5% above = **10%** excluded',mark:'1',say:'Five per cent below, plus five per cent above, is ten per cent.'},{t:'0.10 × 1,240 = **124 members**',mark:'1',say:'Ten per cent of the members is one hundred and twenty-four.'}],tip:'show the working, as each line can earn a mark.'},
{type:'diagram',kicker:'5.2 Anthropometrics',title:'Where the data comes from and goes to',svg:svg(1800,806,
 box(40,70,480,130,'BSI and ISO\nBS EN ISO 7250',{size:32,attr:'data-b="1" data-fx="left"'}),box(40,248,480,130,'Adultdata, Childata\ngovernment surveys',{size:32,attr:'data-b="1+0.8" data-fx="left"'}),box(40,426,480,130,'WHO growth data,\nsizing surveys',{size:32,attr:'data-b="2" data-fx="left"'}),box(40,604,480,130,'Books and software,\nor measure your users',{size:32,attr:'data-b="2+0.8" data-fx="left"'}),
 [135,313,491,669].map((y,i)=>arrow(530,y,712,350+i*34,{attr:`data-b="${['1','1+0.8','2','2+0.8'][i]}"`,color:C.cyan,w:5})),
 cyl(840,270,115,270,C.cyan),text(840,410,'Body\ndata',{size:40,weight:900}),
 [120,403,686].map((y,i)=>arrow(968,350+i*50,1120,y,{attr:`data-b="${['3','3+0.8','4'][i]}"`,w:5})),
 g('data-b="3"',rr(1140,20,620,200,16,C.panel,`stroke="${C.line}" stroke-width="3"`),rr(1180,90,200,16,3,C.wood),rr(1190,106,14,90,0,C.steel),rr(1356,106,14,90,0,C.steel),dim(1410,90,1410,196),text(1440,110,'Worktops:\nabout 900 mm',{size:30,anchor:'start',lh:42})),
 g('data-b="3+0.8"',rr(1140,303,620,200,16,C.panel,`stroke="${C.line}" stroke-width="3"`),rr(1180,372,130,64,30,C.amber),[0,1,2,3].map(i=>ln(`M${1204+i*26},380v48`,shade(C.amber,.6),6)).join(''),rr(1306,392,96,22,6,C.steel),text(1440,393,'Tool handles:\ngrip diameter',{size:30,anchor:'start',lh:42})),
 g('data-b="4"',rr(1140,586,620,200,16,C.panel,`stroke="${C.line}" stroke-width="3"`),[36,88,120,84,34].map((h,i)=>rr(1172+i*46,726-h,38,h,4,i==2?C.green:C.cyan)+text(1191+i*46,762,['XS','S','M','L','XL'][i],{size:24})).join(''),text(1440,676,'Clothing: sizes\nand stock ratios',{size:30,anchor:'start',lh:42}))),
 say:['Sources include British Standards, I S O, and government surveys.','Add World Health Organization data, sizing surveys, or your own measurements.','The data sets worktop heights, handle diameters and seat sizes.','In clothing it predicts demand. Most people sit near the middle, so stock more mediums.']},
{type:'diagram',kicker:'5.2 Ergonomics',title:'Ergonomic factors at a workstation',svg:svg(1800,806,deskFig(),
 g('data-b="1+0.5" data-fx="draw"',ln('M806,190L1124,176',C.amber,5)),
 g('data-b="3" data-fx="fade"',fl('M1010,30H1090L1190,150H910Z',C.amber,'opacity=".18"'),rr(1000,14,100,20,8,C.amber)),
 tag(30,60,470,170,'Physical','Fit, posture, reach, grip,\nforce, vibration, strain',{px:706,py:360,attr:'data-b="1"'}),
 tag(30,560,470,170,'Safety and inclusion','Older, disabled and\nyoung users included',{px:648,py:530,attr:'data-b="5"',color:C.green}),
 tag(1320,318,450,170,'Interface','Position, size, grouping\nand feedback of controls',{px:1020,py:414,attr:'data-b="2"'}),
 tag(1320,60,450,170,'Environment','Light, glare, noise,\nheat, air, space',{px:1092,py:26,attr:'data-b="3"',color:C.amber}),
 tag(1320,576,450,170,'Cognitive','Easy to understand,\nfew errors',{attr:'data-b="4"',color:C.violet}),
 g('data-b="4" data-fx="pop"',ci(752,196,40,C.panel),text(752,214,'?',{size:52,weight:900,color:C.violet}))),
 say:['Physical: screen at eye level and back supported, so no strain builds up.','Interface: controls are grouped, within reach, and give feedback you can feel, see or hear.','Environment: lighting, glare, noise and temperature.','Cognitive: easy to understand means fewer mistakes.','Safety and inclusion: tested with user trials, mock-ups and digital human models.']},
{type:'diagram',kicker:'5.2 Ergonomics',title:'Inclusive design: the fat, soft handle',svg:svg(1130,806,'<g transform="translate(45 0)">',
 g('data-b="1"',rr(150,186,560,26,10,C.steel),fl('M710,170L880,150C920,150 920,248 880,248L710,228Z',shade(C.steel,.8)),rr(748,188,120,22,8,C.dark),text(430,90,'Thin metal handle',{size:34,color:C.red}),
  [290,330,370].map(x=>arrow(x,120,x,180,{color:C.red,w:9,head:26})),arrow(330,284,330,220,{color:C.red,w:9,head:26}),text(560,276,'Force on a small area',{size:28,color:C.red})),
 g('data-b="2"',fl('M130,540C130,470 220,452 420,462C600,470 690,486 712,510V570C690,594 600,610 420,618C220,628 130,610 130,540Z','#2C3550',`stroke="${C.green}" stroke-width="5"`),[0,1,2,3,4].map(i=>ln(`M${560+i*24},496v88`,C.green,7)).join(''),fl('M712,520L880,492C920,492 920,590 880,590L712,560Z',C.steel),rr(752,530,116,22,8,C.dark),
  [200,280,360,440,520].map(x=>arrow(x,400,x,452,{color:C.green,w:5,head:16})+arrow(x,684,x,630,{color:C.green,w:5,head:16})),text(430,370,'Thick, oval, soft-grip handle',{size:34,color:C.green}),text(430,740,'Same force, larger area, no slipping when wet',{size:28,color:C.green})),'</g>'),
 points:[{h:'The problem',t:'A thin peeler hurts hands with **arthritis**.'},{h:'OXO Good Grips, 1990',t:'Synthetic rubber handle **spreads the force** and stays grippy.'},{h:'Inclusive design',t:'Made for weak grips, easier for **everyone**, so it sells to all.'}],
 say:['Sam Farber saw his wife, who had arthritis, struggling with a thin metal peeler.','His nineteen-ninety OXO Good Grips range used fat, soft rubber handles, which spread the load.','That is inclusive design. Solve the hardest case, and it works better for everybody.']},
{type:'question',command:'Explain',marks:4,q:'Explain **two** ergonomic factors to consider when designing the controls of a cooker hob for older users.',model:[M('**Position:** controls should be at the front edge'),M('so users do not have to reach over hot pans.'),M('**Feedback:** each dial should click between large, high-contrast settings'),M('so users with weaker sight or grip can tell the heat level and avoid mistakes.')],tip:'two separate factors, each with its own linked reason.'},

{type:'section',ref:'5.3',title:'Form versus function',sub:'Aesthetics, ergonomics and anthropometrics together',say:'Next, the argument at the heart of design: looks, or use?'},
{type:'diagram',kicker:'5.3 Aesthetics',title:'Three influences on one product',svg:svg(1130,806,
 ln('M330,460V420C330,60 800,60 800,420V460',C.steel,20),ln('M345,330C360,100 770,100 785,330',C.cyan,40),
 g('data-move="1+0.5:0,46,1;1+1.8:0,-20,1"',[[330,-1],[800,1]].map(([x,s])=>rr(x-11,410,22,70,4,C.steel)+rr(x-(s<0?60:44),460,104,190,46,INK,`stroke="${C.cyan}" stroke-width="7"`)+rr(x+(s<0?40:-84),474,46,162,22,C.violet)).join('')),
 g('data-b="1"',dim(255,330,255,450),text(150,376,'Slides to\nfit heads',{size:28,color:C.amber}),text(565,60,'Anthropometrics',{size:32,color:C.amber,weight:800})),
 label(404,560,520,560,'Soft cushion',{attr:'data-b="2"',color:C.violet}),g('data-b="2"',text(610,522,'Ergonomics',{size:32,color:C.violet,weight:800})),
 g('data-b="3"',text(565,300,'Aesthetics',{size:32,color:C.cyan,weight:800}),text(565,346,'Form, colour, texture,\nproportion, sound, feel',{size:28}),ln('M565,262V168',C.mute,3),ci(565,164,8,C.amber)),
 g('data-b="6"',box(140,708,850,72,'Each choice changes materials, process and cost',{size:30,stroke:C.green}))),
 points:[{h:'Design',t:'Body data sets **shape, size and layout**.',b:4},{h:'Development',t:'Models and user trials **refine** comfort and look.',b:5},{h:'Manufacture',t:'Finishes, soft parts and adjusters decide **processes and cost**.',b:6}],
 say:['Take headphones. Head size data sets how far the band slides.','Ergonomics gives soft cushions for long wear.','Aesthetics is the appeal to the senses, even sound.','In design, these set the shape and layout.','In development, user trials refine them.','In manufacture, they decide materials, finishes, processes and cost.']},
{type:'diagram',kicker:'5.3 Form and function',title:'Which comes first?',svg:svg(1800,806,
 ln('M900,30V776',C.line,4),
 g('data-b="1"',text(450,66,'Form follows function',{size:42,weight:900,color:C.green}),
  g('data-rot="1+0.8:-24,250,330,1.2"',fl('M250,310H508C540,310 556,326 566,350H250Z',CHR)),g('data-rot="1+1.2:62,646,330,1.2"',fl('M646,312H470V344H646Z',shade(CHR,.8)),fl('M470,304L436,312V344L470,352Z',shade(CHR,.8))),g('data-rot="1+1.6:-120,646,330,1.2"',ln('M640,330H540l-10,12l-10,-24l-10,24l-10,-24l-10,24',CHR,9)),
  rr(200,298,500,92,46,C.red),rr(228,312,444,16,8,'#fff','opacity=".25"'),ci(250,344,12,C.steel),ci(646,344,12,C.steel)),
 g('data-b="2"',text(450,560,'Purpose decides the shape',{size:32}),tag(60,600,370,170,'Gains','Efficient, honest,\neasy to make',{color:C.green}),tag(470,600,370,170,'Risks','Can look plain\nor cold',{color:C.red})),
 g('data-b="3"',text(1350,66,'Form over function',{size:42,weight:900,color:C.amber}),at(1350,-26,.8,juicer(0),g('data-b="3+1.4"',ln('M-20,330C-150,330 -140,420 -150,640','#FBBF24',7,'stroke-dasharray="14 14" data-dash="60"'))),g('data-b="3+0.8"',ln('M1350,340V486','#FBBF24',7,'stroke-dasharray="14 12" data-dash="90"')),rr(1316,440,68,52,8,'#7DD3FC','opacity=".5"')),
 g('data-b="4"',text(1350,560,'Appearance or statement decides the shape',{size:32}),tag(960,600,370,170,'Gains','Iconic, collectable,\npremium price',{color:C.green}),tag(1370,600,370,170,'Risks','Awkward to use,\nhold or clean',{color:C.red}))),
 say:['Form follows function: Louis Sullivan\'s phrase, adopted by the Bauhaus. A pocket knife is shaped by its jobs.','That is efficient and simple to manufacture, but can look plain.','Form over function puts the look first. On this lemon squeezer, juice runs down the legs.','You gain shelf appeal and a higher price, but lose convenience.']},
{type:'question',command:'Discuss',marks:6,q:'A smart speaker has a seamless gloss glass top with hidden touch controls. Discuss how aesthetics and ergonomics may conflict in this product.',
 model:[{t:'The seamless top looks sleek and premium, which attracts buyers.',mark:'For'},{t:'However, hidden controls give no tactile feedback, so they are hard to find in the dark or with poor sight.',mark:'Against'},{t:'Gloss glass also shows fingerprints and glare, so the clean look is soon lost.',mark:'Against'},{t:'Yet a flat top wipes clean easily, so the two do not always conflict.',mark:'For'},{t:'A raised ring and soft backlight could keep the style and restore usability.',mark:'Judge'}],tip:'a discussion needs both sides, linked to this product.'},

{type:'section',ref:'5.4',title:'Design movements',sub:'Seven styles, seven designers',say:'For each movement, learn the date, idea, look and designer.'},
{type:'diagram',kicker:'5.4 Design movements',title:'Each movement reacts to the one before',svg:svg(1800,806,
 [1850,1875,1900,1925,1950,1975,2000].map(y=>ln(`M${yx(y)},30V706`,C.line,2)+text(yx(y)+(y==1850?14:0),752,String(y),{size:28,color:C.mute})).join(''),ln('M60,706H1750',C.ink,5),
 tl(0,1860,1910,'#7FA06A','Arts and Crafts: William Morris',0,1),tl(1,1890,1910,PINK,'Art Nouveau: Charles Rennie Mackintosh',0,'1+1'),tl(2,1919,1933,C.steel,'Bauhaus Modernist: Marianne Brandt',0,2),tl(3,1920,1939,GOLD,'Art Deco: Eileen Gray',0,'2+0.7'),tl(4,1930,1959,C.cyan,'Streamlining: Raymond Loewy',0,'2+1.4'),tl(5,1970,2010,C.violet,'Post Modernism: Philippe Starck',1,3),tl(6,1981,1987,C.red,'Memphis: Ettore Sottsass',1,'3+0.7')),
 say:['First, two movements answer ugly factory goods with craft and nature.','Between the wars, designers embrace the machine.','From the nineteen seventies, Post Modernism and Memphis rebel, and bring back colour and jokes.']},
{type:'diagram',kicker:'5.4 Arts and Crafts, c.1860 to 1910',title:'William Morris: honest, handmade, natural',svg:svg(1130,806,oakChair(),
 g('data-b="2"',morrisTile(570,110,0),morrisTile(820,110,1),morrisTile(570,360,0),morrisTile(820,360,1),bird(700,330,0),bird(940,330,1),`<rect x="570" y="110" width="500" height="500" fill="none" stroke="${OAK}" stroke-width="12"/>`,text(820,664,'Repeating leaves, birds, flowers',{size:28})),
 g('data-b="3"',label(430,547,520,716,'Visible pegged joints in oak',{side:'r'}))),
 points:[{h:'Why',t:'Reaction to **shoddy mass production** and grim factory work.'},{h:'Look',t:'Stylised nature, **repeating pattern**, medieval influence.'},{h:'Philosophy',t:'**Truth to materials**, honest construction, handcraft.'},{h:'Contradiction',t:'Art for everyone, but handmade was **expensive**.'}],
 say:['Victorian factories poured out shoddy goods, so Morris championed the craftsman.','Look for stylised leaves, birds and flowers, as in his Strawberry Thief fabric.','Local oak, visible joints, nothing faked.','The catch: he wanted good design for all, but only the wealthy could afford it.']},
{type:'diagram',kicker:'5.4 Art Nouveau, c.1890 to 1910',title:'Mackintosh: whiplash curves meet the grid',svg:svg(1130,806,rr(24,24,1082,758,18,CREAM),
 g('data-b="1"',g('data-b="1" data-fx="draw" data-dur="2"',ln('M560,740C540,560 700,560 690,420C684,320 560,330 574,240C584,170 700,170 720,90','#4F7A4A',12),ln('M640,540C760,560 860,500 850,400C846,330 780,330 786,380','#4F7A4A',9),ln('M600,300C520,300 490,230 530,180','#4F7A4A',8)),
  leaf(690,430,20,'#6E9A62',1.1),leaf(600,590,200,'#6E9A62',1),fl('M720,96C690,60 700,30 726,40C752,28 766,60 720,96Z',PINK)),
 text(700,772,'Flowing plant stems',{size:28,color:INK,attr:'data-b="1"'}),
 g('data-b="2"',macChair(130),text(260,772,'Tall verticals and grids',{size:28,color:INK})),
 g('data-b="3"',rose(975,220,1.15),text(985,360,'Glasgow rose',{size:30,color:INK}),[0,1,2].map(r=>[0,1,2].map(c=>rr(880+c*50,430+r*50,40,40,2,(r+c)%2?'#8A6FA8':INK)).join('')).join(''))),
 points:[{h:'Look',t:'Organic **whiplash** curves, stems, buds, insects, flowing hair.'},{h:'Glasgow Style',t:'Elongated **high-backed chairs**, squares, Japanese influence.'},{h:'Philosophy',t:'**Total work of art**: building and contents as one design.'},{h:'Works',t:'Glasgow School of Art, Hill House, Willow Tea Rooms.'}],
 say:['Art Nouveau means new art. Lines whip and curl like growing plants, often in iron and glass.','Mackintosh added geometry: tall black verticals and small squares.','He designed building, chairs and lights as one total work of art. This rose is his signature.','Name Hill House or the Glasgow School of Art.']},
{type:'diagram',kicker:'5.4 Bauhaus Modernist, 1919 to 1933',title:'Marianne Brandt: pure geometry for industry',svg:svg(1130,806,
 g('data-b="1"',ci(150,110,56,'#EF4444'),rr(250,54,112,112,0,'#F5C518'),`<polygon points="400,166 526,166 463,54" fill="#3B82F6"/>`,text(565,122,'Circle, square, triangle',{size:30,anchor:'start'})),
 g('data-b="2"',teapot(330,440,1.15),text(330,716,'Hemisphere, disc and sphere',{size:28})),
 g('data-b="3"',rr(790,640,220,28,14,C.steel),ci(900,634,16,C.red),ln('M830,640L780,460',CHR,13),ci(780,460,15,C.steel),g('data-rot="3+0.8:16,780,460,1.2;3+2.2:-6,780,460,1.2"',ln('M780,460L920,340',CHR,13),`<ellipse cx="928" cy="400" rx="62" ry="24" fill="#FDE68A"/>`,fl('M842,400A86,86 0 0 1 1014,400Z',CHR),fl('M842,400A86,86 0 0 1 896,320C878,345 872,370 872,400Z',shade(CHR,.75)),ci(928,322,14,C.steel)),text(900,716,'Adjustable, push-button lamp',{size:28}))),
 points:[{h:'Philosophy',t:'**Form follows function**. Unite art, craft and industry.'},{h:'Look',t:'Simple shapes, clean lines, primary colours, **no ornament**.'},{h:'Production',t:'Tubular steel, glass, chrome: made for **mass production**.'},{h:'Brandt',t:'MT49 tea infuser 1924, **Kandem** bedside lamp 1928.'}],
 say:['Walter Gropius founded this German school in nineteen nineteen. Its rule: form follows function.','So a teapot becomes a hemisphere, a disc and a sphere. No ornament.','Brandt\'s bedside lamp tilts, has a big push-button, and was mass produced, so more people could own one.','She was the first woman in the metal workshop, and later ran it.']},
{type:'question',command:'Explain',marks:4,q:'Explain **two** ways in which the philosophy of the Bauhaus differed from that of the Arts and Crafts movement.',model:[M('**Production:** Bauhaus designed for machines and mass production, whereas Arts and Crafts valued handcraft'),M('so Bauhaus goods could be affordable, while handmade goods stayed expensive.'),M('**Decoration:** Bauhaus removed ornament, whereas Arts and Crafts used patterns from nature'),M('because Bauhaus believed that form should follow function.')],tip:'use whereas, to cover both movements.'},
{type:'diagram',kicker:'5.4 Art Deco, 1920s to 1930s',title:'Eileen Gray: glamour, geometry, chrome',svg:svg(1130,806,
 g('data-b="1"',fan(300,520,270,15,180,360,GOLD,JADE,70),rr(150,520,300,60,0,INK,`stroke="${GOLD}" stroke-width="5"`),rr(110,580,380,60,0,INK,`stroke="${GOLD}" stroke-width="5"`),rr(70,640,460,60,0,INK,`stroke="${GOLD}" stroke-width="5"`),chev(110,686,9,42,GOLD,6,28),text(300,756,'Sunburst, steps, chevrons',{size:28})),
 g('data-b="3"',`<ellipse cx="870" cy="678" rx="130" ry="30" fill="none" stroke="${CHR}" stroke-width="15"/>`,rr(990,290,20,390,4,shade(CHR,.7)),g('data-move="3+0.8:0,-90,1.4;3+2.6:0,-20,1.2"',ln('M1000,300V560',CHR,13),`<ellipse cx="860" cy="300" rx="160" ry="40" fill="${C.cyan}" fill-opacity=".3" stroke="${CHR}" stroke-width="13"/>`,ln('M770,296L850,280',"#fff",5)),ci(1000,560,12,C.amber),text(860,756,'Adjustable steel and glass table',{size:28}))),
 points:[{h:'Why',t:'**Glamour** after the First World War. Named after Paris, 1925.'},{h:'Look',t:'Symmetry, zig-zags, stepped forms, **Egyptian** and Aztec motifs.'},{h:'Gray',t:'**E-1027** table 1927 slides over a bed. Bibendum chair 1926.'},{h:'Materials',t:'Lacquer, marble and gold beside **chrome** and Bakelite.'}],
 say:['After wartime austerity, people wanted luxury and modern machines.','Look for symmetry, sunbursts, chevrons and stepped forms. The discovery of Tutankhamun\'s tomb fed an Egyptian craze.','Eileen Gray began with lacquer screens. Her steel and glass table adjusts, so it slides over a bed.','So mention both rich and modern materials.']},
{type:'diagram',kicker:'5.4 Commonly confused',title:'Art Nouveau or Art Deco?',svg:svg(1800,806,
 g('data-b="1"',rr(40,30,840,620,18,CREAM),text(460,90,'Art Nouveau',{size:42,weight:900,color:'#3F6A3B'}),
  ln('M230,600C200,480 330,440 290,320C262,230 180,220 190,160C200,110 290,110 320,170','#4F7A4A',14),ln('M262,470C340,470 370,410 340,380','#4F7A4A',9),leaf(262,470,-160,'#6E9A62',1.1),leaf(292,350,-10,'#6E9A62',1),fl('M120,610C170,570 300,570 350,610Z','#4F7A4A'),
  fl('M320,166C270,190 256,250 262,290C284,270 296,280 308,300C318,282 334,282 344,300C356,280 370,272 390,290C392,240 372,184 320,166Z','#E79AAE',`stroke="${INK}" stroke-width="4"`),ln('M320,170C308,220 306,260 308,296M322,170C338,220 344,260 344,296',INK,3),
  text(640,230,'Whiplash curves\nPlants and insects\nAsymmetric, flowing\nIron, glass, wood\n1890 to 1910',{size:32,color:INK,lh:66})),
 g('data-b="2"',rr(920,30,840,620,18,INK,`stroke="${GOLD}" stroke-width="4"`),text(1340,90,'Art Deco',{size:42,weight:900,color:GOLD}),
  fan(1120,330,170,9,180,360,GOLD,JADE,0),rr(1100,330,40,170,0,CHR),rr(1112,330,5,170,0,INK),rr(1123,330,5,170,0,INK),rr(1060,500,120,32,0,GOLD),rr(1020,532,200,32,0,JADE),rr(980,564,280,36,0,GOLD),chev(990,594,9,29,INK,5,18),
  text(1510,230,'Zig-zags, sunbursts\nStepped, geometric\nStrictly symmetrical\nChrome, lacquer\n1920s and 1930s',{size:32,lh:66})),
 box(200,680,1400,96,'Grows like a plant? Nouveau. Built like a skyscraper? Deco.',{size:38,stroke:C.amber,attr:'data-b="3"'})),
 say:['Art Nouveau grows. Its lines curl, taper and rarely mirror each other.','Art Deco is constructed. Straight edges, repeated angles, perfect symmetry.','So ask: plant, or skyscraper?']},
{type:'question',command:'Name and state',marks:3,q:'Name the design movement that influenced this mantel clock, and state **two** features that show this.',think:8,
 svg:svg(1000,590,rr(0,0,1000,590,0,'#0c1426'),fan(500,390,330,15,180,360,'#B9822F',GOLD,0),rr(330,150,340,300,0,INK,`stroke="${CHR}" stroke-width="8"`),rr(270,250,60,200,0,JADE,`stroke="${CHR}" stroke-width="6"`),rr(670,250,60,200,0,JADE,`stroke="${CHR}" stroke-width="6"`),rr(210,340,60,110,0,INK,`stroke="${CHR}" stroke-width="6"`),rr(730,340,60,110,0,INK,`stroke="${CHR}" stroke-width="6"`),rr(170,450,660,44,0,CHR),rr(130,494,740,50,0,INK,`stroke="${GOLD}" stroke-width="5"`),chev(158,533,18,38,GOLD,5,26),
  ci(500,300,122,CREAM,`stroke="${GOLD}" stroke-width="12"`),Array.from({length:12},(_,i)=>{const a=rad(i*30);return ln(`M${500+92*Math.cos(a)},${300+92*Math.sin(a)}L${500+108*Math.cos(a)},${300+108*Math.sin(a)}`,INK,i%3?5:11)}).join(''),ln('M500,300L446,262',INK,11),ln('M500,300L560,236',INK,7),ci(500,300,11,GOLD)),
 model:[M('Art Deco.'),M('A sunburst of rays fans out behind the case.'),M('The case is symmetrical, with stepped sides and a chevron border.')],tip:'point to something you can see in the image.'},
{type:'diagram',kicker:'5.4 Streamlining, 1930s to 1950s',title:'Raymond Loewy: speed sells',svg:svg(1130,806,
 g('data-b="2" data-fx="fade"',[-1,1].map(s=>[0,1,2].map(i=>ln(`M60,${300+s*(150+i*36)}C300,${300+s*(170+i*36)} 520,${300+s*(160+i*36)} 1070,${300+s*(20+i*40)}`,C.cyan,4,'stroke-dasharray="30 22" data-dash="140"')).join('')).join('')),
 g('data-b="1"',rr(420,400,60,120,4,shade(CHR,.6)),fl('M330,520H590L630,550H290Z',shade(CHR,.8)),teardrop(470,300,1),ci(262,300,26,INK,`stroke="${CHR}" stroke-width="7"`)),
 g('data-b="1" data-fx="fade"',g('data-rot="1+1:360,770,300,2.4"',ln('M770,300V210',CHR,11),ci(770,206,20,C.red))),
 text(565,586,'A pencil sharpener that will never fly',{size:30,attr:'data-b="2+0.6"'}),
 g('data-b="3" data-fx="fade"',g('data-move="3:0,0,.1"',fl('M60,740C70,650 150,632 260,632H1070V740Z',shade(C.cyan,.55)),[664,684,704].map(y=>ln(`M${150},${y}H1070`,CHR,5)).join(''),fl('M170,656C180,646 210,642 236,642V656Z','#BAE6FD'),[230,330,470,570,710,810,950].map(x=>ci(x,744,24,C.steel,`stroke="${C.dark}" stroke-width="5"`)).join('')))),
 points:[{h:'Why',t:'USA in the **Great Depression**: styling to restart sales.'},{h:'Look',t:'Teardrop form, smooth chrome, horizontal **speed lines**.'},{h:'Loewy',t:'Locomotives, Coldspot fridge 1934, sharpener 1933.'},{h:'MAYA',t:'**Most Advanced Yet Acceptable**. Bold, but not too bold.'}],
 say:['In the Depression, Loewy argued that ugliness does not sell.','He took aerodynamic teardrops from aircraft, and put them on objects that never move. Form over function.','Pressed steel and chrome made fridges and locomotives look futuristic.','His rule: most advanced, yet acceptable. The style later grew into Googie, California\'s space-age architecture.']},
{type:'diagram',kicker:'5.4 Post Modernism, 1970s onwards',title:'Philippe Starck: wit, memory, plastic',svg:svg(1130,806,
 g('data-b="1"',at(280,440,1.15,louis(OAK,1,shade(OAK,.75),1)),text(280,62,'French royal chair, 1700s',{size:28})),
 g('data-b="2"',arrow(465,420,625,420),text(545,384,'reimagined',{size:26,color:C.amber}),at(830,440,1.15,louis('#7DD3FC',.22,'#BAE6FD',0)),text(830,62,'Clear polycarbonate, one moulding',{size:28})),
 text(565,778,'Old shape + new polymer = a joke you can sit on',{size:30,color:C.amber,attr:'data-b="3"'})),
 points:[{h:'Why',t:'Modernism said less is more. They said **less is a bore**.'},{h:'Look',t:'Playful, sculptural, mixing **historical references** with new materials.'},{h:'Philosophy',t:'Humour, emotion, symbolism, and **democratic design**.'},{h:'Starck',t:'Louis Ghost chair 2002, **Juicy Salif** squeezer 1990.'}],
 say:['Post Modernism was bored by plain boxes, so it brought back ornament, history and humour.','Starck\'s Louis Ghost takes a royal French outline and moulds it in one shot of clear polycarbonate.','It is mass produced, so more people can own it: democratic design.','That lemon squeezer was his too: the Juicy Salif, form over function.']},
{type:'diagram',kicker:'5.4 Memphis, 1981 to 1987',title:'Ettore Sottsass: against good taste',svg:svg(1130,806,memphis(1),
 label(720,694,850,694,'Laminate',{attr:'data-b="2"'}),text(565,776,'Totem-like shelf, clashing colour, pattern on pattern',{size:28,attr:'data-b="2"'})),
 points:[{h:'Why',t:'Milan group **mocking good taste** and strict function.'},{h:'Look',t:'Clashing colours, squiggles, **plastic laminate**, odd angles.'},{h:'Influences',t:'Pop Art, kitsch, Art Deco, Indian and Aztec art.'},{h:'Sottsass',t:'**Carlton** bookcase 1981, Casablanca sideboard, Tahiti lamp.'}],
 say:['Milan, nineteen eighty-one. Sottsass and friends wanted furniture that made you feel something.','So shelves lean, colours clash, and cheap laminate covers expensive furniture.','They mixed Pop Art, kitsch, Art Deco and Aztec art.','Quote the Carlton bookcase: shelves at angles, more totem than storage.']},
{type:'diagram',kicker:'5.4 Commonly confused',title:'Post Modernism or Memphis?',svg:svg(1800,806,
 g('data-b="1"',rr(30,24,1740,640,30,C.panel,`stroke="${C.violet}" stroke-width="6"`),text(420,96,'Post Modernism',{size:44,weight:900,color:C.violet}),col(240,240,1.02),text(620,240,'The wide movement\n1970s onwards\nHistory, irony, symbolism\nMass-made polymers\nStarck',{size:32,lh:68})),
 g('data-b="2"',rr(930,60,800,570,26,CREAM,`stroke="${C.red}" stroke-width="8"`),text(1330,130,'Memphis',{size:44,weight:900,color:'#C2264B'}),
  squig(990,520,220,70,'#F8FAFC',INK),rr(1080,430,40,90,0,'#22C1A5'),`<polygon points="1000,430 1200,430 1100,320" fill="#EF4444"/>`,rr(1040,280,120,40,0,'#3B82F6'),ci(1100,220,60,'#F5C518'),[0,1,2,3].map(i=>rr(1048+i*30,282,14,36,0,INK)).join(''),
  text(1480,240,'One group inside it\nMilan, 1981 to 1987\nClashing pattern\nPlastic laminates\nSottsass',{size:32,color:INK,lh:68})),
 box(200,690,1400,92,'Witty use of the past? Post Modern. Squiggles and laminate? Memphis.',{size:36,stroke:C.amber,attr:'data-b="3"'})),
 say:['Post Modernism is the big family. Here a classical column becomes a pink plastic table.','Memphis is one loud group inside it, with a short life.','So Memphis is always Post Modern, but Post Modern is not always Memphis.']},
{type:'question',command:'Discuss',marks:9,q:'The image shows a tea trolley. Discuss how its design has been influenced by the philosophy and style of the **Bauhaus**.',think:14,
 svg:svg(1000,560,
  ln('M210,120V430',CHR,16),ln('M210,120C210,70 160,60 110,60',CHR,16),ln('M210,120H760V400',CHR,16),ln('M210,430H760',CHR,16),
  fl('M190,190H780L820,226H150Z','#7DD3FC','opacity=".45"'),ln('M190,190H780L820,226H150Z','#BAE6FD',4),fl('M190,360H780L820,396H150Z','#7DD3FC','opacity=".45"'),ln('M190,360H780L820,396H150Z','#BAE6FD',4),
  ci(250,430,92,'none',`stroke="#EF4444" stroke-width="16"`),ln('M250,338V522M158,430H342',CHR,6),ci(250,430,18,'#F5C518'),ci(760,484,38,'none',`stroke="${C.steel}" stroke-width="12"`),ci(760,484,9,'#F5C518'),ln('M760,400V446',CHR,14),
  rr(84,48,64,24,12,'#3B82F6'),rr(560,120,120,70,0,'#F5C518'),[[210,208],[760,208],[210,378],[760,378],[760,430]].map(p=>ci(...p,6,C.dark)).join(''),ln('M826,144H764M850,268L808,216M660,508L752,434',C.mute,3),[[764,144],[806,214],[754,433]].map(p=>ci(...p,7,C.amber)).join(''),text(884,150,'Tubular\nsteel',{size:28}),text(890,300,'Glass\nshelves',{size:28}),text(560,520,'Bolted joints',{size:28})),
 model:[{t:'Form follows function: every part holds, rolls or steers, and nothing is just for show.',mark:'Idea'},{t:'It uses pure geometry: circular wheels, rectangular shelves, straight lines.',mark:'Style'},{t:'There is no applied ornament, so the structure itself is the visual interest.',mark:'Style'},{t:'Red, yellow and blue accents reflect Bauhaus teaching on primary colour.',mark:'Style'},{t:'Tubular steel and glass were modern industrial materials, used honestly.',mark:'Material'},{t:'Standard tube bends and bolted joints suit mass production, which lowers cost.',mark:'Making'},{t:'That supports the aim of uniting art and industry, giving good design to more people.',mark:'Idea'},{t:'Marianne Brandt followed the same approach in her Kandem lamp.',mark:'Link'}],
 tip:'levels marked. Link every idea to something visible in the image.'},
{type:'recap',kicker:'Recap',title:'Spot it in three seconds',cards:[
 {h:'Percentiles',t:'95th to clear, 5th to reach, both to adjust.',svg:svg(300,190,`<path d="M20,170C90,170 100,24 150,24S210,170 280,170" fill="none" stroke="${C.cyan}" stroke-width="8"/>`,ln('M20,174H280',C.ink,4),ln('M84,170V110M216,170V110',C.amber,5))},
 {h:'Arts and Crafts',t:'Morris: oak, leaves, handmade.',svg:svg(300,190,ln('M150,185C150,130 150,90 150,30','#7FA06A',8),leaf(150,140,-30,'#7FA06A',1.1),leaf(150,140,210,'#93B57A',1.1),leaf(150,86,-40,'#93B57A',1),leaf(150,86,220,'#7FA06A',1),ci(150,30,18,'#C8553D'),ci(150,30,7,GOLD))},
 {h:'Art Nouveau',t:'Mackintosh: whiplash curves, roses, tall chairs.',svg:svg(300,190,rose(180,85,.85),ln('M40,185C20,120 90,120 80,70C72,30 120,20 130,50','#7FA06A',8))},
 {h:'Bauhaus',t:'Brandt: geometry, steel, no ornament.',svg:svg(300,190,ci(60,100,42,'#EF4444'),rr(112,58,84,84,0,'#F5C518'),`<polygon points="206,142 290,142 248,58" fill="#3B82F6"/>`)},
 {h:'Art Deco',t:'Gray: sunbursts, steps, chrome.',svg:svg(300,190,fan(150,140,110,11,180,360,GOLD,JADE,0),rr(60,140,180,20,0,CHR),rr(30,160,240,22,0,GOLD))},
 {h:'Streamlining',t:'Loewy: teardrops, speed lines, sales.',svg:svg(300,190,teardrop(122,95,.46))},
 {h:'Post Modernism',t:'Starck: witty, historic, plastic.',svg:svg(300,190,at(150,100,.33,louis('#7DD3FC',.3,'#BAE6FD',0)))},
 {h:'Memphis',t:'Sottsass: clash, squiggle, laminate.',svg:svg(300,190,squig(70,130,160,54,'#F8FAFC',INK),rr(50,104,200,24,0,'#EF4444'),`<polygon points="90,104 150,104 120,40" fill="#22C1A5"/>`,ci(204,68,34,'#F5C518'))}],
 say:['Clear with the ninety-fifth, reach with the fifth.','Morris: leaves and oak.','Mackintosh: curves and grids.','Brandt: pure geometry.','Gray: glamour and chrome.','Loewy: speed that sells.','Starck: history with a wink.','Sottsass: colour turned up to eleven.']},
]};
