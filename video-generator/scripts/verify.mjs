// checks the finished MP4: duration, streams, loudness, no black or silent stretches
import fs from 'fs';import path from 'path';import {spawnSync} from 'child_process';
const H=path.resolve(import.meta.dirname,'..'),id=process.argv[2],f=`${H}/out/${id}.mp4`,T=JSON.parse(fs.readFileSync(`${H}/runs/final/${id}/timeline.json`));
const p=JSON.parse(spawnSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',f]).stdout),v=p.streams.find(s=>s.codec_type=='video'),a=p.streams.find(s=>s.codec_type=='audio'),bad=[];
if(Math.abs(p.format.duration-T.total)>.2)bad.push(`duration ${p.format.duration} vs ${T.total}`);
if(!v||v.width!=1920||v.height!=1080||v.r_frame_rate!='30/1')bad.push('video stream');if(!a)bad.push('no audio');else if(Math.abs(a.duration-v.duration)>.2)bad.push(`audio ${a.duration} vs video ${v.duration}`);
const e=spawnSync('ffmpeg',['-hide_banner','-i',f,'-vf','scale=320:-2,blackdetect=d=0.4:pix_th=0.03','-af','silencedetect=n=-50dB:d=4,ebur128','-f','null','-'],{maxBuffer:1e9}).stderr.toString();
if(/black_start/.test(e))bad.push('black frames');for(const m of e.matchAll(/silence_start: ([\d.]+)/g))bad.push('silence at '+m[1]);
const I=[...e.matchAll(/I:\s+(-[\d.]+) LUFS/g)].at(-1)?.[1];
console.log(`${id}: ${(p.format.duration/60).toFixed(2)} min, ${(p.format.size/1e6).toFixed(1)} MB, ${I} LUFS, ${bad.length?'FAIL '+bad.join('; '):'OK'}`);process.exit(bad.length?1:0);
