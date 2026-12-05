/* TrainTanmay Biology – OCR A Level Biology A (H420 / AS H020) revision app (built on the Chemistry app) */
(function(){
'use strict';
const SP=window.SPEC, PG=window.PAGS||{list:[]};
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h=html=>{ const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; };
const strip=s=>String(s||'').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const T=SP.topics, byId=Object.fromEntries(T.map(t=>[t.id,t])), MODS=SP.modules;
T.forEach(t=>{ t.pags=(t.pags||[]).filter(id=>PG.list.some(p=>p.id===id)); });
const ALLQ=T.flatMap(t=>(t.exam||[]).map(q=>Object.assign(q,{topic:t.id})));
const ALLMCQ=T.flatMap(t=>(t.mcq||[]).map((q,i)=>Object.assign(q,{topic:t.id,id:t.id+'-m'+i})));
const CARDS=T.flatMap(t=>[...(t.terms||[]).map(([a,b],i)=>({id:t.id+'-t'+i,topic:t.id,front:a,back:b,kind:'Definition'})),...(t.qa||[]).map(([q,a],i)=>({id:t.id+'-q'+i,topic:t.id,front:q,back:a,kind:'Recall'}))]);

/* PMT packs for each topic: the topic question packs in the bank, then PMT's notes for the topic */
const SETL={D:'Set D',C:'Set C',M:'Set C multiple choice',B:'Set B'};
T.forEach(t=>{ const ps=SP.packsFor(t.id); t.packs=[]; ps.forEach(p=>{ t.packs.push({set:'Topic questions',label:p.title+' · '+(SETL[p.set]||p.set),url:p.qp_url}); t.packs.push({set:'Topic questions',label:p.title+' · '+(SETL[p.set]||p.set)+' mark scheme',url:p.ms_url}); });
  (t.pmt||[]).forEach(([l,url])=>t.packs.push({set:'Revision notes',label:l,url:SP.u(url)})); });

/* ---------- storage ---------- */
const KEY='tt-bio-progress-v1';
let S={revised:{},conf:{},flash:{},quiz:[],exam:{},answers:{},days:[],memo:{},pdone:{},settings:{theme:'system',dys:false}};
try{ const raw=localStorage.getItem(KEY); if(raw){ const p=JSON.parse(raw); S=Object.assign(S,p); S.settings=Object.assign({theme:'system',dys:false},p.settings||{}); S.memo=S.memo||{}; S.pdone=S.pdone||{}; } }catch(e){}
let st=null; const save=()=>{ clearTimeout(st); st=setTimeout(()=>{ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} },150); };
const touchDay=()=>{ const d=new Date().toISOString().slice(0,10); if(!S.days.includes(d)){ S.days.push(d); if(S.days.length>400) S.days=S.days.slice(-400); save(); } };
const streak=()=>{ const set=new Set(S.days); let n=0; const d=new Date(); if(!set.has(d.toISOString().slice(0,10))) d.setDate(d.getDate()-1); while(set.has(d.toISOString().slice(0,10))){ n++; d.setDate(d.getDate()-1); } return n; };
const applyTheme=()=>{ const t=S.settings.theme; if(t==='system') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme',t); window.dispatchEvent(new Event('themechange')); };
const applyDys=()=>document.documentElement.classList.toggle('dys',!!S.settings.dys);
applyTheme(); applyDys();
const toast=msg=>{ const el=h(`<div class="toast" role="status">${esc(msg)}</div>`); document.body.appendChild(el); setTimeout(()=>el.remove(),2600); };

/* ---------- question bank ---------- */
const BK=window.BANKUI?window.BANKUI({S,save,esc,h,$,$$,toast,byId,T,MODS,ALLQ,sample:()=>null}):null;

/* ---------- icons ---------- */
const I={
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 logo:'<svg viewBox="0 0 48 48" role="img" aria-label="TrainTanmay logo"><rect x="1" y="1" width="46" height="46" rx="11" fill="var(--brand)"/><path d="M8 10h22v6h-7.6v24h-6.8V16H8z" fill="var(--brand-ink)"/><path d="M33.2 19.5h5.2v4.6h4.2v4.3h-4.2v6.4c0 1.4.6 1.9 1.9 1.9.8 0 1.6-.1 2.3-.3v4.3c-1 .3-2.3.5-3.6.5-3.9 0-5.8-1.9-5.8-5.6v-7.2H30.6v-4.3h2.6z" fill="var(--logo-t,#d9f99d)"/></svg>'
};
const NAVG=[
 {k:'home',l:'Home'},
 {l:'Learn',items:[['topics','Topics','Full notes, key terms and the spec checklist for every topic'],['pags','Practicals','The 12 PAGs: method, variables, safety and evaluation'],['sheet','Formulae','Every equation and statistical test in the course'],['videos','Videos','Over 550 videos sorted by OCR A topic']]},
 {l:'Memorise',items:[['memo','Memory gym','Today’s review and every memory tool in one place'],['flash','Flashcards','Definitions and recall cards with spaced repetition'],['defs','Definitions','Type the definition, then see which key words you hit'],['cloze','Fill the gaps','Key processes with the examiners’ words missing'],['order','Put it in order','Sequence the steps of a process'],['sort','Sort it','Drag facts into the right group'],['label','Label diagrams','Name the parts of cells, organs and organelles'],['blurt','Blurt it','Write everything you know, then see what you missed'],['mnem','Mnemonics','Memory hooks for lists and sequences']]},
 {l:'Practise',items:[['bank','Practice questions','PMT topic questions with mark schemes'],['mock','Practice tests','A timed mixed test with a score at the end'],['quiz','Quiz','Quick multiple-choice checks']]},
 {k:'papers',l:'Past papers'},{k:'progress',l:'Progress'}];
NAVG.forEach(g=>{ if(g.items) g.items=g.items.filter(([k])=>!(k==='videos'&&!(window.MEDIA&&MEDIA.videos&&MEDIA.videos.length))&&!((k==='bank'||k==='mock')&&!(BK&&BK.count))); });
const THEMES='<option value="system">Auto</option><option value="light">Light</option><option value="dark">Dark</option><option value="blush">Sage</option>';
const CHEV='<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const NI={
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
 topics:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7"/>',
 pags:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2"/><path d="M8.5 11l2 2 4-4"/><path d="M8.5 17h7"/>',
 sheet:'<path d="M18 4H6l6 8-6 8h12"/>',
 videos:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
 memo:'<path d="M12 4a6 6 0 0 0-6 6c0 2.3 1.2 3.6 2 4.6.6.8 1 1.6 1 2.4v1h6v-1c0-.8.4-1.6 1-2.4.8-1 2-2.3 2-4.6a6 6 0 0 0-6-6z"/><path d="M9.5 21h5"/>',
 flash:'<rect x="3" y="7" width="14" height="12" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>',
 defs:'<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 9h7M8 13h5"/>',
 cloze:'<path d="M3 7h5M11 7h10M3 12h9"/><rect x="14" y="10" width="7" height="4" rx="1"/><path d="M3 17h12"/>',
 order:'<path d="M8 6h12M8 12h12M8 18h12"/><path d="M3.5 5.5l1.5-1v4M3 11h2.5L3 14h2.5M3 16.5h2.5l-1 1.5 1 1.5H3"/>',
 sort:'<rect x="3" y="13" width="7" height="8" rx="1"/><rect x="14" y="13" width="7" height="8" rx="1"/><path d="M12 3v6M9 6l3 3 3-3"/>',
 label:'<circle cx="9" cy="10" r="5"/><path d="M13 13l4 4"/><path d="M17 17h4"/><circle cx="9" cy="10" r="1.5"/>',
 blurt:'<path d="M4 20l1.5-4.5L16 5a2.1 2.1 0 0 1 3 3L8.5 18.5z"/><path d="M14 7l3 3"/>',
 mnem:'<path d="M7 4h10l-1 5h-8z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="4"/>',
 bank:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9"/><path d="M10 13h4"/>',
 mock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2"/><path d="M10 2h4"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7"/><path d="M12 17h.01"/>',
 papers:'<path d="M7 3h10v4H7z"/><path d="M5 7h14v14H5z"/><path d="M9 12h6M9 16h6"/>',
 progress:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'};
const navIcon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NI[k]||''}</svg>`;
const navHTML=()=>NAVG.map((g,gi)=>g.items?`<div class="navg" data-g="${gi}"><button type="button" class="navgb" aria-expanded="false" aria-haspopup="true" data-keys="${g.items.map(x=>x[0]).join(' ')}">${esc(g.l)}${CHEV}</button><div class="navmenu" role="menu">${g.items.map(([k,l,d])=>`<a role="menuitem" href="#${k}" data-k="${k}"><span class="nmi">${navIcon(k)}</span><span><b>${esc(l)}</b><small>${esc(d)}</small></span></a>`).join('')}</div></div>`:`<a href="#${g.k}" data-k="${g.k}">${navIcon(g.k)}<span>${esc(g.l)}</span></a>`).join('');

/* ---------- shell ---------- */
const app=$('#app');
app.innerHTML=`<header class="topbar"><div class="wrap"><a class="brand" href="#home">${I.logo}<span><b>TrainTanmay</b><small>OCR Biology A · H420</small></span></a>
<nav class="nav" aria-label="Main">${navHTML()}</nav>
<div class="tb-right"><a class="iconbtn" href="#search" aria-label="Search" title="Search">${I.search}</a><select class="theme-select" id="theme" aria-label="Theme">${THEMES}</select><button class="iconbtn dysbtn" id="dys" aria-pressed="${!!S.settings.dys}" title="Dyslexia-friendly font">Aa</button>
<button class="iconbtn menubtn" id="menu" aria-label="Menu" aria-expanded="false">${I.menu}</button></div></div></header>
<main class="wrap"><div id="view"></div></main>
<footer class="footer"><div class="wrap row" style="justify-content:space-between"><span>TrainTanmay Biology · Made by Tanmay Vashishtha · <i id="fpun"></i> · OCR A Level Biology A (H420) and AS (H020). Progress is saved in this browser.</span><span>Topic questions and past papers link to <a href="https://www.physicsandmathstutor.com/biology-revision/a-level-ocr-a/" target="_blank" rel="noopener">Physics &amp; Maths Tutor</a>.</span></div></footer>`;
$('#theme').value=S.settings.theme; $('#theme').onchange=e=>{ S.settings.theme=e.target.value; save(); applyTheme(); };
$('#dys').onclick=()=>{ S.settings.dys=!S.settings.dys; $$('.dysbtn').forEach(b=>b.setAttribute('aria-pressed',S.settings.dys)); applyDys(); save(); window.dispatchEvent(new Event('themechange')); };
const drawer=$('#drawer');
$('#menu').onclick=()=>{ drawer.innerHTML=`<div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu"><div class="dhead"><b>Menu</b><button type="button" class="iconbtn" id="dclose" aria-label="Close menu">${I.close}</button></div>
  ${NAVG.map(g=>g.items?`<div class="dgroup">${esc(g.l)}</div>${g.items.map(([k,l])=>`<a href="#${k}" data-k="${k}">${navIcon(k)}<span>${esc(l)}</span></a>`).join('')}`:`<a href="#${g.k}" data-k="${g.k}">${navIcon(g.k)}<span>${esc(g.l)}</span></a>`).join('')}
  <a href="#search">${I.search}<span>Search</span></a>
  <div class="dgroup">Display</div><div class="dopts"><label class="field" for="theme2">Theme<select id="theme2">${THEMES}</select></label><button type="button" class="btn dysbtn" id="dys2" aria-pressed="${!!S.settings.dys}">Aa Dyslexia-friendly font</button></div></div>`;
  drawer.hidden=false; $('#menu').setAttribute('aria-expanded','true'); const t2=$('#theme2'); t2.value=S.settings.theme; t2.onchange=e=>{ S.settings.theme=e.target.value; $('#theme').value=e.target.value; save(); applyTheme(); };
  $('#dys2').onclick=()=>$('#dys').click(); $('#dclose').onclick=closeDrawer; markNav(); $('#dclose').focus(); };
function closeDrawer(){ drawer.hidden=true; $('#menu').setAttribute('aria-expanded','false'); }
const closeMenus=except=>$$('.navg').forEach(g=>{ if(g!==except){ g.classList.remove('open'); g.querySelector('.navgb').setAttribute('aria-expanded','false'); } });
$$('.navgb').forEach(b=>{ b.onclick=e=>{ e.stopPropagation(); const g=b.parentElement, on=!g.classList.contains('open'); closeMenus(g); g.classList.toggle('open',on); b.setAttribute('aria-expanded',on); if(on) g.querySelector('.navmenu a').focus({preventScroll:true}); }; });
document.addEventListener('click',e=>{ if(!e.target.closest('.navg')) closeMenus(); });
$$('.navmenu a').forEach(x=>x.addEventListener('click',()=>closeMenus()));
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ const open=document.querySelector('.navg.open'); closeMenus(); if(open) open.querySelector('.navgb').focus(); } });
drawer.addEventListener('click',e=>{ if(e.target===drawer||e.target.closest('a')) closeDrawer(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!drawer.hidden) closeDrawer(); });
const MEMOK=['memo','defs','mnem','cloze','order','sort','label','blurt'];
function markNav(){ const r=(location.hash||'#home').slice(1); const pre=r.split('-')[0]; const k=r.startsWith('pq-')?'bank':r.startsWith('mockr')?'mock':r.startsWith('t-')?'topics':r.startsWith('pag-')?'pags':r.startsWith('videos')?'videos':MEMOK.includes(pre)?pre:r; $$('[data-k]').forEach(a=>{ if(a.dataset.k===k) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); }); $$('.navgb').forEach(b=>b.classList.toggle('cur',b.dataset.keys.split(' ').includes(k))); }

/* ---------- memory tools (js/memo.js) ---------- */
const MEMO=window.BIOMEMO?window.BIOMEMO({S,save,esc,h,$,$$,toast,byId,T,MODS,CARDS,dueCards:l=>dueCards(l),flashDeck:(el,c)=>flashDeck(el,c),SP}):null;

let cleanup=null;
const FPUN=['Grown from a single stem cell.','Mitochondria-powered, ATP-funded.','Proudly eukaryotic.','No enzymes were denatured in the making of this site.','Homeostasis: maintained.'];
function route(){ if(cleanup){ try{cleanup();}catch(e){} cleanup=null; }
  const r=(location.hash||'#home').slice(1)||'home'; const v=$('#view'); v.innerHTML=''; v.style.animation='none'; void v.offsetWidth; v.style.animation='';
  touchDay(); markNav(); const pre=r.split('-')[0], rest=r.slice(pre.length+1);
  if(r==='home') viewHome(v); else if(r==='topics') viewTopics(v); else if(r.startsWith('t-')) viewTopic(v,r.slice(2));
  else if(r==='pags') viewPags(v); else if(r.startsWith('pag-')) viewPag(v,r.slice(4)); else if(r==='flash') viewFlash(v); else if(r==='quiz') viewQuiz(v);
  else if(r==='bank'&&BK) BK.viewBank(v); else if(r.startsWith('pq-')&&BK) BK.viewBankQ(v,r.slice(3)); else if(r==='mock'&&BK) BK.viewMock(v); else if(r.startsWith('mockrun-')&&BK) cleanup=BK.viewMockRun(v,r.slice(8)); else if(r.startsWith('mockres-')&&BK) BK.viewMockRes(v,r.slice(8));
  else if(MEMO&&MEMOK.includes(pre)) cleanup=MEMO.route(v,pre,rest)||null;
  else if(r==='videos'||r.startsWith('videos_')) viewVideos(v,r.split('_')[1]);
  else if(r==='papers') viewPapers(v); else if(r==='sheet') viewSheet(v); else if(r==='progress') viewProgress(v); else if(r==='search') viewSearch(v); else viewHome(v);
  if(BK&&!r.startsWith('mockrun-')) BK.resumeBar(v); const fp=document.getElementById('fpun'); if(fp) fp.textContent=pick(FPUN);
  if(window.BIODIAG) BIODIAG.mountAll(v);
  window.scrollTo(0,0); }
window.addEventListener('hashchange',route);

/* ---------- helpers ---------- */
const topicLink=id=>`<a class="chip brand" href="#t-${id}">${id} ${esc(byId[id].title)}</a>`;
const topicConf=id=>S.conf[id]||'';
const practiceOf=id=>(BK&&BK.score)?BK.score(id):{got:0,max:0,n:0};
const memoOf=id=>MEMO?MEMO.topicScore(id):0;
const topicPct=t=>{ let n=0,d=0; d++; if(S.revised[t.id]) n++; const fc=CARDS.filter(c=>c.topic===t.id); d++; n+=fc.length?fc.filter(c=>(S.flash[c.id]||{}).box>=3).length/fc.length:0; const ps=practiceOf(t.id); d++; n+=ps.max?(ps.got/ps.max)*Math.min(1,ps.n/8):0; d++; n+=memoOf(t.id); d++; n+=S.conf[t.id]==='g'?1:S.conf[t.id]==='a'?0.5:0; return Math.round(n/d*100); };
const overall=()=>Math.round(T.reduce((a,t)=>a+topicPct(t),0)/T.length);
const pagCard=p=>`<a class="tcard" href="#pag-${p.id}"><span class="id">PAG ${p.pag}${p.sub?'.'+p.sub:''}</span><h4>${esc(p.title)}</h4><p>${esc(p.aim)}</p><div class="meta"><span>${p.topic?'Topic '+p.topic:''}</span></div></a>`;
const dueCards=list=>list.filter(c=>{ const f=S.flash[c.id]; return !f||f.due<=Date.now(); });
const pick=l=>l[Math.floor(Math.random()*l.length)];

/* ---------- puns ---------- */
const TPUN={'1.1':'Control your variables, not just your nerves.','1.2':'Twelve PAGs, zero contaminated plates.','2.1.1':'Cells: the original building blocks of a good grade.','2.1.2':'Water you waiting for? Hydrogen-bond with this topic.','2.1.3':'It’s in your DNA. Literally.','2.1.4':'Lower your activation energy: just start.','2.1.5':'Selectively permeable: let the right facts in.','2.1.6':'Divide and conquer (mitosis, then meiosis).','3.1.1':'Take a deep breath: alveoli have this covered.','3.1.2':'Put your heart into it. All four chambers.','3.1.3':'Go with the flow: cohesion–tension does.','4.1.1':'Revision is the best antibody against exam panic.','4.2.1':'Species richness: you’re rich in knowledge.','4.2.2':'King Philip Came Over For Good Soup (and a good grade).','5.1.1':'Negative feedback on procrastination only.','5.1.2':'Filter the facts like a glomerulus.','5.1.3':'Your neurones are firing. All-or-nothing.','5.1.4':'Insulin lowers blood glucose; revision raises grades.','5.1.5':'Fight or flight? Fight (the exam).','5.2.1':'Light-dependent? No: you’re self-sufficient.','5.2.2':'Krebs cycle: it goes round and round, and so does revision.','6.1.1':'Switch on the right genes for success.','6.1.2':'Your grades: dominant. Your stress: recessive.','6.1.3':'PCR: copy good habits, again and again.','6.2.1':'Clone your best revision day.','6.3.1':'Succession: from pioneer to climax-community revision.','6.3.2':'Sustainable revision: little and often.'};
const PUN_EMPTY=['Nothing here: as empty as a red blood cell’s nucleus.','No results: a sterile plate.','Nothing grew. Try widening the filters.'];
const PUN_HI=['Optimal conditions!','Peak enzyme activity!','Your synapses are summating nicely.','Natural selection favours you.'];
const PUN_MID=['Good progress: growing exponentially.','Halfway: you’re in the log phase.','Solid progress. Keep the gradient steep.'];
const PUN_LO=['Every expert was once a zygote.','Low affinity for now: add some practice.','Mistakes are just mutations: some turn out useful.'];
const punFor=p=>pick(p>=80?PUN_HI:p>=50?PUN_MID:PUN_LO);
window.TTPUN={pick,punFor,PUN_EMPTY};
const PUNS=['Revision that’s cell-ebrating every topic.','Don’t be a mitochondrion: share the energy.','Stay calm and carry on respiring.','Biology puns? Yes, I’ve got some in my genes.','Your future self will thank your present cells.','Go with the flow, like water in the xylem.','Make like a stem cell: become anything.','Active transport: it takes energy, so does revision.','Keep your cool: thermoregulation is on your side.','Photosynthesise some knowledge.','If at first you don’t succeed, mutate and try again.','You’re evolving, one topic at a time.','Memory: the original biological storage device.','Small steps, like a ribosome reading codons.'];

/* ---------- HOME ---------- */
function viewHome(v){
  const fcDue=dueCards(CARDS).length, quizBest=S.quiz.length?Math.max(...S.quiz.map(q=>Math.round(q.s/q.n*100))):null;
  const nextT=T.find(t=>!S.revised[t.id])||T[0]; const mt=MEMO?MEMO.counts():{};
  v.innerHTML=`<section class="hero"><div class="hero-text"><span class="eyebrow">OCR A Level Biology A · H420 and AS H020</span><h1>TrainTanmay Biology</h1><p class="pun" id="pun" aria-live="off"></p>
  <p>Biology is mostly about remembering the right words in the right order, so this app is built for memorising: full notes for every topic, ${CARDS.length} flashcards with spaced repetition, ${mt.cloze||0} fill-the-gap passages, ${mt.order||0} sequences, ${mt.sort||0} sorting games, ${mt.label||0} diagrams to label and a blurt checker. Then test it on ${BK&&BK.count?BK.count.toLocaleString()+' PMT topic questions with mark schemes and ':''}every OCR past paper.</p>
  <div class="row"><a class="btn primary" href="#memo">Today’s review</a><a class="btn" href="#t-${nextT.id}">Continue with ${nextT.id} ${esc(nextT.title)}</a></div></div>
  <div class="hero-scopewrap"><a class="hero-scope hs-dna" href="#memo" title="Open the memory gym"><canvas aria-hidden="true"></canvas><span class="sh-cta">Memory gym: flashcards, gaps, diagrams →</span></a></div></section>
  <div class="statrow" style="margin-top:16px"><div class="stat"><b>${overall()}%</b><span>course progress</span></div><div class="stat"><b>${fcDue}</b><span>flashcards due</span></div><div class="stat"><b>${quizBest==null?'–':quizBest+'%'}</b><span>best quiz score</span></div><div class="stat"><b>${streak()}</b><span>day streak</span></div></div>
  <h2 style="margin:30px 0 12px">Memorise</h2><div class="grid fit3">${[['memo','Memory gym','Your due flashcards, then one of each memory game, picked from the topics you know least.'],['defs','Definitions','OCR gives marks for exact wording. Type each definition from memory and see which key words you hit.'],['label','Label diagrams',(mt.label||0)+' diagrams: cells, the heart, the nephron, the synapse, organelles and more.'],['cloze','Fill the gaps','Processes like the cardiac cycle and the Krebs cycle with the key words taken out.'],['order','Put it in order','Sequence the steps: mitosis, clotting, action potentials, PCR and more.'],['blurt','Blurt it','Write everything you can remember about a topic, then see the key words you missed.']].map(([k,l,d])=>`<a class="tcard" href="#${k}"><span class="id">${navIcon(k).replace('<svg','<svg width="20" height="20"')}</span><h4>${esc(l)}</h4><p>${esc(d)}</p></a>`).join('')}</div>
  <h2 style="margin:30px 0 12px">Modules</h2><div class="grid g3">${MODS.map(m=>{ const ts=T.filter(t=>t.mod===m.n); const p=ts.length?Math.round(ts.reduce((a,t)=>a+topicPct(t),0)/ts.length):0; return `<a class="tcard" href="#topics" data-mod="${m.n}"><span class="id">Module ${esc(m.code)} · ${esc(m.papers)}</span><h4>${esc(m.title)}</h4><div class="bar"><i style="width:${p}%"></i></div><div class="meta"><span>${ts.length} topic${ts.length===1?'':'s'} · ${m.as?'AS and A level':'A level only'}</span><span>${p}%</span></div></a>`; }).join('')}</div>
  <h2 style="margin:30px 0 12px">Exam papers at a glance</h2><div class="grid fit3">${SP.papers.filter(p=>p.level==='A level').map(p=>`<div class="card"><span class="eyebrow">${esc(p.code)} · ${esc(p.time)} · ${p.marks} marks · ${esc(p.weight)}</span><h3 style="margin:4px 0 6px">${esc(p.name)}</h3><p class="muted" style="margin:0 0 8px;font-size:.9rem">${esc(p.mods)}. ${esc(p.fmt)}</p><a class="btn btn-sm" href="#papers">See papers</a></div>`).join('')}</div>`;
  $$('[data-mod]',v).forEach(a=>a.addEventListener('click',()=>{ sessionStorage.setItem('tt-mod',a.dataset.mod); }));
  const PP=PUNS.slice().sort(()=>Math.random()-.5); let pi=0; const pun=$('#pun'); pun.title='Click for another pun';
  const red=window.matchMedia('(prefers-reduced-motion: reduce)').matches; let tmr=null, alive=true;
  const later=(f,ms)=>{ tmr=setTimeout(()=>{ if(alive) f(); },ms); };
  function typeIt(str,i=0){ pun.classList.add('typing'); pun.textContent=str.slice(0,i); if(i<str.length) later(()=>typeIt(str,i+1),38+Math.random()*55); else later(()=>eraseIt(str,str.length),4200); }
  function eraseIt(str,i){ pun.textContent=str.slice(0,i); if(i>0) later(()=>eraseIt(str,i-1),18); else { pi=(pi+1)%PP.length; later(()=>typeIt(PP[pi]),300); } }
  let iv=null;
  if(red){ pun.textContent=PP[0]; iv=setInterval(()=>{ pi=(pi+1)%PP.length; pun.textContent=PP[pi]; },6000); pun.onclick=()=>{ pi=(pi+1)%PP.length; pun.textContent=PP[pi]; }; }
  else { typeIt(PP[0]); pun.onclick=()=>{ clearTimeout(tmr); eraseIt(pun.textContent,pun.textContent.length); }; }
  const stopDNA=dna($('.hs-dna canvas',v));
  cleanup=()=>{ alive=false; clearTimeout(tmr); if(iv) clearInterval(iv); stopDNA(); };
}
/* a turning DNA double helix: two sugar-phosphate backbones and base-pair rungs (A–T orange/blue, G–C green/purple), nearer parts brighter */
function dna(cv){ if(!cv) return ()=>{}; const ctx=cv.getContext('2d'); let run=true, t=0; const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PAIRS=[['A','T'],['G','C'],['T','A'],['C','G'],['G','C'],['A','T'],['C','G'],['T','A'],['A','T'],['G','C'],['C','G'],['T','A'],['G','C'],['A','T']];
  const COL={A:'#ffb347',T:'#5ab0ff',G:'#7be07b',C:'#d28bff'};
  const tick=()=>{ if(!run) return; const r=cv.getBoundingClientRect(); const d=Math.min(2,devicePixelRatio||1); if(r.width&&cv.width!==Math.round(r.width*d)){ cv.width=Math.round(r.width*d); cv.height=Math.round(r.height*d); }
    ctx.setTransform(d,0,0,d,0,0); const W=r.width,H=r.height; ctx.fillStyle='#0b1a07'; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle='rgba(143,212,94,.10)'; ctx.lineWidth=1; for(let x=12;x<W;x+=24){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); } for(let y=12;y<H;y+=24){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }
    const n=PAIRS.length, top=14, bot=H-30, amp=Math.min(W*0.28,60), cx=W/2;
    const pts=[]; for(let i=0;i<n;i++){ const y=top+(bot-top)*i/(n-1); const a=i*0.62+t; pts.push({y,x1:cx+Math.sin(a)*amp,z1:Math.cos(a),x2:cx+Math.sin(a+Math.PI)*amp,z2:Math.cos(a+Math.PI),p:PAIRS[i]}); }
    /* rungs, back to front */
    pts.slice().sort((a,b)=>(a.z1+a.z2)-(b.z1+b.z2)).forEach(q=>{ const mx=(q.x1+q.x2)/2; const al=.35+.65*Math.abs(q.z1);
      ctx.globalAlpha=al; ctx.lineWidth=5; ctx.lineCap='round'; ctx.strokeStyle=COL[q.p[0]]; ctx.beginPath(); ctx.moveTo(q.x1,q.y); ctx.lineTo(mx,q.y); ctx.stroke(); ctx.strokeStyle=COL[q.p[1]]; ctx.beginPath(); ctx.moveTo(mx,q.y); ctx.lineTo(q.x2,q.y); ctx.stroke(); ctx.globalAlpha=1; });
    /* backbones */
    [['x1','z1'],['x2','z2']].forEach(([xk,zk])=>{ for(let i=0;i<n-1;i++){ const a=pts[i], b=pts[i+1]; const z=(a[zk]+b[zk])/2; ctx.strokeStyle=`rgba(${z>0?'230,255,210':'150,190,130'},${.45+.5*(z+1)/2})`; ctx.lineWidth=z>0?4:3; ctx.beginPath(); ctx.moveTo(a[xk],a.y); ctx.bezierCurveTo(a[xk],a.y+(b.y-a.y)/2,b[xk],a.y+(b.y-a.y)/2,b[xk],b.y); ctx.stroke(); }
      pts.forEach(q=>{ const z=q[zk]; ctx.fillStyle=z>0?'#e9ffd8':'#7fa06a'; ctx.beginPath(); ctx.arc(q[xk],q.y,z>0?4.2:3,0,7); ctx.fill(); }); });
    if(!red) t+=0.012; if(!document.hidden||red) requestAnimationFrame(tick); else setTimeout(()=>requestAnimationFrame(tick),300); };
  tick(); return ()=>{ run=false; }; }

/* ---------- TOPICS ---------- */
function viewTopics(v){
  const want=sessionStorage.getItem('tt-mod'); sessionStorage.removeItem('tt-mod');
  v.innerHTML=`<span class="eyebrow">Specification content</span><h1>Topics</h1><p class="muted" style="max-width:74ch">Every topic in the OCR A Level Biology A specification (H420), in its six modules. Modules 1–4 are also the AS course (H020). Coloured dots show your confidence rating. The notes are full lessons written with AI from the specification, so check anything that looks wrong against your textbook.</p>
  <div class="stack" style="gap:28px;margin-top:18px">${MODS.map(m=>`<section class="mod" id="mod${m.n}"><div class="mod-head"><span class="mnum">${m.code}</span><h2>${esc(m.title)}</h2><span class="chip">${esc(m.papers)}</span></div>
  <div class="grid g3">${T.filter(t=>t.mod===m.n).map(t=>`<a class="tcard" href="#t-${t.id}"><span class="id">${t.id} · ${t.as?'AS and A level':'A level only'}</span><h4>${esc(t.title)}</h4><p>${esc(t.short)}</p><div class="meta"><span><span class="rag ${topicConf(t.id)}"></span> ${topicPct(t)}%</span><span>${BK&&BK.topicCount(t.id)?BK.topicCount(t.id)+' questions':''}</span></div></a>`).join('')}</div></section>`).join('')}</div>`;
  if(want){ const el=$('#mod'+want); el&&el.scrollIntoView(); }
}
const ytSearch=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
function viewTopic(v,id){
  const t=byId[id]; if(!t){ v.innerHTML='<div class="empty">Topic not found. <a href="#topics">All topics</a></div>'; return; }
  const ix=T.indexOf(t), prev=T[ix-1], next=T[ix+1]; const m=MODS.find(x=>x.n===t.mod);
  const mc=MEMO?MEMO.topicItems(t.id).length:0;
  const tabs=[['notes','Notes'],['terms','Key terms',t.terms.length],['fc','Flashcards'],['memo','Memorise',mc],['mcq','Quick quiz',t.mcq.length]].concat(BK&&BK.topicCount(t.id)?[['qb','Practice questions',BK.topicCount(t.id)]]:[]).concat([['packs','Topic PDFs',t.packs.length],['pags','Practicals',t.pags.length],['vids','Videos',topicVids(t.id).length||null],['real','Real world',realVids(t.id).length+topicCases(t.id).length]]).filter(x=>x[2]!==0);
  v.innerHTML=`<div class="tp-head"><div><span class="eyebrow"><a href="#topics">${esc(SP.modLabel(m))}</a> / ${t.id}</span><h1>${esc(t.title)}</h1><p class="muted" style="margin:6px 0 0">${esc(t.short)}</p>${TPUN[t.id]?`<p class="tpun">${esc(TPUN[t.id])}</p>`:''}</div><div class="row">${prev?`<a class="btn btn-sm" href="#t-${prev.id}">← ${prev.id}</a>`:''}${next?`<a class="btn btn-sm" href="#t-${next.id}">${next.id} →</a>`:''}</div></div>
  <div class="tabs" role="tablist">${tabs.map(([k,l,n],i)=>`<button role="tab" data-tab="${k}" aria-selected="${i===0}">${l}${n!=null?`<span class="n">${n}</span>`:''}</button>`).join('')}</div>
  <div class="tp-layout"><div id="tabbody" style="min-width:0"></div><aside class="side">
   <div class="card specbox"><span class="eyebrow">Specification checklist</span><ol>${t.spec.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>
   <div class="card"><span class="eyebrow">How confident are you?</span><div class="conf">${[['r','Not yet'],['a','Getting there'],['g','Confident']].map(([k,l])=>`<button class="${k}" data-c="${k}" aria-pressed="${S.conf[t.id]===k}">${l}</button>`).join('')}</div>
   <label class="toggle" style="margin-top:12px" for="rev"><input type="checkbox" id="rev" ${S.revised[t.id]?'checked':''}> Notes revised</label></div>
   ${mc?`<div class="card"><span class="eyebrow">Then lock it in</span><p style="margin:6px 0 10px;font-size:.9rem">Close the notes and blurt everything you remember, then use the memory games for this topic.</p><div class="row"><a class="btn btn-sm primary" href="#blurt-${t.id}">Blurt this topic</a><button class="btn btn-sm" type="button" id="gomemo">Memory games</button></div></div>`:''}
  </aside></div>
  <nav class="nexttopic" aria-label="Topic navigation">${prev?`<a class="prevt" href="#t-${prev.id}">← ${prev.id} ${esc(prev.title)}</a>`:'<span></span>'}${next?`<a class="big" href="#t-${next.id}"><small>Next topic</small>${next.id} ${esc(next.title)} →</a>`:`<a class="big" href="#topics"><small>That’s the whole course!</small>All topics →</a>`}</nav>`;
  $$('.conf button',v).forEach(b=>b.onclick=()=>{ S.conf[t.id]=b.dataset.c; save(); $$('.conf button',v).forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  $('#rev').onchange=e=>{ S.revised[t.id]=e.target.checked; save(); };
  const gm=$('#gomemo'); if(gm) gm.onclick=()=>{ const b=$('[data-tab="memo"]',v); b&&b.click(); window.scrollTo({top:0,behavior:'smooth'}); };
  const body=$('#tabbody'); let sub=null;
  const show=k=>{ if(sub){ try{sub();}catch(e){} sub=null; } $$('[data-tab]',v).forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===k)); const tb=$(`[data-tab="${k}"]`,v), bar=tb&&tb.parentElement; if(bar&&bar.scrollWidth>bar.clientWidth) bar.scrollTo({left:tb.offsetLeft-bar.offsetLeft-12,behavior:'smooth'}); body.innerHTML=''; const lay=$('.tp-layout',v); lay.classList.toggle('solo',k!=='notes');
    if(k==='notes'){ body.innerHTML=`<article class="notes">${t.notes}${t.mnem.length?`<h2>Memory hooks</h2><div class="mnemgrid">${t.mnem.map(([a,b])=>`<div class="mnem"><b>${esc(a)}</b><p>${b}</p></div>`).join('')}</div>`:''}</article>`; if(window.BIODIAG) BIODIAG.mountAll(body); }
    if(k==='terms') body.innerHTML=`<p class="muted">Definitions OCR mark schemes look for. Learn the key phrases word for word, then test yourself in <a href="#defs-${t.id}">Definitions</a>.</p><div class="terms">${t.terms.map(([a,b])=>`<div class="term"><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join('')}</div>`;
    if(k==='fc') sub=flashDeck(body,CARDS.filter(c=>c.topic===t.id));
    if(k==='memo'&&MEMO) sub=MEMO.topicPanel(body,t);
    if(k==='mcq') sub=runQuiz(body,t.mcq.slice(),t.id);
    if(k==='packs') body.innerHTML=packsBlock(t);
    if(k==='pags') body.innerHTML=`<div class="grid g3">${t.pags.map(p=>pagCard(PG.list.find(x=>x.id===p))).join('')}</div>`;
    if(k==='qb'){ const n=BK.topicCount(t.id); body.innerHTML=`<div class="card"><h3 style="margin:0 0 6px">${n} practice questions on ${esc(t.title)}</h3><p class="muted" style="margin:0 0 12px">Real OCR exam questions from PMT’s topic packs for ${esc(t.id)}, with mark schemes. Each one opens live from PMT, cut out of the paper.</p><div class="row"><a class="btn primary" href="#bank" id="qbgo">Practise questions</a><a class="btn" href="#mock" id="qbmock">Practice test on this topic</a></div></div>`; $('#qbgo').onclick=()=>sessionStorage.setItem('tt-bankf',JSON.stringify({t:t.id})); $('#qbmock').onclick=()=>sessionStorage.setItem('tt-mockpre',JSON.stringify({topics:[t.id]})); }
    if(k==='vids'){ const q=t.title.replace(/[,()]/g,' '); body.innerHTML=`${topicVids(t.id).length?vSections(topicVids(t.id))+`<p class="muted" style="margin-top:14px"><a href="#videos_${t.mod}">All Module ${t.mod} videos →</a>${$('[data-tab="real"]',v)?` · <a href="#" data-gotab="real">Real-world videos and case studies →</a>`:''}</p>`:'<div class="empty">No videos for this topic yet.</div>'}<p class="muted" style="margin:18px 0 8px;font-size:.9rem">Want more? Search YouTube for this topic:</p><div class="row" style="gap:6px;flex-wrap:wrap">${[['Any channel','OCR A level biology '+q],['Miss Estruch','Miss Estruch '+q],['Biology with Christine','Biology with Christine OCR A '+q],['Freesciencelessons','Freesciencelessons A level biology '+q]].map(([l,s2])=>`<a class="btn btn-sm ghost" href="${ytSearch(s2)}" target="_blank" rel="noopener">${esc(l)} ${I.ext.replace('<svg','<svg width="12" height="12"')}</a>`).join('')}</div>`; bindVids(body); $$('[data-gotab]',body).forEach(a=>a.onclick=e=>{ e.preventDefault(); $(`[data-tab="${a.dataset.gotab}"]`,v).click(); }); }
    if(k==='real'){ const rv=realVids(t.id), cs=topicCases(t.id); body.innerHTML=`<p class="muted" style="max-width:74ch;margin:0 0 16px">Real examples of this topic from medicine, research and the news. OCR questions often set a topic in an unfamiliar context, and knowing a few real cases makes those questions feel familiar.</p>${rv.length?`<div class="vsec"><h3>Real-world videos</h3><div class="vgrid">${rv.map(vTile).join('')}</div></div>`:''}${cs.length?`<div class="vsec"><h3>Case studies</h3><p class="muted" style="margin:-4px 0 10px;font-size:.9rem">Pages from the NHS, WHO, the Nobel Prize, research institutes and journals. They open in a new tab.</p><div class="cases">${cs.map(caseCard).join('')}</div></div>`:''}`; bindVids(body); }
  };
  $$('[data-tab]',v).forEach(b=>b.onclick=()=>show(b.dataset.tab)); show('notes');
  cleanup=()=>{ if(sub) sub(); };
}
function packsBlock(t){ const sets={}; t.packs.forEach(p=>{ (sets[p.set]=sets[p.set]||[]).push(p); });
  const desc={'Topic questions':'OCR exam questions for this topic, compiled by PMT, with mark schemes. Set D and Set C are from the current specification; Set B is older but still matches this content.','Revision notes':'PMT’s summary notes, mind maps and definitions for this topic.'};
  return `<p class="muted" style="max-width:72ch">Exam questions and notes from Physics &amp; Maths Tutor. Each PDF opens here in the site, with a pen, highlighter and zoom; Ctrl-click opens it in a new tab instead. Tick each one off when you’ve done it. To answer questions one at a time with the mark scheme, use <a href="#bank">Practice questions</a>.</p>${Object.entries(sets).map(([s,arr])=>`<h3 style="margin:18px 0 8px">${esc(s)} <span class="mono muted pcnt" style="font-size:.85rem;font-weight:500">${arr.filter(p=>S.pdone[p.url]).length}/${arr.length} done</span></h3>${desc[s]?`<p class="muted" style="margin:0 0 8px;font-size:.9rem">${desc[s]}</p>`:''}<div class="packgrid">${arr.map(p=>packTile(p,t.id+' '+t.title,packName(p,t))).join('')}</div>`).join('')}`; }
/* PMT's file names repeat the topic and the set ("2.1.2 Biological Molecules - Lipids (Set D) · Set D"): on the topic page, "Lipids · Set D" is enough */
const packName=(p,t)=>{ if(p.set!=='Topic questions') return p.label; const n=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,' ').trim();
  let [a,b='']=p.label.split(' · '); a=a.replace(/\s*\([^)]*\)\s*$/,'').replace(/^\d+(\.\d+)*\s+/,'');
  if(/multiple choice/.test(b)) a=a.replace(/\s*\bMCQ\b/,'');
  const i=a.indexOf(' - '); if(i>0) a=a.slice(i+3); else if(n(a).startsWith(n(t.title))){ const r=n(a).slice(n(t.title).length).trim(); a=/^\d+$/.test(r)?'Part '+r:r?a:'Questions'; }
  return a+(b?' · '+b:''); };
