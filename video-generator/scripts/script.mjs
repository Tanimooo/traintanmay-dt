// node scripts/script.mjs m01 : print every scene with its on-screen text and narration (uses narration/m01.json where it exists)
import fs from 'fs';import path from 'path';import {beatsOf} from '../lib/scenes.mjs';
const H=path.resolve(import.meta.dirname,'..'),id=process.argv[2],m=(await import(`${H}/modules/${id}.mjs`)).default,f=`${H}/narration/${id}.json`,N=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{};
[{type:'title',title:m.title,say:m.intro},...m.scenes].forEach((s,i)=>{const b=beatsOf(s);
 console.log(`\n"${i}" ${s.type} | ${s.title||''}${s.type=='question'?` ${s.command} (${s.marks}) ON SCREEN: ${s.q} ${(s.options||[]).join(' / ')}`:''}`);
 if(s.points)console.log('   on screen: '+s.points.map(p=>`[beat ${p.b}] ${p.h}: ${p.t}`).join(' | '));
 b.forEach((x,j)=>console.log(`   ${j+1}. ${N[i]?N[i][j]:x.say}${s.type=='question'&&j&&s.model[j-1]?`      <on screen: ${s.model[j-1].t}>`:''}`))});
