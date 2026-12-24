const crypto = require('crypto');
const { send, sb, readBody, query, ADMIN_PASSWORD } = require('../lib/server');
// Owner-only client manager. Every request must carry the admin password in x-admin-key.
const FIELDS = ['shop_name','owner','phone','email','city','plan','status','expires_at','note','code','rotated_at'];
const PLANS = ['starter','pro'], STATUSES = ['active','blocked'];
const ID_RE = /^cl_[A-Za-z0-9_]{4,40}$/;

function authOk(req){
  const given = Buffer.from(String(req.headers['x-admin-key'] || ''));
  const want = Buffer.from(ADMIN_PASSWORD);
  return given.length === want.length && crypto.timingSafeEqual(given, want);
}
function pick(src){
  const out = {};
  for (const k of FIELDS) if (src[k] !== undefined) out[k] = src[k] === '' ? null : src[k];
  if (out.code !== undefined && !/^\d{11}$/.test(out.code)) throw new Error('Code 11 digits ka hona chahiye');
  if (out.plan !== undefined && !PLANS.includes(out.plan)) throw new Error('Invalid plan');
  if (out.status !== undefined && !STATUSES.includes(out.status)) throw new Error('Invalid status');
  for (const k of ['shop_name','owner','phone']) if (out[k] !== undefined && out[k] !== null) out[k] = String(out[k]).slice(0,200);
  return out;
}
module.exports = async (req, res) => {
  if (!authOk(req)) return send(res, 401, { error: 'Wrong admin password' });
  const id = query(req).get('id');
  if (id !== null && !ID_RE.test(id)) return send(res, 400, { error: 'Invalid id' });
  try {
    if (req.method === 'GET') {
      return send(res, 200, await sb('printos_licenses?select=*&order=created_at.desc'));
    }
    if (req.method === 'POST') {
      const body = await readBody(req);
      const row = pick(body);
      if (!ID_RE.test(String(body.id || ''))) return send(res, 400, { error: 'Invalid id' });
      row.id = body.id;
      for (const k of ['code','shop_name','owner','phone','plan','status']) if (row[k] === undefined) return send(res, 400, { error: 'Missing ' + k });
      await sb('printos_licenses', { method: 'POST', prefer: 'return=minimal', body: row });
      return send(res, 201, { ok: true });
    }
    if (req.method === 'PATCH') {
      if (!id) return send(res, 400, { error: 'id required' });
      const body = pick(await readBody(req));
      if (!Object.keys(body).length) return send(res, 400, { error: 'Nothing to update' });
      await sb(`printos_licenses?id=eq.${id}`, { method: 'PATCH', prefer: 'return=minimal', body });
      return send(res, 200, { ok: true });
    }
    if (req.method === 'DELETE') {
      if (!id) return send(res, 400, { error: 'id required' });
      await sb(`printos_licenses?id=eq.${id}`, { method: 'DELETE' });
      return send(res, 200, { ok: true });
    }
    return send(res, 405, { error: 'Method not allowed' });
  } catch (e) {
    return send(res, 500, { error: e.message });
  }
};
