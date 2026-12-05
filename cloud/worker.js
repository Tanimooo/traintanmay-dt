// TrainTanmay paper proxy: the Cloudflare Worker "traintanmay" (traintanmay.halkblackgamer.workers.dev).
// Fetches a PDF live from an allowed site and passes it straight through with the header browsers need.
// Nothing is stored. Range requests pass through too, so PDF.js only downloads the pages it reads.
//
// Deploy: dash.cloudflare.com > Workers & Pages > traintanmay > Edit code, paste this whole file, Deploy.
// Keep ALLOWED in step with PROXIED in crop.js and ALLOW in cloud/pdf-proxy.gs (the Google backup).
//
// It also counts how many people have the site open right now (/online, used by online.js).
// That needs a D1 database, set up once in the dashboard:
//   1. Storage & Databases > D1 SQL Database > Create, name it traintanmay-online.
//   2. Workers & Pages > traintanmay > Settings > Bindings > Add > D1 database:
//      variable name ONLINE, database traintanmay-online. Save, then paste and deploy this file as above.
// The Worker makes its own table. Without the database, /online answers 503 and the site hides the counter.
const ALLOWED = [
  { host: 'madasmaths.com' },
  { host: 'www.madasmaths.com' },
  { host: 'uat-wp.s3.eu-west-2.amazonaws.com' },
  { host: 'www.ocr.org.uk', path: '/Images/' }, // OCR past papers and mark schemes (Business app)
];
const ALLOWED_ORIGINS = [
  'https://tanimooo.github.io',
  'http://localhost:8765', 'http://localhost:8766', 'http://localhost:8767', 'http://localhost:8768', 'http://localhost:8769',
];

function allowed(url) {
  return url.protocol === 'https:' && url.pathname.toLowerCase().endsWith('.pdf') &&
    ALLOWED.some((a) => a.host === url.hostname && (!a.path || url.pathname.startsWith(a.path)));
}

// ---- People on the site right now ----
// Each open TrainTanmay page sends a random ID every 2 minutes while it is on screen. The ID is made fresh each day
// and carries no name, progress or cookie. The count is how many different IDs checked in during the last 5 minutes.
// Free D1 allows 100,000 rows written a day: one per check-in, so about 3,000 hours of people on the site a day.
const WINDOW = 5 * 60 * 1000;
let tableMade = false, last = { n: 0, at: 0 }, prunedAt = 0;

async function online(request, env, ctx, cors) {
  const headers = Object.assign({}, cors, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  const answer = (body, status) => new Response(JSON.stringify(body), { status: status || 200, headers });
  if (!env.ONLINE) return answer({ n: null }, 503);
  if (request.method !== 'POST') return answer({ n: null }, 405);
  if (!ALLOWED_ORIGINS.includes(request.headers.get('Origin') || '')) return answer({ n: null }, 403);
  const id = (await request.text()).trim();
  if (!/^[a-z0-9]{16,40}$/.test(id)) return answer({ n: null }, 400);

  const db = env.ONLINE, now = Date.now();
  try {
    if (!tableMade) { await db.prepare('CREATE TABLE IF NOT EXISTS seen (id TEXT PRIMARY KEY, t INTEGER NOT NULL) WITHOUT ROWID').run(); tableMade = true; }
    const put = db.prepare('INSERT INTO seen (id, t) VALUES (?1, ?2) ON CONFLICT(id) DO UPDATE SET t = excluded.t').bind(id, now);
    // counting reads every row, so each copy of the Worker counts at most every 30 seconds and reuses that number
    if (now - last.at > 30000) {
      const out = await db.batch([put, db.prepare('SELECT COUNT(*) AS n FROM seen WHERE t > ?1').bind(now - WINDOW)]);
      last = { n: out[1].results[0].n, at: now };
    } else ctx.waitUntil(put.run());
    // forget anyone gone for a while, every 10 minutes
    if (now - prunedAt > 600000) { prunedAt = now; ctx.waitUntil(db.prepare('DELETE FROM seen WHERE t < ?1').bind(now - 2 * WINDOW).run()); }
    return answer({ n: Math.max(last.n, 1) });
  } catch (e) {
    return answer({ n: null }, 503);
  }
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Range',
      'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges',
      'Vary': 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (new URL(request.url).pathname === '/online') return online(request, env, ctx, cors);

    const target = new URL(request.url).searchParams.get('url');
    let url;
    try { url = new URL(target); } catch { return new Response('Bad url', { status: 400, headers: cors }); }
    if (!allowed(url)) return new Response('Not allowed', { status: 403, headers: cors });

    const range = request.headers.get('Range');
    const res = await fetch(url, { headers: range ? { Range: range } : {} });
    const headers = new Headers(cors);
    for (const h of ['Content-Type', 'Content-Length', 'Content-Range', 'Accept-Ranges']) {
      if (res.headers.get(h)) headers.set(h, res.headers.get(h));
    }
    return new Response(res.body, { status: res.status, headers });
  },
};