/* one PDF: opens inside the site (exam.js), with a tick to mark it done, as in Maths */
const packTile=(p,ctx,name)=>`<div class="pack${S.pdone[p.url]?' done':''}"><button type="button" class="pchk" data-pdone="${esc(p.url)}" aria-pressed="${!!S.pdone[p.url]}" aria-label="Mark ${esc(name||p.label)} as done" title="Mark as done"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></button><a href="${esc(p.url)}" target="_blank" rel="noopener" data-view="${esc((ctx?ctx+' · ':'')+(name||p.label))}"><span>${esc(name||p.label)}</span><small>${/mark scheme$/i.test(p.label)?'MS':p.set==='Topic questions'?'QP':'PDF'}</small></a></div>`;
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-pdone]'); if(!b) return; const u=b.dataset.pdone; if(S.pdone[u]) delete S.pdone[u]; else { S.pdone[u]=Date.now(); touchDay(); } save();
  const on=!!S.pdone[u]; b.setAttribute('aria-pressed',on); b.closest('.pack').classList.toggle('done',on);
  const grid=b.closest('.packgrid'); let c=grid&&grid.previousElementSibling; while(c&&c.tagName!=='H3') c=c.previousElementSibling; const cnt=c&&c.querySelector('.pcnt'); if(cnt){ const ids=$$('[data-pdone]',grid); cnt.textContent=`${ids.filter(x=>S.pdone[x.dataset.pdone]).length}/${ids.length} done`; } });
