const { send, sb, query, clientIp, rateLimit } = require('../lib/server');
// Public: owner app checks an 11-digit activation code. Returns only plan/status/expiry.
module.exports = async (req, res) => {
  if (req.method !== 'GET') return send(res, 405, { error: 'Method not allowed' });
  if (!rateLimit('lic:' + clientIp(req), 30)) return send(res, 429, { ok: false, reason: 'rate', error: 'Bahut zyada try. 1 minute baad dobara karein.' });
  const code = String(query(req).get('code') || '').replace(/\s/g, '');
  if (!/^\d{11}$/.test(code)) return send(res, 200, { ok: false, reason: 'invalid' });
  try {
    const rows = await sb(`printos_licenses?code=eq.${code}&select=plan,status,expires_at,owner,shop_name&limit=1`);
    if (!rows || !rows.length) return send(res, 200, { ok: false, reason: 'invalid' });
    const r = rows[0];
    if (r.status === 'blocked') return send(res, 200, { ok: false, reason: 'disabled' });
    if (r.expires_at && new Date(r.expires_at).getTime() < Date.now()) return send(res, 200, { ok: false, reason: 'expired', row: r });
    return send(res, 200, { ok: true, row: { plan: r.plan, status: r.status, expires_at: r.expires_at, owner: r.owner || '', shop_name: r.shop_name || '' } });
  } catch (e) {
    return send(res, 503, { ok: false, reason: 'server', error: e.message });
  }
};
