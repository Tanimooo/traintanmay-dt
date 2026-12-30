// node scripts/build.mjs m01 [--mute]   ->  runs/m01/{index.html,narration.wav,captions.srt,timeline.json}
import fs from 'fs';import path from 'path';import {createHash} from 'crypto';import {execFileSync} from 'child_process';import {pathToFileURL} from 'url';
import {render,beatsOf} from '../lib/scenes.mjs';import {esc} from '../lib/draw.mjs';
const H=path.resolve(import.meta.dirname,'..'),id=process.argv[2],mute=process.argv.includes('--mute');
const m=(await import(pathToFileURL(`${H}/modules/${id}.mjs`))).default,dir=mute?`${H}/runs/${id}`:`${H}/runs/final/${id}`;
fs.mkdirSync(dir,{recursive:true});fs.mkdirSync(`${H}/runs/tts`,{recursive:true});
// narrator and question reader. Scenes are spoken as whole paragraphs (up to ~400 characters) and cut between beats
const VO={n:{voice:{bf_emma:.5,af_heart:.5},speed:1},q:{voice:'bm_george',speed:1}};
const scenes=[{type:'title',badge:m.badge||`Topic ${m.num}`,title:m.title,chips:m.chips,say:m.intro},...m.scenes];
// narration/<id>.json: {"<scene index>":["beat 1","beat 2",...]} replaces the module's own lines
const NF=`${H}/narration/${id}.json`,N=fs.existsSync(NF)?JSON.parse(fs.readFileSync(NF)):{};
const beats=(s,i)=>{const b=beatsOf(s),o=N[i];if(!o)return b;if(o.length!=b.length)throw Error(`narration ${id} scene ${i}: ${o.length} lines, needs ${b.length}`);return b.map((x,j)=>({...x,say:o[j]}))};
const errs=[];const LEX=[[/\bBS ?8888\b/g,'B S eighty-eight eighty-eight'],[/\bISO ?9000\b/g,'I S O nine thousand'],[/\be\.g\./g,'for example'],[/\bi\.e\./g,'that is'],[/&/g,'and'],[/\bBauhaus\b/g,'Bauhouse'],[/\bEttore\b/g,'Ettoray'],[/\bC O S H H\b/g,'COSHH'],[/\bCAD\b/g,'cad'],[/\bCAM\b/g,'cam'],[/\bM I G\b/g,'mig'],[/\bT I G\b/g,'tig'],[/\b(?:[A-Z] ){1,5}[A-Z](?:s)?\b/g,x=>x.replace(/\bA\b/g,'eh')]];
const cap=t=>t.replace(/\*\*/g,'').replace(/\b(?:[A-Z] ){1,5}[A-Z](?:s)?\b/g,x=>x.replace(/ /g,''));
const say=t=>{let s=t.replace(/\*\*/g,'');for(const[a,b]of LEX)s=s.replace(a,b);return s};
scenes.forEach((s,i)=>beats(s,i).forEach(b=>{if(!b.say)errs.push(`scene ${i}: empty narration`);const u=say(b.say||'').match(/\d ?(mm|cm|kg|m²|m|g|°C|°|%|N|MPa)\b|[→×÷²³=<>]|°|%|£|—/);if(u)errs.push(`scene ${i} (${s.title}): spell out "${u[0]}" in narration: ${b.say.slice(0,70)}`)}));
if(errs.length){console.error('NARRATION ERRORS\n'+errs.join('\n'));process.exit(1)}
const jobs=[];
const groups=[];
scenes.forEach((s,i)=>{s._b=beats(s,i).map(b=>({...b,text:say(b.say)}));let g=[],n=0;
 const flush=()=>{if(!g.length)return;const v=VO[g[0].voice||'n'],h=createHash('sha1').update(JSON.stringify([v,g.map(b=>b.text)])).digest('hex').slice(0,16);g.forEach((b,j)=>b.out=`${H}/runs/tts/${h}-${j}.wav`);g.at(-1).pause=.28;groups.push({...v,beats:g.map(b=>({text:b.text,out:b.out}))});jobs.push(...g);g=[];n=0};
 s._b.forEach(b=>{if(g.length&&(n+b.text.length>400||(b.voice||'n')!=(g[0].voice||'n')))flush();g.push(b);n+=b.text.length});flush()});
