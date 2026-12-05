/* TrainTanmay – OCR A Level Business (H436) revision app. Built on the D&T app (../js/app.js). */
(function(){
'use strict';
const B = window.BUS, BK = window.BANK || {papers:[],qs:[]}, AQ = window.AIQ || {cases:[],qs:[]}, M = window.MEDIA || {videos:[],cases:[]};
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtInline = s => esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const h = (html) => { const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; };
const topicById = Object.fromEntries(B.topics.map(t=>[t.id,t]));
const paperById = Object.fromEntries(BK.papers.map(p=>[p.id,p]));
const caseById = Object.fromEntries(AQ.cases.map(c=>[c.id,c]));
const PAPER_OF = g => g==='X'?'':(+g<=3?'01':+g<=6?'02':'03');
const PAPER_NAME = {'01':'Business activity, marketing and people','02':'Operations, finance and external influences','03':'Strategy, risk and managing change'};
/* one list of questions: OCR past papers (live from OCR) and AI-written practice questions */
const PPQ = BK.qs.map(q=>Object.assign({},q,{src:'pp',marks:q.m,topics:q.t,mcq:!!q.k}));
const AIQS = AQ.qs.map(q=>Object.assign({},q,{src:'ai',marks:q.m,topics:q.t,mcq:!!q.o}));
const ALLQ = AIQS.concat(PPQ).sort((a,b)=>0);
const qkey = id => String(id).replace(/[^\w-]/g,'');
const qByKey = Object.fromEntries(ALLQ.map(q=>[qkey(q.id),q]));

/* ---------- storage ---------- */
const KEY='tt-bus-progress-v1';
let S = {revised:{},conf:{},flash:{},quiz:{},exam:{},answers:{},drills:{},days:[],last:null,settings:{theme:'system',ai:true,old:true,dys:false}};
try{ const raw=localStorage.getItem(KEY); if(raw){ const p=JSON.parse(raw); S=Object.assign(S,p); S.settings=Object.assign({theme:'system',ai:true,old:true},p.settings||{}); S.drills=S.drills||{}; } }catch(e){}
let saveT=null;
function save(){ clearTimeout(saveT); saveT=setTimeout(()=>{ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} },150); }
function touchDay(){ const d=new Date().toISOString().slice(0,10); if(!S.days.includes(d)){ S.days.push(d); if(S.days.length>400) S.days=S.days.slice(-400); save(); } }
function streak(){ const set=new Set(S.days); let n=0; const d=new Date(); for(;;){ const k=d.toISOString().slice(0,10); if(set.has(k)){n++; d.setDate(d.getDate()-1);} else { if(n===0){ d.setDate(d.getDate()-1); const k2=d.toISOString().slice(0,10); if(set.has(k2)){ continue; } } break; } } return n; }

/* ---------- theme ---------- */
function applyDys(){ document.documentElement.classList.toggle('dys',!!S.settings.dys); }
applyDys();
function applyTheme(){ const t=S.settings.theme; if(t==='system') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme',t); }
applyTheme();
window.TT = {css:(v)=>getComputedStyle(document.documentElement).getPropertyValue(v).trim(), esc, h, toast, topicById};

let dlCap=null;
const use = (n)=> (window.claude && window.claude.use) ? window.claude.use(n).catch(()=>null) : Promise.resolve(null);
use('downloads').then(x=>{dlCap=x;});
function toast(msg){ const el=h(`<div class="toast" role="status">${esc(msg)}</div>`); document.body.appendChild(el); setTimeout(()=>el.remove(),2600); }

/* ---------- icons ---------- */
const I = {
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 ext:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
 doc:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
};
const LOGO = `<svg viewBox="0 0 48 48" role="img" aria-label="TrainTanmay logo"><rect x="1" y="1" width="46" height="46" rx="11" fill="var(--navy)"/><path d="M8 10h22v6h-7.6v24h-6.8V16H8z" fill="var(--surface)"/><path d="M33.2 19.5h5.2v4.6h4.2v4.3h-4.2v6.4c0 1.4.6 1.9 1.9 1.9.8 0 1.6-.1 2.3-.3v4.3c-1 .3-2.3.5-3.6.5-3.9 0-5.8-1.9-5.8-5.6v-7.2H30.6v-4.3h2.6z" fill="var(--brand)"/></svg>`;

/* ---------- shell ---------- */
const NAV=[['home','Home'],['topics','Topics'],['cases','Case studies'],['flashcards','Flashcards'],['quiz','Quizzes'],['exam','Exam Qs'],['papers','Papers'],['videos','Videos'],['skills','Exam skills'],['progress','Progress']];
const app=$('#app');
app.innerHTML = `
<header class="topbar"><div class="wrap">
  <a class="brand" href="#home" aria-label="TrainTanmay Business home">${LOGO}<span><b>TrainTanmay</b><small>Business · OCR H436</small></span></a>
  <nav class="nav" aria-label="Main">${NAV.map(([k,l])=>`<a href="#${k}" data-nav="${k}">${l}</a>`).join('')}</nav>
  <div class="tb-right">
    <button class="iconbtn" id="btnSearch" aria-label="Search">${I.search}</button>
    <button class="iconbtn dysbtn" id="btnDys" aria-pressed="false" title="Dyslexia-friendly font" aria-label="Dyslexia-friendly font">Aa</button>
    <select class="theme-select" id="theme" aria-label="Colour theme">
      <option value="system">Auto</option><option value="light">Light</option><option value="dark">Dark</option><option value="mint">Mint</option>
    </select>
    <button class="iconbtn menubtn" id="btnMenu" aria-label="Open menu">${I.menu}</button>
  </div>
</div></header>
<main><div class="wrap" id="view"></div></main>
<footer class="footer"><div class="wrap row" style="justify-content:space-between">
 <span>TrainTanmay · Made by Tanmay Vashishtha · OCR A Level Business H436 (first exams 2028)</span>
 <span class="mono">Progress is saved in this browser · <a href="#progress">backup</a></span>
</div></footer>`;
$('#theme').value=S.settings.theme;
const bD=$('#btnDys'); bD.setAttribute('aria-pressed',!!S.settings.dys); bD.addEventListener('click',()=>{ S.settings.dys=!S.settings.dys; save(); applyDys(); bD.setAttribute('aria-pressed',S.settings.dys); toast(S.settings.dys?'Dyslexia-friendly font on':'Dyslexia-friendly font off'); window.dispatchEvent(new Event('themechange')); });
$('#theme').addEventListener('change',e=>{S.settings.theme=e.target.value; save(); applyTheme(); window.dispatchEvent(new Event('themechange'));});
$('#btnSearch').addEventListener('click',()=>go('search'));
$('#btnMenu').addEventListener('click',()=>{
  const dr=$('#drawer'); dr.innerHTML=`<div class="drawer-panel" role="dialog" aria-label="Menu"><div class="row" style="justify-content:space-between;margin-bottom:8px"><a class="brand" href="#home">${LOGO}<span><b>TrainTanmay</b></span></a><button class="iconbtn" id="dclose" aria-label="Close menu">${I.close}</button></div>${NAV.concat([['search','Search']]).map(([k,l])=>`<a href="#${k}" data-nav="${k}">${l}</a>`).join('')}</div>`;
  dr.hidden=false; markNav();
  dr.addEventListener('click',e=>{ if(e.target===dr||e.target.closest('#dclose')||e.target.closest('a')) dr.hidden=true; });
});
function markNav(){ const cur=(location.hash.slice(1)||'home'); const base=cur.startsWith('t-')?'topics':cur.startsWith('case-')?'cases':cur.startsWith('q-')?'exam':cur.startsWith('paper-')?'papers':cur.split('_')[0].split('-')[0]; $$('[data-nav]').forEach(a=>a.toggleAttribute('aria-current',false)); $$(`[data-nav="${base}"]`).forEach(a=>a.setAttribute('aria-current','page')); }

/* ---------- router ---------- */
let cleanup=[];
function go(tok){ if(location.hash.slice(1)===tok) route(); else location.hash=tok; }
window.addEventListener('hashchange',route);
function route(){
  cleanup.forEach(f=>{try{f()}catch(e){}}); cleanup=[];
  const tok=decodeURIComponent(location.hash.slice(1))||'home';
  const v=$('#view'); v.innerHTML=''; v.style.animation='none'; void v.offsetHeight; v.style.animation='';
  touchDay(); markNav(); window.scrollTo(0,0);
  try{
    if(tok==='home') return viewHome(v);
    if(tok==='topics') return viewTopics(v);
    if(tok.startsWith('t-')) return viewTopic(v, tok.slice(2));
    if(tok==='cases') return viewCases(v);
    if(tok.startsWith('case-')) return viewCase(v, tok.slice(5));
    if(tok.startsWith('flashcards')) return viewFlash(v, tok.split('_')[1]);
    if(tok.startsWith('quiz')) return viewQuiz(v, tok.split('_')[1]);
    if(tok==='exam'||tok.startsWith('exam_')) return viewExamList(v, tok.split('_')[1]);
    if(tok.startsWith('q-')) return viewQuestion(v, tok.slice(2));
    if(tok==='papers') return viewPapers(v);
    if(tok.startsWith('paper-')) return viewPaperRun(v, tok.slice(6));
    if(tok==='videos'||tok.startsWith('videos_')) return viewVideos(v, tok.split('_')[1]);
    if(tok==='skills'||tok.startsWith('skills_')) return viewSkills(v, tok.split('_')[1]);
    if(tok==='progress') return viewProgress(v);
    if(tok==='search') return viewSearch(v);
    viewHome(v);
  }catch(err){ console.error(err); v.innerHTML=`<div class="empty">Something went wrong showing this page. <a href="#home">Go home</a></div>`; }
}

/* ---------- helpers ---------- */
function topicProgress(t){
  let pts=0,max=ALLQ.some(q=>q.topics.includes(t.id))?5:4;
  if(S.revised[t.id]) pts++;
  const c=S.conf[t.id]; if(c==='g') pts++; else if(c==='a') pts+=.5;
  const qz=S.quiz[t.id]; if(qz&&qz.length){ pts+=Math.max(...qz.map(x=>x.s/x.n)); }
  const cards=t.flash.map((_,i)=>S.flash[t.id+'#'+i]).filter(Boolean); if(t.flash.length) pts+= cards.filter(c=>c.box>=3).length/t.flash.length;
  /* exam questions you've marked on this topic count too (full credit after 8 of them) */
  const es=examStats(ALLQ.filter(q=>q.topics.includes(t.id))); if(es.max) pts+=(es.got/es.max)*Math.min(1,es.n/8);
  return Math.round(pts/max*100);
}
const SPEC_TOPICS = B.topics.filter(t=>t.group!=='X');
function overall(){ return Math.round(SPEC_TOPICS.reduce((a,t)=>a+topicProgress(t),0)/SPEC_TOPICS.length); }
function examStats(qs){ let got=0,max=0,n=0; qs.forEach(q=>{ const r=S.exam[q.id]; if(r&&r.got!=null){ got+=r.got; max+=q.marks; n++; } }); return {got,max,n}; }
function topicChip(id){ const t=topicById[id]; return t?`<a class="chip brand" href="#t-${t.id}" style="text-decoration:none">${esc(t.id)} ${esc(t.title)}</a>`:''; }
function groupLabel(g){ return g==='X' ? 'Exam skills' : `Section ${g}`; }
const INTERVAL=[0,0,1,3,7,16,35];
function dueCards(ids){ const now=Date.now(); const out=[]; B.topics.forEach(t=>{ if(ids&&!ids.includes(t.id)) return; t.flash.forEach((f,i)=>{ const k=t.id+'#'+i; const st=S.flash[k]; if(!st||st.due<=now) out.push({k,t,f,st}); }); }); return out; }
function paragraphs(s){ let out='',list=null; const close=()=>{ if(list){ out+=`</${list}>`; list=null; } };
  String(s||'').split('\n').forEach(l=>{ const t=l.trim(); if(!t) { close(); return; } let m;
    if((m=t.match(/^[-•]\s+(.*)/))){ if(list!=='ul'){ close(); out+='<ul>'; list='ul'; } out+=`<li>${fmtInline(m[1])}</li>`; }
    else if((m=t.match(/^\d+[.)]\s+(.*)/))){ if(list!=='ol'){ close(); out+='<ol>'; list='ol'; } out+=`<li>${fmtInline(m[1])}</li>`; }
    else { close(); out+=`<p>${fmtInline(t)}</p>`; } });
  close(); return out; }
const showQ = q => (q.src==='ai'||S.settings.ai) && (S.settings.old||!q.old) && (q.src==='pp'||S.settings.ai);
const qPaper = q => q.src==='pp' ? paperById[q.p] : null;
function qLabel(q){ if(q.src==='ai') return (caseById[q.c]?caseById[q.c].title+' · ':'')+'Q'+q.q; const p=qPaper(q); return `${p.label} · ${p.code} Q${q.q}`; }
function qShort(q){ if(q.src==='ai') return 'AI · Q'+q.q; const p=qPaper(q); return `${p.series==='H436 SAM'?'Sample':p.series.replace(' Nov','N')} P${p.n} Q${q.q}`; }
const qText = q => q.src==='pp' ? (q.ask||'') : ((q.text||'')+' '+(q.o?q.o.join(' '):''));

/* ---------- abbreviations: dotted underline, tap for the full form ---------- */
const ABBR=B.abbr||{};
const ABBR_RE=(()=>{ const ks=Object.keys(ABBR).sort((x,y)=>y.length-x.length); return ks.length?new RegExp('\\b('+ks.map(k=>k.replace(/[&]/g,'\\$&')).join('|')+')(s?)\\b','g'):null; })();
function abbrify(root){
  if(!ABBR_RE) return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{ if(!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT; for(let p=n.parentNode;p&&p!==root;p=p.parentNode){ const tg=p.nodeName.toLowerCase(); if(['svg','h1','h2','h3','a','abbr','button','script','style','code','th'].includes(tg)) return NodeFilter.FILTER_REJECT; } return NodeFilter.FILTER_ACCEPT; }});
  const nodes=[]; while(w.nextNode()) nodes.push(w.currentNode);
  const seen=new Set();
  nodes.forEach(n=>{ const s=n.nodeValue; ABBR_RE.lastIndex=0; if(!ABBR_RE.test(s)) return; ABBR_RE.lastIndex=0;
    const f=document.createDocumentFragment(); let last=0, m;
    while((m=ABBR_RE.exec(s))){ if(seen.has(m[1])) continue; seen.add(m[1]); if(m.index>last) f.appendChild(document.createTextNode(s.slice(last,m.index)));
      const el=document.createElement('abbr'); el.className='ab'; el.tabIndex=0; el.dataset.ab=m[1]; el.title=ABBR[m[1]]; el.textContent=m[0]; f.appendChild(el); last=m.index+m[0].length; }
    if(last<s.length) f.appendChild(document.createTextNode(s.slice(last))); n.parentNode.replaceChild(f,n); });
}
let abPop=null;
function closeAb(){ if(abPop){ abPop.remove(); abPop=null; } }
function openAb(el){ closeAb(); const full=ABBR[el.dataset.ab]; if(!full) return;
  abPop=document.createElement('div'); abPop.className='abpop'; abPop.setAttribute('role','tooltip'); abPop.innerHTML=`<b>${esc(el.dataset.ab)}</b> – ${esc(full)}`; document.body.appendChild(abPop);
  const r=el.getBoundingClientRect(), pw=abPop.offsetWidth, ph=abPop.offsetHeight; let x=Math.min(Math.max(8,r.left+r.width/2-pw/2),innerWidth-pw-8), y=r.bottom+8; if(y+ph>innerHeight-8) y=Math.max(8,r.top-ph-8);
  abPop.style.left=(x+scrollX)+'px'; abPop.style.top=(y+scrollY)+'px'; }