/* ---------- FLASHCARDS ---------- */
const BOXDAYS=[0,1,2,4,8,16];
function flashDeck(el,cards){
  let queue=dueCards(cards); if(!queue.length) queue=cards.slice();
  queue=queue.sort(()=>Math.random()-0.5); let i=0, flipped=false;
  const render=()=>{ if(!cards.length){ el.innerHTML='<div class="empty">No cards.</div>'; return; }
    const c=queue[i%queue.length]; const box=(S.flash[c.id]||{}).box||0; const counts=BOXDAYS.map((_,b)=>cards.filter(x=>((S.flash[x.id]||{}).box||0)===b).length);
    el.innerHTML=`<div class="boxes">${counts.map((n,b)=>`<span>Box ${b}: ${n}</span>`).join('')}</div><div class="fc-stage"><div class="fc ${flipped?'flip':''}" id="fc" tabindex="0" role="button" aria-label="Flip card"><div class="fc-face"><span class="eyebrow">${c.kind} · ${c.topic} ${esc(byId[c.topic].title)}</span><div class="q">${c.kind==='Recall'?esc(c.front):'Define: '+esc(c.front)}</div><span class="muted" style="font-size:.85rem">Say the answer out loud, then tap or press space to flip</span></div><div class="fc-face back"><span class="eyebrow">Answer · box ${box}</span><div class="a">${esc(c.back)}</div></div></div>
    <div class="fc-controls"><button class="btn" id="again">Didn’t know it</button><button class="btn primary" id="good">Knew it</button><button class="btn ghost" id="skip">Skip</button></div><p class="muted" style="text-align:center;font-size:.85rem">${queue.length} card${queue.length>1?'s':''} in this session · card ${i%queue.length+1}</p></div>`;
    const fc=$('#fc',el); fc.onclick=()=>{ flipped=!flipped; fc.classList.toggle('flip',flipped); }; fc.onkeydown=e=>{ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); fc.click(); } };
    const grade=ok=>{ const f=S.flash[c.id]||{box:0}; f.box=ok?Math.min(5,f.box+1):0; f.due=Date.now()+BOXDAYS[f.box]*864e5; S.flash[c.id]=f; save(); i++; flipped=false; render(); };
    $('#again',el).onclick=()=>grade(false); $('#good',el).onclick=()=>grade(true); $('#skip',el).onclick=()=>{ i++; flipped=false; render(); }; };
  render(); return ()=>{};
}
function viewFlash(v){
  v.innerHTML=`<span class="eyebrow">Spaced repetition</span><h1>Flashcards</h1><p class="muted" style="max-width:72ch">${CARDS.length} cards across all ${T.length} topics: every key definition, plus recall cards on processes, structures, examples and practical techniques. Cards you know move up a box and come back less often (the Leitner system): box 1 tomorrow, box 5 in 16 days.</p>
  <div class="filters"><label class="field" for="fmod">Module<select id="fmod"><option value="">All modules</option>${MODS.map(m=>`<option value="${m.n}">${esc(SP.modLabel(m))}</option>`).join('')}</select></label><label class="field" for="ftop">Topic<select id="ftop"><option value="">All topics</option>${T.map(t=>`<option value="${t.id}">${t.id} ${esc(t.title)}</option>`).join('')}</select></label><label class="field" for="fkind">Cards<select id="fkind"><option value="">All cards</option><option value="Definition">Definitions only</option><option value="Recall">Recall: processes and facts</option></select></label><span class="muted" id="fdue"></span></div><div id="deck"></div>`;
  let sub=null; const go=()=>{ if(sub) sub(); const m=$('#fmod').value, tp=$('#ftop').value, k=$('#fkind').value; const list=CARDS.filter(c=>(!m||byId[c.topic].mod===+m)&&(!tp||c.topic===tp)&&(!k||c.kind===k)); $('#fdue').textContent=dueCards(list).length+' due now'; sub=flashDeck($('#deck'),list); };
  $('#fmod').onchange=go; $('#ftop').onchange=go; $('#fkind').onchange=go; go(); cleanup=()=>sub&&sub();
}

