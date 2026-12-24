// Shared server helpers for Vercel functions. Runs only on the server (never shipped to the browser).
const SB_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'codvex.dev';

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function configured() { return !!(SB_URL && SB_KEY); }

// PostgREST call with the service-role key (bypasses RLS; key never leaves the server)
async function sb(path, { method = 'GET', body, prefer } = {}) {
  if (!configured()) throw new Error('Server not configured: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing in Vercel env');
  const headers = { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' };
  if (prefer) headers.Prefer = prefer;
  const r = await fetch(SB_URL + '/rest/v1/' + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  const txt = await r.text();
  if (!r.ok) throw new Error('Database ' + r.status + ': ' + txt.slice(0, 160));
  return txt ? JSON.parse(txt) : null;
}

function readBody(req, limit = 6 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const parse = s => { try { return s ? JSON.parse(s) : {}; } catch (e) { return null; } };
    if (req.body !== undefined && req.body !== null) {
      const b = typeof req.body === 'string' ? parse(req.body) : req.body;
      return b === null ? reject(new Error('Invalid JSON')) : resolve(b);
    }
    let data = '';
    req.on('data', c => { data += c; if (data.length > limit) { reject(new Error('Payload too large')); req.destroy(); } });
    req.on('end', () => { const b = parse(data); b === null ? reject(new Error('Invalid JSON')) : resolve(b); });
    req.on('error', reject);
  });
}

function query(req) { return new URL(req.url, 'http://localhost').searchParams; }

function clientIp(req) {
  return String(req.headers['x-forwarded-for'] || req.socket && req.socket.remoteAddress || 'unknown').split(',')[0].trim();
}

// Best-effort per-instance rate limit (serverless instances don't share memory)
const HITS = new Map();
function rateLimit(key, max = 30, windowMs = 60000) {
  const now = Date.now();
  const e = HITS.get(key);
  if (!e || now > e.reset) { HITS.set(key, { n: 1, reset: now + windowMs }); return true; }
  e.n++;
  if (HITS.size > 5000) HITS.clear();
  return e.n <= max;
}

module.exports = { send, sb, configured, readBody, query, clientIp, rateLimit, ADMIN_PASSWORD };
