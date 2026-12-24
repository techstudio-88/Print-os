const { send, sb, readBody, query, clientIp, rateLimit } = require('../lib/server');
// Per-shop cloud snapshot. Each install has a random shopId, so shops never see each other's data.
const SHOP_RE = /^[A-Za-z0-9-]{16,64}$/;
module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      if (!rateLimit('st:' + clientIp(req), 120)) return send(res, 429, { error: 'Too many requests' });
      const shop = String(query(req).get('shop') || '');
      if (!SHOP_RE.test(shop)) return send(res, 400, { error: 'Invalid shop id' });
      const rows = await sb(`printos_settings?key=eq.${encodeURIComponent('shop:' + shop)}&select=value,updated_at&limit=1`);
      return send(res, 200, { state: rows && rows[0] ? rows[0].value : null, updated_at: rows && rows[0] ? rows[0].updated_at : null });
    }
    if (req.method === 'PUT' || req.method === 'POST') {
      if (!rateLimit('stw:' + clientIp(req), 240)) return send(res, 429, { error: 'Too many requests' });
      const body = await readBody(req);
      const shop = String(body.shopId || '');
      if (!SHOP_RE.test(shop)) return send(res, 400, { error: 'Invalid shop id' });
      const st = body.state;
      if (!st || typeof st !== 'object' || !Array.isArray(st.products)) return send(res, 400, { error: 'Invalid state' });
      await sb('printos_settings?on_conflict=key', { method: 'POST', prefer: 'resolution=merge-duplicates',
        body: { key: 'shop:' + shop, value: st, updated_at: new Date().toISOString() } });
      return send(res, 200, { ok: true });
    }
    return send(res, 405, { error: 'Method not allowed' });
  } catch (e) {
    return send(res, /too large/i.test(e.message) ? 413 : 500, { error: e.message });
  }
};
