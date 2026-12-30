/* TrainTanmay Physics – Definitions (#defs): every key definition in one list with search, filters and a cover mode,
   a type-it-from-memory drill (#defs-due, #defs-all, #defs-m<module>, #defs-<topic>), a link to one definition (#def-<card id>),
   the PMT definition sheets, and the Daily definition (#daily). Uses the same cards and Leitner boxes as Flashcards (S.flash). */
(function(){
'use strict';
window.PHYSDEFS=function(C){
const {S,save,esc,$,$$,byId,T,MODS,CARDS,dueCards,packTile,SP}=C;
const DEFC=CARDS.filter(c=>c.kind==='Definition'), BOXDAYS=[0,1,2,4,8,16];
const boxOf=c=>(S.flash[c.id]||{}).box||0;
const tname=id=>id+' '+byId[id].title;
const pct=x=>Math.round((x||0)*100);
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[’‘`]/g,"'").replace(/[–—−]/g,'-').replace(/[^a-z0-9α-ωµ+'\- ]+/g,' ').replace(/\s+/g,' ').trim();
const STOP=new Set('a an and are as at be been by can each for from has have in into is it its of on or that the their them then there these they this to was were which with when where so than also more most such other only both not no one two between within without about usually equals'.split(' '));
const stem=w=>w.length<=4?w:w.slice(0,Math.max(4,w.length-2));
const hasWord=(text,w)=>new RegExp('(^|[^a-z0-9])'+stem(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(text);
const keyWords=s=>{ const seen=new Set(); return (norm(s).match(/[a-z][a-z']{3,}/g)||[]).filter(w=>!STOP.has(w)&&!seen.has(stem(w))&&seen.add(stem(w))); };
const status=c=>{ const f=S.flash[c.id]; if(!f) return '<span class="chip">New</span>'; const b=f.box||0; return `<span class="chip ${b>=3?'good':b>=1?'warn':'bad'}">${b>=3?'Secure':b>=1?'Learning':'Not yet'}</span>`; };

/* compare typed text with a card: which key words were used, and the model answer marked up to show it */
const compare=(c,text)=>{ const mine=norm(text), kws=keyWords(c.back), hit=kws.filter(w=>hasWord(mine,w)).length, typed=!!mine&&kws.length>0;
  const html=!typed?esc(c.back):c.back.split(/([A-Za-z][A-Za-z'’]{3,})/).map((w,k)=>{ if(k%2===0) return esc(w); const n=norm(w); return STOP.has(n)?esc(w):hasWord(mine,n)?`<b class="kw ok">${esc(w)}</b>`:`<span class="kw miss">${esc(w)}</span>`; }).join('');
  return {hit,of:kws.length,typed,html}; };
const modelBox=(c,r)=>`<div class="dd-model"><span class="eyebrow">Model answer${r.typed?` · ${r.hit} of ${r.of} key words`:''}</span><p>${r.html}</p>${r.typed?'<p class="muted" style="font-size:.85rem;margin:0">Green: you used it. Underlined: you missed it. A different word that means the same is fine, so judge the meaning yourself.</p>':''}</div>`;

/* ---------- the list ---------- */
let F={m:'',s:'',q:'',cover:false};
function viewDefs(v,focusId){
  if(focusId) F={m:'',s:'',q:'',cover:false};
  v.innerHTML=`<span class="eyebrow">Learn the wording</span><h1>Definitions</h1><p class="muted" style="max-width:72ch">All ${DEFC.length} key definitions. Read them, cover them and test yourself, or type them from memory and see which key words you missed. Your marks move the same cards as <a href="#flash">Flashcards</a>.</p>
  <div class="row" style="margin:10px 0 16px"><a class="btn primary" href="#defs-due">Type what’s due (${dueCards(DEFC).length})</a><a class="btn" href="#defs-all">Random 15</a><a class="btn ghost" href="#defsheets" id="dfgo">PMT sheets</a></div>
  <div class="filters"><label class="field" for="dfq">Find<input id="dfq" type="search" placeholder="e.g. resonance" value="${esc(F.q)}"></label>
   <label class="field" for="dfm">Module<select id="dfm"><option value="">All modules</option>${MODS.map(m=>`<option value="${m.n}">Module ${m.n}: ${esc(m.short)}</option>`).join('')}</select></label>
   <label class="field" for="dfs">Show<select id="dfs"><option value="">All definitions</option><option value="due">Due now</option><option value="weak">Not secure yet</option><option value="ok">Secure</option></select></label>
   <button type="button" class="btn" id="dfc" aria-pressed="${F.cover}"></button><span class="muted" id="dfn" role="status"></span></div>
  <div id="dfl"></div>
  <section id="dfsheets" style="margin-top:34px"><h2 style="margin:0 0 6px">PMT definition sheets</h2><p class="muted" style="max-width:72ch;margin:0 0 12px">The original Physics &amp; Maths Tutor PDFs, for printing or annotating. They contain a few mistakes, listed under each one, so trust the definitions above where they differ.</p>
   <div class="stack">${SP.defSheets.map(s=>`<div class="card df-sheet"><div class="packgrid">${packTile({label:s.label,url:s.url,set:'PMT'},'','PDF')}</div><details class="fold"><summary>${s.fix.length} mistake${s.fix.length===1?'':'s'} to watch for</summary><div><ul>${s.fix.map(([t,w,r])=>`<li><b>${esc(t)}.</b> ${esc(w)} <b class="df-r">Correct:</b> ${esc(r)}</li>`).join('')}</ul></div></details></div>`).join('')}</div></section>`;
  const sync=()=>{ const b=$('#dfc',v); b.textContent=F.cover?'Uncover all':'Cover the answers'; b.setAttribute('aria-pressed',F.cover); };
  const list=()=>{ const words=norm(F.q).split(' ').filter(Boolean); const due=new Set(dueCards(DEFC).map(c=>c.id));
    const hits=DEFC.filter(c=>(!F.m||byId[c.topic].mod===+F.m)&&(!F.s||(F.s==='due'?due.has(c.id):F.s==='ok'?boxOf(c)>=3:boxOf(c)<3))&&words.every(w=>norm(c.front+' '+c.back).includes(w)));
    if(words.length) hits.sort((a,b)=>words.every(w=>norm(b.front).includes(w))-words.every(w=>norm(a.front).includes(w)));
    $('#dfn',v).textContent=hits.length+' shown';
    const card=c=>`<div class="term df${F.cover?' cov':''}" id="def_${esc(c.id)}" data-id="${esc(c.id)}"><div class="df-h"><b>${esc(c.front)}</b>${status(c)}</div>${F.cover?'<button type="button" class="df-show">Show answer</button>':''}<p${F.cover?' hidden':''}>${esc(c.back)}</p>${words.length?`<a class="df-t" href="#t-${c.topic}">${esc(tname(c.topic))}</a>`:''}</div>`;
    $('#dfl',v).innerHTML=!hits.length?'<div class="empty">No definitions match. Try a shorter word or a different filter.</div>':words.length?`<div class="terms">${hits.map(card).join('')}</div>`
      :T.map(t=>{ const h=hits.filter(c=>c.topic===t.id); return h.length?`<section class="df-sec"><div class="df-head"><h2><a href="#t-${t.id}">${esc(tname(t.id))}</a></h2><a class="btn btn-sm" href="#defs-${t.id}">Type these</a></div><div class="terms">${h.map(card).join('')}</div></section>`:''; }).join(''); };
  $('#dfm',v).value=F.m; $('#dfs',v).value=F.s; sync(); list();
  $('#dfq',v).oninput=e=>{ F.q=e.target.value; list(); }; $('#dfm',v).onchange=e=>{ F.m=e.target.value; list(); }; $('#dfs',v).onchange=e=>{ F.s=e.target.value; list(); };
  $('#dfc',v).onclick=()=>{ F.cover=!F.cover; sync(); list(); };
  $('#dfgo',v).onclick=e=>{ e.preventDefault(); $('#dfsheets',v).scrollIntoView({behavior:'smooth'}); };
  $('#dfl',v).onclick=e=>{ const b=e.target.closest('.df-show'); if(b){ const p=b.nextElementSibling; p.hidden=false; const d=document.createElement('div'); d.className='row df-g'; d.innerHTML='<button type="button" class="btn btn-sm" data-g="0">Not yet</button><button type="button" class="btn btn-sm primary" data-g="1">Knew it</button>'; b.replaceWith(d); p.after(d); $('[data-g="1"]',d).focus({preventScroll:true}); return; }
    const g=e.target.closest('[data-g]'); if(g){ const el=g.closest('.df'), c=DEFC.find(x=>x.id===el.dataset.id); grade(c,g.dataset.g==='1'); $('.chip',el).outerHTML=status(c); g.parentNode.remove(); } };
  if(focusId){ const el=document.getElementById('def_'+focusId); if(el){ el.classList.add('on'); setTimeout(()=>el.scrollIntoView({block:'center'}),60); } } }
const grade=(c,ok)=>{ const f=S.flash[c.id]||{box:0}; f.box=ok?Math.min(5,f.box+1):0; f.due=Date.now()+BOXDAYS[f.box]*864e5; S.flash[c.id]=f; save(); };

/* ---------- type it from memory ---------- */
function viewRun(v,which){ let deck, label; const dueFirst=cs=>{ const d=new Set(dueCards(cs).map(c=>c.id)); return shuffle(cs.filter(c=>d.has(c.id))).concat(shuffle(cs.filter(c=>!d.has(c.id)))); };
  if(which==='due'){ deck=shuffle(dueCards(DEFC)).slice(0,20); label='Due now'; }
  else if(which==='all'){ deck=shuffle(DEFC).slice(0,15); label='Random 15'; }
  else if(byId[which]){ deck=dueFirst(DEFC.filter(c=>c.topic===which)); label=tname(which); }
  else { v.innerHTML='<div class="empty">Not found. <a href="#defs">All definitions</a></div>'; return; }
  v.innerHTML=`<span class="eyebrow"><a href="#defs">Definitions</a> / ${esc(label)}</span><h1>Type the definition</h1><div id="dd"></div>`;
  const el=$('#dd',v); let i=0, got=0; const cover=[], missed=[];
  if(!deck.length){ el.innerHTML='<div class="empty">Nothing due right now. <a href="#defs-all">Try a random 15</a> instead.</div>'; return; }
  const render=()=>{
    if(i>=deck.length){ const avg=cover.length?cover.reduce((a,b)=>a+b,0)/cover.length:null;
      el.innerHTML=`<div class="card"><h2 style="margin:0 0 6px">${got} of ${deck.length} known</h2>${avg==null?'':`<p class="muted">You used ${pct(avg)}% of the key words on average.</p>`}${missed.length?`<h3 style="margin:16px 0 8px">Learn these next</h3><div class="terms">${missed.map(c=>`<div class="term"><b>${esc(c.front)}</b><p>${esc(c.back)}</p></div>`).join('')}</div>`:''}<div class="row" style="margin-top:16px">${missed.length?'<button type="button" class="btn primary" id="ddagain">Retry the ones I missed</button>':''}<a class="btn" href="#defs">All definitions</a></div></div>`;
      const a=$('#ddagain',el); if(a) a.onclick=()=>{ deck=shuffle(missed.slice()); missed.length=0; cover.length=0; i=0; got=0; render(); }; return; }
    const c=deck[i];
    el.innerHTML=`<div class="card dd"><div class="row" style="justify-content:space-between"><span class="eyebrow">${i+1} of ${deck.length} · ${esc(tname(c.topic))}</span>${status(c)}</div><div class="bar" style="margin:6px 0 14px"><i style="width:${i/deck.length*100}%"></i></div>
     <h2 style="margin:0 0 10px">${esc(c.front)}</h2><label class="field" style="display:block" for="ddin">Your definition<textarea id="ddin" rows="3" placeholder="Type it from memory"></textarea></label>
     <div class="row" style="margin-top:10px"><button type="button" class="btn primary" id="ddrev">Check</button><button type="button" class="btn ghost" id="ddskip">Skip</button><span class="muted" style="font-size:.85rem">Ctrl+Enter to check</span></div><div id="ddans"></div></div>`;
    const inp=$('#ddin',el), rev=$('#ddrev',el); inp.focus({preventScroll:true}); inp.onkeydown=e=>{ if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&rev.isConnected){ e.preventDefault(); rev.click(); } };
    $('#ddskip',el).onclick=()=>{ missed.push(c); i++; render(); };
    rev.onclick=()=>{ const r=compare(c,inp.value), typed=r.typed; if(typed) cover.push(r.hit/r.of);
      rev.parentNode.remove(); inp.readOnly=true;
      $('#ddans',el).innerHTML=`${modelBox(c,r)}<p style="margin:12px 0 6px"><b>Did you know it?</b></p><div class="row"><button type="button" class="btn" id="ddno">Not yet</button><button type="button" class="btn primary" id="ddyes">Knew it</button></div>`;
      const done=ok=>{ grade(c,ok); if(ok) got++; else missed.push(c); i++; render(); };
      $('#ddno',el).onclick=()=>done(false); $('#ddyes',el).onclick=()=>done(true); $(typed?'#ddyes':'#ddno',el).focus({preventScroll:true}); }; };
  render(); }

/* ---------- Daily definition (#daily) ----------
   One definition a day, the same for everyone, changing at midnight UK time like the Maths Daily Integral. No timer, tries or
   streaks: write it, compare it, say whether you knew it. Saved in S.daily as { '2026-12-30': { id, m: what you typed, ok } }.
   The step is a prime that does not divide the pool size, so every definition comes up once before any repeats. */
const POOL=DEFC.filter(c=>keyWords(c.back).length>=3), POOLAS=POOL.filter(c=>MODS.find(m=>m.n===byId[c.topic].mod).as);
const today=()=>{ const p={}; new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(x=>{ p[x.type]=x.value; }); return p.year+'-'+p.month+'-'+p.day; };
const dayNum=d=>Date.parse(d+'T00:00:00Z')/864e5;
const dayBack=(d,n)=>new Date((dayNum(d)-n)*864e5).toISOString().slice(0,10);
const longDay=(d,o)=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',Object.assign({weekday:'long',day:'numeric',month:'long',timeZone:'UTC'},o));
const cardOn=d=>{ const r=(S.daily||{})[d], had=r&&DEFC.find(c=>c.id===r.id); if(had) return had; const P=S.settings.dailyAS?POOLAS:POOL, step=[97,101,103].find(k=>P.length%k); return P[((dayNum(d)-dayNum('2026-12-30'))*step%P.length+P.length)%P.length]; };
const recOn=d=>(S.daily||{})[d]||null;
function banner(){ const d=today(), c=cardOn(d), r=recOn(d);
  return `<a class="card dq" href="#daily"><span class="dq-t"><span class="eyebrow">Daily definition</span><b>${esc(c.front)}</b><span class="muted">${r?(r.ok==null?'Answered. Say whether you knew it.':r.ok?'Done: you knew this one.':'Done. Marked to learn again.'):'Can you define it from memory?'}</span></span><span class="btn btn-sm${r?'':' primary'}">${r?'Review':'Answer'}</span></a>`; }
function viewDaily(v){ const day=today();
  v.innerHTML=`<span class="eyebrow">${esc(longDay(day))}</span><h1>Daily definition</h1><p class="muted" style="max-width:72ch">One definition a day from anywhere in the course, so older topics keep coming back. Write it as you would in the exam, then compare it with the model answer. A new one arrives at midnight.</p><div id="dqc"></div><section id="dqh"></section>`;
  const draw=focus=>{ const c=cardOn(day), r=recOn(day), box=$('#dqc',v);
    box.innerHTML=`<div class="card dd"><div class="row" style="justify-content:space-between"><a class="eyebrow" href="#t-${c.topic}">${esc(tname(c.topic))}</a>${r?'':`<label class="dq-as"><input type="checkbox" id="dqas" ${S.settings.dailyAS?'checked':''}> AS topics only</label>`}</div>
     <h2 style="margin:8px 0 10px">${esc(c.front)}</h2>${r?`<span class="eyebrow">Your answer</span><p class="dq-mine">${r.m?esc(r.m):'<span class="muted">You left this blank.</span>'}</p>${modelBox(c,compare(c,r.m))}`
      :`<label class="field" style="display:block" for="dqin">Your definition<textarea id="dqin" rows="4" maxlength="600"></textarea></label><div class="row" style="margin-top:10px"><button type="button" class="btn primary" id="dqgo">Check my answer</button><button type="button" class="btn ghost" id="dqno">I don’t know this one</button></div>`}
     ${r&&r.ok==null?'<p style="margin:12px 0 6px"><b>Did you know it?</b></p><div class="row"><button type="button" class="btn" data-ok="0">Not yet</button><button type="button" class="btn primary" data-ok="1">Knew it</button></div>':''}
     ${r&&r.ok!=null?`<p style="margin:12px 0" role="status">${r.ok?'Marked as known.':'Marked as not known yet, so it will come up in your flashcards.'}</p><div class="row"><a class="btn" href="#t-${c.topic}">Read the notes</a><a class="btn" href="#defs-${c.topic}">More from ${esc(c.topic)}</a></div>`:''}</div>`;
    const put=m=>{ (S.daily=S.daily||{})[day]={id:c.id,m:m.trim().slice(0,600)}; if(!m.trim()){ S.daily[day].ok=false; grade(c,false); } save(); draw(true); hist(); };
    if(!r){ const i=$('#dqin',box); $('#dqgo',box).onclick=()=>{ if(i.value.trim()) put(i.value); else i.focus(); }; $('#dqno',box).onclick=()=>put('');
      i.onkeydown=e=>{ if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){ e.preventDefault(); $('#dqgo',box).click(); } };
      $('#dqas',box).onchange=e=>{ S.settings.dailyAS=e.target.checked; save(); draw(); const n=$('#dqas',box); n&&n.focus(); hist(); }; }
    $$('[data-ok]',box).forEach(b=>b.onclick=()=>{ const ok=b.dataset.ok==='1'; S.daily[day].ok=ok; grade(c,ok); save(); draw(true); hist(); });
    if(focus){ const n=$('[data-ok="1"]',box)||$('.dd .row:last-child a',box); n&&n.focus({preventScroll:true}); } };
  const hist=()=>{ const all=Object.keys(S.daily||{}).filter(d=>recOn(d).ok!=null&&DEFC.some(c=>c.id===recOn(d).id)).sort().reverse(), knew=all.filter(d=>recOn(d).ok).length;
    $('#dqh',v).innerHTML=all.length?`<h2 style="margin:30px 0 4px">Previous answers</h2><p class="muted" style="margin:0 0 12px">You knew ${knew} of ${all.length}.</p><div class="dq-l">${all.slice(0,30).map(d=>{ const r=recOn(d), c=cardOn(d); return `<a href="#def-${c.id}"><span class="muted">${esc(longDay(d,{weekday:'short',month:'short'}))}</span><b>${esc(c.front)}</b><span class="chip ${r.ok?'good':'bad'}">${r.ok?'Knew it':'Not yet'}</span></a>`; }).join('')}</div>`:''; };
  draw(); hist(); }

return {daily:viewDaily, banner, route:(v,r)=>r.startsWith('def-')?viewDefs(v,r.slice(4)):r.startsWith('defs-')?viewRun(v,r.slice(5)):viewDefs(v), count:DEFC.length};
};
})();