document.addEventListener('click',e=>{ const el=e.target.closest&&e.target.closest('abbr.ab'); if(el){ e.preventDefault(); openAb(el); } else if(!(e.target.closest&&e.target.closest('.abpop'))) closeAb(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeAb(); else if((e.key==='Enter'||e.key===' ')&&document.activeElement&&document.activeElement.matches&&document.activeElement.matches('abbr.ab')){ e.preventDefault(); openAb(document.activeElement); } });
window.addEventListener('hashchange',closeAb);

/* papers open inside the site (exam.js); new tab with Ctrl/Cmd */
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[data-view]'); if(!a||e.defaultPrevented||!window.ttExam||e.ctrlKey||e.metaKey||e.shiftKey) return;
  e.preventDefault(); ttExam.view({url:a.href,title:a.dataset.view,source:'OCR'});
});

/* ---------- HOME ---------- */
const PUNS=['Revision: the soundest investment you will make this year.','Break even with the spec, then break away.','Don’t let the exam liquidate you.','Diversify your revision portfolio.','Your grade has strong growth potential.','Maximise your return on revision employed.','Cash is king, but revision rules.','Stakeholders want an A*. So do you.','Keep calm and calculate the ROCE.','Low on motivation? Herzberg says check your hygiene factors.','No pain, no gain (margin).'];
function viewHome(v){
  const ov=overall(), due=dueCards().length, es=examStats(ALLQ), last=S.last&&topicById[S.last];
  const nPP=PPQ.length, nAI=AIQS.length, nCases=AQ.cases.length;
  v.innerHTML=`
  <section class="hero">
    <div class="hero-text">
      <span class="eyebrow">OCR A Level Business · H436 · first exams 2028</span>
      <h1 id="pun" class="pun" aria-live="polite"></h1>
      <p>Notes for all ${SPEC_TOPICS.length} spec topics, ${B.topics.reduce((a,t)=>a+t.flash.length,0)} flashcards, ${B.topics.reduce((a,t)=>a+t.quiz.length,0)} quiz questions, ${nPP} OCR past-paper questions with model answers, ${nCases} practice case studies with ${nAI} exam-style questions, and ${M.videos.length} videos.</p>
      <div class="row">${last?`<a class="btn primary" href="#t-${last.id}">Continue: ${esc(last.id)} ${esc(last.title)}</a>`:`<a class="btn primary" href="#topics">Start revising</a>`}<a class="btn" href="#exam">Exam questions</a><a class="btn" href="#cases">Case studies</a><a class="btn ghost" href="#skills">Exam skills →</a></div>
    </div>
    <div class="hero-3d" id="heroChart"><div class="titleblock"><span>REPORT</span><span>TrainTanmay</span><span>SPEC</span><span>H436</span></div></div>
  </section>
  <div class="sep" style="margin:22px 0 18px;background:transparent"></div>
  <section class="statrow">
    <div class="stat"><b>${ov}%</b><span>Spec coverage progress</span><div class="bar" style="margin-top:8px"><i style="width:${ov}%"></i></div></div>
    <div class="stat"><b>${due}</b><span>Flashcards due now</span></div>
    <div class="stat"><b>${es.max?Math.round(es.got/es.max*100)+'%':'–'}</b><span>Exam marks scored (${es.n} attempted)</span></div>
    <div class="stat"><b>${streak()}</b><span>Day revision streak</span></div>
  </section>
  <div class="sep" style="background:transparent;margin:10px 0"></div>
  <section class="grid g3">
    <a class="card" href="#paper-s436-1" style="text-decoration:none;color:inherit"><span class="eyebrow">New specification</span><h3 style="margin:6px 0">Sit the H436 sample papers</h3><p class="muted" style="margin:0">OCR's own example papers for the new course: two case studies each, with every answer written out.</p></a>
    <a class="card" href="#cases" style="text-decoration:none;color:inherit"><span class="eyebrow">Case studies</span><h3 style="margin:6px 0">Practise on a case study</h3><p class="muted" style="margin:0">Exam-style businesses with 2- to 14-mark questions, mark schemes and model answers, plus real-world cases by topic.</p></a>
    <a class="card" href="#skills_drills" style="text-decoration:none;color:inherit"><span class="eyebrow">Quantitative skills</span><h3 style="margin:6px 0">Calculation drills</h3><p class="muted" style="margin:0">Break-even, ratios, elasticity, NPV and more, with new numbers every time and the working shown.</p></a>
  </section>
  <div class="sep"></div>
  <div class="row" style="justify-content:space-between;margin-bottom:12px"><h2>The specification</h2><a href="#topics">All topics →</a></div>
  <div class="grid g4">${Object.entries(B.groups).filter(([g])=>g!=='X').map(([g,name])=>{ const ts=B.topics.filter(t=>t.group===g); const p=Math.round(ts.reduce((a,t)=>a+topicProgress(t),0)/ts.length); return `<a class="tcard" href="#topics" data-g="${g}"><span class="id">Paper ${PAPER_OF(g)} · Section ${g} · ${ts.length} topics</span><h4>${esc(name)}</h4><div class="bar"><i style="width:${p}%"></i></div><div class="meta"><span>${p}% progress</span></div></a>`; }).join('')}</div>`;
  $$('.tcard[data-g]',v).forEach(a=>a.addEventListener('click',()=>{ try{sessionStorage.setItem('tt-scrollg',a.dataset.g)}catch(e){} }));
  heroChart($('#heroChart'));
  const P=PUNS.slice().sort(()=>Math.random()-.5); let pi=0; const h1=$('#pun'); h1.title='Click for another one';
  const red=matchMedia('(prefers-reduced-motion: reduce)').matches; let tm=null, alive=true;
  const later=(f,ms)=>{ tm=setTimeout(()=>{ if(alive) f(); },ms); };
  function typeIt(str,i=0){ h1.classList.add('typing'); h1.textContent=str.slice(0,i); if(i<str.length) later(()=>typeIt(str,i+1),38+Math.random()*55); else later(()=>eraseIt(str,str.length),4200); }
  function eraseIt(str,i){ h1.textContent=str.slice(0,i); if(i>0) later(()=>eraseIt(str,i-1),18); else { pi=(pi+1)%P.length; later(()=>typeIt(P[pi]),300); } }
  if(red){ h1.textContent=P[0]; const iv=setInterval(()=>{ pi=(pi+1)%P.length; h1.textContent=P[pi]; },6000); cleanup.push(()=>clearInterval(iv)); }
  else { typeIt(P[0]); h1.onclick=()=>{ clearTimeout(tm); eraseIt(h1.textContent,h1.textContent.length); }; }
  cleanup.push(()=>{ alive=false; clearTimeout(tm); });
}
/* hero picture: an annual-report chart that keeps growing, bars plus a trend line, nudged by the pointer */
function heroChart(el){
  if(!el) return; const cv=document.createElement('canvas'); el.prepend(cv); const g=cv.getContext('2d');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches; let W,H,dpr,raf,alive=true,mx=0,my=0;
  const N=14, base=Array.from({length:N},(_,i)=>.22+.5*(i/(N-1))+.12*Math.sin(i*1.7));
  function size(){ dpr=Math.min(2,devicePixelRatio||1); W=el.clientWidth; H=el.clientHeight; cv.width=W*dpr; cv.height=H*dpr; g.setTransform(dpr,0,0,dpr,0,0); }
  size();
  function frame(t){ if(!alive) return; const c=TT.css('--brand'), a=TT.css('--accent'), ln=TT.css('--line-strong'), ink=TT.css('--ink-2');
    g.clearRect(0,0,W,H); const pad=28, bw=(W-pad*2)/N, top=pad+10, bot=H-pad-6, s=reduce?0:t/1000;
    g.strokeStyle=ln; g.globalAlpha=.6; g.lineWidth=1; for(let k=0;k<=4;k++){ const y=top+(bot-top)*k/4; g.beginPath(); g.moveTo(pad,y); g.lineTo(W-pad,y); g.stroke(); } g.globalAlpha=1;
    const pts=[];
    for(let i=0;i<N;i++){ const v=Math.min(.95,base[i]+.05*Math.sin(s*.9+i*.8)+my*.04*(i/N)); const x=pad+i*bw+bw*.18, w=bw*.64, y=bot-(bot-top)*v;
      g.fillStyle=c; g.globalAlpha=.18+.5*(i/N); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,bot-y,4); else g.rect(x,y,w,bot-y); g.fill(); g.globalAlpha=1; pts.push([x+w/2,y-8-6*Math.sin(s+i)]); }
    g.strokeStyle=a; g.lineWidth=3; g.lineJoin='round'; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0]+mx*6,p[1]):g.moveTo(p[0]+mx*6,p[1])); g.stroke();
    const lp=pts[pts.length-1]; g.fillStyle=a; g.beginPath(); g.arc(lp[0]+mx*6,lp[1],6,0,6.3); g.fill();
    g.fillStyle=ink; g.font='600 12px "IBM Plex Mono",monospace'; g.fillText('Revenue ↑ '+(12+Math.round(6*Math.sin(s*.5)+6))+'%',pad,pad);
    if(!reduce) raf=requestAnimationFrame(frame); }
  raf=requestAnimationFrame(frame);
  const mm=e=>{ const r=el.getBoundingClientRect(); mx=(e.clientX-r.left)/r.width-.5; my=.5-(e.clientY-r.top)/r.height; }; el.addEventListener('pointermove',mm);
  const rs=()=>{ size(); if(reduce) frame(0); }; addEventListener('resize',rs); const th=()=>{ if(reduce) frame(0); }; addEventListener('themechange',th);
  cleanup.push(()=>{ alive=false; cancelAnimationFrame(raf); removeEventListener('resize',rs); removeEventListener('themechange',th); });
}

