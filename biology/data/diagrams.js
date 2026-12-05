/* TrainTanmay Biology – labelled diagrams (hand-drawn SVG, schematic, not to scale).
   Each diagram: {title, t: topic id, cap: caption, vb: viewBox, svg: the drawing, pins: [[x, y, label x, label y, 'Name', [other accepted names]]]}.
   Labels go left of x=120 (right-aligned) or right of x=520; a label within 40 px of its point horizontally and at least 25 px above or below it is centred there.
   "@@ name" in the notes mounts a diagram; the Label diagrams game uses the pins. */
(function(){
'use strict';
const r1=n=>Math.round(n*10)/10;
const pt=(cx,cy,r,a)=>[r1(cx+r*Math.cos(a*Math.PI/180)),r1(cy+r*Math.sin(a*Math.PI/180))];
const arc=(cx,cy,r,a1,a2,st)=>{ const [x1,y1]=pt(cx,cy,r,a1),[x2,y2]=pt(cx,cy,r,a2); return `<path d="M${x1} ${y1}A${r} ${r} 0 ${a2-a1>180?1:0} 1 ${x2} ${y2}" fill="none" ${st}/>`; };
const dot=(x,y,r,f)=>`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${f}"/>`;
const C={mem:'#4c9a2a',cyto:'rgba(120,190,90,.10)',nuc:'#7a5cc4',nucF:'rgba(140,110,210,.20)',er:'#3b82c4',gol:'#c99a1e',mito:'#d0782c',mitoF:'rgba(235,140,60,.25)',lys:'#d04f8a',chl:'#3f9a3a',chlF:'rgba(80,170,70,.32)',wall:'#9a7b35',wallF:'rgba(190,160,90,.22)',vac:'rgba(90,160,220,.16)',vacS:'#4a8fd0',red:'#d64545',redF:'rgba(220,70,70,.2)',blue:'#3b82c4',blueF:'rgba(70,120,220,.22)',pur:'#8a5cc4',purF:'rgba(140,110,210,.25)',org:'#e08a2c',orgF:'rgba(230,150,60,.32)',yel:'#d4b02a',musc:'#b5534f',ink:'currentColor'};
/* a mitochondrion: ellipse with zig-zag cristae, rotated */
const mito=(cx,cy,rx,ry,rot)=>{ const n=Math.max(3,Math.round(rx/7)); let d=`M${-rx+4} 0`; for(let i=0;i<n;i++){ const x=-rx+4+(2*rx-8)*(i+.5)/n; const h=ry*Math.sqrt(Math.max(0,1-(x/rx)**2))-2.5; d+=` L${r1(x)} ${r1(i%2?-h:h)}`; } d+=` L${rx-4} 0`;
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="${C.mitoF}" stroke="${C.mito}" stroke-width="2"/><path d="${d}" fill="none" stroke="${C.mito}" stroke-width="1.3"/></g>`; };
/* a small chloroplast with three grana */
const chl=(cx,cy,rot)=>`<g transform="translate(${cx} ${cy}) rotate(${rot})"><ellipse rx="22" ry="10" fill="${C.chlF}" stroke="${C.chl}" stroke-width="1.6"/>${[-11,0,11].map(x=>`<path d="M${x-4} -3h8M${x-4} 0h8M${x-4} 3h8" stroke="${C.chl}" stroke-width="1.4"/>`).join('')}</g>`;
const pent=(cx,cy,r)=>[0,1,2,3,4].map(k=>pt(cx,cy,r,-90+72*k).join(',')).join(' ');
const wave=(x,y,n,w,h)=>{ let d=`M${x} ${y}`; for(let i=0;i<n;i++) d+=` q${w/2} ${i%2?h:-h} ${w} 0`; return d; };

const D={};

/* ---------- 2.1.1 cells ---------- */
D['animal-cell']={title:'Animal cell (as seen with an electron microscope)',t:'2.1.1',cap:'Ultrastructure of a eukaryotic animal cell',
 svg:(()=>{ let s=`<ellipse cx="320" cy="210" rx="175" ry="160" fill="${C.cyto}" stroke="${C.mem}" stroke-width="3"/>`;
  [66,78,90].forEach(r=>{ s+=arc(290,205,r,-60,30,`stroke="${C.er}" stroke-width="2.2"`); [-52,-38,-24,-10,4,18].forEach(a=>{ const [x,y]=pt(290,205,r+3,a); s+=dot(x,y,1.9,C.ink); }); });
  s+=`<circle cx="290" cy="205" r="56" fill="${C.nucF}" stroke="${C.nuc}" stroke-width="2"/><circle cx="290" cy="205" r="50" fill="none" stroke="${C.nuc}" stroke-width="1.2" stroke-dasharray="16 5"/><circle cx="280" cy="198" r="17" fill="${C.nuc}" fill-opacity=".55"/>`;
  [290,302,314].forEach(y=>{ s+=`<path d="${wave(195,y,4,22,8)}" fill="none" stroke="${C.er}" stroke-width="2.2" opacity=".8"/>`; });
  [0,1,2,3].forEach(i=>{ s+=`<path d="M385 ${250+i*9} q30 -12 60 0" fill="none" stroke="${C.gol}" stroke-width="5" stroke-linecap="round"/>`; });
  s+=dot(450,246,5,'none').replace('fill="none"',`fill="none" stroke="${C.gol}" stroke-width="2"`)+dot(454,262,4,'none').replace('fill="none"',`fill="none" stroke="${C.gol}" stroke-width="2"`)+dot(378,290,4,'none').replace('fill="none"',`fill="none" stroke="${C.gol}" stroke-width="2"`);
  s+=mito(455,145,24,11,70)+mito(370,338,26,12,12)+mito(215,125,26,11,-25);
  s+=`<circle cx="440" cy="215" r="12" fill="rgba(214,79,138,.25)" stroke="${C.lys}" stroke-width="2"/>`+dot(436,212,1.6,C.lys)+dot(443,218,1.6,C.lys)+dot(441,209,1.6,C.lys);
  s+=`<rect x="307" y="296" width="22" height="9" rx="3" fill="rgba(120,120,120,.3)" stroke="${C.ink}" stroke-opacity=".6"/><rect x="333" y="289" width="9" height="22" rx="3" fill="rgba(120,120,120,.3)" stroke="${C.ink}" stroke-opacity=".6"/>`;
  [[420,105],[428,113],[414,116],[250,88],[262,82],[300,352],[310,358],[230,250]].forEach(([x,y])=>{ s+=dot(x,y,2.2,C.ink); });
  return s; })(),
 pins:[[280,198,115,135,'Nucleolus'],[235,212,115,185,'Nuclear envelope',['nuclear membrane']],[146,232,115,235,'Cell surface membrane',['plasma membrane','cell membrane']],[262,232,115,275,'Nucleus'],[217,302,115,315,'Smooth ER',['smooth endoplasmic reticulum','SER']],[250,338,115,370,'Cytoplasm',['cytosol']],
  [420,105,525,70,'Ribosomes',['ribosome','free ribosomes','80S ribosomes']],[455,145,525,150,'Mitochondrion',['mitochondria']],[377,182,525,195,'Rough ER',['rough endoplasmic reticulum','RER']],[447,222,525,240,'Lysosome',['lysosomes']],[415,253,525,280,'Golgi apparatus',['Golgi body','Golgi']],[318,300,525,320,'Centrioles',['centriole','centrosome']]]};

D['plant-cell']={title:'Plant cell (as seen with an electron microscope)',t:'2.1.1',cap:'A palisade mesophyll cell: wall, vacuole and chloroplasts are extra',
 svg:(()=>{ let s=`<rect x="165" y="55" width="310" height="310" rx="16" fill="${C.wallF}" stroke="${C.wall}" stroke-width="2"/><rect x="177" y="67" width="286" height="286" rx="10" fill="${C.cyto}" stroke="${C.mem}" stroke-width="2"/>`;
  s+=`<rect x="462" y="196" width="15" height="10" fill="${C.cyto}"/><path d="M463 196h13M463 206h13" stroke="${C.mem}" stroke-width="1.6"/><rect x="163" y="286" width="15" height="10" fill="${C.cyto}"/><path d="M164 286h13M164 296h13" stroke="${C.mem}" stroke-width="1.6"/>`;
  s+=`<rect x="235" y="110" width="190" height="200" rx="60" fill="${C.vac}" stroke="${C.vacS}" stroke-width="2.2"/>`;
  s+=`<circle cx="212" cy="100" r="26" fill="${C.nucF}" stroke="${C.nuc}" stroke-width="2"/><circle cx="206" cy="96" r="9" fill="${C.nuc}" fill-opacity=".55"/>`;
  s+=chl(300,88,0)+chl(445,150,90)+chl(445,265,90)+chl(205,332,0)+chl(330,332,0);
  s+=mito(205,215,16,8,90);
  [0,1,2].forEach(i=>{ s+=`<path d="M192 ${262+i*7} q13 -6 26 0" fill="none" stroke="${C.gol}" stroke-width="3.5" stroke-linecap="round"/>`; });
  [[440,95],[448,100],[395,336],[405,342],[260,345]].forEach(([x,y])=>{ s+=dot(x,y,2,C.ink); });
  return s; })(),
 pins:[[206,96,115,70,'Nucleolus'],[224,110,115,115,'Nucleus'],[171,170,115,165,'Cellulose cell wall',['cell wall','cellulose wall']],[177,232,115,250,'Cell surface membrane',['plasma membrane','cell membrane']],[205,215,115,210,'Mitochondrion',['mitochondria']],[205,269,115,290,'Golgi apparatus',['Golgi body','Golgi']],[205,332,115,335,'Chloroplast',['chloroplasts']],
  [440,95,525,75,'Ribosomes',['ribosome','80S ribosomes']],[330,111,525,115,'Tonoplast',['vacuole membrane']],[330,200,525,180,'Vacuole',['permanent vacuole','large permanent vacuole','cell sap','central vacuole']],[470,201,525,225,'Plasmodesma',['plasmodesmata']],[445,318,525,320,'Cytoplasm',['cytosol']]]};

D['prokaryote']={title:'Prokaryotic cell (a bacterium)',t:'2.1.1',cap:'No nucleus, no membrane-bound organelles, smaller (70S) ribosomes',
 svg:(()=>{ let s=`<rect x="160" y="130" width="320" height="160" rx="80" fill="rgba(210,190,110,.14)" stroke="#b99a3a" stroke-width="2" stroke-dasharray="7 5"/><rect x="172" y="142" width="296" height="136" rx="68" fill="none" stroke="${C.wall}" stroke-width="5"/><rect x="180" y="150" width="280" height="120" rx="60" fill="${C.cyto}" stroke="${C.mem}" stroke-width="2"/>`;
  s+=`<path d="M270 200c20-30 60-10 50 10s-50 30-30 10 40-40 60-10-10 40-40 25-30-20-10-35" fill="none" stroke="${C.nuc}" stroke-width="2.5"/>`;
  s+=`<circle cx="395" cy="180" r="11" fill="none" stroke="${C.nuc}" stroke-width="2"/><circle cx="405" cy="238" r="7" fill="none" stroke="${C.nuc}" stroke-width="2"/>`;
  [[230,185],[240,235],[350,245],[370,165],[430,210],[215,215],[330,170],[260,170]].forEach(([x,y])=>{ s+=dot(x,y,2.4,C.ink); });
  s+=`<path d="M420 286c12 22-12 38 0 58s12 38 0 58" fill="none" stroke="${C.ink}" stroke-width="2.5" opacity=".8"/>`;
  [[240,140,232,112],[290,134,288,104],[350,134,354,104],[400,140,410,113],[260,286,252,312],[330,290,332,318]].forEach(([a,b,c,d])=>{ s+=`<path d="M${a} ${b}L${c} ${d}" stroke="${C.ink}" stroke-width="1.6" opacity=".7"/>`; });
  return s; })(),
 pins:[[288,106,115,70,'Pili',['pilus','pilli','fimbriae']],[162,180,115,150,'Capsule',['slime capsule','slime layer']],[173,212,115,195,'Cell wall',['peptidoglycan cell wall','murein cell wall','peptidoglycan']],[181,232,115,240,'Cell membrane',['cell surface membrane','plasma membrane']],[240,235,115,285,'Ribosome',['ribosomes','70S ribosome','70S ribosomes']],[255,258,115,330,'Cytoplasm',['cytosol']],
  [406,180,525,150,'Plasmid',['plasmids']],[320,210,525,205,'Circular DNA',['nucleoid','DNA','chromosome','loop of DNA','circular chromosome']],[424,345,525,330,'Flagellum',['flagella']]]};

D['membrane']={title:'The fluid mosaic model of a cell membrane',t:'2.1.5',cap:'Phospholipids move (fluid); proteins are scattered through them (mosaic)',
 svg:(()=>{ let s=''; const skip=x=>(x>=196&&x<=256)||(x>=356&&x<=414)||(x>=456&&x<=494)||(x>=424&&x<=442);
  for(let x=104;x<=536;x+=16){ if(skip(x)) continue; s+=`<path d="M${x-3} 157q-3 12 0 24t0 24M${x+3} 157q3 12 0 24t0 24M${x-3} 263q-3-12 0-24t0-24M${x+3} 263q3-12 0-24t0-24" fill="none" stroke="${C.org}" stroke-width="1.5"/>`; s+=dot(x,150,7,'rgba(70,120,220,.55)')+dot(x,270,7,'rgba(70,120,220,.55)'); }
  s+=`<rect x="200" y="135" width="20" height="150" rx="8" fill="rgba(70,130,210,.35)" stroke="${C.blue}" stroke-width="2"/><rect x="232" y="135" width="20" height="150" rx="8" fill="rgba(70,130,210,.35)" stroke="${C.blue}" stroke-width="2"/>`;
  s+=`<rect x="360" y="130" width="50" height="160" rx="22" fill="${C.orgF}" stroke="${C.org}" stroke-width="2"/>`;
  s+=`<ellipse cx="300" cy="137" rx="26" ry="15" fill="${C.purF}" stroke="${C.pur}" stroke-width="2"/>`;
  s+=`<rect x="460" y="138" width="30" height="145" rx="12" fill="rgba(70,130,210,.35)" stroke="${C.blue}" stroke-width="2"/><path d="M475 138L475 124L468 112L480 101L470 90M468 112L458 104" fill="none" stroke="${C.chl}" stroke-width="2"/>`+[[475,124],[468,112],[480,101],[470,90],[458,104]].map(([x,y])=>dot(x,y,4,C.chlF.replace('.32','.8'))).join('');
  s+=`<path d="M136 143L136 130L130 119L141 109L133 98" fill="none" stroke="${C.chl}" stroke-width="2"/>`+[[136,130],[130,119],[141,109],[133,98]].map(([x,y])=>dot(x,y,4,C.chlF.replace('.32','.8'))).join('');
  s+=`<rect x="428" y="163" width="10" height="36" rx="4" fill="rgba(220,190,50,.7)" stroke="${C.yel}"/><rect x="290" y="221" width="10" height="36" rx="4" fill="rgba(220,190,50,.7)" stroke="${C.yel}"/>`;
  s+=`<path d="M546 143h6v134h-6" fill="none" stroke="${C.ink}" stroke-width="1.5"/>`;
  return s; })(),
 pins:[[134,112,150,48,'Glycolipid',['glycolipids']],[300,124,300,48,'Extrinsic protein',['peripheral protein','extrinsic']],[470,92,490,48,'Glycoprotein',['glycoproteins']],[104,150,75,135,'Hydrophilic head',['phosphate head','hydrophilic phosphate head','phosphate group','head']],[101,190,75,195,'Hydrophobic tails',['fatty acid tails','hydrophobic fatty acid tails','fatty acids','tails']],
  [552,210,580,210,'Phospholipid bilayer',['bilayer','lipid bilayer']],[433,180,580,160,'Cholesterol'],[226,285,226,340,'Channel protein',['channel','protein channel','intrinsic protein']],[385,290,390,340,'Carrier protein',['carrier','intrinsic protein']]]};

/* ---------- 2.1.3 DNA ---------- */
D['dna']={title:'Part of a DNA molecule',t:'2.1.3',cap:'Two antiparallel polynucleotide strands joined by hydrogen bonds between complementary bases',
 svg:(()=>{ let s=''; const ys=[70,160,250,340], pairs=[['A','T'],['G','C'],['C','G'],['T','A']], col={A:C.org,T:C.blue,G:C.chl,C:C.pur}, w={A:80,G:80,C:52,T:52};
  s+=`<path d="M180 25 L212 60 M180 115 L212 80 M212 150 L180 115 M180 205 L212 170 M212 240 L180 205 M180 295 L212 260 M212 330 L180 295 M180 385 L212 350" stroke="${C.ink}" stroke-width="2" opacity=".7"/>`;
  s+=`<path d="M460 25 L428 60 M460 115 L428 80 M428 150 L460 115 M460 205 L428 170 M428 240 L460 205 M460 295 L428 260 M428 330 L460 295 M460 385 L428 350" stroke="${C.ink}" stroke-width="2" opacity=".7"/>`;
  [25,115,205,295,385].forEach(y=>{ s+=`<circle cx="180" cy="${y}" r="13" fill="rgba(230,180,60,.45)" stroke="${C.yel}" stroke-width="2"/><text x="180" y="${y+4}" text-anchor="middle" style="font-size:11px">P</text><circle cx="460" cy="${y}" r="13" fill="rgba(230,180,60,.45)" stroke="${C.yel}" stroke-width="2"/><text x="460" y="${y+4}" text-anchor="middle" style="font-size:11px">P</text>`; });
  ys.forEach((y,i)=>{ const [a,b]=pairs[i]; s+=`<polygon points="${pent(220,y,17)}" fill="rgba(230,120,140,.3)" stroke="#c0506a" stroke-width="2"/><polygon points="${pent(420,y,17)}" fill="rgba(230,120,140,.3)" stroke="#c0506a" stroke-width="2"/>`;
    s+=`<rect x="236" y="${y-11}" width="${w[a]}" height="22" rx="4" fill="${col[a]}" fill-opacity=".3" stroke="${col[a]}" stroke-width="2"/><text x="${236+w[a]/2}" y="${y+5}" text-anchor="middle" style="font-weight:700">${a}</text>`;
    s+=`<rect x="${404-w[b]}" y="${y-11}" width="${w[b]}" height="22" rx="4" fill="${col[b]}" fill-opacity=".3" stroke="${col[b]}" stroke-width="2"/><text x="${404-w[b]/2}" y="${y+5}" text-anchor="middle" style="font-weight:700">${b}</text>`;
    const gx=236+w[a], gx2=404-w[b], n=(a==='G'||a==='C')?3:2; for(let k=0;k<n;k++){ const yy=y-6+k*(12/(n-1)); s+=`<path d="M${gx+2} ${yy}H${gx2-2}" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="3 3"/>`; } });
  s+=`<text x="150" y="30" style="font-size:12px">5′</text><text x="228" y="400" style="font-size:12px">3′</text><text x="480" y="30" style="font-size:12px">3′</text><text x="400" y="400" style="font-size:12px">5′</text>`;
  s+=`<rect x="162" y="100" width="160" height="80" rx="10" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-dasharray="5 4" opacity=".7"/>`;
  return s; })(),
 pins:[[162,140,115,140,'Nucleotide',['a nucleotide','DNA nucleotide']],[180,205,115,210,'Phosphate group',['phosphate']],[208,256,115,260,'Deoxyribose',['pentose sugar','deoxyribose sugar','sugar']],[196,313,115,315,'Phosphodiester bond',['phosphodiester bonds']],
  [332,64,525,45,'Hydrogen bonds',['hydrogen bond','H bonds']],[385,160,525,135,'Nitrogenous base',['base','organic base','nitrogen-containing base']],[444,278,525,290,'Sugar-phosphate backbone',['backbone','sugar phosphate backbone']]]};

/* ---------- 3.1 exchange and transport ---------- */
D['heart']={title:'The mammalian heart (front view)',t:'3.1.2',vb:'-110 0 860 440',cap:'Seen from the front, so the left side of the heart is on the right of the diagram',
 svg:(()=>{ let s='';
  s+=`<path d="M203 40V135" stroke="#4a7bd0" stroke-width="22"/><path d="M130 196H172" stroke="#4a7bd0" stroke-width="20"/>`;
  s+=`<path d="M284 245V95Q284 75 264 75H248" fill="none" stroke="#4a7bd0" stroke-width="22"/><path d="M338 245V75Q338 45 368 45H410Q440 45 440 75V110" fill="none" stroke="#d05050" stroke-width="22"/><path d="M505 175H470" stroke="#d05050" stroke-width="16"/>`;
  s+=`<rect x="170" y="135" width="100" height="85" rx="22" fill="${C.blueF}" stroke="${C.musc}" stroke-width="4"/><rect x="356" y="135" width="114" height="85" rx="22" fill="${C.redF}" stroke="${C.musc}" stroke-width="4"/>`;
  s+=`<path d="M172 240H298V320Q298 372 262 390Q172 360 172 300Z" fill="${C.blueF}" stroke="${C.musc}" stroke-width="6"/><path d="M342 240H468V300Q468 372 392 398Q342 372 342 330Z" fill="${C.redF}" stroke="${C.musc}" stroke-width="11"/>`;
  s+=`<path d="M298 238H342V335Q336 372 318 392Q300 375 298 320Z" fill="${C.musc}" fill-opacity=".55"/>`;
  s+=`<path d="M195 222L218 255M262 222L240 255M378 222L398 255M448 222L428 255" stroke="${C.yel}" stroke-width="4" stroke-linecap="round"/>`;
  s+=`<path d="M218 255L222 330M240 255L246 330M398 255L404 335M428 255L428 335" stroke="${C.ink}" stroke-width="1.2" opacity=".75"/>`+`<ellipse cx="222" cy="338" rx="7" ry="11" fill="${C.musc}"/><ellipse cx="247" cy="338" rx="7" ry="11" fill="${C.musc}"/><ellipse cx="404" cy="344" rx="8" ry="12" fill="${C.musc}"/><ellipse cx="428" cy="344" rx="8" ry="12" fill="${C.musc}"/>`;
  s+=`<path d="M274 232Q284 244 294 232M328 232Q338 244 348 232" fill="none" stroke="${C.yel}" stroke-width="3"/>`;
  s+=`<path d="M244 75l-8-6v12z" fill="#4a7bd0"/><text x="222" y="64" style="font-size:11px">to lungs</text>`;
  return s; })(),
 pins:[[203,90,115,80,'Vena cava',['superior vena cava','venae cavae','vena cavae']],[218,178,115,165,'Right atrium'],[205,238,115,230,'Tricuspid valve',['right atrioventricular valve','atrioventricular valve','AV valve','right AV valve']],[220,296,115,290,'Tendinous cords',['chordae tendineae','tendinous cord','heart strings']],[200,340,115,350,'Right ventricle'],
  [440,92,525,85,'Aorta'],[284,118,525,122,'Pulmonary artery'],[495,175,525,165,'Pulmonary vein',['pulmonary veins']],[420,200,525,210,'Left atrium'],[438,238,525,250,'Bicuspid valve',['mitral valve','left atrioventricular valve','AV valve','left AV valve','atrioventricular valve']],[338,236,525,290,'Semilunar valve',['aortic valve','semilunar valves','aortic semilunar valve']],[420,320,525,335,'Left ventricle'],[320,330,320,418,'Septum']]};

D['lungs']={title:'The human gas exchange system',t:'3.1.1',cap:'Air passes trachea → bronchi → bronchioles → alveoli',
 svg:(()=>{ let s='';
  s+=`<path d="M300 140C240 120 190 150 178 215C166 285 175 340 210 352C255 362 300 350 300 320Z" fill="rgba(230,140,150,.15)" stroke="#c06060" stroke-width="2"/><path d="M340 140C400 120 450 150 462 215C474 285 465 340 430 352C385 362 340 350 340 320Z" fill="rgba(230,140,150,.15)" stroke="#c06060" stroke-width="2"/>`;
  s+=`<rect x="305" y="25" width="30" height="108" rx="6" fill="rgba(230,150,150,.25)" stroke="#c06060" stroke-width="2"/>`+[40,55,70,85,100,115].map(y=>`<path d="M307 ${y}h26" stroke="#c9b46a" stroke-width="5" stroke-linecap="round"/>`).join('');
  s+=`<path d="M312 130L252 182M328 130L388 182" stroke="#d08080" stroke-width="16" stroke-linecap="round"/>`;
  const cl=(x,y)=>[[0,0],[-7,-5],[7,-5],[-7,6],[7,6],[0,-10],[0,11]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="5.5" fill="rgba(230,140,150,.35)" stroke="#c06060" stroke-width="1"/>`).join('');
  [[215,225],[262,250],[220,292],[268,312]].forEach(([x,y])=>{ s+=`<path d="M252 182L${x} ${y}" stroke="#d08080" stroke-width="4"/>`+cl(x,y); });
  [[425,225],[378,250],[420,292],[372,312]].forEach(([x,y])=>{ s+=`<path d="M388 182L${x} ${y}" stroke="#d08080" stroke-width="4"/>`+cl(x,y); });
  [150,195,240,285,330].forEach(y=>{ s+=`<ellipse cx="150" cy="${y}" rx="8" ry="14" fill="#e6dcc0" stroke="#9c8a5a" stroke-width="1.5"/><ellipse cx="490" cy="${y}" rx="8" ry="14" fill="#e6dcc0" stroke="#9c8a5a" stroke-width="1.5"/>`; });
  [172,217,262,307].forEach(y=>{ s+=`<path d="M144 ${y-6}l12 12M144 ${y+2}l12-10M484 ${y-6}l12 12M484 ${y+2}l12-10" stroke="${C.musc}" stroke-width="1.6"/>`; });
  s+=`<path d="M140 405Q320 335 500 405" fill="none" stroke="${C.musc}" stroke-width="7"/>`;
  return s; })(),
 pins:[[310,50,115,45,'Trachea',['windpipe']],[307,85,115,90,'Cartilage',['cartilage rings','C-shaped cartilage','cartilage ring']],[275,162,115,135,'Bronchus',['bronchi']],[150,195,115,195,'Rib',['ribs']],[150,262,115,262,'Intercostal muscles',['intercostal muscle','external intercostal muscles','internal intercostal muscles']],[200,388,115,375,'Diaphragm'],
  [395,210,525,170,'Bronchiole',['bronchioles']],[425,225,525,225,'Alveoli',['alveolus','air sacs']],[445,300,525,290,'Lung',['lungs']]]};

