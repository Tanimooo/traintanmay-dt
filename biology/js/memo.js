/* TrainTanmay Biology – memory tools.
   Memory gym (#memo), definitions drill (#defs), fill the gaps (#cloze), put it in order (#order), sort it (#sort),
   label diagrams (#label), blurt it (#blurt) and mnemonics (#mnem). Data comes from SPEC.memo (the module files),
   SPEC.topics (terms, keys, mnem) and window.BIODIAG (diagrams). Scores are kept in S.memo as {b: best 0–1, s: last, n: tries, l: time}. */
(function(){
'use strict';
window.BIOMEMO=function(C){
const {S,save,esc,$,$$,byId,T,MODS,CARDS,dueCards,flashDeck,SP}=C;
const M=SP.memo||{cloze:[],order:[],sort:[]};
const D=window.BIODIAG||{d:{}};
const LABELS=Object.keys(D.d||{}).map(id=>Object.assign({id},D.d[id])).filter(x=>x.pins&&x.pins.length);
const BOXDAYS=[0,1,2,4,8,16];

/* ---------- helpers ---------- */
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[’‘`]/g,"'").replace(/[–—−]/g,'-').replace(/[^a-z0-9α-ωµ+'\- ]+/g,' ').replace(/\s+/g,' ').trim();
const lev=(a,b)=>{ if(Math.abs(a.length-b.length)>2) return 9; const d=[...Array(b.length+1).keys()]; for(let i=1;i<=a.length;i++){ let p=d[0]; d[0]=i; for(let j=1;j<=b.length;j++){ const t=d[j]; d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1)); p=t; } } return d[b.length]; };
/* a typed answer matches if it equals any accepted answer, allowing a small spelling slip in longer words */
const matches=(g,ans)=>{ g=norm(g); if(!g) return false; return ans.some(a=>{ a=norm(a); if(g===a) return true; if(g.replace(/s$/,'')===a.replace(/s$/,'')) return true; const tol=a.length>=9?2:a.length>=5?1:0; return tol>0&&lev(g,a)<=tol; }); };
const STOP=new Set('a an and are as at be been by can each for from has have in into is it its of on or that the their them then there these they this to was were which with when where so than also more most such other only both not no one two between within without'.split(' '));
const stem=w=>w.length<=4?w:w.slice(0,Math.max(4,w.length-2));
const hasWord=(text,w)=>new RegExp('(^|[^a-z0-9])'+stem(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(text);
/* is a key word or phrase (alternatives split by |) present in free text? every significant word must appear */
const covers=(text,key)=>String(key).split('|').some(alt=>{ const ws=norm(alt).split(' ').filter(w=>w&&!STOP.has(w)); return ws.length&&ws.every(w=>hasWord(text,w)); });
const pct=x=>Math.round((x||0)*100);
const scoreChip=r=>r?`<span class="chip ${r.b>=.8?'good':r.b>=.5?'warn':'bad'}">Best ${pct(r.b)}%</span>`:'<span class="chip">New</span>';
const tname=id=>byId[id]?id+' '+byId[id].title:id;

/* ---------- scores ---------- */
const rec=(k,id)=>S.memo[k+':'+id]||null;
const record=(k,id,s)=>{ const r=S.memo[k+':'+id]||{b:0,n:0}; r.b=Math.max(r.b||0,s); r.s=s; r.n=(r.n||0)+1; r.l=Date.now(); S.memo[k+':'+id]=r; save(); return r; };
const blurtKeys=t=>{ const seen=new Set(), out=[]; (t.keys||[]).concat((t.terms||[]).map(x=>x[0])).forEach(k=>{ const n=norm(k.split('|')[0]); if(n&&!seen.has(n)){ seen.add(n); out.push(k); } }); return out; };

/* ---------- the four games share one shape ---------- */
const KINDS={
 cloze:{l:'Fill the gaps',one:'passage',list:M.cloze,d:'Key processes with the examiners’ words taken out. Type them, or pick from the word bank.',play:playCloze},
 order:{l:'Put it in order',one:'sequence',list:M.order,d:'Tap the steps of a process in the right order.',play:playOrder},
 sort:{l:'Sort it',one:'sort',list:M.sort,d:'Put each fact in the right group: tap a card, then tap its group (or drag it).',play:playSort},
 label:{l:'Label diagrams',one:'diagram',list:LABELS,d:'Name every numbered part of the diagram.',play:playLabel}};
const KEYS=Object.keys(KINDS);
const itemsFor=id=>KEYS.flatMap(k=>KINDS[k].list.filter(x=>x.t===id||(Array.isArray(x.ts)&&x.ts.includes(id))).map(x=>({k,x})));

function topicScore(id){ const t=byId[id]; const its=itemsFor(id); const parts=its.map(({k,x})=>(rec(k,x.id)||{}).b||0); if(t&&blurtKeys(t).length) parts.push((rec('blurt',id)||{}).b||0); return parts.length?parts.reduce((a,b)=>a+b,0)/parts.length:0; }

/* header and footer around a game, with a link to the next item of the same kind */
function frame(el,k,x,opts={}){ const K=KINDS[k]; const list=K.list, i=list.indexOf(x), nx=list[i+1];
  el.innerHTML=`<div class="mg card"><div class="mg-head"><div><span class="eyebrow">${esc(K.l)}${x.t&&byId[x.t]?' · '+esc(tname(x.t)):''}</span><h2>${esc(x.title)}</h2></div><span id="mgbest">${scoreChip(rec(k,x.id))}</span></div><div class="mg-body"></div><div class="mg-res" aria-live="polite"></div>
  <div class="row mg-foot">${opts.back?'<button type="button" class="btn ghost" data-back>← Back to the list</button>':''}${!opts.back&&nx?`<a class="btn ghost" href="#${k}-${esc(nx.id)}">Next ${esc(K.one)}: ${esc(nx.title)} →</a>`:''}${x.t&&byId[x.t]&&!opts.back?`<a class="btn ghost" href="#t-${x.t}">Notes for ${esc(x.t)}</a>`:''}</div></div>`;
  if(opts.back) $('[data-back]',el).onclick=opts.back;
  return {body:$('.mg-body',el),res:$('.mg-res',el),done:s=>{ const r=record(k,x.id,s); $('#mgbest',el).innerHTML=scoreChip(r); }}; }
const resLine=(s,extra='')=>`<div class="mg-score ${s>=.8?'good':s>=.5?'warn':'bad'}"><b>${pct(s)}%</b><span>${s>=1?'Perfect. Come back in a few days to make it stick.':s>=.8?'Nearly there: look at the ones in red, then try again.':s>=.5?'Good start. Read the answers, wait a minute, then try again from memory.':'Read the notes for this one, then try again without looking.'}${extra}</span></div>`;

/* ---------- fill the gaps ---------- */
function playCloze(el,x,opts){ const F=frame(el,'cloze',x,opts); const parts=x.text.split(/\[\[(.+?)\]\]/); const gaps=[]; let html='';
  parts.forEach((p,i)=>{ if(i%2){ const ans=p.split('|'); gaps.push(ans); const w=Math.max(4,Math.min(22,ans[0].length+1)); html+=`<input class="cz-gap" data-i="${gaps.length-1}" size="${w}" style="width:${w+1.5}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap ${gaps.length}">`; }
    else html+=esc(p).replace(/\n\n+/g,'</p><p>').replace(/\n/g,' '); });
  F.body.innerHTML=`<div class="mg-tools"><span class="muted">Mode</span><button type="button" class="chip" data-mode="type" aria-pressed="true">Type</button><button type="button" class="chip" data-mode="bank" aria-pressed="false">Word bank</button></div>
   <div class="cz-text"><p>${html}</p></div><div class="cz-bank" hidden>${shuffle(gaps.map((a,i)=>[a[0],i])).map(([w])=>`<button type="button" class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
   <div class="row" style="margin-top:14px"><button type="button" class="btn primary" data-a="check">Check</button><button type="button" class="btn" data-a="hint">Hint</button><button type="button" class="btn ghost" data-a="show">Show answers</button><button type="button" class="btn ghost" data-a="reset">Start again</button></div>`;
  const ins=$$('.cz-gap',F.body), bank=$('.cz-bank',F.body); let last=null, shown=false;
  ins.forEach((inp,i)=>{ inp.onfocus=()=>{ last=inp; }; inp.oninput=()=>{ inp.classList.remove('ok','bad'); syncBank(); }; inp.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); const n=ins[i+1]; if(n) n.focus(); else check(); } }; });
  const syncBank=()=>{ const used={}; ins.forEach(i=>{ const v=norm(i.value); if(v) used[v]=(used[v]||0)+1; }); $$('[data-w]',bank).forEach(b=>{ const v=norm(b.dataset.w); const on=used[v]>0; if(on) used[v]--; b.classList.toggle('used',on); b.disabled=on; }); };
  $$('[data-w]',bank).forEach(b=>b.onclick=()=>{ const tgt=(last&&!last.value&&!last.readOnly)?last:ins.find(i=>!i.value&&!i.readOnly); if(!tgt) return; tgt.value=b.dataset.w; tgt.classList.remove('ok','bad'); syncBank(); const n=ins.find(i=>!i.value); last=n||null; if(n) n.focus({preventScroll:true}); });
  $$('[data-mode]',F.body).forEach(b=>b.onclick=()=>{ $$('[data-mode]',F.body).forEach(z=>z.setAttribute('aria-pressed',z===b)); bank.hidden=b.dataset.mode!=='bank'; syncBank(); });
  const check=()=>{ let ok=0; ins.forEach((inp,i)=>{ const good=matches(inp.value,gaps[i]); inp.classList.toggle('ok',good); inp.classList.toggle('bad',!good); if(good){ ok++; inp.value=gaps[i][0]; } }); const s=ok/gaps.length; if(!shown) F.done(s);
    F.res.innerHTML=resLine(s,` ${ok} of ${gaps.length} gaps right.`); syncBank(); };
  $('[data-a="check"]',F.body).onclick=check;
  $('[data-a="hint"]',F.body).onclick=()=>{ ins.forEach((inp,i)=>{ if(!matches(inp.value,gaps[i])){ const a=gaps[i][0]; inp.placeholder=a[0]+a.slice(1).replace(/[^\s-]/g,'·'); } }); };
  $('[data-a="show"]',F.body).onclick=()=>{ shown=true; ins.forEach((inp,i)=>{ if(!matches(inp.value,gaps[i])){ inp.value=gaps[i][0]; inp.classList.remove('ok'); inp.classList.add('shown'); } }); F.res.innerHTML='<p class="muted">Answers shown in purple. Read the passage through once, then press “Start again” and do it from memory.</p>'; syncBank(); };
  $('[data-a="reset"]',F.body).onclick=()=>{ shown=false; ins.forEach(i=>{ i.value=''; i.placeholder=''; i.classList.remove('ok','bad','shown'); }); F.res.innerHTML=''; syncBank(); ins[0].focus(); };
}

/* ---------- put it in order ---------- */
function playOrder(el,x,opts){ const F=frame(el,'order',x,opts); const n=x.steps.length; let pool=shuffle(x.steps.map((s,i)=>i)); if(pool.every((v,i)=>v===i)) pool.reverse(); let placed=[], checked=false;
  const lis=a=>{ const t=[]; a.forEach(v=>{ let lo=0,hi=t.length; while(lo<hi){ const m=(lo+hi)>>1; if(t[m]<v) lo=m+1; else hi=m; } t[lo]=v; }); return t.length; };
  const render=()=>{ F.body.innerHTML=`<p class="muted" style="margin:0 0 10px">Tap the steps in order, starting with the first. Tap a placed step to send it back.</p>
    <ol class="ord-ans">${placed.map((v,i)=>`<li><button type="button" class="ord-step placed ${checked?(v===i?'ok':'bad'):''}" data-p="${i}" ${checked?'disabled':''}><span class="n">${i+1}</span><span>${esc(x.steps[v])}</span>${checked&&v!==i?`<small>should be step ${v+1}</small>`:''}</button></li>`).join('')}${placed.length<n?`<li class="ord-slot"><span class="n">${placed.length+1}</span><span class="muted">Tap the next step below</span></li>`:''}</ol>
    ${pool.length?`<div class="ord-pool">${pool.map(v=>`<button type="button" class="ord-step" data-v="${v}">${esc(x.steps[v])}</button>`).join('')}</div>`:''}
    <div class="row" style="margin-top:14px"><button type="button" class="btn primary" data-a="check" ${placed.length<n||checked?'disabled':''}>Check</button><button type="button" class="btn ghost" data-a="show">Show the right order</button><button type="button" class="btn ghost" data-a="reset">Start again</button></div>`;
    $$('[data-v]',F.body).forEach(b=>b.onclick=()=>{ const v=+b.dataset.v; pool=pool.filter(z=>z!==v); placed.push(v); render(); const nb=$('[data-v]',F.body)||$('[data-a="check"]',F.body); nb&&nb.focus({preventScroll:true}); });
    $$('[data-p]',F.body).forEach(b=>b.onclick=()=>{ const i=+b.dataset.p; pool.push(placed[i]); placed.splice(i,1); render(); });
    $('[data-a="check"]',F.body).onclick=()=>{ checked=true; const s=lis(placed)/n; F.done(s); const exact=placed.filter((v,i)=>v===i).length; render(); F.res.innerHTML=resLine(s,` ${exact} of ${n} steps in exactly the right place; the score counts the longest run of steps in the right order.`); };
    $('[data-a="show"]',F.body).onclick=()=>{ F.res.innerHTML=`<div class="card" style="margin-top:12px"><span class="eyebrow">The right order</span><ol style="margin:8px 0 0;padding-left:22px">${x.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>`; };
    $('[data-a="reset"]',F.body).onclick=()=>{ checked=false; pool=shuffle(x.steps.map((s,i)=>i)); placed=[]; F.res.innerHTML=''; render(); }; };
  render(); }

/* ---------- sort it ---------- */
function playSort(el,x,opts){ const F=frame(el,'sort',x,opts); let at={}, sel=null, checked=false; const order=shuffle(x.items.map((it,i)=>i));
  const card=i=>`<button type="button" class="srt-card ${sel===i?'sel':''} ${checked?(at[i]===x.items[i][1]?'ok':'bad'):''}" data-i="${i}" draggable="true" aria-pressed="${sel===i}">${esc(x.items[i][0])}</button>`;
  const render=()=>{ const left=order.filter(i=>at[i]==null);
    F.body.innerHTML=`<p class="muted" style="margin:0 0 10px">Tap a card, then tap the group it belongs in. You can also drag cards. Tap a placed card to move it again.</p>
    <div class="srt-pool" data-b="">${left.length?left.map(card).join(''):'<span class="muted">All cards placed. Press Check.</span>'}</div>
    <div class="srt-bins" style="--n:${x.bins.length}">${x.bins.map((b,bi)=>`<div class="srt-bin" data-b="${bi}" role="button" tabindex="0" aria-label="Put the selected card in ${esc(b)}"><h4>${esc(b)}</h4><div class="srt-in">${order.filter(i=>at[i]===bi).map(card).join('')}</div></div>`).join('')}</div>
    <div class="row" style="margin-top:14px"><button type="button" class="btn primary" data-a="check" ${left.length?'disabled':''}>Check</button><button type="button" class="btn ghost" data-a="show">Show answers</button><button type="button" class="btn ghost" data-a="reset">Start again</button></div>`;
    $$('.srt-card',F.body).forEach(b=>{ b.onclick=e=>{ e.stopPropagation(); if(checked) return; const i=+b.dataset.i; sel=sel===i?null:i; render(); const nb=$(`.srt-card[data-i="${i}"]`,F.body); nb&&nb.focus({preventScroll:true}); };
      b.ondragstart=e=>{ if(checked){ e.preventDefault(); return; } e.dataTransfer.setData('text/plain',b.dataset.i); e.dataTransfer.effectAllowed='move'; }; });
    $$('[data-b]',F.body).forEach(z=>{ const put=i=>{ if(checked||i==null) return; if(z.dataset.b==='') delete at[i]; else at[i]=+z.dataset.b; sel=null; render(); };
      z.onclick=()=>put(sel); z.onkeydown=e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===z){ e.preventDefault(); put(sel); } };
      z.ondragover=e=>{ e.preventDefault(); z.classList.add('over'); }; z.ondragleave=()=>z.classList.remove('over');
      z.ondrop=e=>{ e.preventDefault(); z.classList.remove('over'); const i=e.dataTransfer.getData('text/plain'); if(i!=='') put(+i); }; });
    $('[data-a="check"]',F.body).onclick=()=>{ checked=true; sel=null; const ok=x.items.filter((it,i)=>at[i]===it[1]).length; const s=ok/x.items.length; F.done(s); render(); F.res.innerHTML=resLine(s,` ${ok} of ${x.items.length} cards in the right group.`); };
    $('[data-a="show"]',F.body).onclick=()=>{ F.res.innerHTML=`<div class="srt-key">${x.bins.map((b,bi)=>`<div class="card"><span class="eyebrow">${esc(b)}</span><ul>${x.items.filter(it=>it[1]===bi).map(it=>`<li>${esc(it[0])}</li>`).join('')}</ul></div>`).join('')}</div>`; };
    $('[data-a="reset"]',F.body).onclick=()=>{ at={}; sel=null; checked=false; F.res.innerHTML=''; render(); }; };
  render(); }