/* ---------- QUIZ ---------- */
function runQuiz(el,qs,label){
  qs=qs.sort(()=>Math.random()-0.5); let i=0, score=0, answered=false;
  const render=()=>{ if(!qs.length){ el.innerHTML='<div class="empty">No questions yet.</div>'; return; } if(i>=qs.length){ const pct=Math.round(score/qs.length*100); S.quiz.push({s:score,n:qs.length,t:Date.now(),l:label}); if(S.quiz.length>200) S.quiz.shift(); save();
      el.innerHTML=`<div class="qz card" style="text-align:center"><span class="eyebrow">Quiz complete</span><h2 style="margin:8px 0">${score} / ${qs.length} (${pct}%)</h2><p class="muted"><b class="tpun" style="display:block">${esc(punFor(pct))}</b>${pct>=80?'Excellent: these ideas are secure.':pct>=50?'Good progress. Re-read the notes for the ones you missed.':'Worth another look at the notes and flashcards.'}</p><button class="btn primary" id="again">Try again</button></div>`; $('#again',el).onclick=()=>{ qs.sort(()=>Math.random()-0.5); i=0; score=0; render(); }; return; }
    const q=qs[i]; const order=q.o.map((o,k)=>k).sort(()=>Math.random()-0.5); answered=false;
    el.innerHTML=`<div class="qz"><div class="row" style="justify-content:space-between"><span class="eyebrow">Question ${i+1} of ${qs.length} · ${q.topic} ${esc(byId[q.topic].title)}</span><span class="chip">Score ${score}</span></div><div class="bar" style="margin-top:6px"><i style="width:${i/qs.length*100}%"></i></div>
    <p class="qz-q">${esc(q.q)}</p><div class="qz-opts">${order.map((k,j)=>`<button data-k="${k}"><span class="l">${'ABCD'[j]}</span><span>${esc(q.o[k])}</span></button>`).join('')}</div><div id="exp"></div></div>`;
    $$('.qz-opts button',el).forEach(b=>b.onclick=()=>{ if(answered) return; answered=true; const k=+b.dataset.k; const ok=k===q.a; if(ok) score++; $$('.qz-opts button',el).forEach(x=>{ x.disabled=true; if(+x.dataset.k===q.a) x.classList.add('right'); else if(x===b) x.classList.add('wrong'); });
      $('#exp',el).innerHTML=`<div class="qz-exp"><b>${ok?'Correct.':'Not quite.'}</b> ${esc(q.e)}</div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn primary" id="nx">${i+1<qs.length?'Next question':'See score'}</button></div>`; $('#nx',el).onclick=()=>{ i++; render(); }; $('#nx',el).focus(); }); };
  render(); return ()=>{};
}
function viewQuiz(v){
  v.innerHTML=`<span class="eyebrow">Multiple choice practice</span><h1>Quiz</h1><p class="muted" style="max-width:72ch">Section A style multiple-choice questions with explanations: ${ALLMCQ.length} across the course. Papers 1 and 2 each open with 15 of these.</p>
  <div class="filters"><label class="field" for="qmod">Module<select id="qmod"><option value="">Whole course</option><option value="as">AS content only (modules 1–4)</option>${MODS.map(m=>`<option value="${m.n}">${esc(SP.modLabel(m))}</option>`).join('')}</select></label><label class="field" for="qtop">Topic<select id="qtop"><option value="">All topics</option>${T.filter(t=>t.mcq.length).map(t=>`<option value="${t.id}">${t.id} ${esc(t.title)}</option>`).join('')}</select></label><label class="field" for="qn">Questions<select id="qn"><option>10</option><option value="15">15 (a Section A)</option><option>20</option></select></label><button class="btn primary" id="qgo">Start quiz</button></div><div id="qbody"></div>
  ${S.quiz.length?`<h3 style="margin:24px 0 8px">Recent scores</h3><div class="row">${S.quiz.slice(-12).reverse().map(q=>`<span class="chip ${q.s/q.n>=0.8?'good':q.s/q.n>=0.5?'warn':'bad'}">${q.s}/${q.n} · ${esc(String(q.l))}</span>`).join('')}</div>`:''}`;
  const go=()=>{ const m=$('#qmod').value, tp=$('#qtop').value, n=+$('#qn').value; let pool=ALLMCQ.filter(q=>(!m||(m==='as'?byId[q.topic].as:byId[q.topic].mod===+m))&&(!tp||q.topic===tp)); pool=pool.sort(()=>Math.random()-0.5).slice(0,n); runQuiz($('#qbody'),pool,tp?tp:m?(m==='as'?'AS':'Module '+m):'Course'); };
  $('#qgo').onclick=go; go();
}