/* ---------- TOPICS ---------- */
function viewTopics(v){
  v.innerHTML=`<div class="row" style="justify-content:space-between;align-items:end;margin-bottom:6px"><div><span class="eyebrow">Specification map</span><h1>Topics</h1></div>
  <div class="row"><span class="chip"><span class="rag g"></span>Confident</span><span class="chip"><span class="rag a"></span>Getting there</span><span class="chip"><span class="rag r"></span>Needs work</span></div></div>
  <p class="muted" style="max-width:72ch">Every topic in the OCR H436 specification (version 1.0, March 2026). Each one has notes, key terms, flashcards, a quiz, exam questions, case studies and videos.</p>
  <div class="stack" style="gap:28px;margin-top:20px">${['01','02','03'].map(pp=>`<div class="stack" style="gap:22px"><span class="eyebrow" style="border-bottom:1px solid var(--line);padding-bottom:6px">Paper ${pp} · ${esc(PAPER_NAME[pp])} · 2 hours · 90 marks</span>${Object.entries(B.groups).filter(([g])=>PAPER_OF(g)===pp).map(([g,name])=>groupHtml(g,name)).join('')}</div>`).join('')}
  ${groupHtml('X',B.groups.X)}</div>`;
  try{ const g=sessionStorage.getItem('tt-scrollg'); if(g){ sessionStorage.removeItem('tt-scrollg'); const el=$('#grp-'+CSS.escape(g)); el && setTimeout(()=>el.scrollIntoView({behavior:'smooth'}),50); } }catch(e){}
}
function groupHtml(g,name){
  const ts=B.topics.filter(t=>t.group===g); if(!ts.length) return '';
  return `<section class="tgroup" id="grp-${g}"><div class="tgroup-head"><span class="tnum">${g==='X'?'+':g}</span><h2>${esc(name)}</h2></div><div class="grid g3">${ts.map(t=>{ const p=topicProgress(t), c=S.conf[t.id], nq=ALLQ.filter(q=>q.topics.includes(t.id)).length; return `<a class="tcard" href="#t-${t.id}"><span class="id">${esc(t.id)}</span><h4>${esc(t.title)}</h4><div class="bar"><i style="width:${p}%"></i></div><div class="meta"><span>${p}% · ${nq} exam Qs</span><span class="rag ${c||''}" title="Confidence"></span></div></a>`; }).join('')}</div></section>`;
}
const openQ={};
function viewTopic(v,id){
  const t=topicById[id]; if(!t){ v.innerHTML='<div class="empty">Topic not found. <a href="#topics">All topics</a></div>'; return; }
  S.last=t.id; save();
  const idx=B.topics.indexOf(t), prev=B.topics[idx-1], next=B.topics[idx+1];
  const tq=()=>ALLQ.filter(q=>q.topics.includes(t.id)&&showQ(q));
  const vids=M.videos.map((x,i)=>[x,i]).filter(([x])=>x.t===t.id), rcases=M.cases.filter(c=>c.t===t.id);
  const ecases=examCasesFor(t.id);
  const tabs=[['notes','Notes'],['terms','Key terms',t.terms.length],['flash','Flashcards',t.flash.length],['quiz','Quiz',t.quiz.length],['exam','Exam questions',tq().length]].concat(rcases.length||ecases.length?[['cases','Case studies',rcases.length+ecases.length]]:[]).concat(vids.length?[['vids','Videos',vids.length]]:[]);
  v.innerHTML=`
  <div class="tp-head"><div><span class="eyebrow"><a href="#topics">Topics</a> / ${t.group==='X'?'Exam skills':`Paper ${PAPER_OF(t.group)} · ${esc(B.groups[t.group])}`}</span><h1 style="margin-top:6px"><span class="mono" style="color:var(--brand);font-weight:600;font-size:.6em;vertical-align:middle;margin-right:10px">${esc(t.id)}</span>${esc(t.title)}</h1></div>
  <div class="row"><button class="btn ${S.revised[t.id]?'':'primary'}" id="markRev">${S.revised[t.id]?'✓ Revised':'Mark as revised'}</button></div></div>
  <div class="tabs" role="tablist">${tabs.map(([k,l,n],i)=>`<button role="tab" data-tab="${k}" aria-selected="${i===0}">${l}${n!=null?`<span class="n">${n}</span>`:''}</button>`).join('')}</div>
  <div class="tp-layout"><div id="tpBody" style="min-width:0"></div>
  <aside class="side">
    <div class="card specbox"><span class="eyebrow">What the spec says</span><ol>${t.spec.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${t.depth?`<p class="muted" style="font-size:.85rem;margin:8px 0 0"><b>Depth:</b> ${esc(t.depth)}</p>`:''}
    <div class="sep" style="margin:12px 0"></div><span class="eyebrow">How confident are you?</span><div class="conf" id="conf">${[['r','Not yet'],['a','Partly'],['g','Confident']].map(([k,l])=>`<button class="${k}" data-c="${k}" aria-pressed="${S.conf[t.id]===k}">${l}</button>`).join('')}</div></div>
    <div class="card"><span class="eyebrow">Your progress here</span><div class="row" style="margin-top:8px"><div class="ring" style="--p:${topicProgress(t)}"><b>${topicProgress(t)}%</b></div><div class="muted" style="font-size:.86rem">Based on revising the notes, your confidence, quiz score, flashcards in box 3+ and exam questions you've marked.</div></div></div>
    <div class="row" style="justify-content:space-between">${prev?`<a class="btn btn-sm" href="#t-${prev.id}">← ${esc(prev.id)}</a>`:'<span></span>'}${next?`<a class="btn btn-sm" href="#t-${next.id}">${esc(next.id)} →</a>`:''}</div>
  </aside></div>`;
  $('#markRev').onclick=e=>{ S.revised[t.id]=S.revised[t.id]?0:Date.now(); if(!S.revised[t.id]) delete S.revised[t.id]; save(); e.target.textContent=S.revised[t.id]?'✓ Revised':'Mark as revised'; e.target.classList.toggle('primary',!S.revised[t.id]); };
  $$('#conf button').forEach(b=>b.onclick=()=>{ S.conf[t.id]=b.dataset.c; save(); $$('#conf button').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  const body=$('#tpBody');
  const show=k=>{ $$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===k)); renderTab(k); };
  $$('.tabs button').forEach(b=>b.onclick=()=>show(b.dataset.tab));
  function renderTab(k){
    cleanup.forEach(f=>{try{f()}catch(e){}}); cleanup=[]; body.innerHTML='';
    if(k==='notes'){ body.innerHTML=`<article class="notes">${t.html}</article>`; abbrify(body); }
    if(k==='terms'){ body.innerHTML=`<div class="terms">${t.terms.map(([a,b])=>`<div class="term"><b>${esc(a)}</b><p>${fmtInline(b)}</p></div>`).join('')}</div>`; }
    if(k==='flash') flashDeck(body,[t.id]);
    if(k==='quiz') runQuiz(body,[t.id]);
    if(k==='exam'){
      body.appendChild(h(`<div class="row qbar" style="justify-content:space-between;margin-bottom:12px"><span class="muted" id="qcount"></span><span class="row"><label class="toggle"><input type="checkbox" id="aiT" ${S.settings.ai?'checked':''}> AI practice questions</label><label class="toggle" title="Questions from the old H431 course that rely on content not in H436"><input type="checkbox" id="oldT" ${S.settings.old?'checked':''}> Old-spec extras</label></span></div>`));
      const wrap=h('<div class="ql"></div>'); body.appendChild(wrap); const bar=$('.qbar',body);
      const open=q=>{ openQ[t.id]=q?q.id:null; render(); const tb=$('.tabs'); if(tb){ const y=tb.getBoundingClientRect().top+scrollY-72; if(scrollY>y) scrollTo({top:y,behavior:'smooth'}); } };
      const render=()=>{ const list=tq(); const cur=openQ[t.id]&&list.find(q=>q.id===openQ[t.id]);
        if(cur){ bar.hidden=true; wrap.className='qinline'; renderQuestion(wrap,cur,list,open); return; }
        bar.hidden=false; wrap.className='ql'; $('#qcount').textContent=`${list.filter(q=>q.src==='pp').length} OCR past-paper and ${list.filter(q=>q.src==='ai').length} AI practice questions`;
        wrap.innerHTML=list.length?list.map(qItem).join(''):'<div class="empty">No questions match – switch on AI practice questions.</div>';
        $$('a.qitem',wrap).forEach(el=>el.onclick=e=>{ e.preventDefault(); const q=qByKey[el.getAttribute('href').slice(3)]; if(q) open(q); }); };
      render(); $('#aiT').onchange=e=>{S.settings.ai=e.target.checked; save(); render();}; $('#oldT').onchange=e=>{S.settings.old=e.target.checked; save(); render();};
    }
    if(k==='cases'){ body.innerHTML=`${ecases.length?`<h3 style="margin:0 0 10px">Exam case studies on this topic</h3><div class="casegrid">${ecases.map(examCaseCard).join('')}</div>`:''}${rcases.length?`<h3 style="margin:18px 0 10px">Real-world case studies</h3><div class="casegrid">${rcases.map(rwCaseCard).join('')}</div>`:''}`; }
    if(k==='vids'){ body.innerHTML=`<div class="vgrid">${vids.map(([x,i])=>vTile(x,i)).join('')}</div><p class="muted" style="margin-top:14px"><a href="#videos_${t.group}">More videos for ${esc(B.groups[t.group])} →</a></p>`; bindVids(body); }
  }
  show('notes');
}
function qItem(q){
  const r=S.exam[q.id]; const done=r&&r.got!=null;
  const txt=q.src==='pp'?`<span class="muted">${esc(paperById[q.p].label)} · </span>${esc(q.ask)}`:esc(q.text.length>150?q.text.slice(0,147)+'…':q.text);
  return `<a class="qitem" href="#q-${qkey(q.id)}" style="text-decoration:none;color:inherit"><span class="qid">${esc(qShort(q))}</span><span class="qt">${txt}</span><span class="qm">${done?`<span class="chip ${r.got>=q.marks*.7?'good':r.got>=q.marks*.4?'warn':'bad'}">${r.got}/${q.marks}</span>`:`${q.marks} mark${q.marks>1?'s':''}`}${q.src==='ai'?' <span class="chip ai">AI</span>':''}${q.mcq?' <span class="chip">MCQ</span>':''}${q.old?' <span class="chip warn" title="Uses content from the old H431 course">old spec</span>':''}</span></a>`;
}

/* ---------- CASE STUDIES ---------- */
/* exam case studies: the businesses in OCR's papers (the text itself stays on OCR's site) */
const EXAM_CASES=[]; BK.papers.forEach(p=>(p.cases||[]).forEach((c,i)=>EXAM_CASES.push(Object.assign({paper:p,ix:i},c))));
function examCaseTopics(c){ const qs=PPQ.filter(q=>q.p===c.paper.id&&!q.mcq); const set=new Set(); qs.forEach(q=>q.topics.forEach(x=>set.add(x))); return [...set]; }
function examCasesFor(tid){ return EXAM_CASES.filter(c=>examCaseTopics(c).includes(tid)); }
function examCaseCard(c){ const p=c.paper; return `<div class="casecard"><span class="eyebrow">${esc(p.label)} · ${esc(p.code)}</span><h4>${esc(c.name)}</h4><p class="muted" style="margin:0 0 8px;font-size:.9rem">${esc(c.blurb)}</p>${p.rb?`<a href="${esc(p.rb)}" target="_blank" rel="noopener" data-view="${esc(c.name)} · resource booklet">Read the case study ${I.ext}</a>`:`<a href="${esc(p.qp)}" target="_blank" rel="noopener" data-view="${esc(p.code)} sample paper">Read the case study ${I.ext}</a>`}<a href="#paper-${p.id}">Answer its questions →</a></div>`; }
function rwCaseCard(c){ const t=topicById[c.t]; return `<div class="casecard"><span class="eyebrow">${esc(c.t)} · ${esc(t?t.title:'')}</span><h4>${esc(c.name)}</h4><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.src)}${c.pay?' (may be paywalled)':''} ${I.ext}</a>${c.note&&!c.pay?`<p class="muted" style="margin:4px 0 0;font-size:.82rem">${esc(c.note)}</p>`:''}</div>`; }
function aiCaseCard(c){ const qs=AIQS.filter(q=>q.c===c.id); const st=examStats(qs); return `<a class="card" href="#case-${c.id}" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px"><span class="eyebrow">Paper ${esc(c.paper)} style · ${qs.length} questions · ${qs.reduce((a,q)=>a+q.m,0)} marks</span><h3 style="margin:0">${esc(c.title)}</h3><p class="muted" style="margin:0;font-size:.92rem">${esc(c.sub)}</p><div class="row" style="gap:6px;margin-top:auto">${c.t.slice(0,4).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}${st.n?`<span class="chip good">${st.got}/${st.max} so far</span>`:''}</div></a>`; }
function viewCases(v){
  v.innerHTML=`<span class="eyebrow">Apply it to a business</span><h1>Case studies</h1><p class="muted" style="max-width:76ch">Every H436 exam has two case studies, and most marks go to applying what you know to the business in front of you. Practise on exam-style case studies written for this site, read the real businesses OCR has set in its papers, and follow real-world cases for each topic.</p>
  <div class="subtabs" role="tablist" style="margin:16px 0"><button aria-pressed="true" data-ct="ai">Practice case studies <span class="mono">${AQ.cases.length}</span></button><button aria-pressed="false" data-ct="exam">From OCR papers <span class="mono">${EXAM_CASES.length}</span></button><button aria-pressed="false" data-ct="rw">Real world <span class="mono">${M.cases.length}</span></button></div><div id="cbody"></div>`;
  const show=k=>{ $$('[data-ct]',v).forEach(b=>b.setAttribute('aria-pressed',b.dataset.ct===k)); const el=$('#cbody');
    if(k==='ai') el.innerHTML=`<p class="muted" style="max-width:74ch">Fictional businesses written in OCR's style, each followed by a set of questions from 2 to 14 marks with a mark scheme and a model answer. <span class="chip ai">AI-generated</span></p>${['01','02','03'].map(pp=>{ const cs=AQ.cases.filter(c=>c.paper===pp); return cs.length?`<h2 style="margin:18px 0 10px">Paper ${pp} · ${esc(PAPER_NAME[pp])}</h2><div class="grid g3">${cs.map(aiCaseCard).join('')}</div>`:''; }).join('')}`;
    if(k==='exam') el.innerHTML=`<p class="muted" style="max-width:74ch">The businesses in OCR's papers. The case study opens live from OCR (nothing is copied here); the questions, with model answers, are on the paper's page.</p><div class="casegrid">${EXAM_CASES.map(examCaseCard).join('')}</div>`;
    if(k==='rw'){ el.innerHTML=`<div class="filters"><label class="field">Section<select id="rwg"><option value="">All topics</option>${Object.entries(B.groups).filter(([g])=>g!=='X').map(([g,n])=>`<option value="${g}">${esc(g+'. '+n)}</option>`).join('')}</select></label><label class="field" style="flex:1;min-width:200px">Search<input type="search" id="rwq" placeholder="e.g. Lego, Dyson, supermarkets"></label></div><div id="rwout"></div>`;
      const r=()=>{ const G=$('#rwg').value, Q=$('#rwq').value.trim().toLowerCase(); const cs=M.cases.filter(c=>(!G||c.t.split('.')[0]===G)&&(!Q||(c.name+' '+c.src).toLowerCase().includes(Q)));
        $('#rwout').innerHTML=cs.length?`<div class="casegrid">${cs.map(rwCaseCard).join('')}</div>`:'<div class="empty">No case studies match.</div>'; };
      $('#rwg').onchange=r; $('#rwq').oninput=r; r(); }
  };
  $$('[data-ct]',v).forEach(b=>b.onclick=()=>show(b.dataset.ct)); show('ai');
}
function viewCase(v,id){
  const c=caseById[id]; if(!c){ v.innerHTML='<div class="empty">Case study not found. <a href="#cases">All case studies</a></div>'; return; }
  const qs=AIQS.filter(q=>q.c===c.id);
  v.innerHTML=`<span class="eyebrow"><a href="#cases">Case studies</a> / Paper ${esc(c.paper)} style</span><h1 style="margin:6px 0 4px">${esc(c.title)}</h1><p class="muted" style="margin:0 0 12px">${esc(c.sub)} <span class="chip ai">AI-generated case study</span></p>
  <div class="tp-layout"><article class="notes casetext" style="min-width:0">${c.html}</article>
  <aside class="side"><div class="card"><span class="eyebrow">Questions on this case</span><div class="stack" style="gap:6px;margin-top:8px">${qs.map(q=>{ const r=S.exam[q.id]; return `<a href="#q-${qkey(q.id)}" class="row" style="justify-content:space-between;flex-wrap:nowrap;align-items:flex-start;gap:12px;text-decoration:none;color:inherit"><span><b>Q${esc(q.q)}</b> <span class="muted">${esc(q.text.length>60?q.text.slice(0,58)+'…':q.text)}</span></span><span class="mono">${r&&r.got!=null?r.got+'/':''}${q.m}</span></a>`; }).join('')}</div>
  ${qs.length?`<a class="btn primary" style="margin-top:12px" href="#q-${qkey(qs[0].id)}">Start the questions</a>`:''}</div>
  <div class="card"><span class="eyebrow">Topics</span><div class="row" style="gap:6px;margin-top:8px">${c.t.map(topicChip).join('')}</div></div></aside></div>`;
  abbrify($('.casetext',v));
}