D['alveolus']={title:'An alveolus and its capillary',t:'3.1.1',cap:'Gas exchange surface: large area, thin, good blood supply, ventilated',
 svg:(()=>{ let s=`<circle cx="240" cy="210" r="110" fill="rgba(170,200,240,.14)" stroke="#c06060" stroke-width="3"/>`+arc(240,210,104,110,250,`stroke="#9dc4e8" stroke-width="3" opacity=".9"`);
  s+=arc(240,210,150,-62,62,`stroke="rgba(220,70,70,.16)" stroke-width="40"`)+arc(240,210,130,-62,62,`stroke="${C.red}" stroke-width="2"`)+arc(240,210,170,-62,62,`stroke="${C.red}" stroke-width="2"`);
  [-45,-15,15,42].forEach(a=>{ const [x,y]=pt(240,210,150,a); s+=`<ellipse cx="${x}" cy="${y}" rx="12" ry="7" transform="rotate(${a+90} ${x} ${y})" fill="${C.red}" fill-opacity=".75"/>`; });
  s+=`<path d="M300 165h58" stroke="${C.blue}" stroke-width="2.5"/><path d="M362 165l-9-5v10z" fill="${C.blue}"/><text x="315" y="155" style="font-size:12px;font-weight:700">O₂</text><path d="M360 255h-58" stroke="${C.org}" stroke-width="2.5"/><path d="M298 255l9-5v10z" fill="${C.org}"/><text x="308" y="275" style="font-size:12px;font-weight:700">CO₂</text>`;
  s+=`<path d="M418 70l-14 18M418 350l-14-18" stroke="${C.red}" stroke-width="2"/><text x="395" y="60" style="font-size:11px">blood flow</text>`;
  return s; })(),
 pins:[[200,215,115,215,'Alveolus',['alveolar air space','air space','alveolar space']],[137,172,115,150,'Squamous epithelium',['alveolar epithelium','alveolar wall','epithelium','squamous epithelial cells','alveolar epithelial cell']],[150,262,115,285,'Surfactant',['lung surfactant']],
  [385,171,525,150,'Red blood cell',['erythrocyte','red blood cells']],[407,240,525,250,'Capillary endothelium',['capillary wall','endothelium','capillary']]]};