/* ---------- PRACTICALS ---------- */
function viewPags(v){ const nums=[...new Set(PG.list.map(p=>p.pag))];
  v.innerHTML=`<span class="eyebrow">Practical activity groups · CPAC · practical endorsement</span><h1>Practicals</h1><p class="muted" style="max-width:78ch">OCR’s 12 practical activity groups (PAGs). Each practical below has its method, variables, safety, the data you collect and how to evaluate it. Practical skills are tested in every written paper (about 15% of the marks), and your teacher signs off the PAGs for the practical endorsement.</p>
  <div class="stack" style="gap:26px;margin-top:16px">${nums.map(n=>`<section class="mod"><div class="mod-head"><span class="mnum">${n}</span><h2>${esc(PG.names[n]||'')}</h2></div><div class="grid g3">${PG.list.filter(p=>p.pag===n).map(pagCard).join('')}</div></section>`).join('')}
  <div class="card"><p style="margin:0 0 8px">PMT has practice questions on practical skills for OCR A Biology.</p><a class="btn btn-sm" href="https://www.physicsandmathstutor.com/biology-revision/a-level-ocr-a/module-1/" target="_blank" rel="noopener">${I.ext} PMT Module 1: practical skills</a></div></div>`; }
function viewPag(v,id){ const p=PG.list.find(x=>x.id===id); if(!p){ v.innerHTML='<div class="empty">Practical not found. <a href="#pags">All practicals</a></div>'; return; }
  v.innerHTML=`<div class="tp-head"><div><span class="eyebrow"><a href="#pags">Practicals</a> / PAG ${p.pag}: ${esc(PG.names[p.pag]||'')}</span><h1>${esc(p.title)}</h1><p class="muted" style="margin:6px 0 0;max-width:72ch"><b>Aim:</b> ${esc(p.aim)}</p></div><div class="row">${p.topic&&byId[p.topic]?topicLink(p.topic):''}</div></div>
  <div class="tabs" role="tablist"><button role="tab" data-tab="method" aria-selected="true">Method and safety</button><button role="tab" data-tab="eval" aria-selected="false">Results and evaluation</button></div><div id="pbody"></div>`;
  const body=$('#pbody');
  const show=k=>{ $$('[data-tab]',v).forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===k)); body.innerHTML='';
    if(k==='method') body.innerHTML=`<div class="grid g2"><div class="card"><h3 style="margin-bottom:8px">Apparatus</h3><ul style="margin:0;padding-left:20px">${p.apparatus.map(a=>`<li>${esc(a)}</li>`).join('')}</ul><h3 style="margin:16px 0 8px">Variables</h3><p style="margin:0"><b>Independent:</b> ${esc(p.vars.iv)}<br><b>Dependent:</b> ${esc(p.vars.dv)}<br><b>Control:</b> ${esc(p.vars.cv)}</p></div><div class="card"><h3 style="margin-bottom:8px">Safety</h3><ul style="margin:0;padding-left:20px">${p.safety.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div></div><div class="card" style="margin-top:16px"><h3 style="margin-bottom:12px">Method</h3><ol class="methodlist">${p.method.map(s=>`<li><span>${esc(s)}</span></li>`).join('')}</ol></div>`;
    if(k==='eval') body.innerHTML=`${p.results?`<div class="card" style="margin-bottom:16px"><h3 style="margin-bottom:8px">Results and analysis</h3><ul style="margin:0;padding-left:20px">${p.results.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div>`:''}<div class="grid g2"><div class="card"><h3 style="margin-bottom:8px">Sources of error</h3><ul style="margin:0;padding-left:20px">${p.errors.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div><div class="card"><h3 style="margin-bottom:8px">Improvements</h3><ul style="margin:0;padding-left:20px">${p.improve.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div></div><blockquote class="tip"><p><b>Evaluation checklist:</b> name the variable that was hard to control and say how it would change the result; say whether an error is random (spread in repeats) or systematic (all results shifted); suggest a specific improvement, such as a water bath, a colorimeter instead of judging colour by eye, or more repeats to spot anomalies. "Repeat it" on its own scores nothing.</p></blockquote>`; };
  $$('[data-tab]',v).forEach(b=>b.onclick=()=>show(b.dataset.tab)); show('method'); }

