// "How to use TrainTanmay" recordings (captions only). Each step starts its caption, runs its actions,
// then holds until the caption has been up long enough to read (howto/captions.json, from script.py).
//   LOCAL=1 TT_BROWSER=msedge TT_WORK=<folder> node howto/scenes.js h_home h_dt ...     (MODE=phone for the vertical cut)
const path = require('path'), fs = require('fs');
const { startRecording, sleep, PHONE, WORK } = require('../rec');
const SITE = 'http://localhost:8765', AD = 'http://localhost:8766';
const DUR = JSON.parse(fs.readFileSync(path.join(__dirname, 'captions.json')));
// no pop-ups or first-visit questions in the way
const QUIET = () => { try {
  sessionStorage.setItem('tt-cloud-nudge', '1'); sessionStorage.setItem('tt-promo-seen', '1');
  localStorage.setItem('tt-maths-xbar-off', '1'); localStorage.setItem('tt-focus-subjects', JSON.stringify({ snooze: 9e15 }));
} catch (e) {} };
const FAKE = { path: path.join(__dirname, '..', 'www', 'fakecloud.js') };
const NOBLUR = () => { const add = () => { if (!document.head) return requestAnimationFrame(add); const s = document.createElement('style'); s.textContent = '.ttlg-back{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(5,6,14,.84)!important}'; document.head.appendChild(s); }; add(); };
const SUF = PHONE ? '-phone' : '';
const P = (desk, phone) => PHONE ? phone : desk;

async function rec(name, opts, body) {
  const r = await startRecording(name, opts);
  const marks = [];
  r.step = async (id, fn, gap = 0.5) => {
    if (!(id in DUR)) throw new Error('no caption for ' + id);
    const t0 = r.now(); marks.push([id, t0]);
    if (fn) { try { await fn(); } catch (e) { console.warn('  !', name, id, e.message.split('\n')[0]); } }
    const left = DUR[id] + gap - (r.now() - t0); if (left > 0) await sleep(left * 1000);
  };
  // try an action, carry on if the element isn't there
  r.try = async (fn) => { try { await fn(); } catch (e) { console.warn('  ~', name, e.message.split('\n')[0]); } };
  await sleep(400);
  await body(r, r.page);
  await r.stop();
  fs.writeFileSync(path.join(WORK, 'clips', name + SUF + '.marks.json'), JSON.stringify(marks));
}
const vf = (page, sel, opts) => page.locator(sel, opts).filter({ visible: true }).first();
const hash = async (page, h, wait = 1100) => { await page.evaluate(h => { location.hash = h; }, h); await sleep(wait); await page.evaluate(() => scrollTo(0, 0)); };
const tap = async (r, loc, ms = 750) => { await r.reveal(loc, 650); await r.click(loc, ms); };
// go to another page the way a link does: the old page stays on screen until the new one paints (no white flash)
const nav = async (page, url) => {
  await page.evaluate(u => { location.href = u; }, url);
  await page.waitForURL(u => u.href.startsWith(url.split('#')[0])); await page.waitForLoadState('networkidle').catch(() => {});
};
// the logo menu stays open until the logo is tapped again (Escape doesn't close it)
const closeMenu = async (r, page) => {
  await page.keyboard.press('Escape'); await sleep(300);
  if (await page.locator('.tt-sw').filter({ visible: true }).count()) { await r.click(vf(page, '.topbar .brand'), 500); await sleep(400); }
};

