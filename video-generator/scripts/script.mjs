// node scripts/script.mjs m01 : print narration for proofreading
import {beatsOf} from '../lib/scenes.mjs';
const m=(await import(`../modules/${process.argv[2]}.mjs`)).default;console.log('INTRO',m.intro);
m.scenes.forEach((s,i)=>console.log(`\n[${i+1}] ${s.type} | ${s.title||''}${s.type=='question'?`${s.command} (${s.marks}) ${s.q} ${(s.options||[]).join(' / ')}\n`+s.model.map(a=>`   <${a.mark||''}> ${a.t}`).join('\n'):'\n'+beatsOf(s).map(b=>'  '+b.say).join('\n')}`));