if(!mute){fs.writeFileSync(`${dir}/flow.json`,JSON.stringify({groups}));execFileSync(`${H}/.venv/bin/python`,[`${H}/scripts/tts.py`,'flow',`${dir}/flow.json`],{stdio:'inherit'})}
const dur=b=>{if(fs.existsSync(b.out)){const z=fs.statSync(b.out).size-44;return z/48000}if(!mute)throw Error('missing audio');return b.text.split(/\s+/).length/3.1};
let t=0;const TL=[],clips=[],ticks=[],chimes=[],whoosh=[],srt=[];
scenes.forEach((s,i)=>{const o={id:`s${i}`,type:s.type,title:s.title||s.q,start:t,beats:[]};if(i)whoosh.push(t-.1);t+=.45;
 s._b.forEach((b,j)=>{if(s.type=='question'&&j==1){const d=s.think||Math.min(12,Math.max(5,Math.round(3+s.marks*1.2)));o.think={start:t+.3,dur:d};for(let k=0;k<d;k++)ticks.push(t+.3+k);t+=.3+d+.45;chimes.push(t-.3)}
  o.beats.push(+t.toFixed(3));const d=dur(b);clips.push({file:b.out,t});
  const ct=cap(b.say),q=ct.match(/[^.!?]+[.!?]*\s*/g)||[ct],L=q.reduce((a,x)=>a+x.length,0);let c=t;for(const x of q){const e=c+d*x.length/L;if(x.trim())srt.push([c,e,x.trim()]);c=e}
  t+=d+(b.hold||0)+(b.pause||0)});
 t+=s.hold||(s.type=='question'?1.1:.5);o.end=+t.toFixed(3);o.start=+o.start.toFixed(3);s._think=o.think?.dur;TL.push(o)});
const total=Math.ceil((t+.4)*30)/30;TL.at(-1).end=total;
const ts=x=>new Date(x*1000).toISOString().slice(11,23).replace('.',',');
fs.writeFileSync(`${dir}/captions.srt`,srt.map(([a,b,x],i)=>`${i+1}\n${ts(a)} --> ${ts(b)}\n${x}\n`).join('\n'));
fs.writeFileSync(`${dir}/timeline.json`,JSON.stringify({id,num:m.num,title:m.title,total,scenes:TL}));
if(!mute){fs.writeFileSync(`${dir}/plan.json`,JSON.stringify({total,clips,ticks,chimes,whoosh,out:`${dir}/narration.wav`}));execFileSync(`${H}/.venv/bin/python`,[`${H}/scripts/tts.py`,'mix',`${dir}/plan.json`],{stdio:'inherit'})}
fs.copyFileSync(`${H}/node_modules/gsap/dist/gsap.min.js`,`${dir}/gsap.min.js`);
const html=`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(m.title)}</title><script src="gsap.min.js"></script><style>${fs.readFileSync(`${H}/template/style.css`)}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1920" data-height="1080"><div class="grid"></div>
${scenes.map((s,i)=>`<div class="scene clip" id="s${i}" data-start="${TL[i].start}" data-duration="${+(TL[i].end-TL[i].start).toFixed(3)}" data-track-index="1"><div class="inner">${render(s,m)}</div></div>`).join('\n')}
<div class="bar"><span><b>${esc(m.badge||'Topic '+m.num)}</b>&nbsp;&nbsp;${esc(m.title)}</span><span>Edexcel A level Product Design 9DT0</span></div><div class="prog"></div>
${mute?'':`<audio id="vo" src="narration.wav" data-start="0" data-duration="${total}" data-track-index="5" data-volume="1"></audio>`}</div>
<script>window.__TL=${JSON.stringify({total,scenes:TL})};</script><script>${fs.readFileSync(`${H}/template/runtime.js`)}</script></body></html>`;
fs.writeFileSync(`${dir}/index.html`,html);fs.writeFileSync(`${dir}/meta.json`,JSON.stringify({id,name:m.title}));
const w=jobs.reduce((a,j)=>a+j.text.split(/\s+/).length,0);
console.log(`${id}: ${scenes.length} scenes, ${scenes.filter(s=>s.type=='question').length} questions, ${w} words, ${(total/60).toFixed(1)} min${mute?' (estimated, muted)':''}`);