D['leaf']={title:'Cross-section of a leaf',t:'3.1.3',cap:'Gas exchange and transpiration happen through the stomata',
 svg:(()=>{ let s=`<rect x="150" y="58" width="340" height="7" fill="rgba(220,200,90,.55)"/><rect x="150" y="333" width="340" height="5" fill="rgba(220,200,90,.55)"/>`;
  for(let x=150;x<490;x+=34) s+=`<rect x="${x}" y="65" width="34" height="26" fill="rgba(200,230,200,.18)" stroke="${C.mem}" stroke-width="1.2"/>`;
  for(let x=152;x<486;x+=26){ s+=`<rect x="${x}" y="94" width="23" height="92" rx="9" fill="rgba(80,170,70,.12)" stroke="${C.mem}" stroke-width="1.3"/>`; for(let k=0;k<6;k++) s+=dot(x+7+(k%2)*9,104+k*14,3.2,C.chl); }
  const sp=[[170,212],[205,222],[240,206],[272,226],[190,256],[228,250],[262,272],[175,295],[214,290],[380,210],[414,222],[448,210],[470,240],[430,258],[465,282],[372,250],[352,296],[300,306]];
  sp.forEach(([x,y],i)=>{ s+=`<circle cx="${x}" cy="${y}" r="${13+(i%3)}" fill="rgba(80,170,70,.1)" stroke="${C.mem}" stroke-width="1.2"/>`+dot(x-4,y-3,2.6,C.chl)+dot(x+5,y+3,2.6,C.chl); });
  s+=`<circle cx="320" cy="250" r="36" fill="rgba(200,200,200,.12)" stroke="${C.mem}" stroke-width="1.4" stroke-dasharray="4 3"/>`+[[308,236],[322,232],[336,238],[315,250],[330,250]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${C.redF}" stroke="${C.red}" stroke-width="1.5"/>`).join('')+[[304,268],[314,272],[324,272],[334,268]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${C.purF}" stroke="${C.pur}" stroke-width="1.2"/>`).join('');
  for(let x=150;x<490;x+=34){ if(x>=354&&x<=422) continue; s+=`<rect x="${x}" y="307" width="34" height="26" fill="rgba(200,230,200,.18)" stroke="${C.mem}" stroke-width="1.2"/>`; }
  s+=`<path d="M356 307h22v26h-22zM406 307h22v26h-22z" fill="rgba(200,230,200,.18)" stroke="${C.mem}" stroke-width="1.2"/><ellipse cx="386" cy="320" rx="8" ry="13" fill="rgba(80,170,70,.35)" stroke="${C.chl}" stroke-width="1.6"/><ellipse cx="398" cy="320" rx="8" ry="13" fill="rgba(80,170,70,.35)" stroke="${C.chl}" stroke-width="1.6"/>`;
  s+=`<path d="M392 340v40M392 380l-5-9h10z" stroke="${C.blue}" stroke-width="1.6" fill="${C.blue}"/><text x="400" y="372" style="font-size:11px">water vapour</text>`;
  return s; })(),
 pins:[[170,61,115,45,'Waxy cuticle',['cuticle']],[160,78,115,85,'Upper epidermis',['epidermis']],[165,140,115,140,'Palisade mesophyll',['palisade cells','palisade layer','palisade mesophyll cells']],[205,222,115,225,'Spongy mesophyll',['spongy mesophyll cells','spongy layer']],[170,320,115,320,'Lower epidermis',['epidermis']],
  [392,288,525,270,'Air space',['air spaces','intercellular air space']],[320,236,525,195,'Xylem',['xylem vessel','xylem vessels']],[319,270,525,235,'Phloem',['phloem sieve tubes','sieve tube']],[386,326,525,310,'Guard cell',['guard cells']],[392,330,525,350,'Stoma',['stomata','stomatal pore','pore']]]};

D['stem']={title:'Cross-section of a dicotyledonous stem',t:'3.1.3',cap:'Vascular bundles in a ring near the outside: xylem inside, phloem outside',
 svg:(()=>{ let s=`<circle cx="320" cy="210" r="170" fill="rgba(120,190,90,.10)" stroke="${C.mem}" stroke-width="4"/><circle cx="320" cy="210" r="80" fill="rgba(200,200,160,.10)"/>`;
  for(let k=0;k<8;k++){ const a=k*45; const [px,py]=pt(320,210,137,a), [cx,cy]=pt(320,210,121,a), [xx,xy]=pt(320,210,104,a);
    s+=`<ellipse cx="${px}" cy="${py}" rx="21" ry="11" transform="rotate(${a+90} ${px} ${py})" fill="${C.purF}" stroke="${C.pur}" stroke-width="1.6"/>`;
    s+=arc(320,210,121,a-11,a+11,`stroke="${C.chl}" stroke-width="2" stroke-dasharray="3 2"`);
    s+=`<ellipse cx="${xx}" cy="${xy}" rx="19" ry="14" transform="rotate(${a+90} ${xx} ${xy})" fill="${C.redF}" stroke="${C.red}" stroke-width="1.6"/>`+[-6,0,6].map(o=>{ const [qx,qy]=pt(320,210,104,a+o*.9); return dot(qx,qy,3.2,'none').replace('fill="none"',`fill="none" stroke="${C.red}" stroke-width="1.2"`); }).join(''); }
  return s; })(),
 pins:[[151,225,115,230,'Epidermis'],[175,270,115,290,'Cortex'],[300,240,115,345,'Pith'],
  [417,113,525,95,'Phloem'],[406,124,525,140,'Cambium',['vascular cambium']],[394,136,525,185,'Xylem'],[455,210,525,235,'Vascular bundle',['vascular bundles']]]};

D['root']={title:'Cross-section of a dicotyledonous root',t:'3.1.3',cap:'Xylem forms a central X shape with phloem between the arms',
 svg:(()=>{ let s=`<circle cx="320" cy="210" r="165" fill="rgba(200,180,140,.10)" stroke="${C.wall}" stroke-width="4"/><path d="M264 55q-10-25-30-45" fill="none" stroke="${C.wall}" stroke-width="7" stroke-linecap="round"/>`;
  [[0,120],[40,128],[80,118],[120,126],[160,120],[200,128],[240,118],[280,126],[320,120],[20,95],[70,98],[130,94],[190,97],[250,95],[300,98]].forEach(([a,r])=>{ const [x,y]=pt(320,210,r,a); s+=`<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="${C.wall}" stroke-width="1" opacity=".55"/>`; });
  s+=`<circle cx="320" cy="210" r="70" fill="rgba(230,200,120,.12)" stroke="#a0652a" stroke-width="8" stroke-dasharray="10 3"/><circle cx="320" cy="210" r="60" fill="rgba(200,200,200,.08)" stroke="${C.chl}" stroke-width="2"/>`;
  s+=`<path d="M320 160L332 198L370 210L332 222L320 260L308 222L270 210L308 198Z" fill="${C.redF}" stroke="${C.red}" stroke-width="2"/>`;
  [45,135,225,315].forEach(a=>{ const [x,y]=pt(320,210,36,a); s+=`<circle cx="${x}" cy="${y}" r="9" fill="${C.purF}" stroke="${C.pur}" stroke-width="1.6"/>`; });
  return s; })(),
 pins:[[240,20,115,30,'Root hair',['root hair cell','root hairs']],[155,210,115,180,'Epidermis'],[218,250,115,270,'Cortex'],
  [372,160,525,110,'Endodermis'],[377,239,525,240,'Pericycle'],[350,210,525,190,'Xylem'],[345,235,525,300,'Phloem']]};

D['xylem-phloem']={title:'Xylem vessel and phloem tissue (side view)',t:'3.1.3',cap:'Xylem: dead, lignified, no end walls. Phloem: living sieve tube elements with companion cells',
 svg:(()=>{ let s=`<path d="M190 40V380M250 40V380" stroke="${C.wall}" stroke-width="4"/><rect x="190" y="40" width="60" height="340" fill="rgba(70,120,220,.08)"/>`;
  for(let y=50;y<380;y+=22) s+=`<path d="M192 ${y}L248 ${y+14}" stroke="#a0652a" stroke-width="3" opacity=".8"/>`;
  [[190,110],[250,180],[190,300],[250,330]].forEach(([x,y])=>{ s+=`<rect x="${x-3}" y="${y}" width="6" height="14" rx="3" fill="var(--surface,#fff)" stroke="${C.wall}" stroke-width="1.2"/>`; });
  s+=`<rect x="330" y="40" width="60" height="340" fill="rgba(140,110,210,.10)" stroke="${C.pur}" stroke-width="2"/><rect x="394" y="70" width="34" height="250" rx="10" fill="rgba(140,110,210,.28)" stroke="${C.pur}" stroke-width="2"/>`;
  [150,260].forEach(y=>{ s+=`<path d="M330 ${y}H390" stroke="${C.pur}" stroke-width="4" stroke-dasharray="7 5"/>`; });
  s+=`<ellipse cx="411" cy="160" rx="9" ry="13" fill="${C.nucF}" stroke="${C.nuc}" stroke-width="1.6"/>`+mito(411,220,9,5,90)+mito(411,280,9,5,90);
  [100,190,300].forEach(y=>{ s+=`<path d="M386 ${y}h12M386 ${y+5}h12" stroke="${C.ink}" stroke-width="1.4"/>`; });
  s+=`<path d="M220 400V375M220 375l-5 9h10z" stroke="${C.blue}" stroke-width="2" fill="${C.blue}"/><text x="140" y="412" style="font-size:11px">water and ions up</text><path d="M360 20v-12M360 20l-5-9h10z" stroke="${C.pur}" stroke-width="2" fill="${C.pur}"/><text x="370" y="18" style="font-size:11px">sucrose up or down</text>`;
  return s; })(),
 pins:[[220,250,115,250,'Xylem vessel',['xylem','vessel element','lumen']],[205,85,115,85,'Lignin',['lignin rings','lignin spirals','lignified wall']],[190,307,115,310,'Pit',['pits','bordered pit']],
  [360,100,525,70,'Sieve tube element',['sieve tube','sieve element','sieve tube elements']],[360,150,525,130,'Sieve plate',['sieve plates']],[420,240,525,230,'Companion cell',['companion cells']],[392,192,525,180,'Plasmodesmata',['plasmodesma']]]};

/* ---------- 4.1 ---------- */
D['antibody']={title:'Structure of an antibody',t:'4.1.1',cap:'Four polypeptide chains: quaternary structure',
 svg:(()=>{ let s=`<path d="M310 380L310 235L230 120M330 380L330 235L410 120" fill="none" stroke="${C.blue}" stroke-opacity=".6" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=`<path d="M270 212L214 131M370 212L426 131" stroke="${C.chl}" stroke-opacity=".6" stroke-width="16" stroke-linecap="round"/>`;
  s+=`<path d="M250 149L230 120M390 149L410 120M234 160L214 131M406 160L426 131" stroke="${C.org}" stroke-width="18" stroke-linecap="round"/>`;
  s+=`<path d="M310 250H330M310 262H330M273 214L288 202M367 214L352 202" stroke="${C.yel}" stroke-width="3.5"/>`;
  s+=`<path d="M200 96l14-16 12 6 6 14-14 8z" fill="${C.redF}" stroke="${C.red}" stroke-width="2"/><path d="M440 96l-14-16-12 6-6 14 14 8z" fill="${C.redF}" stroke="${C.red}" stroke-width="2"/>`;
  return s; })(),
 pins:[[206,90,115,55,'Antigen'],[222,118,115,100,'Antigen-binding site',['binding site','antigen binding site']],[244,144,115,145,'Variable region',['variable regions']],[255,190,115,190,'Light chain',['light chains','light polypeptide chain']],[280,208,115,240,'Disulfide bridge',['disulphide bridge','disulfide bond','disulphide bond','disulfide bridges']],
  [375,170,525,150,'Heavy chain',['heavy chains','heavy polypeptide chain']],[330,240,525,240,'Hinge region',['hinge']],[330,330,525,320,'Constant region',['constant regions']]]};

/* ---------- 5.1 ---------- */
D['nephron']={title:'A nephron and its blood supply',t:'5.1.2',cap:'About a million nephrons in each kidney',
 svg:(()=>{ let s=`<path d="M140 190H500" stroke="${C.ink}" stroke-width="1" stroke-dasharray="6 5" opacity=".5"/><text x="150" y="182" style="font-size:11px;opacity:.7">cortex</text><text x="150" y="206" style="font-size:11px;opacity:.7">medulla</text>`;
  s+=`<path d="M150 78H192" stroke="${C.red}" stroke-width="9"/><path d="M192 104H150" stroke="${C.red}" stroke-width="5"/>`;
  s+=`<path d="M188 55A40 40 0 1 1 188 125" fill="none" stroke="${C.pur}" stroke-width="7"/>`+[[200,82],[212,90],[204,98],[214,102],[198,92],[208,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${C.red}" stroke-width="2"/>`).join('');
  s+=`<path d="M232 120C262 162 250 100 282 130S302 172 320 140S342 118 340 160V340Q340 382 370 382Q400 382 400 350V170C400 130 432 162 442 120S462 96 470 90" fill="none" stroke="${C.gol}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=`<path d="M470 40V402" stroke="${C.blue}" stroke-width="13" stroke-linecap="round"/><path d="M470 405l-6-10h12z" fill="${C.blue}"/>`;
  s+=`<path d="M332 250l8 12 8-12M392 262l8-12 8 12" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity=".7"/>`;
  return s; })(),
 pins:[[165,78,115,60,'Afferent arteriole'],[165,104,115,115,'Efferent arteriole'],[206,92,115,160,'Glomerulus',['glomerular capillaries']],[338,260,115,265,'Descending limb',['descending limb of the loop of Henle','descending limb of loop of Henle']],[370,382,115,385,'Loop of Henle',['loop of henle','loop']],
  [238,80,525,40,"Bowman's capsule",['Bowmans capsule','renal capsule','glomerular capsule']],[282,130,525,95,'Proximal convoluted tubule',['PCT','proximal tubule']],[444,118,525,145,'Distal convoluted tubule',['DCT','distal tubule']],[400,280,525,270,'Ascending limb',['ascending limb of the loop of Henle','ascending limb of loop of Henle']],[470,340,525,335,'Collecting duct']]};

D['neurone']={title:'A myelinated motor neurone',t:'5.1.3',cap:'Impulses travel from the cell body along the axon to the synaptic knobs',
 svg:(()=>{ let s=`<path d="M170 182L150 152L135 140M150 152L150 125M162 220L132 224L124 212M132 224L128 240M200 172L206 135L196 110M206 135L226 116M188 248L180 285L160 300M180 285L196 312M214 240L232 272" fill="none" stroke="${C.pur}" stroke-width="3" stroke-linecap="round"/>`;
  s+=`<circle cx="195" cy="210" r="38" fill="${C.purF}" stroke="${C.pur}" stroke-width="2.5"/><circle cx="190" cy="205" r="13" fill="${C.nuc}" fill-opacity=".5"/><path d="M233 210H450" stroke="${C.pur}" stroke-width="3"/>`;
  [242,290,338,386].forEach(x=>{ s+=`<rect x="${x}" y="199" width="40" height="22" rx="10" fill="rgba(230,200,120,.4)" stroke="${C.gol}" stroke-width="2"/>`; }); s+=dot(262,205,3.5,C.gol);
  s+=`<path d="M450 210L478 186M450 210L484 210M450 210L478 234" stroke="${C.pur}" stroke-width="3"/>`+[[478,186],[484,210],[478,234]].map(([x,y])=>dot(x,y,6,C.pur)).join('');
  s+=`<path d="M260 150H360M360 150l-9-5v10z" stroke="${C.ink}" stroke-width="1.6" fill="${C.ink}" opacity=".6"/><text x="270" y="140" style="font-size:11px">direction of impulse</text>`;
  return s; })(),
 pins:[[150,128,115,95,'Dendrites',['dendrite','dendrons','dendron']],[216,236,115,290,'Cell body',['soma','cell body (soma)']],[190,205,115,205,'Nucleus'],[310,199,310,108,'Myelin sheath',['Schwann cell','myelin','Schwann cells']],[334,212,334,300,'Node of Ranvier',['nodes of Ranvier','node']],[438,212,438,300,'Axon'],[484,210,525,250,'Synaptic knob',['axon terminal','synaptic end bulb','synaptic knobs','axon terminals','presynaptic knob','synaptic bulb']]]};

D['synapse']={title:'A cholinergic synapse',t:'5.1.3',cap:'Transmission is one way: vesicles only in the presynaptic knob, receptors only on the postsynaptic membrane',
 svg:(()=>{ let s=`<path d="M220 30V150Q220 235 320 235Q420 235 420 150V30" fill="rgba(140,110,210,.12)" stroke="${C.pur}" stroke-width="3"/><path d="M170 278Q320 260 470 278V405H170Z" fill="rgba(70,130,210,.10)" stroke="${C.blue}" stroke-width="3"/>`;
  s+=mito(262,100,26,11,20)+mito(380,108,24,11,-25);
  [[282,168],[322,148],[362,172],[302,204],[346,206]].forEach(([x,y])=>{ s+=`<circle cx="${x}" cy="${y}" r="12" fill="rgba(140,110,210,.2)" stroke="${C.pur}" stroke-width="1.8"/>`+dot(x-4,y-3,1.8,C.pur)+dot(x+4,y+1,1.8,C.pur)+dot(x-1,y+5,1.8,C.pur); });
  s+=[[312,250],[322,256],[332,249],[340,257],[305,258]].map(([x,y])=>dot(x,y,2,C.pur)).join('');
  s+=`<g transform="rotate(32 250 218)"><rect x="242" y="210" width="6" height="16" fill="${C.org}"/><rect x="253" y="210" width="6" height="16" fill="${C.org}"/></g><g transform="rotate(-32 392 218)"><rect x="383" y="210" width="6" height="16" fill="${C.org}"/><rect x="394" y="210" width="6" height="16" fill="${C.org}"/></g>`;
  [272,302,342,372].forEach(x=>{ s+=`<path d="M${x-8} 262v9h16v-9" fill="rgba(70,130,210,.4)" stroke="${C.blue}" stroke-width="2.5"/>`; });
  s+=`<path d="M244 252a7 7 0 1 0 0.1 0l-7 4z" fill="${C.chl}"/><circle cx="244" cy="256" r="7" fill="${C.chl}" fill-opacity=".7"/><circle cx="398" cy="256" r="7" fill="${C.chl}" fill-opacity=".7"/>`;
  s+=`<text x="212" y="250" style="font-size:11px;font-weight:700">Ca²⁺</text><text x="315" y="320" style="font-size:11px;font-weight:700">Na⁺</text><path d="M322 290v18" stroke="${C.ink}" stroke-width="1.5"/><path d="M322 310l-4-8h8z" fill="${C.ink}"/>`;
  return s; })(),
 pins:[[236,60,115,60,'Presynaptic neurone',['presynaptic knob','presynaptic neuron','synaptic knob']],[262,100,115,110,'Mitochondrion',['mitochondria']],[282,168,115,160,'Synaptic vesicle',['vesicle','vesicles','synaptic vesicles']],[250,218,115,210,'Calcium ion channel',['voltage-gated calcium ion channel','calcium channel','voltage-gated calcium channel','calcium ion channels']],[290,250,115,255,'Synaptic cleft',['cleft','gap']],[210,360,115,350,'Postsynaptic neurone',['postsynaptic neuron','postsynaptic cell']],
  [356,232,525,195,'Presynaptic membrane'],[398,256,525,240,'Acetylcholinesterase',['AChE','enzyme']],[372,265,525,290,'Receptor',['receptors','acetylcholine receptor','receptor protein','sodium ion channel','ligand-gated sodium ion channel','cholinergic receptor']],[190,276,115,300,'Postsynaptic membrane']]};

D['sarcomere']={title:'A sarcomere (relaxed)',t:'5.1.5',cap:'When the muscle contracts, the I band and H zone get shorter; the A band stays the same length',
 svg:(()=>{ let s='';
  [170,470].forEach(x=>{ s+=`<path d="M${x} 90l-5 20 10 20-10 20 10 20-10 20 10 20-10 20 5 20" fill="none" stroke="${C.ink}" stroke-width="3"/>`; });
  [110,150,190,230].forEach(y=>{ s+=`<path d="M170 ${y}H290M470 ${y}H350" stroke="${C.blue}" stroke-width="3"/>`; });
  [130,170,210].forEach(y=>{ s+=`<path d="M230 ${y}H410" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>`; for(let x=238;x<=402;x+=12){ if(x>306&&x<334) continue; s+=`<path d="M${x} ${y-4}l${x<320?-5:5} -6M${x} ${y+4}l${x<320?-5:5} 6" stroke="${C.red}" stroke-width="2"/>`; } });
  s+=`<path d="M320 112V228" stroke="${C.pur}" stroke-width="2.5" stroke-dasharray="5 3"/>`;
  s+=`<path d="M170 70v-8h300v8" fill="none" stroke="${C.ink}" stroke-width="1.5"/><path d="M230 270v8h180v-8" fill="none" stroke="${C.red}" stroke-width="2"/><path d="M170 270v8h60v-8M410 270v8h60v-8" fill="none" stroke="${C.blue}" stroke-width="2"/><path d="M290 300v8h60v-8" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
  return s; })(),
 pins:[[320,62,320,32,'Sarcomere'],[168,100,115,80,'Z line',['Z disc','Z-line','Z band']],[200,150,115,150,'Actin',['thin filament','actin filament','actin filaments']],[260,170,115,210,'Myosin',['thick filament','myosin filament','myosin filaments']],[200,278,115,300,'I band',['I-band','isotropic band']],
  [320,118,525,100,'M line',['M-line']],[380,278,525,290,'A band',['A-band','anisotropic band']],[320,308,320,345,'H zone',['H-zone','H band']]]};

D['brain']={title:'The human brain (side view, cut down the middle)',t:'5.1.5',cap:'Front of the head on the left',
 svg:(()=>{ let s=`<path d="M150 230C140 120 240 50 340 55C440 60 500 130 490 220C485 260 450 270 420 262C380 255 340 260 300 262C230 268 160 270 150 230Z" fill="rgba(220,140,160,.22)" stroke="#c05070" stroke-width="2.5"/>`;
  s+=`<path d="M200 140q20-20 40 0t40 0M260 100q20-15 40 0t40 0M340 150q20-20 40 0t40 0M200 200q25-15 50 0M400 200q20-15 40 0" fill="none" stroke="#c05070" stroke-width="1.6" opacity=".7"/>`;
  s+=`<ellipse cx="430" cy="300" rx="55" ry="35" fill="rgba(200,150,90,.28)" stroke="#a0652a" stroke-width="2"/><path d="M385 290q45-14 90 0M382 304q48-14 96 0M392 318q38-12 76 0" fill="none" stroke="#a0652a" stroke-width="1.4"/>`;
  s+=`<path d="M320 262C318 300 322 340 330 400L360 400C352 340 352 300 355 262Z" fill="${C.purF}" stroke="${C.pur}" stroke-width="2"/>`;
  s+=`<ellipse cx="290" cy="250" rx="16" ry="10" fill="rgba(80,170,70,.5)" stroke="${C.chl}" stroke-width="1.6"/><path d="M290 259L286 280" stroke="${C.org}" stroke-width="3"/><ellipse cx="285" cy="290" rx="11" ry="9" fill="${C.orgF}" stroke="${C.org}" stroke-width="2"/>`;
  return s; })(),
 pins:[[300,140,115,130,'Cerebrum',['cerebral hemispheres','cerebral cortex']],[290,250,115,240,'Hypothalamus'],[285,292,115,300,'Pituitary gland',['pituitary']],[342,370,525,370,'Medulla oblongata',['medulla','brain stem']],[440,300,525,290,'Cerebellum']]};

/* ---------- 5.2 organelles ---------- */
D['chloroplast']={title:'A chloroplast',t:'5.2.1',cap:'Light-dependent stage in the thylakoids, light-independent stage (Calvin cycle) in the stroma',
 svg:(()=>{ let s=`<ellipse cx="320" cy="210" rx="190" ry="115" fill="rgba(80,170,70,.08)" stroke="${C.chl}" stroke-width="2.5"/><ellipse cx="320" cy="210" rx="182" ry="107" fill="rgba(80,170,70,.14)" stroke="${C.chl}" stroke-width="1.6"/>`;
  const G=[[205,195],[290,150],[385,165],[255,265],[355,265],[445,215]];
  [[0,1],[1,2],[0,3],[3,4],[4,5],[2,5]].forEach(([a,b])=>{ s+=`<path d="M${G[a][0]} ${G[a][1]}L${G[b][0]} ${G[b][1]}" stroke="${C.chl}" stroke-width="2.5"/>`; });
  G.forEach(([x,y])=>{ for(let k=0;k<5;k++) s+=`<rect x="${x-18}" y="${y-21+k*8.5}" width="36" height="7" rx="3.5" fill="rgba(60,150,60,.55)" stroke="${C.chl}" stroke-width="1"/>`; });
  s+=`<ellipse cx="300" cy="210" rx="22" ry="12" fill="rgba(255,255,255,.55)" stroke="#aaa" stroke-width="1.4"/><ellipse cx="190" cy="265" rx="18" ry="10" fill="rgba(255,255,255,.55)" stroke="#aaa" stroke-width="1.4"/>`;
  s+=dot(240,215,6,'rgba(235,190,70,.75)')+dot(400,125,6,'rgba(235,190,70,.75)');
  s+=`<path d="M408 290c5-12 20-12 25 0s-15 12-25 0" fill="none" stroke="${C.nuc}" stroke-width="2"/>`;
  [[360,210],[368,214],[250,130],[256,127],[300,300],[310,304]].forEach(([x,y])=>{ s+=dot(x,y,2,C.ink); });
  return s; })(),
 pins:[[137,180,115,150,'Outer membrane',['outer chloroplast membrane']],[205,195,115,200,'Granum',['grana','granum (stack of thylakoids)']],[149,247,115,250,'Inner membrane',['inner chloroplast membrane']],[190,265,115,300,'Starch grain',['starch','starch grains']],
  [400,125,525,90,'Lipid droplet',['lipid droplets','oil droplet','plastoglobulus','lipid globule']],[402,148,525,140,'Thylakoid',['thylakoid membrane','thylakoids']],[364,212,525,185,'Ribosomes',['70S ribosomes','ribosome']],[400,240,525,230,'Intergranal lamella',['lamella','intergranal lamellae','lamellae','stroma lamella']],[420,290,525,285,'Circular DNA',['DNA','loop of DNA','chloroplast DNA']],[305,315,525,335,'Stroma']]};

D['mitochondrion']={title:'A mitochondrion',t:'5.2.2',cap:'Link reaction and Krebs cycle in the matrix; oxidative phosphorylation on the inner membrane',
 svg:(()=>{ let s=`<ellipse cx="320" cy="210" rx="200" ry="110" fill="rgba(235,140,60,.22)" stroke="${C.mito}" stroke-width="3"/><ellipse cx="320" cy="210" rx="185" ry="96" fill="rgba(255,210,150,.22)" stroke="${C.mito}" stroke-width="2"/>`;
  const yt=x=>r1(210-96*Math.sqrt(1-((x-320)/185)**2)), yb=x=>r1(210+96*Math.sqrt(1-((x-320)/185)**2));
  [200,260,320,380,440].forEach(x=>{ const y=yt(x); s+=`<path d="M${x-6} ${y}V${y+60}a6 6 0 0 0 12 0V${y}" fill="rgba(235,140,60,.32)" stroke="${C.mito}" stroke-width="2"/>`; });
  [230,290,350,410].forEach(x=>{ const y=yb(x); s+=`<path d="M${x-6} ${y}V${y-60}a6 6 0 0 1 12 0V${y}" fill="rgba(235,140,60,.32)" stroke="${C.mito}" stroke-width="2"/>`; });
  s+=`<path d="M445 245c5-12 20-12 25 0s-15 12-25 0" fill="none" stroke="${C.nuc}" stroke-width="2"/>`;
  [[250,205],[258,210],[248,214],[300,180],[372,215],[380,222]].forEach(([x,y])=>{ s+=dot(x,y,2,C.ink); });
  return s; })(),
 pins:[[132,172,115,150,'Outer membrane',['outer mitochondrial membrane']],[128,210,115,205,'Intermembrane space',['inter-membrane space']],[146,243,115,255,'Inner membrane',['inner mitochondrial membrane']],[252,210,115,300,'Ribosomes',['70S ribosomes','ribosome']],
  [386,160,525,120,'Crista',['cristae']],[300,212,525,200,'Matrix',['mitochondrial matrix']],[458,245,525,265,'Circular DNA',['DNA','loop of DNA','mitochondrial DNA']]]};

/* ---------- graphs to label (5.1.3) ---------- */
D['action-potential']={title:'An action potential',t:'5.1.3',cap:'Membrane potential of one point on an axon over about 4 ms',
 svg:(()=>{ let s=`<path d="M160 40V360H500" fill="none" stroke="${C.ink}" stroke-width="2"/><text x="150" y="30" text-anchor="end" style="font-size:11px">mV</text><text x="500" y="378" text-anchor="end" style="font-size:11px">time / ms</text>`;
  const y=mv=>r1(300-(mv+70)*(220/110)); [[40,'+40'],[0,'0'],[-55,'−55'],[-70,'−70']].forEach(([v,l])=>{ s+=`<path d="M155 ${y(v)}h5" stroke="${C.ink}"/><text x="150" y="${y(v)+4}" text-anchor="end" style="font-size:11px">${l}</text>`; });
  s+=`<path d="M160 ${y(0)}H500" stroke="${C.ink}" stroke-width="1" stroke-dasharray="4 4" opacity=".4"/><path d="M160 ${y(-55)}H500" stroke="${C.red}" stroke-width="1" stroke-dasharray="4 4" opacity=".6"/>`;
  s+=`<path d="M160 ${y(-70)}H230C245 ${y(-70)} 248 ${y(-55)} 255 ${y(-55)}C262 ${y(-40)} 268 ${y(40)} 282 ${y(40)}C296 ${y(40)} 302 ${y(-60)} 318 ${y(-80)}C330 ${y(-88)} 350 ${y(-82)} 370 ${y(-72)}C380 ${y(-70)} 390 ${y(-70)} 500 ${y(-70)}" fill="none" stroke="${C.pur}" stroke-width="3"/>`;
  return s; })(),
 pins:[[200,300,115,300,'Resting potential',['resting membrane potential','resting state']],[255,270,115,250,'Threshold',['threshold potential']],[266,180,115,150,'Depolarisation',['depolarization']],[300,180,525,150,'Repolarisation',['repolarization']],[340,324,525,320,'Hyperpolarisation',['hyperpolarization','refractory period']]]};

/* ---------- rendering ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function svg(name,o={}){ const x=D[name]; if(!x) return ''; const mode=o.mode||'study', marks=o.marks||{};
  const pins=(x.pins||[]).map((p,i)=>{ const [px,py,lx,ly,lab]=p; const mid=Math.abs(lx-px)<40&&Math.abs(ly-py)>=25; const right=lx>=px;
    const label=mode==='study'?(mid?`<text x="${lx}" y="${ly<py?ly-4:ly+14}" text-anchor="middle">${esc(lab)}</text>`:`<text x="${right?lx+6:lx-6}" y="${ly+4}" text-anchor="${right?'start':'end'}">${esc(lab)}</text>`)
      :`<circle class="bd-num" cx="${lx}" cy="${ly}" r="11"/><text class="bd-numt" x="${lx}" y="${ly+4}" text-anchor="middle">${i+1}</text>`;
    return `<g class="bd-pin ${marks[i]||''}" data-i="${i}"><line x1="${px}" y1="${py}" x2="${lx}" y2="${ly}"/><circle class="bd-dot" cx="${px}" cy="${py}" r="2.6"/>${label}</g>`; }).join('');
  return `<svg class="bd-svg" viewBox="${x.vb||'-110 0 860 420'}" role="img" aria-label="${esc(x.title)}"><g class="bd-art">${x.svg}</g>${pins}</svg>`; }
function mountAll(el){ (el||document).querySelectorAll('.bdiag[data-d]:not([data-m])').forEach(box=>{ const n=box.dataset.d, x=D[n]; box.dataset.m='1'; if(!x){ box.remove(); return; } let mode='study';
  const draw=()=>{ box.innerHTML=`<figure class="bd-fig"><div class="bd-scroll">${svg(n,{mode})}</div><figcaption><span><b>${esc(x.title)}</b>${x.cap?`<br><small>${esc(x.cap)}</small>`:''}</span>${x.pins&&x.pins.length?`<span class="bd-btns"><button type="button" class="btn btn-sm" data-t>${mode==='study'?'Hide labels':'Show labels'}</button><a class="btn btn-sm primary" href="#label-${n}">Label it from memory</a></span>`:''}</figcaption></figure>`;
    const b=box.querySelector('[data-t]'); if(b) b.onclick=()=>{ mode=mode==='study'?'test':'study'; draw(); }; };
  draw(); }); }
window.BIODIAG={d:D,svg,mountAll};
})();
