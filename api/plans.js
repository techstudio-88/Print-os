const crypto = require('crypto');
const { send, sb, readBody, ADMIN_PASSWORD, clientIp, rateLimit } = require('../lib/server');
// Global plan prices shown to every shop owner. GET is public; PUT needs the admin password.
const DEFAULTS = {
  starter: { name:'Starter', price:999, period:'month', features:['Unlimited orders','Print queue management','Billing & GST invoices','Customer management'] },
  pro: { name:'Pro', price:1999, period:'month', features:['Sab Starter features','Inventory control','Reports & analytics','Custom branding (logo/color)','Priority support'] },
};
const KEY = 'global:plans';
function authOk(req){
  const given = Buffer.from(String(req.headers['x-admin-key'] || ''));
  const want = Buffer.from(ADMIN_PASSWORD);
  return given.length === want.length && crypto.timingSafeEqual(given, want);
}
function clean(plans){
  const out = {};
  for (const k of ['starter','pro']) {
    const p = plans && plans[k];
    if (!p || typeof p !== 'object') throw new Error('Plan missing: ' + k);
    const price = Number(p.price);
    if (!Number.isFinite(price) || price < 0 || price > 10000000) throw new Error('Invalid price for ' + k);
    const features = Array.isArray(p.features) ? p.features.map(f => String(f).trim()).filter(Boolean).slice(0, 12) : [];
    out[k] = { name: String(p.name || DEFAULTS[k].name).slice(0, 40), price, period: 'month',
      features: features.map(f => f.slice(0, 120)) };
  }
  return out;
}
module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      if (!rateLimit('pl:' + clientIp(req), 120)) return send(res, 429, { error: 'Too many requests' });
      const rows = await sb(`printos_settings?key=eq.${encodeURIComponent(KEY)}&select=value&limit=1`);
      return send(res, 200, { plans: rows && rows[0] && rows[0].value ? rows[0].value : DEFAULTS });
    }
    if (req.method === 'PUT') {
      if (!authOk(req)) return send(res, 401, { error: 'Wrong admin password' });
      const body = await readBody(req);
      const plans = clean(body.plans);
      await sb('printos_settings?on_conflict=key', { method:'POST', prefer:'resolution=merge-duplicates',
        body: { key: KEY, value: plans, updated_at: new Date().toISOString() } });
      return send(res, 200, { ok: true, plans });
    }
    return send(res, 405, { error: 'Method not allowed' });
  } catch (e) {
    return send(res, 500, { error: e.message });
  }
};
