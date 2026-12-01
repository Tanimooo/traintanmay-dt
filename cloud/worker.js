// TrainTanmay paper proxy: the Cloudflare Worker "traintanmay" (traintanmay.halkblackgamer.workers.dev).
// Fetches a PDF live from an allowed site and passes it straight through with the header browsers need.
// Nothing is stored. Range requests pass through too, so PDF.js only downloads the pages it reads.
//
// Deploy: dash.cloudflare.com > Workers & Pages > traintanmay > Edit code, paste this whole file, Deploy.
// Keep ALLOWED in step with PROXIED in crop.js and ALLOW in cloud/pdf-proxy.gs (the Google backup).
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

export default {
  async fetch(request) {
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
      'Access-Control-Allow-Headers': 'Range',
      'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges',
      'Vary': 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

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