/* ---------- label diagrams ---------- */
function playLabel(el,x,opts){ const F=frame(el,'label',x,opts); const pins=x.pins; const names=shuffle(pins.map(p=>p[4])); let marks={}, shown=false, mode='type';
  const svg=()=>D.svg(x.id,{mode:'test',marks});
  const render=()=>{ const vals=$$('[data-pin]',F.body).map(i=>i.value);
    F.body.innerHTML=`<div class="mg-tools"><span class="muted">Mode</span><button type="button" class="chip" data-mode="type" aria-pressed="${mode==='type'}">Type the names</button><button type="button" class="chip" data-mode="pick" aria-pressed="${mode==='pick'}">Choose from a list</button></div>
    <div class="lbl-wrap"><div class="lbl-fig">${svg()}</div><ol class="lbl-list">${pins.map((p,i)=>`<li class="${marks[i]||''}"><label><span class="n">${i+1}</span>${mode==='pick'?`<select data-pin="${i}" aria-label="Part ${i+1}"><option value="">Choose…</option>${names.map(nm=>`<option>${esc(nm)}</option>`).join('')}</select>`:`<input data-pin="${i}" autocomplete="off" spellcheck="false" aria-label="Part ${i+1}">`}</label>${marks[i]==='bad'||marks[i]==='shown'?`<small>${esc(p[4])}</small>`:''}</li>`).join('')}</ol></div>
    <div class="row" style="margin-top:14px"><button type="button" class="btn primary" data-a="check">Check</button><button type="button" class="btn ghost" data-a="show">Show labels</button><button type="button" class="btn ghost" data-a="reset">Start again</button></div>`;
    $$('[data-pin]',F.body).forEach((inp,i)=>{ if(vals[i]!=null) inp.value=vals[i]; inp.addEventListener('focus',()=>hi(i)); inp.addEventListener('blur',()=>hi(-1)); inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); const n=$(`[data-pin="${i+1}"]`,F.body); if(n) n.focus(); else $('[data-a="check"]',F.body).click(); } }); });
    $$('[data-mode]',F.body).forEach(b=>b.onclick=()=>{ mode=b.dataset.mode; $$('[data-pin]',F.body).forEach(i=>i.value=''); render(); });
    $('[data-a="check"]',F.body).onclick=()=>{ let ok=0; $$('[data-pin]',F.body).forEach((inp,i)=>{ const p=pins[i]; const good=matches(inp.value,[p[4]].concat(p[5]||[])); marks[i]=good?'ok':'bad'; if(good){ ok++; } }); const s=ok/pins.length; if(!shown) F.done(s); render(); F.res.innerHTML=resLine(s,` ${ok} of ${pins.length} parts named.`); };
    $('[data-a="show"]',F.body).onclick=()=>{ shown=true; pins.forEach((p,i)=>{ if(marks[i]!=='ok') marks[i]='shown'; }); render(); F.res.innerHTML='<p class="muted">Correct names shown under each number. Cover them, then press “Start again”.</p>'; };
    $('[data-a="reset"]',F.body).onclick=()=>{ marks={}; shown=false; $$('[data-pin]',F.body).forEach(i=>i.value=''); F.res.innerHTML=''; render(); }; };
  const hi=i=>$$('.bd-pin',F.body).forEach(g=>g.classList.toggle('hi',+g.dataset.i===i));
  render(); }

