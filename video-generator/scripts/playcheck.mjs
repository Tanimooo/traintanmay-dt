// node scripts/playcheck.mjs mXX [--final] : plays the timeline frame by frame, like the renderer, and compares it with jumping straight to each moment.
// Any difference means the layout gate saw something the MP4 will not show. Also lists beat references with two delays.
import {createRequire} from 'module';import path from 'path';
const H=path.resolve(import.meta.dirname,'..'),{chromium}=createRequire(import.meta.url)('playwright'),id=process.argv[2],dir=`${H}/runs/${process.argv.includes('--final')?'final/':''}${id}`;
const b=await chromium.launch(),out=[];
const open=async()=>{const p=await b.newPage({viewport:{width:1920,height:1080}});await p.goto(`file://${dir}/index.html`);await p.waitForTimeout(400);return p};
const [A,B]=[await open(),await open()];
const snap=()=>[...document.querySelectorAll('.scene [data-b],.scene [data-move],.scene [data-rot],.scene [data-scale],.scene [data-out],.scene [data-fill],.scene [data-morph],.scene [data-hi]')].map(e=>{const c=getComputedStyle(e);return[e.closest('.scene').id,e.getAttribute('transform')||'',c.transform,(+c.opacity).toFixed(2),c.fill,e.getAttribute('d')||'']});
const TL=await A.evaluate(()=>window.__TL),refs=await A.evaluate(()=>[...document.querySelectorAll('.scene *')].flatMap(e=>['b','out','move','rot','scale','fill','morph','hi'].filter(k=>e.dataset[k]&&e.dataset[k].split(';').some(p=>p.split(':')[0].split('+').length>2)).map(k=>`${e.closest('.scene').id} ${k}=${e.dataset[k].slice(0,60)}`)));
const norm=s=>s.replace(/-?\d+\.\d+(e-?\d+)?/g,x=>(+x).toFixed(1));
let last=0;for(const s of TL.scenes)for(const t of [...s.beats.slice(1).map(x=>x-.05),s.end-.4]){
 await A.evaluate(([a,z])=>{const T=window.__timelines.main;for(let i=Math.ceil(a*30);i<=z*30;i++)T.seek(i/30,false);T.seek(z,false)},[last,t]);last=t;await B.evaluate(t=>{window.__timelines.main.seek(0,false);window.__timelines.main.seek(t,false)},t);
 const[x,y]=[await A.evaluate(snap),await B.evaluate(snap)];x.forEach((r,i)=>{if(r[0]==s.id&&norm(r.join('|'))!=norm(y[i].join('|')))out.push(`${s.id} (${s.title}) at ${t.toFixed(1)}s: played ${norm(r.slice(1,5).join(' '))} | jumped ${norm(y[i].slice(1,5).join(' '))}`)})}
await b.close();console.log(`${id}: ${refs.length} double-delay refs, ${out.length} play/jump differences`);[...new Set(refs)].forEach(r=>console.log('  ref '+r));if(process.argv.includes('-v'))out.slice(0,12).forEach(r=>console.log('  '+r.slice(0,260)));process.exit(out.length?1:0);
