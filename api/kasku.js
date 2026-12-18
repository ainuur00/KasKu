// Same-origin Vercel proxy. URL is held in config.js; no Vercel Environment Variables needed.
const config = require('../frontend/config.js');
module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Gunakan POST.' });
  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (!payload || typeof payload.action !== 'string' || !Array.isArray(payload.args)) return res.status(400).json({ ok: false, error: 'Format permintaan tidak valid.' });
    const upstream = await fetch(config.API_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: payload.action, args: payload.args }), redirect: 'follow'
    });
    const result = await upstream.json();
    return res.status(upstream.ok ? 200 : 502).json(result);
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'Layanan KasKu tidak dapat dijangkau. Periksa API_URL di config.js.' });
  }
};