/* ---------- FLASHCARDS ---------- */
function viewFlash(v,tid){
  const total=B.topics.reduce((a,t)=>a+t.flash.length,0), known=Object.values(S.flash).filter(c=>c.box>=3).length;
  v.innerHTML=`<span class="eyebrow">Spaced repetition · Leitner boxes</span><h1>Flashcards</h1>
  <div class="filters"><label class="field">Deck<select id="fcDeck"><option value="due">All topics – due cards</option><option value="all">All topics – every card</option>${Object.entries(B.groups).map(([g,n])=>`<optgroup label="${esc(groupLabel(g)+' '+n)}">${B.topics.filter(t=>t.group===g&&t.flash.length).map(t=>`<option value="${t.id}">${esc(t.id+' '+t.title)} (${t.flash.length})</option>`).join('')}</optgroup>`).join('')}</select></label>
  <label class="toggle"><input type="checkbox" id="fcShuf" checked> Shuffle</label><span class="muted" style="margin-left:auto">${known} of ${total} cards in box 3 or higher</span></div><div id="fcBody"></div>`;
  const deck=$('#fcDeck'); if(tid&&topicById[tid]) deck.value=tid;
  const run=()=>{ const val=deck.value; flashDeck($('#fcBody'), val==='due'||val==='all'?null:[val], val==='all', $('#fcShuf').checked); };
  deck.onchange=run; $('#fcShuf').onchange=run; run();
}
function flashDeck(el,ids,all,shuffle=true){
  let cards=[]; B.topics.forEach(t=>{ if(ids&&!ids.includes(t.id)) return; t.flash.forEach((f,i)=>{ const k=t.id+'#'+i; const st=S.flash[k]; if(all||ids||!st||st.due<=Date.now()) cards.push({k,t,f}); }); });
  if(ids) cards.sort((a,b)=>((S.flash[a.k]||{box:0}).box)-((S.flash[b.k]||{box:0}).box));
  if(shuffle) cards=cards.map(c=>[Math.random()+((S.flash[c.k]||{box:0}).box)*.25,c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  let i=0, right=0, seen=0;
  const boxes=()=>{ const cnt=[0,0,0,0,0,0]; B.topics.forEach(t=>{ if(ids&&!ids.includes(t.id)) return; t.flash.forEach((_,j)=>{ const st=S.flash[t.id+'#'+j]; cnt[st?Math.min(5,st.box):0]++; }); }); return `<div class="boxes">${cnt.map((n,b)=>`<span>${b===0?'New':'Box '+b}: ${n}</span>`).join('')}</div>`; };
  function render(){
    if(!cards.length){ el.innerHTML=`${boxes()}<div class="empty">No cards are due. Pick a topic deck or "every card" to keep going.</div>`; return; }
    if(i>=cards.length){ el.innerHTML=`${boxes()}<div class="card" style="text-align:center;max-width:560px;margin:0 auto"><h3>Deck complete</h3><p class="muted">You knew ${right} of ${seen} cards this round.</p><button class="btn primary" id="again">Go again</button></div>`; $('#again',el).onclick=()=>{i=0;right=0;seen=0;render();}; return; }
    const c=cards[i];
    el.innerHTML=`${boxes()}<div class="fc-stage"><div class="fc" id="fc" tabindex="0" role="button" aria-label="Flip card"><div class="fc-face"><span class="eyebrow">${esc(c.t.id)} · ${esc(c.t.title)} · ${i+1}/${cards.length}</span><div class="q">${esc(c.f[0])}</div><div class="muted" style="font-size:.85rem">Tap or press space to reveal</div></div><div class="fc-face back"><span class="eyebrow">Answer</span><div class="a">${fmtInline(c.f[1])}</div></div></div>
    <div class="fc-controls"><button class="btn" id="fNo" disabled>✗ Didn't know</button><button class="btn" id="fFlip">Flip</button><button class="btn primary" id="fYes" disabled>✓ Knew it</button></div></div>`;
    const fc=$('#fc',el); const flip=()=>{ fc.classList.toggle('flip'); $('#fNo',el).disabled=$('#fYes',el).disabled=!fc.classList.contains('flip'); };
    fc.onclick=flip; $('#fFlip',el).onclick=flip; fc.onkeydown=e=>{ if(e.key===' '||e.key==='Enter'){e.preventDefault();flip();} };
    const grade=ok=>{ const st=S.flash[c.k]||{box:0,due:0}; st.box=ok?Math.min(6,st.box+1):1; st.due=Date.now()+INTERVAL[st.box]*864e5; S.flash[c.k]=st; save(); seen++; if(ok) right++; i++; render(); };
    $('#fNo',el).onclick=()=>grade(false); $('#fYes',el).onclick=()=>grade(true);
  }
  render();
}

/* ---------- QUIZ ---------- */
function viewQuiz(v,tid){
  v.innerHTML=`<span class="eyebrow">Multiple choice, like Section A of every paper</span><h1>Quizzes</h1>
  <div class="filters"><label class="field">Topic<select id="qzT"><option value="mix">Mixed – whole spec</option>${['01','02','03'].map(pp=>`<option value="p${pp}">Paper ${pp} topics (all)</option>`).join('')}${Object.entries(B.groups).map(([g,n])=>`<option value="g${g}">${esc(groupLabel(g)+': '+n)} (all)</option>`).join('')}${B.topics.filter(t=>t.quiz.length).map(t=>`<option value="${t.id}">${esc(t.id+' '+t.title)}</option>`).join('')}</select></label>
  <label class="field">Questions<select id="qzN"><option>10</option><option>20</option><option>40</option></select></label><button class="btn primary" id="qzGo">Start quiz</button></div><div id="qzBody"></div>`;
  if(tid&&topicById[tid]) $('#qzT').value=tid;
  const start=()=>{ const val=$('#qzT').value; const ids=val==='mix'?null:val.startsWith('p')?B.topics.filter(t=>PAPER_OF(t.group)===val.slice(1)).map(t=>t.id):val.startsWith('g')?B.topics.filter(t=>t.group===val.slice(1)).map(t=>t.id):[val]; runQuiz($('#qzBody'),ids,+$('#qzN').value); };
  $('#qzGo').onclick=start; start();
}
function runQuiz(el,ids,n=10){
  let pool=[]; B.topics.forEach(t=>{ if(ids&&!ids.includes(t.id)) return; t.quiz.forEach(q=>pool.push({t,q})); });
  pool=pool.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,ids&&ids.length===1?pool.length:n);
  let i=0,score=0; const per={};
  function render(){
    if(!pool.length){ el.innerHTML='<div class="empty">No quiz questions here.</div>'; return; }
    if(i>=pool.length){
      Object.entries(per).forEach(([tid,r])=>{ (S.quiz[tid]=S.quiz[tid]||[]).push({s:r.s,n:r.n,ts:Date.now()}); if(S.quiz[tid].length>20) S.quiz[tid].shift(); }); save();
      el.innerHTML=`<div class="qz card" style="text-align:center"><span class="eyebrow">Result</span><h2 style="margin:8px 0">${score} / ${pool.length}</h2><div class="bar" style="max-width:320px;margin:0 auto 14px"><i style="width:${score/pool.length*100}%"></i></div><p class="muted">${score/pool.length>=.8?'Excellent – try the exam questions next.':score/pool.length>=.5?'Good progress. Re-read the notes for the ones you missed.':'Go back over the notes and flashcards, then retry.'}</p><button class="btn primary" id="qzAgain">New quiz</button></div>`;
      $('#qzAgain',el).onclick=()=>runQuiz(el,ids,n); return; }
    const {t,q}=pool[i]; const order=q.o.map((o,k)=>[Math.random(),o,k]).sort((a,b)=>a[0]-b[0]);
    el.innerHTML=`<div class="qz"><div class="row" style="justify-content:space-between"><span class="eyebrow">${esc(t.id)} · ${esc(t.title)}</span><span class="mono muted">${i+1} / ${pool.length} · score ${score}</span></div><div class="bar" style="margin-top:6px"><i style="width:${i/pool.length*100}%"></i></div><div class="qz-q">${esc(q.q)}</div><div class="qz-opts">${order.map(([_,o,k],j)=>`<button data-k="${k}"><span class="l">${'ABCD'[j]}</span><span>${esc(o)}</span></button>`).join('')}</div><div id="qzE"></div></div>`;
    $$('.qz-opts button',el).forEach(b=>b.onclick=()=>{ const ok=+b.dataset.k===q.a; per[t.id]=per[t.id]||{s:0,n:0}; per[t.id].n++; if(ok){score++; per[t.id].s++;} $$('.qz-opts button',el).forEach(x=>{ x.disabled=true; if(+x.dataset.k===q.a) x.classList.add('right'); }); if(!ok) b.classList.add('wrong');
      $('#qzE',el).innerHTML=`<div class="qz-exp"><b>${ok?'Correct.':'Not quite.'}</b> ${esc(q.e||'')} <a href="#t-${t.id}">Revise ${esc(t.id)}</a></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn primary" id="qzN2">${i+1<pool.length?'Next question →':'See result'}</button></div>`; $('#qzN2',el).onclick=()=>{i++;render();}; $('#qzN2',el).focus(); });
  }
  render();
}

/* ---------- EXAM QUESTIONS ---------- */
const SERIES=['H436 SAM','2025','2024','2023','2022','2021 Nov'];
function viewExamList(v,pre){
  v.innerHTML=`<span class="eyebrow">OCR past papers and practice questions</span><h1>Exam questions</h1><p class="muted" style="max-width:78ch">Every question from OCR's H436 sample papers and the H431 papers from November 2021 to June 2025, tagged by H436 topic, plus AI practice questions on case studies written for this site. OCR's questions open live from OCR's website. Each one has a model answer; H431 questions that need content no longer in H436 are marked <span class="chip warn">old spec</span>.</p>
  <div class="filters">
   <label class="field">Topic<select id="fT"><option value="">All topics</option>${B.topics.filter(t=>t.group!=='X').map(t=>`<option value="${t.id}">${esc(t.id+' '+t.title)}</option>`).join('')}</select></label>
   <label class="field">Source<select id="fSrc"><option value="">All</option><option value="pp">OCR papers</option><option value="ai">AI practice</option>${SERIES.map(s=>`<option value="s:${s}">${s==='H436 SAM'?'H436 sample papers':s==='2021 Nov'?'November 2021':'June '+s}</option>`).join('')}</select></label>
   <label class="field">Type<select id="fM"><option value="">Any</option><option value="mcq">Multiple choice</option><option value="1-4">Short (1–4 marks)</option><option value="5-9">Medium (5–9)</option><option value="10-20">Extended (10+)</option></select></label>
   <label class="field">Status<select id="fS"><option value="">All</option><option value="todo">Not attempted</option><option value="done">Attempted</option><option value="low">Scored under 50%</option></select></label>
   <label class="field" style="flex:1;min-width:180px">Search<input type="search" id="fQ" placeholder="e.g. break-even"></label>
   <label class="toggle"><input type="checkbox" id="fAI" ${S.settings.ai?'checked':''}> AI practice</label>
   <label class="toggle"><input type="checkbox" id="fOld" ${S.settings.old?'checked':''}> Old-spec extras</label>
  </div><div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="muted" id="fCount"></span><button class="btn btn-sm" id="fRand">Random question</button></div><div class="ql" id="qList"></div>`;
  if(pre&&topicById[pre]) $('#fT').value=pre;
  let cur=[];
  const render=()=>{ const T=$('#fT').value,Src=$('#fSrc').value,Mk=$('#fM').value,St=$('#fS').value,Q=$('#fQ').value.trim().toLowerCase(); S.settings.ai=$('#fAI').checked; S.settings.old=$('#fOld').checked; save();
    cur=ALLQ.filter(q=>showQ(q)&&(!T||q.topics.includes(T))&&(!Src||(Src==='pp'||Src==='ai'?q.src===Src:(q.src==='pp'&&paperById[q.p].series===Src.slice(2))))
      &&(!Mk||(Mk==='mcq'?q.mcq:(!q.mcq&&q.marks>=+Mk.split('-')[0]&&q.marks<=+Mk.split('-')[1])))
      &&(!Q||(qText(q)+' '+(q.src==='pp'?(paperById[q.p].cases||[]).map(c=>c.name).join(' '):(caseById[q.c]?caseById[q.c].title:''))).toLowerCase().includes(Q))
      &&(!St||(St==='todo'?!(S.exam[q.id]&&S.exam[q.id].got!=null):St==='done'?(S.exam[q.id]&&S.exam[q.id].got!=null):(S.exam[q.id]&&S.exam[q.id].got!=null&&S.exam[q.id].got<q.marks/2))));
    $('#fCount').textContent=`${cur.length} question${cur.length===1?'':'s'} · ${cur.reduce((a,q)=>a+q.marks,0)} marks`;
    $('#qList').innerHTML=cur.length?cur.slice(0,400).map(qItem).join('')+(cur.length>400?`<div class="empty">Showing the first 400 – narrow the filters to see the rest.</div>`:''):'<div class="empty">No questions match these filters.</div>'; };
  $$('.filters select, .filters input',v).forEach(x=>x.addEventListener(x.type==='search'?'input':'change',render));
  $('#fRand').onclick=()=>{ if(cur.length){ const q=cur[Math.floor(Math.random()*cur.length)]; go('q-'+qkey(q.id)); } };
  render();
}
const LV=B.levels||{};
function levelsTable(k){ const lv=LV[k]; return lv?`<div class="levels" style="overflow-x:auto"><table class="lvt"><thead><tr><th>${esc(lv.head[0])}</th>${lv.head.slice(1).map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${lv.rows.map(r=>`<tr>${r.map((c,i)=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''; }
function msBlock(q){
  if(q.src==='pp'){ const p=qPaper(q);
    return `<div class="ms"><div class="ms-head"><h4>Mark scheme</h4><span class="chip">OCR ${esc(p.label)}</span></div>
     ${q.mcq?`<div style="padding:12px 14px"><p style="margin:0"><b>Answer: ${esc(q.k)}</b></p></div>`:''}
     <div style="padding:${q.mcq?'0 14px 12px':'12px 14px'}">${ttCrop.html({url:p.ms,q:q.q,page:q.mp,kind:'ms',from:p.msoff||undefined,box:q.mb,card:{title:`${p.code} ${p.label} mark scheme`,source:'OCR',frame:false}})}</div></div>`; }
  const items=(q.ms||[]).map(it=>{ const lm=it.match(/^((?:Knowledge|Application|Analysis|Evaluation)[^:]{0,12}:)\s*(.*)$/); return lm?`<p><b>${esc(lm[1])}</b> ${esc(lm[2])}</p>`:null; }).map((x,i)=>x||((it=>/^(Indicative|Award|Credit|Do not|Levels?|Answers|Four marks|One mark|Two marks)/.test(it)?`<p class="hd">${esc(it)}</p>`:/^(\d+\.|•|-)/.test(it)?`<p class="pt">${esc(it.replace(/^[-•]\s*/,'• '))}</p>`:`<p>${esc(it)}</p>`)(q.ms[i]))).join('');
  return `<div class="ms"><div class="ms-head"><h4>Mark scheme</h4><span class="row"><span class="chip ai">AI-generated in OCR's style</span></span></div>
   <div style="overflow-x:auto"><table><thead><tr><th>Question</th><th>Answer</th><th>Mark</th></tr></thead><tbody><tr><td class="qn">${esc(q.q)}</td><td class="msl">${q.o?`<p><b>Answer: ${'ABCD'[q.k?'ABCD'.indexOf(q.k):0]}</b></p>`:''}${items||''}</td><td class="mk">(${q.m})</td></tr></tbody></table></div>${q.lv?levelsTable(q.lv):''}</div>`;
}
function viewQuestion(v,key){ const q=qByKey[key]; if(!q){ v.innerHTML='<div class="empty">Question not found. <a href="#exam">All questions</a></div>'; return; } renderQuestion(v,q,q.src==='ai'&&q.c?AIQS.filter(x=>x.c===q.c):ALLQ.filter(x=>showQ(x)&&(q.src!=='pp'||x.p===q.p))); }
function renderQuestion(v,q,list,onNav){
  if(!list.includes(q)) list=[q];
  const ix=list.indexOf(q), prev=list[ix-1], next=list[ix+1];
  const r=S.exam[q.id]||{}, revealed=!!r.rev, p=qPaper(q), cs=q.src==='ai'&&caseById[q.c];
  const navBtn=(x,txt)=>onNav?`<button class="btn btn-sm" data-qnav="${qkey(x.id)}">${txt}</button>`:`<a class="btn btn-sm" href="#q-${qkey(x.id)}">${txt}</a>`;
  const crumb=q.src==='pp'?`<a href="#papers">Papers</a> / <a href="#paper-${p.id}">${esc(p.label)} ${esc(p.code)}</a> / Q${esc(q.q)}`:cs?`<a href="#cases">Case studies</a> / <a href="#case-${cs.id}">${esc(cs.title)}</a> / Q${esc(q.q)}`:`<a href="#exam">Exam questions</a> / AI practice`;
  v.innerHTML=`<div class="row" style="justify-content:space-between;margin-bottom:12px">${onNav?`<button class="btn btn-sm" data-qback>← Back to this topic's questions</button><span class="eyebrow">${esc(qLabel(q))} · ${ix+1} of ${list.length}</span>`:`<span class="eyebrow">${crumb}</span>`}<div class="row">${prev?navBtn(prev,'← Previous'):''}${next?navBtn(next,'Next →'):''}</div></div>
  <div class="exam">
   <section class="paper">
    <div class="row" style="justify-content:space-between"><span class="qnum">${esc(q.q)}</span><span class="row">${q.src==='ai'?'<span class="chip ai">AI practice</span>':`<span class="chip">OCR ${esc(p.code)} · ${esc(p.label)}</span>`}${q.old?'<span class="chip warn" title="This H431 question relies on content that is not in H436">old spec</span>':''}${q.topics.map(topicChip).join('')}</span></div>
    ${q.src==='pp'?`<p class="muted" style="margin:10px 0 6px;font-size:.92rem"><b>What it asks:</b> ${esc(q.ask)}</p>${p.rb&&!q.mcq?`<p style="margin:0 0 8px;font-size:.92rem">Case study: <a href="${esc(p.rb)}" target="_blank" rel="noopener" data-view="${esc(p.code)} ${esc(p.label)} · resource booklet">${esc((p.cases||[]).map(c=>c.name).join(' / ')||'resource booklet')} ${I.ext}</a></p>`:''}
      <div style="margin:6px 0 4px">${ttCrop.html({url:p.qp,q:q.q,page:q.pg,kind:'qp',box:q.qb,card:{title:`${p.code} ${p.title} · ${p.label}`,source:'OCR',frame:false}})}</div>`
     :`${cs?`<details class="casebox" ${ix===0?'open':''}><summary><b>Case study: ${esc(cs.title)}</b> <span class="muted">(tap to ${ix===0?'hide':'read'})</span></summary><div class="notes casetext">${cs.html}</div></details>`:''}<p class="qtxt">${esc(q.text)}</p>${q.o?`<div class="qz-opts" id="mcqOpts">${q.o.map((o,j)=>`<button data-j="${j}"><span class="l">${'ABCD'[j]}</span><span>${esc(o)}</span></button>`).join('')}</div>`:''}`}
    <div class="marks">[${q.marks}]</div>
    ${q.mcq&&q.src==='pp'?`<label class="field" style="margin-top:10px">Your answer</label><div class="row" id="mcqPick">${'ABCD'.split('').map(l=>`<button class="btn btn-sm" data-l="${l}" aria-pressed="${r.pick===l}">${l}</button>`).join('')}</div><div id="mcqRes"></div>`:q.o?'<div id="mcqRes"></div>':`<label class="field" for="ans" style="margin-top:10px">Your answer (saved in this browser)</label>
    <textarea id="ans" placeholder="Write your answer here, as you would in the exam…">${esc(S.answers[q.id]||'')}</textarea>
    <div class="row" style="margin-top:10px;justify-content:space-between"><span class="muted" style="font-size:.82rem">Aim for about ${Math.max(1,Math.round(q.marks*(p&&p.spec==='H431'?1.2:1.15)))} minutes.${q.marks>=8?' Plan first: point, application to the case, chain of analysis, then a judgement.':''}</span></div>`}
    ${q.tip?`<div class="examtip" style="margin-top:12px"><b>Examiner's tip:</b> ${esc(q.tip)}</div>`:''}
   </section>
   <section class="rightcol">
    <div class="veil ${revealed?'':'hidden'}" id="veil"><div class="vin">${msBlock(q)}</div><div class="vbtn"><button class="btn primary" id="reveal">Reveal mark scheme and model answer</button></div></div>
    <div class="veil ${revealed?'':'hidden'}" id="veil2"><div class="vin"><div class="model"><div class="ms-head"><h4>${q.mcq?'Why':'Model answer'}</h4><span class="chip ai">${q.mcq?'Explained in our own words':'Written for TrainTanmay · aims for full marks'}</span></div><div class="body">${paragraphs(q.a)}</div>
     <div class="selfmark"><b>Self-mark:</b><input type="number" id="got" min="0" max="${q.marks}" value="${r.got??''}" aria-label="Marks scored"><span>/ ${q.marks}</span><button class="btn btn-sm primary" id="saveGot">Save score</button><span class="muted" id="gotMsg">${r.got!=null?'Saved':''}</span></div></div></div></div>
   </section>
  </div>`;
  if(onNav){ $$('[data-qnav]',v).forEach(b=>b.onclick=()=>onNav(qByKey[b.dataset.qnav])); const bk=$('[data-qback]',v); if(bk) bk.onclick=()=>onNav(null); }
  const reveal=()=>{ $('#veil',v).classList.remove('hidden'); $('#veil2',v).classList.remove('hidden'); S.exam[q.id]=Object.assign(S.exam[q.id]||{},{rev:1}); save(); };
  $('#reveal',v).onclick=reveal;
  const setGot=g=>{ S.exam[q.id]=Object.assign(S.exam[q.id]||{},{got:g,ts:Date.now(),rev:1}); save(); const gi=$('#got',v); if(gi) gi.value=g; $('#gotMsg',v).textContent='Saved'; };
  $('#saveGot',v).onclick=()=>{ const g=Math.max(0,Math.min(q.marks,parseInt($('#got',v).value,10))); if(isNaN(g)) return; setGot(g); toast(`Saved ${g}/${q.marks}`); };
  const ans=$('#ans',v); if(ans) ans.addEventListener('input',()=>{ S.answers[q.id]=ans.value; save(); });
  /* multiple choice: past-paper MCQs are answered by letter (the options are on OCR's paper); AI ones are tappable */
  const mark=(l,ok)=>{ $('#mcqRes',v).innerHTML=`<div class="qz-exp" style="margin-top:10px"><b>${ok?'Correct.':'Not quite – the answer is '+esc(q.k)+'.'}</b> ${esc(q.a)}</div>`; setGot(ok?1:0); reveal(); };
  $$('#mcqPick button',v).forEach(b=>b.onclick=()=>{ $$('#mcqPick button',v).forEach(x=>x.setAttribute('aria-pressed',x===b)); S.exam[q.id]=Object.assign(S.exam[q.id]||{},{pick:b.dataset.l}); mark(b.dataset.l,b.dataset.l===q.k); });
  $$('#mcqOpts button',v).forEach(b=>b.onclick=()=>{ const ok='ABCD'[+b.dataset.j]===q.k; $$('#mcqOpts button',v).forEach(x=>{ x.disabled=true; if('ABCD'[+x.dataset.j]===q.k) x.classList.add('right'); }); if(!ok) b.classList.add('wrong'); mark('ABCD'[+b.dataset.j],ok); });
  abbrify($('.model .body',v));
}

/* ---------- PAST PAPERS ---------- */
function viewPapers(v){
  const groups=SERIES.map(s=>[s,BK.papers.filter(p=>p.series===s)]).filter(x=>x[1].length);
  v.innerHTML=`<span class="eyebrow">OCR A Level Business · H436 and H431</span><h1>Past papers</h1><p class="muted" style="max-width:78ch">The new H436 course is first examined in 2028, so OCR's sample papers are the only H436 papers so far. The old H431 course (2017–2025) covered almost the same content in a different paper structure, so its papers are excellent practice. Papers, case studies, mark schemes and examiner reports open live from OCR (nothing is copied onto this site). Sit any paper in exam mode, or question by question with model answers.</p>
  <div class="card" style="margin:14px 0"><div class="row" style="justify-content:space-between"><span><b>How the H436 exam works</b><br><span class="muted" style="font-size:.9rem">Three 2-hour papers, 90 marks each. Section A: 10 multiple choice. Sections B and C: a case study each, with short questions up to 14-mark extended answers. Paper 03 ends with a synoptic question.</span></span><a class="btn btn-sm" href="https://www.ocr.org.uk/Images/721895-formulae-booklet.pdf" target="_blank" rel="noopener" data-view="H436 formulae booklet">${I.doc} Formulae booklet</a></div></div>
  ${groups.map(([s,ps])=>`<h2 style="margin:22px 0 10px">${s==='H436 SAM'?'H436 sample papers (new specification)':s==='2021 Nov'?'November 2021 (H431)':'June '+s+' (H431)'}</h2><div class="grid g3">${ps.map(p=>{ const qs=PPQ.filter(q=>q.p===p.id), st=examStats(qs), lt=window.ttExam&&ttExam.lastTime('bus:'+p.id); return `<div class="card yearcard"><div class="row" style="justify-content:space-between"><span class="yr" style="font-size:1.4rem">${esc(p.code)}</span><span class="chip">${qs.length} parts · ${p.marks} marks</span></div><b>${esc(p.title)}</b><span class="muted" style="font-size:.86rem">${(p.cases||[]).map(c=>esc(c.name)).join(' · ')}</span>
   <div class="bar"><i style="width:${st.got/p.marks*100}%"></i></div><span class="muted" style="font-size:.84rem">${st.n?`${st.got} marks from ${st.n} parts attempted`:'Not attempted yet'}</span>
   <div class="row"><button class="btn btn-sm primary" data-ex="${p.id}">Exam mode</button><a class="btn btn-sm" href="#paper-${p.id}">Question by question</a></div>
   <div class="row"><a class="btn btn-sm" href="${esc(p.qp)}" target="_blank" rel="noopener" data-view="${esc(p.code)} ${esc(p.label)}">Paper</a>${p.rb?`<a class="btn btn-sm" href="${esc(p.rb)}" target="_blank" rel="noopener" data-view="${esc(p.code)} ${esc(p.label)} · resource booklet">Case study</a>`:''}${p.ms!==p.qp?`<a class="btn btn-sm" href="${esc(p.ms)}" target="_blank" rel="noopener" data-view="${esc(p.code)} ${esc(p.label)} · mark scheme">Mark scheme</a>`:`<a class="btn btn-sm" href="${esc(p.ms)}#page=${p.msoff}" target="_blank" rel="noopener">Mark scheme ${I.ext}</a>`}${p.er?`<a class="btn btn-sm" href="${esc(p.er)}" target="_blank" rel="noopener" data-view="${esc(p.code)} ${esc(p.label)} · examiners' report">Examiners' report</a>`:''}${lt?`<span class="chip good">Last sat: ${Math.floor(lt.secs/3600)?Math.floor(lt.secs/3600)+' h ':''}${Math.floor(lt.secs%3600/60)} min</span>`:''}</div></div>`; }).join('')}</div>`).join('')}`;
  $$('[data-ex]',v).forEach(b=>b.onclick=()=>{ const p=paperById[b.dataset.ex]; if(!window.ttExam||!p) return; ttExam.exam({key:'bus:'+p.id,url:p.qp,title:`${p.code} · ${p.label}`,source:'OCR',mins:p.mins,onEnd:()=>{ if(location.hash==='#papers') viewPapers(v); }}); });
}
function viewPaperRun(v,id){
  const p=paperById[id]; if(!p){ v.innerHTML='<div class="empty">Paper not found. <a href="#papers">All papers</a></div>'; return; }
  const qs=PPQ.filter(q=>q.p===p.id);
  const tk='tt-bus-timer-'+p.id; let start=null; try{ start=+localStorage.getItem(tk)||null; }catch(e){}
  const mins=p.mins, st=examStats(qs);
  v.innerHTML=`<div class="row" style="justify-content:space-between;align-items:end"><div><span class="eyebrow"><a href="#papers">Past papers</a> / ${esc(p.label)}</span><h1>${esc(p.code)} ${esc(p.title)}</h1></div><div class="row"><span class="timer" id="tmr">2:00:00</span><button class="btn btn-sm" id="tgo">${start?'Reset timer':'Start timer'}</button></div></div>
  <p class="muted">${(p.cases||[]).map(c=>`<b>${esc(c.name)}</b>: ${esc(c.blurb)}`).join('<br>')}</p>
  <div class="row" style="margin:6px 0 14px">${p.rb?`<a class="btn" href="${esc(p.rb)}" target="_blank" rel="noopener" data-view="${esc(p.code)} ${esc(p.label)} · resource booklet">${I.doc} Read the case study</a>`:`<a class="btn" href="${esc(p.qp)}" target="_blank" rel="noopener" data-view="${esc(p.code)} ${esc(p.label)}">${I.doc} Open the paper (case studies inside)</a>`}<button class="btn" data-ex="${p.id}">Exam mode (full screen)</button></div>
  <div class="row" style="margin:10px 0 16px"><div class="ring" style="--p:${st.got/p.marks*100}"><b>${st.got}</b></div><span class="muted">marks out of ${p.marks} so far</span></div><div class="ql">${qs.map(qItem).join('')}</div>`;
  const tick=()=>{ const el=$('#tmr'); if(!el) return; if(!start){ el.textContent=`${Math.floor(mins/60)}:${String(mins%60).padStart(2,'0')}:00`; return; } let left=mins*60-Math.floor((Date.now()-start)/1000); if(left<0) left=0; el.textContent=`${Math.floor(left/3600)}:${String(Math.floor(left%3600/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`; };
  $('#tgo').onclick=()=>{ if(start){ start=null; try{localStorage.removeItem(tk)}catch(e){} $('#tgo').textContent='Start timer'; } else { start=Date.now(); try{localStorage.setItem(tk,start)}catch(e){} $('#tgo').textContent='Reset timer'; } tick(); };
  tick(); const iv=setInterval(tick,1000); cleanup.push(()=>clearInterval(iv));
  $$('[data-ex]',v).forEach(b=>b.onclick=()=>{ if(window.ttExam) ttExam.exam({key:'bus:'+p.id,url:p.qp,title:`${p.code} · ${p.label}`,source:'OCR',mins:p.mins}); });
}

/* ---------- VIDEOS ---------- */
const PLAY='<svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z"/></svg>';
const VCOL=['#0f766e','#7b4bc4','#c25a1d','#1d7fa3','#b0558c','#2f7d5b','#8a5a2b'];
function vTile(x,i){ const c=VCOL[((+x.t.split('.')[0]||1)-1)%7]; const t=topicById[x.t]; return `<button type="button" class="vtile" data-v="${i}" style="animation-delay:${Math.min(i%24,12)*.04}s"><div class="vthumb" style="background:linear-gradient(135deg,${c},#0b1322)"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${esc(x.id)}/mqdefault.jpg" onerror="this.remove()"><div class="vplay"><span>${PLAY}</span></div></div><div class="vmeta"><small>${esc(x.t)} ${esc(t?t.title:'')} · ${x.k==='s'?'Explainer':'Real world'} · ${esc(x.ch)}</small><b>${esc(x.title)}</b></div></button>`; }
function bindVids(root){ $$('.vtile',root).forEach(b=>b.onclick=()=>{ const x=M.videos[+b.dataset.v]; if(window.ttYT&&ttYT.open) ttYT.open({id:x.id,start:x.start,title:x.title},b); else window.open('https://www.youtube.com/watch?v='+x.id,'_blank','noopener'); }); }
function viewVideos(v,g){
  v.innerHTML=`<span class="eyebrow">Video library</span><h1>Videos</h1><p class="muted" style="max-width:76ch">${M.videos.length} videos chosen for each H436 topic: short syllabus explainers (mostly tutor2u, made for other boards, so check them against the spec) and real-world videos from broadcasters and the businesses themselves. Tap a thumbnail to play it here.</p>
  <div class="filters"><label class="field">Section<select id="vg"><option value="">All topics</option>${Object.entries(B.groups).filter(([k])=>k!=='X').map(([k,n])=>`<option value="${k}">${esc(k+'. '+n)}</option>`).join('')}</select></label><label class="field">Type<select id="vk"><option value="">Both</option><option value="s">Syllabus explainers</option><option value="r">Real world</option></select></label><label class="field" style="flex:1;min-width:200px">Search<input type="search" id="vq" placeholder="e.g. motivation, Lego"></label></div><div id="vout"></div>`;
  if(g) $('#vg').value=g;
  const render=()=>{ const G=$('#vg').value, K=$('#vk').value, q=$('#vq').value.trim().toLowerCase();
    const vs=M.videos.map((x,i)=>[x,i]).filter(([x])=>(!G||x.t.split('.')[0]===G)&&(!K||x.k===K)&&(!q||(x.title+' '+x.ch+' '+(topicById[x.t]||{}).title).toLowerCase().includes(q)));
    $('#vout').innerHTML=`<div class="vgrid">${vs.map(([x,i])=>vTile(x,i)).join('')||'<div class="empty">No videos match.</div>'}</div>`; bindVids(v); };
  $('#vg').onchange=render; $('#vk').onchange=render; $('#vq').oninput=render; render();
}

/* ---------- EXAM SKILLS ---------- */
function viewSkills(v,sub){
  const sk=B.skills||{};
  v.innerHTML=`<span class="eyebrow">How to get the marks</span><h1>Exam skills</h1>
  <div class="subtabs" style="margin:14px 0"><button aria-pressed="true" data-sk="how">Command words and levels</button><button aria-pressed="false" data-sk="drills">Calculation drills</button><button aria-pressed="false" data-sk="formulae">Formulae</button></div><div id="skbody"></div>`;
  const show=k=>{ $$('[data-sk]',v).forEach(b=>b.setAttribute('aria-pressed',b.dataset.sk===k)); const el=$('#skbody'); cleanup.forEach(f=>{try{f()}catch(e){}}); cleanup=[];
    if(k==='how'){ el.innerHTML=`<article class="notes">${sk.html||''}</article>`; abbrify(el); }
    if(k==='formulae'){ el.innerHTML=`<article class="notes">${sk.formulae||''}<p><a href="https://www.ocr.org.uk/Images/721895-formulae-booklet.pdf" target="_blank" rel="noopener" data-view="H436 formulae booklet">OCR's H436 formulae booklet ${I.ext}</a> (you get a clean copy in the exam).</p></article>`; }
    if(k==='drills') drills(el);
  };
  $$('[data-sk]',v).forEach(b=>b.onclick=()=>show(b.dataset.sk)); show(sub==='drills'?'drills':sub==='formulae'?'formulae':'how');
}
/* calculation drills: fresh numbers every time, checked to a sensible rounding, with the working */
const R=(a,b,s=1)=>Math.round((a+Math.random()*(b-a))/s)*s, pick=a=>a[Math.floor(Math.random()*a.length)];
const f2=n=>Number(n).toLocaleString('en-GB',{maximumFractionDigits:2}), money=n=>'£'+f2(n);
const DRILLS=[
 {id:'be',t:'5.2',name:'Break-even output',gen(){ const p=R(8,60), vc=R(2,p-3), fc=R(5,90,1)*1000; return {q:`A business sells a product for ${money(p)}. Variable cost is ${money(vc)} per unit and fixed costs are ${money(fc)} a year. Calculate the break-even output.`,a:Math.ceil(fc/(p-vc)),u:'units',tol:1,w:`Contribution per unit = ${money(p)} − ${money(vc)} = ${money(p-vc)}. Break-even = ${money(fc)} ÷ ${money(p-vc)} = ${f2(fc/(p-vc))}, so ${Math.ceil(fc/(p-vc))} units (round up).`}; }},
 {id:'mos',t:'5.2',name:'Margin of safety',gen(){ const p=R(10,40), vc=R(3,p-4), fc=R(10,60)*1000, be=Math.ceil(fc/(p-vc)), out=be+R(200,4000,50); return {q:`Selling price ${money(p)}, variable cost ${money(vc)} per unit, fixed costs ${money(fc)}. The business sells ${f2(out)} units. Calculate the margin of safety in units.`,a:out-be,u:'units',tol:1,w:`Break-even = ${money(fc)} ÷ ${money(p-vc)} = ${be} units (rounded up). Margin of safety = ${f2(out)} − ${be} = ${out-be} units.`}; }},
 {id:'gpm',t:'5.2',name:'Gross profit margin',gen(){ const rev=R(200,900,5)*1000, cos=Math.round(rev*R(30,75)/100); return {q:`Revenue is ${money(rev)} and cost of sales is ${money(cos)}. Calculate the gross profit margin.`,a:(rev-cos)/rev*100,u:'%',tol:.1,w:`Gross profit = ${money(rev)} − ${money(cos)} = ${money(rev-cos)}. Margin = ${money(rev-cos)} ÷ ${money(rev)} × 100 = ${f2((rev-cos)/rev*100)}%.`}; }},
 {id:'opm',t:'5.2',name:'Operating profit margin',gen(){ const rev=R(300,950,5)*1000, gp=Math.round(rev*R(35,60)/100), ex=Math.round(gp*R(40,85)/100); return {q:`Revenue ${money(rev)}, gross profit ${money(gp)} and expenses ${money(ex)}. Calculate the operating profit margin.`,a:(gp-ex)/rev*100,u:'%',tol:.1,w:`Operating profit = ${money(gp)} − ${money(ex)} = ${money(gp-ex)}. Margin = ${money(gp-ex)} ÷ ${money(rev)} × 100 = ${f2((gp-ex)/rev*100)}%.`}; }},
 {id:'roce',t:'5.7',name:'Return on capital employed',gen(){ const op=R(40,400,5)*1000, ce=Math.round(op*R(30,120)/10/1000)*1000; return {q:`Operating profit is ${money(op)} and capital employed is ${money(ce)}. Calculate ROCE.`,a:op/ce*100,u:'%',tol:.1,w:`ROCE = operating profit ÷ capital employed × 100 = ${money(op)} ÷ ${money(ce)} × 100 = ${f2(op/ce*100)}%.`}; }},
 {id:'cr',t:'5.4',name:'Current ratio',gen(){ const cl=R(40,300,5)*1000, ca=Math.round(cl*R(60,220)/100/1000)*1000; return {q:`Current assets are ${money(ca)} and current liabilities are ${money(cl)}. Calculate the current ratio (to 2 d.p.).`,a:ca/cl,u:': 1',tol:.01,w:`Current ratio = ${money(ca)} ÷ ${money(cl)} = ${(ca/cl).toFixed(2)} : 1.`}; }},
 {id:'at',t:'5.4',name:'Acid test ratio',gen(){ const cl=R(50,300,5)*1000, ca=Math.round(cl*R(80,200)/100/1000)*1000, inv=Math.round(ca*R(15,55)/100/1000)*1000; return {q:`Current assets ${money(ca)} (of which inventories ${money(inv)}), current liabilities ${money(cl)}. Calculate the acid test ratio (to 2 d.p.).`,a:(ca-inv)/cl,u:': 1',tol:.01,w:`Acid test = (${money(ca)} − ${money(inv)}) ÷ ${money(cl)} = ${money(ca-inv)} ÷ ${money(cl)} = ${((ca-inv)/cl).toFixed(2)} : 1.`}; }},
 {id:'gear',t:'5.7',name:'Gearing',gen(){ const ncl=R(50,900,10)*1000, eq=R(200,1500,10)*1000; return {q:`Non-current liabilities are ${money(ncl)} and total equity is ${money(eq)}. Capital employed = equity + non-current liabilities. Calculate the gearing ratio.`,a:ncl/(ncl+eq)*100,u:'%',tol:.1,w:`Capital employed = ${money(eq)} + ${money(ncl)} = ${money(eq+ncl)}. Gearing = ${money(ncl)} ÷ ${money(eq+ncl)} × 100 = ${f2(ncl/(ncl+eq)*100)}%. Above 50% is usually called high gearing.`}; }},
 {id:'invt',t:'5.7',name:'Inventory turnover',gen(){ const cos=R(200,2000,10)*1000, inv=Math.round(cos/R(4,20)/1000)*1000; return {q:`Cost of sales is ${money(cos)} and average inventory is ${money(inv)}. Calculate inventory turnover (times a year).`,a:cos/inv,u:'times',tol:.1,w:`Inventory turnover = cost of sales ÷ average inventory = ${money(cos)} ÷ ${money(inv)} = ${f2(cos/inv)} times a year.`}; }},
 {id:'rec',t:'5.7',name:'Trade receivable days',gen(){ const rev=R(200,2000,10)*1000, tr=Math.round(rev*R(4,20)/100/1000)*1000; return {q:`Revenue is ${money(rev)} and trade receivables are ${money(tr)}. Calculate trade receivable days.`,a:tr/rev*365,u:'days',tol:.5,w:`Receivable days = ${money(tr)} ÷ ${money(rev)} × 365 = ${f2(tr/rev*365)} days.`}; }},
 {id:'pay',t:'5.7',name:'Trade payable days',gen(){ const cos=R(150,1500,10)*1000, tp=Math.round(cos*R(5,20)/100/1000)*1000; return {q:`Cost of sales is ${money(cos)} and trade payables are ${money(tp)}. Calculate trade payable days.`,a:tp/cos*365,u:'days',tol:.5,w:`Payable days = ${money(tp)} ÷ ${money(cos)} × 365 = ${f2(tp/cos*365)} days.`}; }},
 {id:'ped',t:'2.4',name:'Price elasticity of demand',gen(){ const p0=R(2,40), up=Math.random()<.5, dp=R(5,30), q0=R(20,500,10)*100, eff=R(2,45)*(up?-1:1); const p1=+(p0*(1+(up?dp:-dp)/100)).toFixed(2), q1=Math.round(q0*(1+eff/100)); const a=((q1-q0)/q0)/((p1-p0)/p0); return {q:`The price rises/falls from ${money(p0)} to ${money(p1)} and quantity demanded changes from ${f2(q0)} to ${f2(q1)}. Calculate PED (to 2 d.p.).`,a,u:'',tol:.02,w:`% change in Qd = (${f2(q1)} − ${f2(q0)}) ÷ ${f2(q0)} × 100 = ${f2((q1-q0)/q0*100)}%. % change in price = (${f2(p1)} − ${f2(p0)}) ÷ ${f2(p0)} × 100 = ${f2((p1-p0)/p0*100)}%. PED = ${f2((q1-q0)/q0*100)} ÷ ${f2((p1-p0)/p0*100)} = ${a.toFixed(2)} (${Math.abs(a)>1?'elastic':'inelastic'}).`}; }},
 {id:'yed',t:'2.4',name:'Income elasticity of demand',gen(){ const di=pick([-6,-4,-3,-2,2,3,4,5,8]), dq=R(-15,20); return {q:`Average incomes change by ${di>0?'+':''}${di}% and quantity demanded changes by ${dq>0?'+':''}${dq}%. Calculate YED.`,a:dq/di,u:'',tol:.02,w:`YED = % change in Qd ÷ % change in income = ${dq} ÷ ${di} = ${(dq/di).toFixed(2)}. ${dq/di<0?'Negative: an inferior good.':dq/di>1?'Above 1: a luxury (income elastic).':'Between 0 and 1: a normal necessity.'}`}; }},
 {id:'ms',t:'2.3',name:'Market share',gen(){ const s=R(5,300,5)*100000, m=s*R(3,25); return {q:`A firm's sales are ${money(s)} in a market worth ${money(m)}. Calculate its market share.`,a:s/m*100,u:'%',tol:.1,w:`Market share = ${money(s)} ÷ ${money(m)} × 100 = ${f2(s/m*100)}%.`}; }},
 {id:'mg',t:'2.3',name:'Market growth',gen(){ const a=R(20,400,5)*1e6, b=Math.round(a*(1+R(-12,25)/100)/1e6)*1e6; return {q:`A market was worth ${money(a)} last year and ${money(b)} this year. Calculate the market growth rate.`,a:(b-a)/a*100,u:'%',tol:.1,w:`Growth = (${money(b)} − ${money(a)}) ÷ ${money(a)} × 100 = ${f2((b-a)/a*100)}%.`}; }},
 {id:'cu',t:'4.4',name:'Capacity utilisation',gen(){ const max=R(5,80)*1000, out=Math.round(max*R(45,100)/100); return {q:`A factory can produce ${f2(max)} units a month and produces ${f2(out)}. Calculate capacity utilisation.`,a:out/max*100,u:'%',tol:.1,w:`Capacity utilisation = ${f2(out)} ÷ ${f2(max)} × 100 = ${f2(out/max*100)}%.`}; }},
 {id:'lt',t:'3.8',name:'Employee turnover',gen(){ const n=R(20,600), l=R(1,Math.max(2,Math.round(n*.35))); return {q:`${l} employees left during the year. The average number employed was ${n}. Calculate employee (labour) turnover.`,a:l/n*100,u:'%',tol:.1,w:`Turnover = leavers ÷ average number employed × 100 = ${l} ÷ ${n} × 100 = ${f2(l/n*100)}%.`}; }},
 {id:'abs',t:'3.8',name:'Absenteeism',gen(){ const st=R(10,200), days=st*R(220,240), lost=Math.round(days*R(15,80)/1000); return {q:`Staff should have worked ${f2(days)} days in total this year; ${f2(lost)} days were lost to absence. Calculate the absenteeism rate.`,a:lost/days*100,u:'%',tol:.1,w:`Absenteeism = days lost ÷ total possible days × 100 = ${f2(lost)} ÷ ${f2(days)} × 100 = ${f2(lost/days*100)}%.`}; }},
 {id:'lp',t:'3.8',name:'Labour productivity',gen(){ const n=R(5,250), out=n*R(80,2500); return {q:`${n} employees produced ${f2(out)} units last month. Calculate labour productivity.`,a:out/n,u:'units per employee',tol:.5,w:`Productivity = output ÷ number of employees = ${f2(out)} ÷ ${n} = ${f2(out/n)} units per employee.`}; }},
 {id:'pb',t:'7.4',name:'Payback period',gen(){ const cost=R(20,200,5)*1000, cf=Array.from({length:5},()=>R(8,70,1)*1000); let left=cost, yrs=0, y=0; for(;y<5&&left>cf[y];y++){ left-=cf[y]; yrs++; } if(y>=5) return this.gen(); const months=Math.ceil(left/cf[y]*12); const ans=yrs+months/12; return {q:`An investment costs ${money(cost)}. Net cash flows in years 1–5 are ${cf.map(money).join(', ')}. Calculate the payback period in years and months (enter it in years, e.g. 2.5 for 2 years 6 months).`,a:ans,u:'years',tol:.09,w:`After ${yrs} year${yrs===1?'':'s'} ${money(cost-left)} is paid back, leaving ${money(left)}. In year ${yrs+1} the business earns ${money(cf[y])}, so it needs ${money(left)} ÷ ${money(cf[y])} × 12 = ${f2(left/cf[y]*12)}, about ${months} months. Payback = ${yrs} years ${months} months.`}; }},
 {id:'arr',t:'7.4',name:'Average rate of return',gen(){ const cost=R(40,300,5)*1000, n=pick([3,4,5]), cf=Array.from({length:n},()=>Math.round(cost*R(25,45)/100/1000)*1000); const tot=cf.reduce((a,b)=>a+b,0), prof=tot-cost; const a=prof/n/cost*100; return {q:`A project costs ${money(cost)} and returns ${cf.map(money).join(', ')} over ${n} years. Calculate the ARR.`,a,u:'%',tol:.1,w:`Total returns = ${money(tot)}. Total profit = ${money(tot)} − ${money(cost)} = ${money(prof)}. Average annual profit = ${money(prof)} ÷ ${n} = ${money(prof/n)}. ARR = ${money(prof/n)} ÷ ${money(cost)} × 100 = ${f2(a)}%.`}; }},
 {id:'npv',t:'7.4',name:'Net present value',gen(){ const df=[0.952,0.907,0.864,0.823], cost=R(30,120)*1000, cf=df.map(()=>R(8,45)*1000); const pv=cf.map((c,i)=>c*df[i]); const tot=pv.reduce((a,b)=>a+b,0); return {q:`A machine costs ${money(cost)}. Net returns for years 1–4 are ${cf.map(money).join(', ')}. Discount factors at 5% are 0.952, 0.907, 0.864, 0.823. Calculate the NPV.`,a:tot-cost,u:'£',tol:5,w:`Present values: ${pv.map(x=>money(Math.round(x))).join(' + ')} = ${money(Math.round(tot))}. NPV = ${money(Math.round(tot))} − ${money(cost)} = ${money(Math.round(tot-cost))}${tot<cost?' (negative: not worth it on financial grounds)':''}.`}; }},
 {id:'pc',t:'X.1',name:'Percentage change',gen(){ const a=R(50,5000), b=Math.round(a*(1+R(-40,60)/100)); return {q:`A figure changes from ${f2(a)} to ${f2(b)}. Calculate the percentage change.`,a:(b-a)/a*100,u:'%',tol:.1,w:`% change = (new − old) ÷ old × 100 = (${f2(b)} − ${f2(a)}) ÷ ${f2(a)} × 100 = ${f2((b-a)/a*100)}%.`}; }},
 {id:'fx',t:'6.2',name:'Exchange rates',gen(){ const rate=pick([1.14,1.17,1.18,1.22,1.27,1.31]), cur=pick(['€','$']), gbp=R(20,900,5), toFx=Math.random()<.5; return toFx?{q:`A UK exporter sells a product for £${f2(gbp)}. The exchange rate is £1 = ${cur}${rate}. What is the price in ${cur}?`,a:gbp*rate,u:cur,tol:.02,w:`Pounds to foreign currency: multiply. £${f2(gbp)} × ${rate} = ${cur}${f2(gbp*rate)}.`}:{q:`A UK firm buys supplies costing ${cur}${f2(gbp*rate)}. The exchange rate is £1 = ${cur}${rate}. What is the cost in £?`,a:gbp,u:'£',tol:.02,w:`Foreign currency to pounds: divide. ${cur}${f2(gbp*rate)} ÷ ${rate} = £${f2(gbp)}.`}; }},
 {id:'av',t:'4.1',name:'Added value',gen(){ const p=R(5,200), inp=Math.round(p*R(20,80))/100; return {q:`A product sells for ${money(p)}. Bought-in materials and services cost ${money(inp)} per unit. Calculate the added value per unit.`,a:p-inp,u:'£',tol:.01,w:`Added value = selling price − cost of bought-in inputs = ${money(p)} − ${money(inp)} = ${money(p-inp)}.`}; }},
 {id:'var',t:'5.3',name:'Budget variance',gen(){ const isCost=Math.random()<.5, b=R(20,500,5)*1000, a=Math.round(b*(1+R(-20,20)/100)/1000)*1000; const fav=isCost?a<b:a>b; return {q:`Budgeted ${isCost?'costs':'revenue'}: ${money(b)}. Actual ${isCost?'costs':'revenue'}: ${money(a)}. Calculate the size of the variance (enter a positive number) and decide if it is favourable or adverse.`,a:Math.abs(a-b),u:'£',tol:1,w:`Variance = ${money(Math.abs(a-b))}, ${a===b?'none':fav?'favourable':'adverse'}: ${isCost?(a<b?'costs were lower than planned':'costs were higher than planned'):(a>b?'revenue was higher than planned':'revenue was lower than planned')}.`}; }},
];
function drills(el){
  const byT=t=>t==='X.1'?'Exam skills':(topicById[t]?t+' '+topicById[t].title:t);
  el.innerHTML=`<p class="muted" style="max-width:74ch">Every calculation on the H436 spec. Pick one (or mix them up), work it out with a calculator, then check. Answers are accepted if they round to the right figure. The formulae you need are on the Formulae tab.</p>
  <div class="filters"><label class="field">Calculation<select id="drT"><option value="mix">Mixed</option>${DRILLS.map(d=>`<option value="${d.id}">${esc(d.name)} · ${esc(byT(d.t))}</option>`).join('')}</select></label><span class="muted" id="drScore" style="margin-left:auto"></span></div><div id="drBody"></div>`;
  let cur=null, dr=null;
  const sc=()=>{ const all=Object.values(S.drills); const n=all.reduce((a,x)=>a+x.n,0), s=all.reduce((a,x)=>a+x.s,0); $('#drScore').textContent=n?`${s} of ${n} correct so far`:''; };
  const next=()=>{ const v=$('#drT').value; dr=v==='mix'?pick(DRILLS):DRILLS.find(d=>d.id===v); cur=dr.gen();
    $('#drBody').innerHTML=`<div class="qz card"><span class="eyebrow">${esc(dr.name)} · ${esc(byT(dr.t))}</span><div class="qz-q" style="font-size:1.15rem">${esc(cur.q)}</div><div class="row"><input type="text" inputmode="decimal" id="drA" placeholder="Your answer" style="max-width:200px" aria-label="Your answer"><span class="muted">${esc(cur.u)}</span><button class="btn primary" id="drGo">Check</button><button class="btn ghost" id="drSkip">New numbers</button></div><div id="drOut"></div></div>`;
    $('#drA').focus(); $('#drA').onkeydown=e=>{ if(e.key==='Enter') check(); }; $('#drGo').onclick=check; $('#drSkip').onclick=next; };
  const check=()=>{ const raw=$('#drA').value.replace(/[£$€,%\s]/g,''); const x=parseFloat(raw); if(isNaN(x)){ toast('Type a number first'); return; }
    const ok=Math.abs(x-cur.a)<=Math.max(cur.tol,Math.abs(cur.a)*.005); const r=S.drills[dr.id]=S.drills[dr.id]||{s:0,n:0}; r.n++; if(ok) r.s++; save(); sc();
    $('#drOut').innerHTML=`<div class="qz-exp" style="margin-top:12px"><b>${ok?'Correct.':'Not quite.'}</b> Answer: <b>${esc(f2(cur.a))} ${esc(cur.u)}</b><br>${esc(cur.w)}</div><div class="row" style="justify-content:flex-end;margin-top:10px"><a class="btn ghost" href="#t-${dr.t==='X.1'?'X.1':dr.t}">Revise the topic</a><button class="btn primary" id="drN">Next →</button></div>`; $('#drN').onclick=next; $('#drN').focus(); };
  $('#drT').onchange=next; next(); sc();
}

/* ---------- PROGRESS ---------- */
function viewProgress(v){
  const ts=SPEC_TOPICS, es=examStats(ALLQ);
  const weak=ts.map(t=>[t,topicProgress(t)]).sort((a,b)=>a[1]-b[1]).slice(0,6);
  const qzAll=Object.values(S.quiz).flat(); const qzAvg=qzAll.length?Math.round(qzAll.reduce((a,x)=>a+x.s/x.n,0)/qzAll.length*100):null;
  v.innerHTML=`<span class="eyebrow">Saved in this browser</span><h1>Your progress</h1>
  <section class="statrow" style="margin-top:14px"><div class="stat"><b>${overall()}%</b><span>Overall spec progress</span></div><div class="stat"><b>${Object.keys(S.revised).length}/${B.topics.length}</b><span>Topics marked revised</span></div><div class="stat"><b>${qzAvg==null?'–':qzAvg+'%'}</b><span>Average quiz score</span></div><div class="stat"><b>${es.max?Math.round(es.got/es.max*100)+'%':'–'}</b><span>Exam marks (${es.got}/${es.max})</span></div></section>
  <div class="grid g2" style="margin-top:18px"><div class="card"><h3>Focus next</h3><p class="muted" style="margin-top:4px">Your lowest-progress topics.</p><div class="stack" style="gap:8px">${weak.map(([t,p])=>`<a href="#t-${t.id}" class="row" style="justify-content:space-between;text-decoration:none;color:inherit"><span><span class="mono muted">${esc(t.id)}</span> ${esc(t.title)}</span><span class="mono">${p}%</span></a>`).join('')}</div></div>
  <div class="card"><h3>Back up or move your progress</h3><p class="muted" style="margin-top:4px">Progress lives in this browser only. Save a backup to restore it on another device or browser.</p><p class="tt-allsave" style="margin:0 0 12px;padding:10px 12px;border-radius:10px;border:1px dashed currentColor;opacity:.9">Moving to another device? <button type="button" class="btn btn-sm" data-tt-save style="margin-left:6px">Save every app at once</button></p><div class="row"><button class="btn primary" id="exp">Save backup</button><label class="btn" for="imp">Restore from file</label><input type="file" id="imp" accept=".json,application/json" hidden></div>
  <div class="sep"></div><button class="btn" id="rst">Reset all progress</button></div></div>
  <div class="sep"></div><h2 style="margin-bottom:12px">By topic</h2>
  <div class="tbl"><table><thead><tr><th>Topic</th><th>Progress</th><th>Confidence</th><th>Best quiz</th><th>Exam marks</th></tr></thead><tbody>${B.topics.map(t=>{ const p=topicProgress(t), qz=S.quiz[t.id], best=qz&&qz.length?Math.round(Math.max(...qz.map(x=>x.s/x.n))*100)+'%':'–', st=examStats(ALLQ.filter(q=>q.topics.includes(t.id))); return `<tr><td><a href="#t-${t.id}">${esc(t.id)} ${esc(t.title)}</a></td><td style="min-width:140px"><div class="bar"><i style="width:${p}%"></i></div></td><td><span class="rag ${S.conf[t.id]||''}"></span></td><td class="mono">${best}</td><td class="mono">${st.max?st.got+'/'+st.max:'–'}</td></tr>`; }).join('')}</tbody></table></div>`;
  $('#exp').onclick=async()=>{ const data=JSON.stringify({app:'TrainTanmay Business',exported:new Date().toISOString(),progress:S},null,1); const fn=`traintanmay-business-${new Date().toISOString().slice(0,10)}.json`; if(dlCap){ try{ await dlCap.save({filename:fn,data}); toast('Backup saved'); }catch(e){ if(e&&e.code!=='declined') toast('Could not save the backup here'); } } else { const b=new Blob([data],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=fn; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); toast('Backup downloaded'); } };
  $('#imp').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const rd=new FileReader(); rd.onload=()=>{ try{ let p=JSON.parse(rd.result); if(p&&p.app==='TrainTanmay Business'&&p.progress) p=p.progress; if(!p||typeof p!=='object'||!('flash' in p)) throw 0; S=window.ttAddIn?ttAddIn(S,p):Object.assign({},p,S); save(); toast('Backup added to your progress'); route(); }catch(err){ toast('That file is not a TrainTanmay backup'); } }; rd.readAsText(f); e.target.value=''; };
  $('#rst').onclick=()=>{ const doIt=()=>{ const th=S.settings; S={revised:{},conf:{},flash:{},quiz:{},exam:{},answers:{},drills:{},days:[],last:null,settings:th}; save(); toast('Progress reset'); route(); }; if(window.ttSure3) ttSure3('all your Business progress',doIt); else if(confirm('Reset all Business progress?')) doIt(); };
}

/* ---------- SEARCH ---------- */
function viewSearch(v){
  v.innerHTML=`<span class="eyebrow">Notes, key terms, case studies and questions</span><h1>Search</h1><div class="searchbox" style="margin:14px 0">${I.search}<input type="search" id="sq" placeholder="e.g. gearing, Herzberg…" autofocus></div><div id="sr"></div>`;
  const idx=[]; B.topics.forEach(t=>{ idx.push({k:'topic',title:`${t.id} ${t.title}`,text:t.html.replace(/<[^>]+>/g,' '),href:`#t-${t.id}`}); t.terms.forEach(([a,b])=>idx.push({k:'term',t,title:a,text:b,href:`#t-${t.id}`})); });
  AQ.cases.forEach(c=>idx.push({k:'case',title:c.title,text:c.sub+' '+c.html.replace(/<[^>]+>/g,' '),href:`#case-${c.id}`}));
  EXAM_CASES.forEach(c=>idx.push({k:'ecase',title:c.name,text:c.blurb+' '+c.paper.label,href:`#paper-${c.paper.id}`}));
  M.videos.forEach((x,i)=>idx.push({k:'video',title:x.title,text:x.ch,href:`#videos_${x.t.split('.')[0]}`}));
  ALLQ.forEach(q=>idx.push({k:'q',title:qLabel(q),text:qText(q),href:`#q-${qkey(q.id)}`}));
  const sq=$('#sq'); const KN={topic:'Notes',term:'Key term',case:'Practice case study',ecase:'OCR case study',video:'Video',q:'Exam question'};
  const render=()=>{ const s=sq.value.trim().toLowerCase(); if(s.length<2){ $('#sr').innerHTML='<p class="muted">Type at least two letters.</p>'; return; }
    const words=s.split(/\s+/); const res=idx.map(r=>{ const T=r.title.toLowerCase(), X=r.text.toLowerCase(); let sc=0; for(const w of words){ if(T.includes(w)) sc+=5; else if(X.includes(w)) sc+=1; else return null; } if(r.k==='term') sc+=2; return [sc,r]; }).filter(Boolean).sort((a,b)=>b[0]-a[0]).slice(0,60);
    const snip=x=>{ const i=x.toLowerCase().indexOf(words[0]); const a=Math.max(0,i-60); return esc((a?'…':'')+x.slice(a,a+170)+'…').replace(new RegExp(words.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'gi'),m=>`<mark>${m}</mark>`); };
    $('#sr').innerHTML=res.length?res.map(([_,r])=>`<a class="res" href="${r.href}"><b>${esc(r.title)}</b><small>${KN[r.k]}${r.t?' · '+esc(r.t.id):''}</small><span style="font-size:.9rem">${snip(r.text)}</span></a>`).join(''):'<div class="empty">No results.</div>'; };
  sq.addEventListener('input',render); render(); setTimeout(()=>sq.focus(),50);
}

route();
})();
