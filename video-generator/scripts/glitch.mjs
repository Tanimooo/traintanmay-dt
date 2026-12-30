// node scripts/glitch.mjs mXX [--final] [--mp4] : plays the timeline like the renderer and stops at the end of every beat.
// Saves a frame per beat and contact sheets, lists label pointers that land on nothing, and with --mp4 compares each frame with the finished video.
import {createRequire} from 'module';import fs from 'fs';import path from 'path';import {spawnSync} from 'child_process';
const H=path.resolve(import.meta.dirname,'..'),{chromium}=createRequire(import.meta.url)('playwright'),id=process.argv[2],F=process.argv.includes('--final'),M=process.argv.includes('--mp4'),dir=`${H}/runs/${F?'final/':''}${id}`,out=`${dir}/played`;
fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});await p.goto(`file://${dir}/index.html`);await p.waitForTimeout(400);
// builds that asked for weight 650 get a slightly different question font from the renderer, so their question wording is left out of the comparison
const OLD=/font-weight:650/.test(fs.readFileSync(`${dir}/index.html`,'utf8'));
const TL=await p.evaluate(()=>window.__TL),bad=[],shots=[];let last=0;
const pointers=sid=>{const r=[];document.querySelectorAll(`#${sid} [data-leader]`).forEach(g=>{let o=1;for(let e=g;e&&e.id!=sid;e=e.parentElement)o*=+getComputedStyle(e).opacity;if(o<.9)return;
 const c=g.querySelector('circle'),q=c?c.getBoundingClientRect():null;if(!q||!q.width)return;const x=q.x+q.width/2,y=q.y+q.height/2,svg=g.ownerSVGElement;
 const near=[[0,0],[8,0],[-8,0],[0,8],[0,-8],[6,6],[-6,6],[6,-6],[-6,-6]].some(([dx,dy])=>[...svg.querySelectorAll('path,rect,circle,ellipse,polygon,line,polyline,text')].some(e=>{if(e.closest('[data-leader]')||e.closest('defs'))return false;let k=1;for(let z=e;z&&z.id!=sid;z=z.parentElement)k*=+getComputedStyle(z).opacity;if(k<.3)return false;
  const s=getComputedStyle(e),m=e.getScreenCTM();if(!m)return false;const bb=e.getBoundingClientRect();if(x+dx<bb.x-6||x+dx>bb.right+6||y+dy<bb.y-6||y+dy>bb.bottom+6)return false;if(e.tagName=='text')return true;const pt=new DOMPoint(x+dx,y+dy).matrixTransform(m.inverse());return(s.fill!='none'&&e.isPointInFill(pt))||(s.stroke!='none'&&e.isPointInStroke(pt))}));
 if(!near)r.push(g.dataset.leader)});return r};
for(const s of TL.scenes){const ends=[...s.beats.slice(1).map(x=>x-.08),s.end-.4];
 for(let j=0;j<ends.length;j++){const t=Math.round(ends[j]*30)/30;await p.evaluate(([a,z])=>{const T=window.__timelines.main;for(let i=Math.round(a*30)+1;i<=Math.round(z*30);i++)T.seek(i/30,false);document.querySelectorAll('.scene').forEach(s=>{const a=+s.dataset.start,d=+s.dataset.duration;s.style.visibility=z>=a&&z<a+d?'visible':'hidden'})},[last,t]);last=t;
  for(const l of await p.evaluate(pointers,s.id))bad.push(`${s.id} (${s.title.slice(0,40)}) beat ${j+1}: pointer "${l}" lands on nothing`);
  if(s.type=='question'&&j&&j<ends.length-1)continue;const f=`${out}/${s.id}_b${j+1}.png`;await p.screenshot({path:f});shots.push([f,t,`${s.id} beat ${j+1}`,s.type=='question'&&OLD?await p.evaluate(i=>{const r=document.querySelector(`#${i} .qtop p`).getBoundingClientRect();return[r.y,r.height]},s.id):null])}}
await b.close();
if(M){for(const[f,t,n,q]of shots){const k=q?`,drawbox=x=0:y=${Math.floor(q[0]/4)-2}:w=480:h=${Math.ceil(q[1]/4)+4}:color=black:t=fill`:'',r=spawnSync('ffmpeg',['-hide_banner','-ss',String(Math.max(0,t-.001)),'-i',`${H}/out/${id}.mp4`,'-i',f,'-filter_complex',`[0:v]trim=end_frame=1,scale=480:270,format=gray${k}[a];[1:v]scale=480:270,format=gray${k}[b];[a][b]blend=all_mode=difference,boxblur=2,signalstats,metadata=print:key=lavfi.signalstats.YMAX`,'-frames:v','1','-f','null','-']).stderr.toString(),y=+(r.match(/YMAX=(\d+)/)||[])[1];if(!(y<28))bad.push(`${n} at ${t.toFixed(1)}s: finished video differs from the design (${y})`)}}
const N=shots.filter(x=>!/s\d+ beat/.test('')||1);for(let k=0;k*8<N.length;k++){const g=N.slice(k*8,k*8+8),a=g.flatMap(x=>['-i',x[0]]),fl=g.map((x,i)=>`[${i}]scale=960:540,drawtext=text='${x[2]}':x=w-tw-10:y=h-34:fontsize=24:fontcolor=yellow[v${i}]`).join(';')+';'+g.map((_,i)=>`[v${i}]`).join('')+(g.length>1?`xstack=inputs=${g.length}:fill=black:layout=${g.map((_,i)=>`${i%2?'960':'0'}_${(i>>1)*544}`).join('|')}`:'null');
 spawnSync('ffmpeg',['-y','-v','error',...a,'-filter_complex',fl,'-frames:v','1',`${out}/sheet${String(k+1).padStart(2,'0')}.png`],{stdio:'inherit'})}
console.log(`${id}: ${shots.length} frames, ${bad.length} glitches`);bad.forEach(x=>console.log('  '+x));process.exit(bad.length?1:0);
