const { send, configured } = require('../lib/server');
// Diagnostic only: reports whether server env is set. Never returns secret values.
module.exports = async (req, res) => {
  send(res, 200, { ok: true, supabaseConfigured: configured(), adminPasswordSet: !!process.env.ADMIN_PASSWORD });
};