const S = {
  // start screen, then into D&T: welcome and getting around
  async h_home() {
    await rec('h_home', { url: SITE + '/', init: [QUIET], seed: { cursor: P([640, 420], [180, 420]) }, prep: () => sleep(2600) }, async (r, page) => {
      await r.step('hi', async () => { await r.glide(P(700, 200), P(190, 230), 1700); await sleep(500); await r.glide(P(560, 300), P(150, 330), 1400); });
      await r.step('worlds', async () => {
        for (const w of ['dt', 'physics', 'chemistry', 'maths', 'esat', 'focus']) {
          const el = vf(page, `.world[data-go="${w}"] .planet`);
          if (PHONE) await r.reveal(el, 550);
          await r.moveTo(el, P(650, 450)); await sleep(P(250, 200));
        }
      });
      await r.step('subjects', async () => {
        await tap(r, vf(page, '#btnSubjects'), 800); await page.waitForSelector('.tts .subj'); await sleep(600);
        await r.click(vf(page, '.tts .subj label', { hasText: 'ESAT' }), 600); await sleep(500);
        await r.click('#ysSave', 600); await sleep(300);
        const es = vf(page, '.world[data-go="esat"] .planet'); await r.reveal(es, 700); await r.moveTo(es, 600);
      });
      await r.step('dthome', async () => {
        const dt = vf(page, '.world[data-go="dt"] .planet'); await r.reveal(dt, 600); await r.click(dt, 700);
        await page.waitForURL(/dt\.html/); await page.waitForLoadState('networkidle').catch(() => {}); await sleep(900);
        if (PHONE) { await r.scrollBy(420, 1300); await sleep(500); await r.scrollBy(-420, 1000); }
        else { await r.moveTo(vf(page, '.statrow .stat'), 900); await sleep(400); await r.moveTo(vf(page, '.statrow .stat:nth-child(2)'), 700); }
      });
      await r.step('topnav', async () => {
        if (PHONE) { await r.click(vf(page, '.menubtn'), 700); await sleep(2600); await r.click(vf(page, 'button[aria-label="Close menu"]'), 600); }
        else for (const t of ['Topics', 'Labs', 'Flashcards', 'Exam Qs', 'Papers']) { await r.moveTo(vf(page, '.topbar .nav a', { hasText: t }), 520); await sleep(220); }
      });
      await r.step('logo', async () => { await r.click(vf(page, '.topbar .brand'), 800); await sleep(P(3000, 3200)); await closeMenu(r, page); });
      await r.step('jump', async () => {
        await r.try(async () => { await tap(r, vf(page, 'button', { hasText: /Jump to/ }), 800); });
        await sleep(500); await r.type('gears', 110); await sleep(1300); await page.keyboard.press('Enter'); await sleep(1200);
      }, 0.6);
    });
  },

  async h_dt() {
    await rec('h_dt', { url: SITE + '/dt.html#topics', init: [QUIET], seed: { cursor: P([640, 400], [180, 400]) }, prep: () => sleep(1500) }, async (r, page) => {
      await r.step('topic', async () => {
        await tap(r, vf(page, '.tcard'), 800); await sleep(1200);
        for (const t of ['Key terms', 'Flashcards']) await r.try(async () => { const b = vf(page, 'button, a', { hasText: new RegExp('^\\s*' + t) }); await tap(r, b, 600); await sleep(900); });
      });
      await r.step('exam', async () => {
        await hash(page, '#q-2019-1a', 2200);
        const a = vf(page, '#ans'); await tap(r, a, 800); await r.type('Light but strong, so it protects the rider.', 30); await sleep(300);
        await tap(r, vf(page, 'button', { hasText: 'Reveal mark scheme' }), 700); await sleep(1400);
        if (PHONE) await r.scrollBy(500, 1300);
      }, 0.8);
      await r.step('dtlab', async () => {
        await hash(page, '#lab-gears', 1500); if (PHONE) await r.scrollBy(260, 900);
        await tap(r, vf(page, 'button', { hasText: 'Compound train' }), 700); await sleep(1500);
        await tap(r, vf(page, 'button', { hasText: 'With idler' }), 700);
        if (PHONE) { await sleep(400); await page.evaluate(() => { const c = [...document.querySelectorAll('canvas')].find(c => c.offsetParent); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }); await sleep(1200); }
      }, 0.8);
    });
  },

  async h_ph() {
    await rec('h_ph', { url: SITE + '/physics/#t-3.1', init: [QUIET], seed: { cursor: P([640, 400], [180, 400]) }, prep: () => sleep(1800) }, async (r, page) => {
      await r.step('phtopic', async () => {
        await sleep(600); await r.scrollBy(P(380, 450), 1500); await sleep(500);
        await r.try(async () => { await tap(r, vf(page, '.tabs button', { hasText: /^\s*Equations/ }), 700); await sleep(700); });
      });
      await r.step('phlab', async () => {
        await hash(page, '#lab-missions', 1700); if (PHONE) await r.scrollBy(330, 900);
        for (const t of ['Translunar injection', 'Eagle lands']) await r.try(async () => { await tap(r, vf(page, 'button', { hasText: t }), 700); await sleep(1500); });
      }, 0.8);
      await r.step('phbank', async () => {
        await hash(page, '#bank', 1500);
        await r.try(async () => { const s = vf(page, '#bt'); await tap(r, s, 700); await page.selectOption('#bt', { index: 5 }); await sleep(900); });
        await r.scrollBy(P(330, 520), 1300);
      });
      await r.step('sheet', async () => {
        await r.click(vf(page, '.ttds-fab'), 800); await sleep(P(2400, 3400)); await page.keyboard.press('Escape');
      }, 0.3);
    });
  },

  async h_ch() {
    await rec('h_ch', { url: SITE + '/chemistry/#naming', init: [QUIET], seed: { cursor: P([640, 400], [180, 400]) }, prep: () => sleep(2000) }, async (r, page) => {
      await r.step('naming', async () => {
        const i = vf(page, '#iuIn'); await tap(r, i, 800); await page.fill('#iuIn', '');
        await r.type('CH3CH(OH)CH3', 120); await page.keyboard.press('Enter'); await sleep(1300);
        if (PHONE) await r.scrollBy(-200, 800);
      }, 0.9);
      await r.step('drill', async () => {
        await hash(page, '#drill-moles', 1300);
        const ans = await page.evaluate(() => {
          const t = document.body.innerText.replace(/\s+/g, ' ');
          const M = t.match(/M\s*=\s*([\d.]+)/), g = t.match(/in ([\d.]+) g of/), n = t.match(/mass of ([\d.]+) mol/);
          if (M && g) return Number((parseFloat(g[1]) / parseFloat(M[1])).toPrecision(3)).toString();
          if (M && n) return Number((parseFloat(n[1]) * parseFloat(M[1])).toPrecision(3)).toString();
          return '0.2';
        });
        await tap(r, vf(page, '#dans'), 700); await r.type(ans, 140); await sleep(300);
        await r.click(vf(page, 'button', { hasText: 'Check' }), 500); await sleep(1500);
      }, 0.8);
      await r.step('rxmap', async () => {
        await hash(page, '#rxmap', 1400); if (PHONE) await r.scrollBy(300, 900);
        for (const t of ['Alkene', 'Halogenoalkane']) await r.try(async () => { await r.click(vf(page, 'text=' + t), 700); await sleep(1100); });
      }, 0.8);
      await r.step('chvid', async () => { await hash(page, '#videos', 1500); await r.scrollBy(P(420, 600), 1700); }, 0.3);
    });
  },

  async h_ma() {
    await rec('h_ma', { url: SITE + '/maths/#practice', init: [QUIET], seed: { cursor: P([640, 400], [180, 400]) }, prep: () => sleep(1800) }, async (r, page) => {
      await r.step('practice', async () => {
        await tap(r, vf(page, '.fchip', { hasText: 'Statistics' }), 800); await sleep(700);
        await r.click(vf(page, 'button', { hasText: /^\s*Start/ }), 800);
      });
      await r.step('maq', async () => {
        await sleep(900); await r.scrollBy(P(260, 380), 1300);
        await r.try(async () => { await tap(r, vf(page, 'button', { hasText: /answered it/ }), 800); await sleep(1300); await r.scrollBy(P(320, 420), 1300); });
      }, 0.8);
      await r.step('vis', async () => {
        await hash(page, '#vis-matrix3d', 2000); if (PHONE) await r.scrollBy(260, 900);
        await r.try(async () => {
          const c = await page.evaluate(() => { const c = [...document.querySelectorAll('canvas')].filter(c => c.offsetParent).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0]; const b = c.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2, b.width]; });
          await r.glide(c[0], c[1], 700); await page.mouse.down(); await r.glide(c[0] + c[2] * 0.22, c[1] - 30, 1400); await r.glide(c[0] - c[2] * 0.1, c[1] + 20, 1200); await page.mouse.up();
        });
      }, 0.8);
    });
  },

  async h_es() {
    await rec('h_es', { url: SITE + '/esat/', init: [QUIET], seed: { cursor: P([640, 400], [180, 400]) }, prep: () => sleep(2000) }, async (r, page) => {
      await r.step('eshome', async () => { await r.moveTo(vf(page, 'h1, .hero h1, .pun'), 900); await sleep(500); await r.scrollBy(P(300, 520), 1400); });
      await r.step('esbuild', async () => {
        await hash(page, '#/build', 1300);
        for (const t of ['Physics', 'Weak points', '20']) await r.try(async () => { await tap(r, vf(page, 'button', { hasText: new RegExp('^\\s*' + t + '\\s*$') }), 600); await sleep(450); });
      });
      await r.step('mental', async () => {
        await hash(page, '#/mental', 1200);
        await tap(r, vf(page, 'button', { hasText: /^\s*Start\s*$/ }), 700); await sleep(700);
        for (let k = 0; k < 3; k++) await r.try(async () => {
          // read the current sum: the biggest text on screen that is just "a × b" (not the feedback line or the grid)
          const ans = await page.evaluate(() => {
            const els = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /^\s*\d+\s*[×x]\s*\d+\s*$/.test(e.textContent) && e.getBoundingClientRect().width > 0);
            let q = null; els.forEach(e => { if (!q || parseFloat(getComputedStyle(e).fontSize) > parseFloat(getComputedStyle(q).fontSize)) q = e; });
            const big = q || [...document.querySelectorAll('body *')].filter(e => e.children.length <= 3 && /^\s*\d+\s*[×x]\s*\d+\s*$/.test(e.textContent)).sort((a, b) => parseFloat(getComputedStyle(b).fontSize) - parseFloat(getComputedStyle(a).fontSize))[0];
            const m = big && big.textContent.match(/(\d+)\s*[×x]\s*(\d+)/); return m ? String(+m[1] * +m[2]) : '';
          });
          if (!ans) return; await page.focus('#d-in'); await r.type(ans, 130); await page.keyboard.press('Enter'); await sleep(700);
        });
      }, 0.5);
    });
  },

  async h_fo() {
    await rec('h_fo', { url: SITE + '/focus/#focus', init: [QUIET], seed: { cursor: P([640, 400], [180, 400]) }, prep: () => sleep(1800) }, async (r, page) => {
      await r.step('timer', async () => {
        await tap(r, vf(page, '#v-focus .chip', { hasText: /^\s*25 min\s*$/ }), 700); await sleep(400);
        await tap(r, vf(page, '#v-focus .chip', { hasText: /^\s*Physics\s*$/ }), 700); await sleep(400);
        await tap(r, vf(page, '#v-focus button', { hasText: /^\s*Start/ }), 700); await sleep(1200);
        if (PHONE) await r.scrollBy(-1500, 900);
      }, 0.6);
      await r.step('float', async () => {
        await nav(page, SITE + '/dt.html'); await sleep(1300);
        await r.try(async () => { await page.waitForSelector('.ttf', { timeout: 4000 }); await r.moveTo(vf(page, '.ttf'), 900); });
      });
      await r.step('tasks', async () => {
        await nav(page, SITE + '/focus/#tasks'); await sleep(900);
        const i = vf(page, 'input[placeholder^="Add a task"]'); await tap(r, i, 700);
        await r.type('Redo Q4 from the 2022 paper', 60); await page.keyboard.press('Enter'); await sleep(900);
        await r.try(async () => { await r.click(vf(page, '#v-tasks input[type=checkbox], #v-tasks .tick, #v-tasks [role=checkbox]'), 700); });
      }, 0.6);
      await r.step('plan', async () => {
        await hash(page, '#planner', 1000);
        await tap(r, vf(page, '.pcard', { hasText: 'DT NEA' }), 800); await sleep(1000);
        await r.try(async () => { await tap(r, vf(page, 'button', { hasText: /Make my plan/ }), 700); await sleep(1800); });
        await r.scrollBy(P(250, 400), 1200);
      }, 0.8);
    });
  },

  async h_save() {
    await rec('h_save', { url: SITE + '/', init: [QUIET], seed: { cursor: P([640, 300], [180, 300]) },
      prep: async p => { await sleep(2600); await p.addStyleTag({ url: AD + '/sync.css' }); await p.addScriptTag({ url: AD + '/sync.js' }); } }, async (r, page) => {
      await r.step('local', async () => { await tap(r, vf(page, '.dock [data-tt-save]'), 900); await sleep(1000); });
      await r.step('google', async () => {
        await r.try(async () => { const d = vf(page, 'button', { hasText: 'Download save file' }); await r.reveal(d, 600); await r.moveTo(d, 800); await sleep(1100); });
        await r.try(async () => { await tap(r, vf(page, '#tts-in-g'), 700); await sleep(3800); await r.click('#tt-sync-ok', 700); });
      }, 0.5);
    });
  },

  async h_league() {
    await rec('h_league', { url: SITE + '/', init: [QUIET, FAKE, NOBLUR], seed: { cursor: P([640, 300], [180, 260]) }, prep: () => sleep(2800) }, async (r, page) => {
      await r.step('lg1', async () => { await tap(r, vf(page, '.dock [data-tt-league]'), 800); await page.waitForSelector('.ttlg li'); });
      await r.step('lg2', async () => { await r.moveTo('.ttlg li.me', 900); await sleep(700); await r.try(async () => { await r.moveTo('.ttlg li.me .tm', 900); }); });
      await r.step('lg3', async () => {
        await r.try(async () => { await r.click('.ttlg [data-copy]', 700); await sleep(1100); });
        await r.try(async () => { await r.click('.ttlg [data-tab="CHEM42"]', 700); await sleep(900); await page.evaluate(() => window.__ttBump && window.__ttBump(6.9)); });
      }, 0.6);
    });
  },

  async h_access() {
    await rec('h_access', { url: SITE + '/dt.html', init: [QUIET], seed: { cursor: P([700, 300], [200, 300]) }, prep: () => sleep(2000) }, async (r, page) => {
      await r.step('dys', async () => { await sleep(500); await r.click('#btnDys', 900); await sleep(1400); });
      await r.step('theme', async () => {
        await r.click('#theme', 800); await page.selectOption('#theme', 'dark'); await sleep(1700);
        await r.click('#theme', 400); await page.selectOption('#theme', 'salmon'); await sleep(900);
      });
      await r.step('lang', async () => {
        await r.click(vf(page, '.topbar .brand'), 800); await sleep(500);
        for (const t of ['Cymraeg', 'Gàidhlig']) await r.try(async () => { await r.moveTo(vf(page, '.tt-sw button', { hasText: t }), 600); await sleep(600); });
      }, 0.6);
    });
  },

  async h_end() {
    await rec('h_end', { url: SITE + '/', init: [QUIET], seed: { cursor: P([640, 300], [180, 300]) }, prep: () => sleep(2600) }, async (r, page) => {
      await r.step('bug', async () => { const b = vf(page, 'footer a, .top-links a', { hasText: /Report a bug/ }); await r.reveal(b, 900); await r.moveTo(b, 900); await sleep(1200); });
      // the start screen scrolls inside <body>, not the window, so bring the planet into view with scrollIntoView
      await r.step('bye', async () => { const c = vf(page, '.world[data-go="chemistry"] .planet'); if (PHONE) await r.reveal(c, 1300); await r.moveTo(c, 1200); }, 0.6);
    });
  },
};
(async () => { for (const n of process.argv.slice(2)) { if (!S[n]) throw new Error('no scene ' + n); await S[n](); } })().catch(e => { console.error(e); process.exit(1); });