/* ---------- PAPERS ---------- */
/* ---------- VIDEOS ---------- */
const MED=window.MEDIA||{videos:[],cases:[]};
MED.videos.forEach((x,i)=>x.i=i);
/* a topic's own videos first, then the wider ones (practicals by module, the module in one video, whole course) */
const topicVids=id=>{ const own=x=>/^Module|^Required|^Whole/.test(x.sec)?1:0; return MED.videos.filter(x=>x.t.includes(id)&&x.kind!=='Real world').sort((a,b)=>own(a)-own(b)); };
/* the topic's Real world tab: real-world videos plus case studies (web pages from the NHS, WHO, Nobel Prize and research bodies) */
const realVids=id=>MED.videos.filter(x=>x.t.includes(id)&&x.kind==='Real world');
const topicCases=id=>(MED.cases||[]).filter(c=>c.t.includes(id));
const caseCard=c=>`<a class="case" href="${esc(c.url)}" target="_blank" rel="noopener"><small>${esc(c.src)} ${I.ext.replace('<svg','<svg width="11" height="11"')}</small><b>${esc(c.title)}</b>${c.why?`<span>${esc(c.why)}</span>`:''}</a>`;
const PLAY='<svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z"/></svg>';
const VG=Object.assign({'0':'Whole course'},Object.fromEntries(MODS.map(m=>[String(m.code),SP.modLabel(m)])));
const VCOL=['#3f6212','#4d7c0f','#15803d','#0f766e','#65a30d','#166534','#047857'];
const ytUrl=x=>'https://www.youtube.com/watch?v='+x.id+(x.start?'&t='+x.start+'s':'');
/* where a video sits: its topics (a long list is a module or course overview, so name that instead) */
const vWhere=x=>{ const ids=x.t.filter(id=>byId[id]); if(/^Required/.test(x.sec)) return +x.g?'Module '+x.g+' · required practicals':'Required practicals'; if(/^Module|^Whole/.test(x.sec)) return x.sec; return (ids.length>3?ids.slice(0,3).join(', ')+' +'+(ids.length-3):ids.join(', ')||VG[x.g]||'')+(x.sec?' · '+x.sec:''); };
function vTile(x){ const c=VCOL[(+x.g||0)%VCOL.length]; return `<button type="button" class="vtile" data-v="${x.i}"><div class="vthumb" style="background:linear-gradient(135deg,${c},#0b1a05)"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${x.id}/mqdefault.jpg" onerror="this.remove()"><div class="vplay"><span>${PLAY}</span></div>${x.kind!=='Videos'?`<span class="vbadge">${esc(x.kind)}</span>`:''}</div><div class="vmeta"><small>${esc(vWhere(x))}</small><b>${esc(x.title)}</b>${x.by?`<small>${esc(x.by)}${x.embed===false?' · opens on YouTube ↗':''}</small>`:''}</div></button>`; }
function vSections(list){ if(!list.length) return '<div class="empty">No videos match.</div>'; const secs=[]; list.forEach(x=>{ let g=secs.find(q=>q.sec===x.sec); if(!g){ g={sec:x.sec,t:x.t,kinds:{}}; secs.push(g); } (g.kinds[x.kind]=g.kinds[x.kind]||[]).push(x); });
  const kl=k=>k==='Videos'?'Explainers':k; const tt=g=>{ const ids=g.t.filter(id=>byId[id]&&id!=='1.1'&&id!=='1.2'); return /^Module|^Required|^Whole/.test(g.sec)||!ids.length?g.sec:ids[0]+' '+g.sec; };
  return secs.map(g=>`<div class="vsec"><h3>${esc(tt(g))}</h3>${Object.entries(g.kinds).map(([k,xs])=>`<div class="vkind">${esc(kl(k))} · ${xs.length}</div><div class="vgrid">${xs.map(vTile).join('')}</div>`).join('')}</div>`).join(''); }
