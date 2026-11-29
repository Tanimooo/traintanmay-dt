// Renders the title and end cards (www/cards.html) frame by frame into clips/intro*.mp4 and clips/outro*.mp4.
//   TT_BROWSER=msedge TT_WORK=<folder> node howto/cards.js        (MODE=phone for the vertical cut)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path'); const fs = require('fs');
const PHONE = process.env.MODE === 'phone', WORK = process.env.TT_WORK || path.join(__dirname, '..');
const CARDS = { intro: 4.0, outro: 5.2 };
(async () => {
  const b = await chromium.launch(process.env.TT_BROWSER ? { channel: process.env.TT_BROWSER } : {});
  const p = await b.newPage({ viewport: PHONE ? { width: 360, height: 640 } : { width: 1280, height: 720 }, deviceScaleFactor: PHONE ? 3 : 1.5 });
  fs.mkdirSync(path.join(WORK, 'clips'), { recursive: true });
  for (const [s, d] of Object.entries(CARDS)) {
    const url = 'file:///' + path.join(__dirname, '..', 'www', 'cards.html').replace(/\\/g, '/') + '?s=' + s + (PHONE ? '&v=1' : '');
    await p.goto(url, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    const out = path.join(WORK, 'clips', s + (PHONE ? '-phone' : '') + '.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-vf', 'format=yuv420p', '-c:v', 'libx264', '-crf', '16', out]);
    const n = Math.round(d * 30);
    for (let i = 0; i < n; i++) { await p.evaluate(t => seek(t), i / 30); ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 92 })); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log(s, n, 'frames');
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