/* ---------- list pages for the four games ---------- */
function viewList(v,k){ const K=KINDS[k]; const want=sessionStorage.getItem('tt-memomod')||'';
  v.innerHTML=`<span class="eyebrow">Memorise</span><h1>${esc(K.l)}</h1><p class="muted" style="max-width:74ch">${esc(K.d)} ${K.list.length} ${esc(K.one)}${K.list.length===1?'':'s'} across the course. Your best score is kept for each one.</p>
  <div class="filters"><label class="field" for="mmod">Module<select id="mmod"><option value="">All modules</option>${MODS.map(m=>`<option value="${m.n}">${esc(SP.modLabel(m))}</option>`).join('')}</select></label><button type="button" class="btn" id="mrand">Random one I haven’t mastered</button></div><div id="mlist"></div>`;
  const go=()=>{ const m=$('#mmod').value; sessionStorage.setItem('tt-memomod',m); const its=K.list.filter(x=>!m||(byId[x.t]&&byId[x.t].mod===+m));
    const groups={}; its.forEach(x=>{ (groups[x.t]=groups[x.t]||[]).push(x); });
    $('#mlist').innerHTML=Object.keys(groups).length?T.filter(t=>groups[t.id]).map(t=>`<h3 style="margin:22px 0 8px">${esc(t.id)} ${esc(t.title)}</h3><div class="grid fit3">${groups[t.id].map(x=>itemCard(k,x)).join('')}</div>`).join(''):'<div class="empty">Nothing here yet for this module.</div>'; };
  $('#mmod').value=want; $('#mmod').onchange=go; go();
  $('#mrand').onclick=()=>{ const m=$('#mmod').value; const its=K.list.filter(x=>(!m||(byId[x.t]&&byId[x.t].mod===+m))&&((rec(k,x.id)||{}).b||0)<1); const x=its[Math.floor(Math.random()*its.length)]; if(x) location.hash=k+'-'+x.id; else C.toast('You have mastered all of these. Brilliant.'); }; }
