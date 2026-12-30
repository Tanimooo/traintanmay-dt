// cuts the finished module videos into one short video per spec page for the site's guided lessons:
// ../learn/<page>.mp4 + .vtt captions + .jpg poster, and ../data/learn.js (lengths, chapters, question pause points)
// node scripts/lessons.mjs [--data]      --data rewrites learn.js, captions and posters without re-encoding
import fs from 'fs';import path from 'path';import {execFileSync,spawn} from 'child_process';
const H=path.resolve(import.meta.dirname,'..'),W=path.resolve(H,'..'),L=`${W}/learn`,dataOnly=process.argv.includes('--data');
// spec page: [module, first scene, last scene]
const MAP={'intro':['m00',0,99],
 '1.1':['m01',1,6],'1.2':['m01',7,13],'1.3':['m01',14,20],'1.4':['m01',21,24],'1.5':['m01',25,29],'1.6':['m01',30,35],'1.7':['m01',36,46],
 '2.1':['m02',1,20],
 '3.1a':['m03a',1,7],'3.1b':['m03a',8,13],'3.1c':['m03a',14,22],'3.1d':['m03a',23,27],'3.1e':['m03a',28,35],'3.1f':['m03a',36,41],
 '3.2':['m03b',1,11],'3.3':['m03b',12,22],'3.4a':['m03b',23,27],'3.4b':['m03b',28,31],'3.4c':['m03b',32,34],'3.4d':['m03b',35,38],'3.5a':['m03b',39,44],'3.5b':['m03b',45,47],
 '4.1':['m04',1,20],'5.1':['m05',1,4],'5.2':['m05',5,13],'5.3':['m05',14,17],'5.4':['m05',18,32],'6.1':['m06',1,21],'7.1':['m07',1,18],
 '8.1':['m08',1,7],'8.2':['m08',8,15],'8.3a':['m08',16,22],'8.3b':['m08',23,28],'8.3c':['m08',29,35],
 '9.1':['m09',1,13],'9.2':['m09',14,20],'10.1':['m10',1,6],'10.2':['m10',7,19],
 '11.1':['m11',1,9],'11.2':['m11',10,17],'11.3':['m11',18,23],'11.4':['m11',24,29],
 '12.1':['m12',1,10],'12.2':['m12',11,23],'12.3':['m12',24,30],'X.1':['m13',1,15],'X.2':['m13',16,29]};
fs.mkdirSync(L,{recursive:true});
const r1=x=>Math.round(x*10)/10,sec=s=>{const[h,m,r]=s.replace(',','.').split(':');return h*3600+m*60+ +r},vt=x=>new Date(Math.max(0,Math.round(x*1000))).toISOString().slice(11,23);
const out={},jobs=[];
for(const[id,[m,i,j]]of Object.entries(MAP)){
 const T=JSON.parse(fs.readFileSync(`${H}/runs/final/${m}/timeline.json`)),S=T.scenes.slice(i,j+1),a=S[0].start,last=S.at(-1),b=last.end-(j+1<T.scenes.length?.05:0);let q=0;
 out[id]={d:Math.round(b-a),
  ch:S.filter(s=>s.type!='section'&&s.type!='title').map(s=>[r1(s.start-a),s.type=='question'?`Question ${++q}`:s.type=='recap'?'Recap':s.title,...(s.type=='question'?[1]:[])]),
  stop:S.filter(s=>s.think).map(s=>[r1(s.think.start-a+.4),r1(s.think.start+s.think.dur-a-.2)])};
 const cues=fs.readFileSync(`${H}/out/${m}.srt`,'utf8').trim().split(/\n\n+/).map(c=>{const[,k,...x]=c.split('\n'),[p,e]=k.split(' --> ').map(sec);return[p,e,x.join('\n')]}).filter(([p,e])=>e>a+.05&&p<b-.05);
 fs.writeFileSync(`${L}/${id}.vtt`,'WEBVTT\n\n'+cues.map(([p,e,x])=>`${vt(Math.max(p,a)-a)} --> ${vt(Math.min(e,b)-a)}\n${x}\n`).join('\n'));
 const pic=S.find(s=>s.type=='diagram')||S.at(-1);
 execFileSync('ffmpeg',['-y','-v','error','-ss',String(pic.end-.6),'-i',`${H}/out/${m}.mp4`,'-frames:v','1','-vf','scale=960:-2:flags=lanczos','-q:v','4',`${L}/${id}.jpg`]);
 jobs.push(['-y','-v','error','-ss',String(a),'-t',String(b-a),'-i',`${H}/out/${m}.mp4`,'-threads','1','-c:v','libx264','-preset','slow','-tune','animation','-crf','27','-g','150','-pix_fmt','yuv420p','-c:a','aac','-b:a','72k','-ac','1','-movflags','+faststart',`${L}/${id}.mp4`]);
}
fs.writeFileSync(`${W}/data/learn.js`,`/* Lesson videos for Guided learning, made by video-generator/scripts/lessons.mjs. d = seconds, ch = chapters, stop = where to pause for a question */\nwindow.LEARN={\n${Object.entries(out).map(([k,v])=>`${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n')}\n};\n`);
if(!dataOnly){let n=0;const one=async()=>{while(jobs.length){const j=jobs.shift();await new Promise((ok,no)=>spawn('ffmpeg',j,{stdio:'inherit'}).on('exit',c=>c?no(Error(j.at(-1))):ok()));console.log(++n,path.basename(j.at(-1)))}};await Promise.all([1,2,3,4].map(one))}
