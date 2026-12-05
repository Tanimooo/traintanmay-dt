/* TrainTanmay Biology – core data (OCR A Level Biology A H420 / AS H020) */
(function(){
'use strict';
const PMT='https://pmt.physicsandmathstutor.com/download/Biology/A-level/';
const u = p => encodeURI(PMT+p);
window.SPEC = {
  u,
  board:'OCR', code:'H420', asCode:'H020',
  modules:[
    {n:1,code:'1',title:'Development of practical skills in biology',short:'Practical skills',papers:'All papers · practical endorsement',as:true},
    {n:2,code:'2',title:'Foundations in biology',short:'Foundations',papers:'Paper 1 · Paper 2 · Paper 3',as:true},
    {n:3,code:'3',title:'Exchange and transport',short:'Exchange & transport',papers:'Paper 1 · Paper 3',as:true},
    {n:4,code:'4',title:'Biodiversity, evolution and disease',short:'Biodiversity & disease',papers:'Paper 2 · Paper 3',as:true},
    {n:5,code:'5',title:'Communication, homeostasis and energy',short:'Communication & energy',papers:'Paper 1 · Paper 3',as:false},
    {n:6,code:'6',title:'Genetics, evolution and ecosystems',short:'Genetics & ecosystems',papers:'Paper 2 · Paper 3',as:false}
  ],
  topics:[],
  /* PMT's per-module revision notes (definitions, summary notes, mind maps) */
  pmtNotes:[
    {label:'Module 2 definitions',url:u('Notes/OCR-A/2-Foundations-in-Biology/Definitions.pdf')},
    {label:'Module 3 definitions',url:u('Notes/OCR-A/3-Exchange-and-Transport/Definitions.pdf')},
    {label:'Module 4 definitions',url:u('Notes/OCR-A/4-Biodiversity-Evolution-and-Disease/Definitions.pdf')},
    {label:'Module 5 definitions',url:u('Notes/OCR-A/5-Communication-Homeostasis-and-Energy/Definitions.pdf')},
    {label:'Module 6 definitions',url:u('Notes/OCR-A/6-Genetics-Evolution-and-Ecosystems/Definitions.pdf')}
  ]
};
const S=window.SPEC;
S.modLabel = m => 'Module '+m.code+': '+m.title;
S.addTopic = t => { const T=Object.assign({eqs:[],terms:[],qa:[],mcq:[],exam:[],packs:[],labs:[],pags:[],mnem:[],keys:[]},t); if(typeof T.notes==='string') T.notes=S.md(T.notes); S.topics.push(T); };
S.addCards = D => Object.keys(D).forEach(id=>{ const t=S.topics.find(x=>x.id===id); if(!t) return; const d=D[id];
  if(d.t) t.terms=(t.terms||[]).concat(d.t); if(d.q) t.qa=(t.qa||[]).concat(d.q); if(d.m) t.mcq=(t.mcq||[]).concat(d.m); });

/* memory games, filled in by each module file:
   cloze {id,t,title,text with [[answer|alternative]] gaps} · order {id,t,title,steps in the right order} · sort {id,t,title,bins,items:[[text,bin index]]} */
S.memo = {cloze:[],order:[],sort:[]};
S.addMemo = o => Object.keys(S.memo).forEach(k=>{ if(o[k]) S.memo[k]=S.memo[k].concat(o[k]); });

/* A small Markdown dialect for the notes, so they read cleanly in the source:
   ## / ### headings · blank-line paragraphs · "- " bullets · "1. " numbered steps · **bold** · *italic*
   "> " a worked example (first line is its title) · "! " an exam tip · "? Q :: A" a Check-yourself fold
   "| a | b |" tables (first row is the header) · "@@ name" inserts a diagram from window.BIODIAG
   Inline HTML (sub, sup, br, span) passes straight through. */
S.md = src => {
  const inl = s => s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g,'$1<em>$2</em>');
  const L = src.replace(/\r/g,'').split('\n'); let out=[], i=0;
  const flushPara = buf => { if(buf.length) out.push('<p>'+inl(buf.join(' '))+'</p>'); };
  let para=[];
  while(i<L.length){ const l=L[i]; const t=l.trim();
    if(!t){ flushPara(para); para=[]; i++; continue; }
    let m;
    if((m=t.match(/^(#{2,3})\s+(.*)$/))){ flushPara(para); para=[]; const n=m[1].length; out.push(`<h${n}>${inl(m[2])}</h${n}>`); i++; continue; }
    if(t.startsWith('@@')){ flushPara(para); para=[]; out.push(`<div class="bdiag" data-d="${t.slice(2).trim()}"></div>`); i++; continue; }
    /* lists: "- " bullets or "1. " steps; an indented "- " line inside either becomes a nested bullet; other indented lines continue the item */
    const isB=x=>/^- /.test(x), isN=x=>/^\d+\.\s/.test(x);
    if(isB(t)||isN(t)){ flushPara(para); para=[]; const num=isN(t); const it=[];
      while(i<L.length){ const raw=L[i], tt=raw.trim(); const ind=/^\s{2,}/.test(raw);
        if(!tt) break;
        if(!ind&&(num?isN(tt):isB(tt))){ it.push({x:tt.replace(num?/^\d+\.\s/:/^- /,''),sub:[]}); i++; continue; }
        if(ind&&isB(tt)&&it.length){ it[it.length-1].sub.push(tt.slice(2)); i++; continue; }
        if(ind&&it.length){ const cur=it[it.length-1]; if(cur.sub.length) cur.sub[cur.sub.length-1]+=' '+tt; else cur.x+=' '+tt; i++; continue; }
        break; }
      const tag=num?'ol':'ul'; out.push('<'+tag+'>'+it.map(o=>'<li>'+inl(o.x)+(o.sub.length?'<ul>'+o.sub.map(z=>'<li>'+inl(z)+'</li>').join('')+'</ul>':'')+'</li>').join('')+'</'+tag+'>'); continue; }
    if(t.startsWith('|')){ flushPara(para); para=[]; const rows=[]; while(i<L.length&&L[i].trim().startsWith('|')){ const r=L[i].trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim()); if(!r.every(c=>/^:?-+:?$/.test(c))) rows.push(r); i++; }
      out.push('<div class="tbl"><table>'+rows.map((r,k)=>'<tr>'+r.map(c=>k?`<td>${inl(c)}</td>`:`<th>${inl(c)}</th>`).join('')+'</tr>').join('')+'</table></div>'); continue; }
    if(t.startsWith('> ')){ flushPara(para); para=[]; const it=[]; while(i<L.length&&L[i].trim().startsWith('>')){ it.push(L[i].trim().replace(/^>\s?/,'')); i++; }
      const [head,...rest]=it; out.push(`<div class="wex"><p><strong>${inl(head)}</strong></p>${rest.filter(Boolean).map(x=>'<p>'+inl(x)+'</p>').join('')}</div>`); continue; }
    if(t.startsWith('! ')){ flushPara(para); para=[]; const it=[]; while(i<L.length&&L[i].trim().startsWith('! ')){ it.push(L[i].trim().slice(2)); i++; }
      out.push(`<blockquote class="tip"><p><b>Exam tip:</b> ${inl(it.join(' '))}</p></blockquote>`); continue; }
    if(t.startsWith('? ')){ flushPara(para); para=[]; const it=[]; while(i<L.length&&L[i].trim().startsWith('? ')){ it.push(L[i].trim().slice(2)); i++; }
      out.push('<h3>Check yourself</h3>'+it.map(x=>{ const [q,a]=x.split('::'); return `<details class="fold chk"><summary>${inl(q.trim())}</summary><div><p>${inl((a||'').trim())}</p></div></details>`; }).join('')); continue; }
    para.push(t); i++; }
  flushPara(para); return out.join('\n'); };

/* PMT topic question packs, per topic (filled in by data/bank.js) */
S.packsFor = id => (window.BANK&&BANK.packs||[]).map((p,i)=>Object.assign({i},p)).filter(p=>p.topic.includes(id));
})();