const itemCard=(k,x)=>{ const r=rec(k,x.id); const sub=k==='cloze'?(x.text.match(/\[\[/g)||[]).length+' gaps':k==='order'?x.steps.length+' steps':k==='sort'?x.items.length+' cards · '+x.bins.length+' groups':x.pins.length+' parts';
  return `<a class="tcard mg-item" href="#${k}-${esc(x.id)}" data-k="${k}" data-id="${esc(x.id)}"><span class="id">${esc(KINDS[k].l)} · ${esc(sub)}</span><h4>${esc(x.title)}</h4><div class="bar"><i style="width:${pct(r&&r.b)}%"></i></div><div class="meta"><span>${r?r.n+' tr'+(r.n===1?'y':'ies'):'Not tried yet'}</span>${scoreChip(r)}</div></a>`; };
function pageGame(v,k,x){ const wrap=document.createElement('div'); v.appendChild(wrap); v.insertAdjacentHTML('afterbegin',`<span class="eyebrow"><a href="#memo">Memory gym</a> / <a href="#${k}">${esc(KINDS[k].l)}</a></span>`); KINDS[k].play(wrap,x,{}); }

/* ---------- definitions drill ---------- */
const DEFC=CARDS.filter(c=>c.kind==='Definition');
function viewDefs(v){
  v.innerHTML=`<span class="eyebrow">Memorise</span><h1>Definitions</h1><p class="muted" style="max-width:74ch">OCR mark schemes give marks for key words, so definitions are worth learning word for word. Read the term, type the definition from memory, then compare it with the model answer: the key words you used light up. Your self-grade moves the card through the same boxes as the flashcards.</p>
  <div class="row" style="margin:10px 0 18px"><a class="btn primary" href="#defs-due">Due definitions (${dueCards(DEFC).length})</a><a class="btn" href="#defs-all">Random 15 from the whole course</a></div>
  <div class="stack" style="gap:22px">${MODS.map(m=>{ const ts=T.filter(t=>t.mod===m.n&&t.terms.length); if(!ts.length) return ''; return `<section><h3 style="margin:0 0 8px">${esc(SP.modLabel(m))}</h3><div class="grid fit3">${ts.map(t=>{ const cs=DEFC.filter(c=>c.topic===t.id); const sec=cs.filter(c=>((S.flash[c.id]||{}).box||0)>=3).length; return `<a class="tcard" href="#defs-${t.id}"><span class="id">${t.id} · ${cs.length} definitions</span><h4>${esc(t.title)}</h4><div class="bar"><i style="width:${cs.length?sec/cs.length*100:0}%"></i></div><div class="meta"><span>${sec} secure</span><span>${dueCards(cs).length} due</span></div></a>`; }).join('')}</div></section>`; }).join('')}</div>`; }
function viewDefsRun(v,which){ let deck, label;
  if(which==='due'){ deck=shuffle(dueCards(DEFC)).slice(0,20); label='Due definitions'; }
  else if(which==='all'){ deck=shuffle(DEFC).slice(0,15); label='Whole course'; }
  else if(byId[which]){ const cs=DEFC.filter(c=>c.topic===which); deck=shuffle(dueCards(cs)).concat(shuffle(cs.filter(c=>!dueCards([c]).length))); label=tname(which); }
  else { v.innerHTML='<div class="empty">Not found. <a href="#defs">All definitions</a></div>'; return; }
  v.innerHTML=`<span class="eyebrow"><a href="#memo">Memory gym</a> / <a href="#defs">Definitions</a> / ${esc(label)}</span><h1>Definitions drill</h1><div id="dd"></div>`;
  const el=$('#dd',v); let i=0, got=0, cover=[];
  if(!deck.length){ el.innerHTML='<div class="empty">Nothing due right now. <a href="#defs-all">Do a random 15</a> instead.</div>'; return; }
  const keyWords=s=>{ const seen=new Set(); return norm(s).split(' ').filter(w=>w.length>=4&&!STOP.has(w)&&!seen.has(stem(w))&&seen.add(stem(w))); };
  const render=()=>{ if(i>=deck.length){ const avg=cover.length?cover.reduce((a,b)=>a+b,0)/cover.length:0; el.innerHTML=`<div class="card" style="text-align:center"><span class="eyebrow">Drill complete</span><h2 style="margin:6px 0">${got} of ${deck.length} known</h2><p class="muted">Average key-word coverage ${pct(avg)}%. ${avg>=.7?'Your wording is close to the mark scheme.':'Learn the exact phrases: mark schemes reward the key words, not the gist.'}</p><div class="row" style="justify-content:center"><a class="btn primary" href="#defs">More definitions</a><a class="btn" href="#memo">Memory gym</a></div></div>`; return; }
    const c=deck[i]; const box=(S.flash[c.id]||{}).box||0;
    el.innerHTML=`<div class="card dd"><div class="row" style="justify-content:space-between"><span class="eyebrow">${i+1} of ${deck.length} · ${esc(tname(c.topic))} · box ${box}</span><span class="chip">Known ${got}</span></div><div class="bar" style="margin:6px 0 14px"><i style="width:${i/deck.length*100}%"></i></div>
     <h2 style="margin:0 0 10px">${esc(c.front)}</h2><label class="field" style="display:block" for="ddin">Your definition<textarea id="ddin" rows="3" placeholder="Type it from memory, then press Reveal (Ctrl+Enter)"></textarea></label>
     <div class="row" style="margin-top:10px"><button type="button" class="btn primary" id="ddrev">Reveal</button><button type="button" class="btn ghost" id="ddskip">Skip</button></div><div id="ddans"></div></div>`;
    const inp=$('#ddin',el); inp.focus({preventScroll:true}); inp.onkeydown=e=>{ if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){ e.preventDefault(); $('#ddrev',el).click(); } };
    $('#ddskip',el).onclick=()=>{ i++; render(); };
    $('#ddrev',el).onclick=()=>{ const mine=norm(inp.value); const kws=keyWords(c.back); const hit=kws.filter(w=>hasWord(mine,w)); const cov=kws.length?hit.length/kws.length:0; cover.push(cov);
      const marked=esc(c.back).replace(/[A-Za-z][A-Za-z'’-]{3,}/g,w=>{ const n=norm(w); if(n.length<4||STOP.has(n)) return w; return hasWord(mine,n)?`<b class="kw ok">${w}</b>`:`<span class="kw miss">${w}</span>`; });
      $('#ddrev',el).remove(); $('#ddskip',el).remove(); inp.readOnly=true;
      $('#ddans',el).innerHTML=`<div class="dd-model"><span class="eyebrow">Model answer · you used ${hit.length} of ${kws.length} key words (${pct(cov)}%)</span><p>${marked}</p><p class="muted" style="font-size:.85rem;margin:0">Green: key words you used. Underlined: key words you missed.</p></div><p style="margin:12px 0 6px"><b>Be honest: did you know it?</b></p><div class="row"><button type="button" class="btn" id="ddno">Not yet</button><button type="button" class="btn primary" id="ddyes">Knew it</button></div>`;
      const grade=ok=>{ const f=S.flash[c.id]||{box:0}; f.box=ok?Math.min(5,f.box+1):0; f.due=Date.now()+BOXDAYS[f.box]*864e5; S.flash[c.id]=f; save(); if(ok) got++; i++; render(); };
      $('#ddno',el).onclick=()=>grade(false); $('#ddyes',el).onclick=()=>grade(true); $('#ddyes',el).focus({preventScroll:true}); }; };
  render(); }

/* ---------- blurt it ---------- */
function viewBlurt(v){
  v.innerHTML=`<span class="eyebrow">Memorise</span><h1>Blurt it</h1><p class="muted" style="max-width:74ch">Blurting is one of the best ways to find what you have forgotten. Pick a topic, close your notes, and write everything you can remember before the timer runs out: words, lists, rough sentences, anything. Then the app shows which key words you remembered and which you missed. Go back to the notes for the missed ones, and blurt again in a day or two.</p>
  <div class="stack" style="gap:22px;margin-top:16px">${MODS.map(m=>{ const ts=T.filter(t=>t.mod===m.n&&blurtKeys(t).length); if(!ts.length) return ''; return `<section><h3 style="margin:0 0 8px">${esc(SP.modLabel(m))}</h3><div class="grid fit3">${ts.map(t=>{ const r=rec('blurt',t.id); return `<a class="tcard" href="#blurt-${t.id}"><span class="id">${t.id} · ${blurtKeys(t).length} key words</span><h4>${esc(t.title)}</h4><div class="bar"><i style="width:${pct(r&&r.b)}%"></i></div><div class="meta"><span>${r?'Last '+pct(r.s)+'%':'Not tried yet'}</span>${scoreChip(r)}</div></a>`; }).join('')}</div></section>`; }).join('')}</div>`; }
function viewBlurtRun(v,id){ const t=byId[id]; if(!t){ v.innerHTML='<div class="empty">Topic not found. <a href="#blurt">Blurt it</a></div>'; return; }
  v.innerHTML=`<span class="eyebrow"><a href="#memo">Memory gym</a> / <a href="#blurt">Blurt it</a> / ${esc(t.id)}</span><h1>Blurt: ${esc(t.title)}</h1><div id="bl"></div>`;
  const wrap=document.createElement('div'); $('#bl',v).appendChild(wrap); return blurtGame(wrap,t); }
function blurtGame(el,t,back){ const keys=blurtKeys(t); let tmr=null, left=0;
  const setup=()=>{ clearInterval(tmr); el.innerHTML=`<div class="card"><p style="margin:0 0 10px">Close the notes. You will see the spec checklist as a prompt, nothing else. Write everything you remember about <b>${esc(t.title)}</b>.</p><div class="row"><span class="muted">Time</span>${[[3,'3 min'],[5,'5 min'],[10,'10 min'],[0,'No timer']].map(([m,l],i)=>`<button type="button" class="btn ${i===1?'primary':''}" data-m="${m}">${l}</button>`).join('')}${back?'<button type="button" class="btn ghost" data-back>← Back</button>':''}</div></div>`;
    $$('[data-m]',el).forEach(b=>b.onclick=()=>write(+b.dataset.m)); if(back) $('[data-back]',el).onclick=back; };
  const write=mins=>{ left=mins*60; el.innerHTML=`<div class="card blurt"><div class="row" style="justify-content:space-between"><span class="eyebrow">Write everything you know</span><span class="chip" id="bltime">${mins?fmt(left):'No timer'}</span></div>
    <details class="fold" style="margin:10px 0"><summary>Prompt: the spec checklist</summary><div><ol style="margin:0;padding-left:20px;font-size:.9rem">${t.spec.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div></details>
    <textarea id="bltext" rows="12" placeholder="Start typing. Spelling does not matter much; key words do."></textarea><div class="row" style="margin-top:10px;justify-content:space-between"><span class="muted" id="blwc">0 words</span><button type="button" class="btn primary" id="bldone">I’m done: check it</button></div></div>`;
    const ta=$('#bltext',el); ta.focus(); ta.oninput=()=>{ $('#blwc',el).textContent=(ta.value.trim().split(/\s+/).filter(Boolean).length)+' words'; };
    $('#bldone',el).onclick=()=>finish(ta.value);
    if(mins){ tmr=setInterval(()=>{ left--; const b=$('#bltime',el); if(b) b.textContent=fmt(Math.max(0,left)); if(left===60&&b) b.classList.add('warn'); if(left<=0){ clearInterval(tmr); finish(ta.value); } },1000); } };
  const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const finish=txt=>{ clearInterval(tmr); const n=norm(txt); const hit=keys.filter(k=>covers(n,k)), miss=keys.filter(k=>!covers(n,k)); const s=keys.length?hit.length/keys.length:0; const r=record('blurt',t.id,s);
    const def=k=>{ const d=(t.terms||[]).find(x=>norm(x[0])===norm(k.split('|')[0])); return d?d[1]:''; };
    el.innerHTML=`<div class="card">${resLine(s,` You used ${hit.length} of ${keys.length} key words. Best so far ${pct(r.b)}%.`)}
     <h3 style="margin:16px 0 8px">Remembered</h3><div class="row">${hit.length?hit.map(k=>`<span class="chip good">${esc(k.split('|')[0])}</span>`).join(''):'<span class="muted">None yet.</span>'}</div>
     <h3 style="margin:16px 0 8px">Missed: learn these next</h3>${miss.length?`<ul class="bl-miss">${miss.map(k=>`<li><b>${esc(k.split('|')[0])}</b>${def(k)?` <span class="muted">${esc(def(k))}</span>`:''}</li>`).join('')}</ul>`:'<p class="muted">Nothing missed. Excellent.</p>'}
     <details class="fold" style="margin-top:12px"><summary>What you wrote</summary><div><p style="white-space:pre-wrap;margin:0">${esc(txt)||'<i>(nothing)</i>'}</p></div></details>
     <div class="row" style="margin-top:14px"><a class="btn primary" href="#t-${t.id}">Read the notes</a><button type="button" class="btn" id="blagain">Blurt again</button>${back?'<button type="button" class="btn ghost" data-back>← Back</button>':''}</div></div>`;
    $('#blagain',el).onclick=setup; if(back) $('[data-back]',el).onclick=back; };
  setup(); return ()=>clearInterval(tmr); }

/* ---------- mnemonics ---------- */
function viewMnem(v){ const all=T.filter(t=>t.mnem.length);
  v.innerHTML=`<span class="eyebrow">Memorise</span><h1>Mnemonics and memory hooks</h1><p class="muted" style="max-width:74ch">A mnemonic turns a list into something your brain already holds: a sentence, a word or a picture. Say each one out loud a few times, then test it: cover the explanation and rebuild the list from the hook. The best mnemonics are the ones you make up yourself, so change any of these that don’t stick.</p>
  <div class="filters"><label class="field" for="mnq">Find<input id="mnq" type="search" placeholder="e.g. heart, kidney, mitosis"></label><button type="button" class="btn" id="mncover" aria-pressed="false">Cover the explanations</button></div>
  <div id="mnl">${MODS.map(m=>{ const ts=all.filter(t=>t.mod===m.n); if(!ts.length) return ''; return `<section class="mnsec"><h2 style="margin:24px 0 10px">${esc(SP.modLabel(m))}</h2>${ts.map(t=>`<h3 style="margin:16px 0 8px"><a href="#t-${t.id}">${t.id} ${esc(t.title)}</a></h3><div class="mnemgrid">${t.mnem.map(([a,b])=>`<div class="mnem" tabindex="0"><b>${esc(a)}</b><p>${b}</p></div>`).join('')}</div>`).join('')}</section>`; }).join('')}</div>`;
  $('#mnq').oninput=e=>{ const q=norm(e.target.value); $$('.mnem',v).forEach(x=>{ x.hidden=q&&!norm(x.textContent).includes(q); }); };
  $('#mncover').onclick=e=>{ const on=e.currentTarget.getAttribute('aria-pressed')!=='true'; e.currentTarget.setAttribute('aria-pressed',on); $('#mnl').classList.toggle('mn-cover',on); }; }

/* ---------- memory gym ---------- */
function weakPick(k){ const K=KINDS[k]; if(!K.list.length) return null; const revised=new Set(Object.keys(S.revised).filter(x=>S.revised[x]));
  const pool=K.list.map(x=>({x,b:(rec(k,x.id)||{}).b||0,r:revised.has(x.t)?0:1})).filter(o=>o.b<1);
  if(!pool.length) return K.list[Math.floor(Math.random()*K.list.length)];
  pool.sort((a,b)=>(a.r-b.r)||(a.b-b.b)||(Math.random()-.5)); const top=pool.filter(o=>o.r===pool[0].r&&o.b===pool[0].b); return top[Math.floor(Math.random()*top.length)].x; }
function viewGym(v){ const due=dueCards(CARDS); const picks=KEYS.map(k=>[k,weakPick(k)]).filter(p=>p[1]);
  const bt=T.filter(t=>blurtKeys(t).length).map(t=>({t,b:(rec('blurt',t.id)||{}).b||0,r:S.revised[t.id]?0:1})).sort((a,b)=>(a.r-b.r)||(a.b-b.b)).slice(0,3);
  const tot=k=>KINDS[k].list.length, done=k=>KINDS[k].list.filter(x=>((rec(k,x.id)||{}).b||0)>=.8).length;
  v.innerHTML=`<span class="eyebrow">Memorise</span><h1>Memory gym</h1><p class="muted" style="max-width:76ch">Twenty minutes a day here beats hours of re-reading. Start with the flashcards that are due, then do today’s four games, picked from the topics you know least (topics you have ticked as revised come first).</p>
  <div class="grid g2" style="margin-top:14px"><div class="card"><span class="eyebrow">Step 1 · spaced repetition</span><h3 style="margin:4px 0 6px">${due.length} flashcard${due.length===1?'':'s'} due</h3><p class="muted" style="margin:0 0 12px;font-size:.92rem">${due.length?'Do these first: each one you know moves to a box that comes back less often.':'Nothing due. Learn some new cards, or do a definitions drill.'}</p><div class="row"><button type="button" class="btn primary" id="gdue" ${due.length?'':'disabled'}>Review ${Math.min(due.length,30)} now</button><a class="btn" href="#defs-due">Type the definitions instead</a></div></div>
  <div class="card"><span class="eyebrow">Finish · blurt a topic</span><h3 style="margin:4px 0 6px">Write it all down</h3><p class="muted" style="margin:0 0 12px;font-size:.92rem">Pick one and write everything you know in 5 minutes.</p><div class="row">${bt.map(o=>`<a class="btn btn-sm" href="#blurt-${o.t.id}">${esc(o.t.id)} ${esc(o.t.title)}</a>`).join('')}</div></div></div>
  <div id="gdeck"></div>
  <h2 style="margin:26px 0 10px">Step 2 · today’s four games</h2><div class="grid fit3">${picks.map(([k,x])=>itemCard(k,x)).join('')}</div>
  <h2 style="margin:26px 0 10px">Every memory tool</h2><div class="grid fit3">
   ${[['defs','Definitions',DEFC.length+' definitions','Type them from memory and see the key words you hit.'],...KEYS.map(k=>[k,KINDS[k].l,done(k)+' of '+tot(k)+' mastered',KINDS[k].d]),['blurt','Blurt it',T.filter(t=>rec('blurt',t.id)).length+' of '+T.length+' topics tried','Write everything you know, then see what you missed.'],['mnem','Mnemonics',T.reduce((a,t)=>a+t.mnem.length,0)+' memory hooks','Sentences and pictures for lists and sequences.'],['flash','Flashcards',CARDS.length+' cards','Every definition and recall card, with spaced repetition.']].map(([k,l,n,d])=>`<a class="tcard" href="#${k}"><span class="id">${esc(n)}</span><h4>${esc(l)}</h4><p>${esc(d)}</p></a>`).join('')}</div>
  <details class="fold" style="margin-top:22px"><summary>How to memorise biology (the evidence)</summary><div>
   <p><b>Test yourself, don’t re-read.</b> Pulling a fact out of memory (retrieval practice) strengthens it far more than reading it again. Every tool here makes you retrieve first, then check.</p>
   <p><b>Space it out.</b> Come back to a topic after a day, then a few days, then a week. The flashcard boxes do this for you.</p>
   <p><b>Mix topics.</b> Interleaving (doing a bit of several topics) feels harder but sticks better, and the exam mixes topics too.</p>
   <p><b>Words and pictures.</b> Learn diagrams with their labels (dual coding): draw the nephron or the heart from memory, then check.</p>
   <p><b>Explain why.</b> Ask “why?” and “how?” for each fact (elaboration). Mark schemes reward linked explanations, like “thin wall, so a short diffusion distance”.</p>
   <p><b>Use the exact words.</b> Examiners look for specific terms: “complementary”, “tertiary structure”, “water potential”. Learn the phrase, not just the idea.</p></div></details>`;
  let sub=null; const gd=$('#gdue',v); if(gd) gd.onclick=()=>{ if(sub) sub(); sub=flashDeck($('#gdeck',v),due.slice(0,30)); gd.disabled=true; $('#gdeck',v).scrollIntoView({behavior:'smooth',block:'start'}); };
  return ()=>{ if(sub) sub(); }; }

/* ---------- topic tab ---------- */
function topicPanel(body,t){ let sub=null; const list=()=>{ if(sub){ try{sub();}catch(e){} sub=null; } const its=itemsFor(t.id); const r=rec('blurt',t.id);
    body.innerHTML=`<p class="muted" style="max-width:74ch">Close the notes before you start. Each game saves your best score, which counts towards your progress on this topic.</p>
    <div class="grid fit3"><button type="button" class="tcard mg-item" data-blurt="1"><span class="id">Blurt it · ${blurtKeys(t).length} key words</span><h4>Write everything you know</h4><div class="bar"><i style="width:${pct(r&&r.b)}%"></i></div><div class="meta"><span>${r?'Last '+pct(r.s)+'%':'Not tried yet'}</span>${scoreChip(r)}</div></button>
     <a class="tcard mg-item" href="#defs-${t.id}"><span class="id">Definitions · ${t.terms.length}</span><h4>Type the key definitions</h4><p>See which mark-scheme words you used.</p></a>
     ${its.map(({k,x})=>itemCard(k,x)).join('')}</div>
    ${t.mnem.length?`<h3 style="margin:22px 0 8px">Memory hooks</h3><div class="mnemgrid">${t.mnem.map(([a,b])=>`<div class="mnem"><b>${esc(a)}</b><p>${b}</p></div>`).join('')}</div>`:''}`;
    $('[data-blurt]',body).onclick=()=>{ body.innerHTML=''; const w=document.createElement('div'); body.appendChild(w); sub=blurtGame(w,t,list); };
    $$('a.mg-item[data-k]',body).forEach(a=>a.onclick=e=>{ if(e.ctrlKey||e.metaKey||e.shiftKey) return; e.preventDefault(); const k=a.dataset.k, x=KINDS[k].list.find(z=>z.id===a.dataset.id); body.innerHTML=''; const w=document.createElement('div'); body.appendChild(w); KINDS[k].play(w,x,{back:list}); body.scrollIntoView({block:'start'}); }); };
  list(); return ()=>{ if(sub) sub(); }; }

/* ---------- router, counts and search ---------- */
function route(v,pre,rest){
  if(pre==='memo') return viewGym(v);
  if(pre==='defs') return rest?viewDefsRun(v,rest):viewDefs(v);
  if(pre==='mnem') return viewMnem(v);
  if(pre==='blurt') return rest?viewBlurtRun(v,rest):viewBlurt(v);
  const K=KINDS[pre]; if(!K) return null;
  if(rest){ const x=K.list.find(z=>z.id===rest); if(!x){ v.innerHTML=`<div class="empty">Not found. <a href="#${pre}">${esc(K.l)}</a></div>`; return null; } pageGame(v,pre,x); return null; }
  viewList(v,pre); return null; }
const counts=()=>({cloze:M.cloze.length,order:M.order.length,sort:M.sort.length,label:LABELS.length,defs:DEFC.length,mnem:T.reduce((a,t)=>a+t.mnem.length,0)});
const index=()=>[].concat(
  M.cloze.map(x=>({k:'Fill the gaps',t:x.title,s:x.text.replace(/\[\[(.+?)\]\]/g,(m,a)=>a.split('|')[0])+(x.t?' ('+x.t+')':''),h:'#cloze-'+x.id})),
  M.order.map(x=>({k:'Put it in order',t:x.title,s:x.steps.join(' → '),h:'#order-'+x.id})),
  M.sort.map(x=>({k:'Sort it',t:x.title,s:x.bins.join(' / ')+': '+x.items.map(i=>i[0]).join(', '),h:'#sort-'+x.id})),
  LABELS.map(x=>({k:'Diagram',t:x.title,s:x.pins.map(p=>p[4]).join(', '),h:'#label-'+x.id})),
  T.flatMap(t=>t.mnem.map(([a,b])=>({k:'Mnemonic',t:a,s:String(b).replace(/<[^>]+>/g,' ')+' ('+t.id+')',h:'#t-'+t.id}))));
return {route,topicScore,counts,topicItems:id=>itemsFor(id),topicPanel,index};
};
})();