function bindVids(root){ $$('.vtile',root).forEach(b=>b.onclick=()=>openVideo(MED.videos[+b.dataset.v],b)); }
function openVideo(x,from){
  /* "embed":false in data/media.js: the channel only lets the video play on YouTube itself (YouTube's oEmbed answers 401), so go straight there */
  if(x.embed===false){ window.open(ytUrl(x),'_blank','noopener'); return; }
  const m=h(`<div class="vmodal" role="dialog" aria-modal="true" aria-label="${esc(x.title)}"><div class="vbox"><div class="vframe">${window.ttYT?ttYT.frame({id:x.id,start:x.start,title:x.title}):''}</div><div class="vbar"><b>${esc(x.title)}${x.by?' · '+esc(x.by):''}</b><a class="btn btn-sm primary" href="${ytUrl(x)}" target="_blank" rel="noopener" data-yt-out>Watch on YouTube ${I.ext}</a><button class="iconbtn" aria-label="Close">${I.close}</button></div><div class="muted" style="font-size:.8rem;padding:0 14px 12px">${esc(x.t.filter(id=>byId[id]).map(id=>id+' '+byId[id].title).join(' · ')||VG[x.g]||'')}. Playing from YouTube: if it won’t play here, its channel only lets it play on YouTube, so use Watch on YouTube.</div></div></div>`);
  document.body.appendChild(m); const box=m.querySelector('.vbox');
  if(from){ const r=from.getBoundingClientRect(); box.style.transformOrigin=`${r.left+r.width/2-innerWidth/2+box.offsetWidth/2}px ${r.top+r.height/2-innerHeight/2+box.offsetHeight/2}px`; }
  requestAnimationFrame(()=>requestAnimationFrame(()=>m.classList.add('open')));
  const hb=window.ttBack&&ttBack.open(()=>close(true)); let shut=false;
  const close=viaBack=>{ if(shut) return; shut=true; const f=m.querySelector('iframe'); f&&f.remove(); m.classList.remove('open'); document.removeEventListener('keydown',kd); setTimeout(()=>m.remove(),420); if(hb&&!viaBack) ttBack.done(hb); from&&from.focus(); };
  const kd=e=>{ if(e.key==='Escape') close(); }; document.addEventListener('keydown',kd);
  m.addEventListener('click',e=>{ if(e.target===m||e.target.closest('.iconbtn')) close(); }); m.querySelector('.iconbtn').focus(); }
function viewVideos(v,g){
  const KINDS=[['Full topic revision','Full topic revision'],['Quick revision','Quick revision'],['Videos','Explainers'],['Practicals','Practicals'],['Maths skills','Maths skills'],['Exam technique','Exam technique'],['Fun','Fun and wider viewing'],['Real world','Real-world biology']].filter(([k])=>MED.videos.some(x=>x.kind===k));
  v.innerHTML=`<span class="eyebrow">Video library</span><h1>Videos</h1><p class="muted" style="max-width:74ch">${MED.videos.length} hand-picked videos for every OCR A topic, from Miss Estruch, Biology with Christine (who teaches OCR A spec point by spec point), Launchpad Learning, Cognito, Freesciencelessons and more, plus real-world videos from HHMI BioInteractive, TED-Ed, nature video, Cancer Research UK and the NHS. Start with the whole-module video, then use the short explainers for the parts you find hard. Tap a thumbnail to watch it here. Videos marked “opens on YouTube” open in a new tab, because their channel only lets them play on YouTube.</p>
  <div class="filters"><label class="field">Module<select id="vg"><option value="">All modules</option>${Object.entries(VG).filter(([k])=>MED.videos.some(x=>x.g===k)).map(([k,l])=>`<option value="${k}">${esc(l)}</option>`).join('')}</select></label><label class="field">Type<select id="vk"><option value="">All videos</option>${KINDS.map(([k,l])=>`<option value="${k}">${esc(l)}</option>`).join('')}</select></label><label class="field" style="flex:1;min-width:200px">Search<input type="search" id="vq" placeholder="e.g. Krebs cycle, nephron, PCR"></label></div>
  <div id="vout"></div>`;
  if(g&&VG[g]) $('#vg').value=g;
  const render=()=>{ const G=$('#vg').value, K=$('#vk').value, q=$('#vq').value.trim().toLowerCase();
    const vs=MED.videos.filter(x=>(!G||x.g===G||x.t.some(id=>id.split('.')[0]===G))&&(!K||x.kind===K)&&(!q||(x.title+' '+x.sec+' '+(x.by||'')+' '+x.t.join(' ')).toLowerCase().includes(q)));
    if(G) vs.sort((a,b)=>(a.g===G?0:1)-(b.g===G?0:1)); // this module's own videos first, then ones from other modules that also cover it
    $('#vout').innerHTML=vSections(vs); bindVids(v); };
  $('#vg').onchange=render; $('#vk').onchange=render; $('#vq').oninput=render; render(); }

function viewPapers(v){
  const minsOf=p=>{ const m=/(\d+)\s*h(?:\w*)?\s*(?:(\d+)\s*min)?/.exec(p.time||''), n=/(\d+)\s*min/.exec(p.time||''); return m?(+m[1]*60+(+m[2]||0)):n?+n[1]:90; };
  const exKey=(p,x)=>'bio:'+(p.code||p.name)+':'+x.s;
  const fmtMins=s=>Math.floor(s/3600)?Math.floor(s/3600)+' h '+Math.floor(s%3600/60)+' min':Math.round(s/60)+' min';
  const sessRow=(x,p)=>{ const t=window.ttExam&&ttExam.lastTime(exKey(p,x)); return `<div class="sess"><b>${esc(x.s)}</b>${window.ttExam?`<button class="btn btn-sm primary" data-ex="${esc(JSON.stringify({key:exKey(p,x),url:x.qp,title:(p.code?p.code+' · ':'')+p.name+' · '+x.s,mins:minsOf(p)}))}">Sit it (timed)</button>`:''}<a class="btn btn-sm" href="${esc(x.qp)}" target="_blank" rel="noopener" data-view="${esc((p.code?p.code+' · ':'')+x.s+' question paper')}">Question paper</a><a class="btn btn-sm ghost" href="${esc(x.ms)}" target="_blank" rel="noopener" data-view="${esc((p.code?p.code+' · ':'')+x.s+' mark scheme')}">Mark scheme</a>${x.ins?`<a class="btn btn-sm ghost" href="${esc(x.ins)}" target="_blank" rel="noopener" data-view="${esc((p.code?p.code+' · ':'')+x.s+' insert')}">Insert</a>`:''}${t?`<span class="chip good" title="Kept in this browser">Last sat: ${fmtMins(t.secs)}</span>`:''}</div>`; };
  v.innerHTML=`<span class="eyebrow">Physics &amp; Maths Tutor library</span><h1>Past papers</h1><p class="muted" style="max-width:78ch">Every OCR Biology A paper on Physics &amp; Maths Tutor, from the 2016 specimens to June 2025. “Sit it” opens the paper full screen with a timer. Some papers come with an insert (a booklet of figures or a resource): open it alongside the paper. For practice on one topic at a time, use <a href="#bank">Practice questions</a>.</p>
  <div class="row" style="margin:6px 0 18px">${SP.pmtNotes.map(n=>`<a class="btn btn-sm ghost" href="${esc(n.url)}" target="_blank" rel="noopener"${/\.pdf$/i.test(n.url)?` data-view="${esc(n.label)}"`:''}>${esc(n.label)} ${I.ext.replace('<svg','<svg width="12" height="12"')}</a>`).join('')}</div>
  <h2 style="margin-bottom:10px">A level (H420)</h2><div class="stack">${SP.papers.filter(p=>p.level==='A level').map(paperBlock).join('')}</div>
  <h2 style="margin:26px 0 10px">AS (H020)</h2><div class="stack">${SP.papers.filter(p=>p.level==='AS').map(paperBlock).join('')}</div>
  <h2 style="margin:26px 0 10px">Topic question packs</h2><div class="grid g3">${T.map(t=>`<a class="tcard" href="#t-${t.id}" data-pk="1"><span class="id">${t.id}</span><h4>${esc(t.title)}</h4><div class="meta"><span>${t.packs.length} PDFs</span></div></a>`).join('')}</div>`;
  function paperBlock(p){ return `<details class="fold"><summary><span>${esc(p.code)} · ${esc(p.name)}${p.time?` <span class="muted" style="font-weight:400">· ${esc(p.time)}, ${p.marks} marks</span>`:''}</span></summary><div>${p.mods?`<p class="muted" style="margin:0 0 10px;font-size:.9rem">${esc(p.mods)}. ${esc(p.fmt||'')}</p>`:''}<div class="paperset">${p.items.map(x=>sessRow(x,p)).join('')}</div><p style="margin:10px 0 0"><a href="${esc(p.page)}" target="_blank" rel="noopener">See this page on PMT ${I.ext.replace('<svg','<svg width="12" height="12"')}</a></p></div></details>`; }
  $$('[data-pk]',v).forEach(a=>a.addEventListener('click',()=>sessionStorage.setItem('tt-tab','packs')));
  /* data-view links open in the site: exam.js handles them for every app */
  $$('[data-ex]',v).forEach(b=>b.onclick=()=>{ const o=JSON.parse(b.dataset.ex); ttExam.exam(Object.assign(o,{source:'Physics & Maths Tutor',onEnd:()=>{ if(location.hash==='#papers') viewPapers(v); }})); });
}

