// joins the module MP4s into out/full-course.mp4 with chapters, merged captions and a YouTube chapter list
import fs from 'fs';import path from 'path';import {execFileSync} from 'child_process';
const H=path.resolve(import.meta.dirname,'..'),O=`${H}/out`,ids=process.argv.slice(2).length?process.argv.slice(2):['m00','m01','m02','m03a','m03b','m04','m05','m06','m07','m08','m09','m10','m11','m12','m13'];
const dur=f=>+execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]).toString();
const ts=(x,c=',')=>new Date(Math.round(x*1000)).toISOString().slice(11,23).replace('.',c),sec=s=>{const[h,m,r]=s.replace(',','.').split(':');return h*3600+m*60+ +r};
let t=0,meta=';FFMETADATA1\ntitle=Edexcel A level Product Design (9DT0): full course\n',yt=[],srt=[],n=1;
for(const id of ids){const T=JSON.parse(fs.readFileSync(`${H}/runs/final/${id}/timeline.json`)),d=dur(`${O}/${id}.mp4`),name=id=='m00'?'Introduction':id=='m13'?T.title:`Topic ${T.num}${id.endsWith('a')?' part 1':id.endsWith('b')?' part 2':''}: ${T.title}`;
 meta+=`[CHAPTER]\nTIMEBASE=1/1000\nSTART=${Math.round(t*1000)}\nEND=${Math.round((t+d)*1000)}\ntitle=${name}\n`;yt.push(`${ts(t).slice(0,8)} ${name}`);
 for(const s of T.scenes)if(s.type=='section')yt.push(`${ts(t+s.start).slice(0,8)}   ${s.title}`);
 for(const b of fs.readFileSync(`${O}/${id}.srt`,'utf8').trim().split(/\n\n+/)){const[,k,...x]=b.split('\n'),[a,z]=k.split(' --> ');srt.push(`${n++}\n${ts(sec(a)+t)} --> ${ts(sec(z)+t)}\n${x.join('\n')}\n`)}t+=d}
fs.writeFileSync(`${O}/list.txt`,ids.map(i=>`file '${O}/${i}.mp4'`).join('\n'));fs.writeFileSync(`${O}/meta.txt`,meta);fs.writeFileSync(`${O}/full-course.srt`,srt.join('\n'));fs.writeFileSync(`${O}/full-course-chapters.txt`,yt.join('\n'));
execFileSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',`${O}/list.txt`,'-i',`${O}/meta.txt`,'-map_metadata','1','-map','0','-c','copy','-movflags','+faststart',`${O}/full-course.mp4`],{stdio:'inherit'});
const D=dur(`${O}/full-course.mp4`);console.log(`full-course: ${(D/60).toFixed(1)} min, ${(fs.statSync(`${O}/full-course.mp4`).size/1e6).toFixed(0)} MB, sum of parts ${(t/60).toFixed(1)} min`);if(Math.abs(D-t)>1.5)process.exit(1);