/* ---------- FORMULAE ---------- */
function viewSheet(v){
  v.innerHTML=`<span class="eyebrow">Equations, statistics and units</span><h1>Formulae</h1><p class="muted" style="max-width:74ch">Every equation in the course. OCR gives you the formulae for Simpson’s index, Hardy–Weinberg, chi-squared, the t-test and Spearman’s rank in the exam when you need them, but you must <b>recall</b> the others (marked “learn it”) and know how to use all of them.</p>
  <div class="eqlist" style="margin-top:14px">${(SP.formulae||[]).map(f=>`<div class="eq"><span class="eyebrow">${esc(f.t)} · ${f.given?'given in the exam':'learn it'}</span><b class="m mb">${f.tex?`$${f.tex}$`:esc(f.e)}</b><span>${esc(f.d)}</span>${f.topic&&byId[f.topic]?`<a href="#t-${f.topic}" style="font-size:.82rem">${f.topic} ${esc(byId[f.topic].title)}</a>`:''}</div>`).join('')}</div>
  <h2 style="margin:26px 0 10px">Units and conversions</h2><div class="card"><ul style="margin:0;padding-left:20px">${(SP.units||[]).map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
  if(window.ttTex) ttTex(v); else if(window.renderMathInElement) try{ renderMathInElement(v,{delimiters:[{left:'$',right:'$',display:false}]}); }catch(e){}
}

/* ---------- PROGRESS ---------- */
function viewProgress(v){
  const pall=practiceOf(null); const tot=pall.got, max=pall.max;
  v.innerHTML=`<span class="eyebrow">Your record (this browser)</span><h1>Progress</h1>
  <div class="statrow" style="margin:14px 0;grid-template-columns:repeat(3,1fr)"><div class="stat"><b>${overall()}%</b><span>overall</span></div><div class="stat"><b>${Object.values(S.revised).filter(Boolean).length}/${T.length}</b><span>topics revised</span></div><div class="stat"><b>${max?Math.round(tot/max*100)+'%':'–'}</b><span>practice marks (${pall.n} question${pall.n===1?'':'s'} marked)</span></div></div>
  <div class="tbl"><table><tr><th>Topic</th><th>Confidence</th><th>Revised</th><th>Flashcards secure</th><th>Memory games</th><th>Practice marks</th><th>Progress</th></tr>${T.map(t=>{ const fc=CARDS.filter(c=>c.topic===t.id); const sec=fc.filter(c=>(S.flash[c.id]||{}).box>=3).length; const pt=practiceOf(t.id), g=pt.got, m=pt.max;
    return `<tr><td><a href="#t-${t.id}">${t.id} ${esc(t.title)}</a></td><td><span class="rag ${topicConf(t.id)}"></span> ${({r:'Not yet',a:'Getting there',g:'Confident'})[topicConf(t.id)]||'–'}</td><td>${S.revised[t.id]?'✓':'–'}</td><td>${sec}/${fc.length}</td><td>${Math.round(memoOf(t.id)*100)}%</td><td>${m?g+'/'+m:'–'}</td><td><div class="bar" style="min-width:80px"><i style="width:${topicPct(t)}%"></i></div></td></tr>`; }).join('')}</table></div>
  <div class="card" style="margin-top:18px"><span class="eyebrow">Back up or move your progress</span>
   <p class="muted" style="margin:6px 0 12px;font-size:.92rem">Progress is stored in this browser only. Save a backup file to keep it safe or move it to another device, or export a report for your teacher.</p>
   <p class="tt-allsave" style="margin:0 0 12px;padding:10px 12px;border-radius:10px;border:1px dashed currentColor;opacity:.9">Moving to another device? <button type="button" class="btn btn-sm" data-tt-save style="margin-left:6px">Save every app at once</button></p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary" id="expJson">Save backup file (.json)</button><button class="btn" id="expCsv">Export report (.csv)</button><button class="btn" id="expCopy">Copy backup to clipboard</button><label class="btn" for="impFile" style="cursor:pointer">Restore from backup…</label><input type="file" id="impFile" accept=".json,application/json" hidden></div>
   <p class="muted" id="expMsg" style="margin:10px 0 0;font-size:.85rem" aria-live="polite"></p></div>
  <div class="row" style="margin-top:16px"><button class="btn ghost" id="reset">Reset all progress</button><span id="rmsg" class="muted"></span></div>`;
  const replaceS=n=>{ Object.keys(S).forEach(k=>delete S[k]); Object.assign(S,n); };
  const sure=(what,fn)=>{ if(window.ttSure3) ttSure3(what,fn); else if(confirm('Reset '+what+'? This cannot be undone.')) fn(); };
  $('#reset').onclick=()=>sure('all your Biology progress',()=>{ const keep=S.settings; replaceS({revised:{},conf:{},flash:{},quiz:[],exam:{},answers:{},days:[],bank:{},mocks:[],memo:{},settings:keep}); save(); route(); toast('Progress reset'); });
  const msg=t=>{ $('#expMsg').textContent=t; };
  const stamp=new Date().toISOString().slice(0,10);
  const backup=()=>JSON.stringify({app:'TrainTanmay Biology',version:1,exported:new Date().toISOString(),progress:S},null,1);
  const csvCell=x=>{ const t=String(x??''); return /[",\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t; };
  const report=()=>{ const rows=[['Section','Item','Confidence','Revised','Flashcards secure','Memory games %','Practice marks','Practice questions marked','Progress %']];
    T.forEach(t=>{ const fc=CARDS.filter(c=>c.topic===t.id); const sec=fc.filter(c=>(S.flash[c.id]||{}).box>=3).length; const pt=practiceOf(t.id);
      rows.push(['Topic',t.id+' '+t.title,({r:'Not yet',a:'Getting there',g:'Confident'})[topicConf(t.id)]||'',S.revised[t.id]?'yes':'',sec+'/'+fc.length,Math.round(memoOf(t.id)*100),pt.max?pt.got+'/'+pt.max:'',pt.n||'',topicPct(t)]); });
    (S.mocks||[]).forEach(mk=>{ let g=0; mk.qs.forEach(id=>{ const a=mk.a[id]; if(a&&a.got!=null) g+=a.got; }); rows.push(['Practice test',new Date(mk.ts).toLocaleDateString()+' '+mk.title,'','','','','',g+'/'+mk.total,mk.total?Math.round(g/mk.total*100):'']); });
    (S.quiz||[]).forEach(q=>rows.push(['Quiz',String(q.l),'','','','','',q.s+'/'+q.n,q.n?Math.round(q.s/q.n*100):'']));
    return rows.map(r=>r.map(csvCell).join(',')).join('\n'); };
  const saveFile=async(name,text,mime)=>{ let dl=null; try{ dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null; }catch(e){}
    if(dl){ try{ await dl.save({filename:name,data:new Blob([text],{type:mime})}); msg('Saved '+name+'.'); return; }catch(e){ if(e&&e.code==='declined'){ msg('Save cancelled.'); return; } } }
    try{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text],{type:mime})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); msg('Downloading '+name+'. If nothing appears, use "Copy backup to clipboard" instead.'); }
    catch(e){ msg('Saving files is not available here: use "Copy backup to clipboard" instead.'); } };
  $('#expJson').onclick=()=>saveFile('traintanmay-biology-progress-'+stamp+'.json',backup(),'application/json');
  $('#expCsv').onclick=()=>saveFile('traintanmay-biology-report-'+stamp+'.csv',report(),'text/csv');
  $('#expCopy').onclick=async()=>{ try{ await navigator.clipboard.writeText(backup()); msg('Backup copied. Paste it into a note or email to keep it.'); }catch(e){ msg('Copying is blocked here: use "Save backup file" instead.'); } };
  $('#impFile').onchange=async e=>{ const f=e.target.files[0]; if(!f) return; try{ const d=JSON.parse(await f.text()); const p=d&&d.progress; if(!p||typeof p!=='object'||!p.settings) throw 0;
      replaceS(window.ttAddIn?ttAddIn(S,p):p); save(); route(); toast('Backup from '+f.name+' added to your progress'); }
    catch(err){ msg('That file is not a TrainTanmay Biology backup.'); } e.target.value=''; };
}

/* ---------- SEARCH ---------- */
const IDX=[]; T.forEach(t=>{ IDX.push({k:'Topic',t:t.id+' '+t.title,s:t.short+' '+strip(t.notes),h:'#t-'+t.id}); t.terms.forEach(([a,b])=>IDX.push({k:'Definition',t:a,s:b,h:'#t-'+t.id})); t.qa.forEach(([a,b])=>IDX.push({k:'Flashcard',t:a,s:b+' ('+t.id+')',h:'#t-'+t.id})); });
if(window.BANK) window.BANK.q.forEach(q=>IDX.push({k:'Exam question',t:window.BANK.packs[q.p].title+' · Q'+(q.l||q.n),s:q.t.join(' '),h:'#pq-'+q.id}));
PG.list.forEach(p=>IDX.push({k:'Practical',t:'PAG '+p.pag+': '+p.title,s:p.aim+' '+p.method.join(' '),h:'#pag-'+p.id}));
if(MEMO) MEMO.index().forEach(x=>IDX.push(x));
MED.videos.forEach(x=>IDX.push({k:x.kind==='Real world'?'Real-world video':'Video',t:x.title,s:(x.by||'')+' '+(x.sec||'')+' '+(x.kind||''),h:x.t.length?'#t-'+(x.t.find(id=>id!=='1.1'&&id!=='1.2')||x.t[0]):'#videos',tab:x.t.length?(x.kind==='Real world'?'real':'vids'):''}));
(MED.cases||[]).forEach(c=>IDX.push({k:'Case study',t:c.title,s:c.src+'. '+c.why,h:'#t-'+(c.t.find(id=>id!=='1.1'&&id!=='1.2')||c.t[0]),tab:'real'}));
function viewSearch(v){
  v.innerHTML=`<span class="eyebrow">Search everything</span><h1>Search</h1><div class="searchbox" style="margin:12px 0 16px">${I.search}<input type="search" id="sq" placeholder="Try ‘Bohr effect’, ‘ultrafiltration’ or ‘lac operon’" aria-label="Search"></div><div id="sr"></div>`;
  const inp=$('#sq'); inp.focus();
  const go=()=>{ const q=inp.value.trim().toLowerCase(); if(q.length<2){ $('#sr').innerHTML='<p class="muted">Type at least two letters.</p>'; return; } const words=q.split(/\s+/);
    const hits=IDX.map(x=>{ const a=(x.t+' '+x.s).toLowerCase(); if(!words.every(w=>a.includes(w))) return null; const score=(x.t.toLowerCase().includes(q)?10:0)+(x.k==='Definition'?3:0)+(x.k==='Topic'?2:0); return {x,score}; }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,40);
    const mk=s=>{ let r=esc(s); words.forEach(w=>{ if(w.length>1) r=r.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>'); }); return r; };
    const snip=(s)=>{ const i=s.toLowerCase().indexOf(words[0]); const a=Math.max(0,i-60); return (a?'… ':'')+s.slice(a,a+180)+(s.length>a+180?' …':''); };
    $('#sr').innerHTML=hits.length?hits.map(({x})=>`<a class="res" href="${x.h}"${x.tab?` data-tt="${x.tab}"`:''}><small>${x.k}</small><b>${mk(x.t)}</b><span class="muted" style="font-size:.9rem">${mk(snip(x.s))}</span></a>`).join(''):'<p class="muted">No matches.</p>'; };
  inp.addEventListener('input',go); go();
  $('#sr').onclick=e=>{ const a=e.target.closest('[data-tt]'); if(a) sessionStorage.setItem('tt-tab',a.dataset.tt); }; // open the topic on that tab
}

/* topic tab handoff (e.g. jump straight to packs) */
const _vt=viewTopic; viewTopic=function(v,id){ _vt(v,id); const tab=sessionStorage.getItem('tt-tab'); if(tab){ sessionStorage.removeItem('tt-tab'); const b=$(`[data-tab="${tab}"]`,v); b&&b.click(); } };

route();
})();
