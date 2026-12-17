'use strict';
/* Link Emocional — aviso automático de Dodo (webhook). Activa la página cuando el pago se aprueba.
   En Dodo: Developer → Webhooks → URL  https://TU-SITIO/api/dodo   (evento: payment.succeeded) */
const crypto = require('crypto');
const L = require('./_lib');

function raw(req) {
  return new Promise((ok, fail) => {
    const parts = [];
    req.on('data', c => parts.push(c));
    req.on('end', () => ok(Buffer.concat(parts).toString('utf8')));
    req.on('error', fail);
  });
}
function verify(body, h) {
  const secret = process.env.DODO_WEBHOOK_KEY || '';
  const id = h['webhook-id'], ts = h['webhook-timestamp'], sig = h['webhook-signature'];
  if (!secret || !id || !ts || !sig) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const key = secret.startsWith('whsec_') ? Buffer.from(secret.slice(6), 'base64') : Buffer.from(secret);
  const mine = crypto.createHmac('sha256', key).update(id + '.' + ts + '.' + body).digest('base64');
  return String(sig).split(' ').some(p => {
    const v = p.split(',')[1] || '';
    return v.length === mine.length && crypto.timingSafeEqual(Buffer.from(v), Buffer.from(mine));
  });
}

module.exports = L.wrap(async function (req, res) {
  if (req.method !== 'POST') throw new L.HttpError(405, 'method', 'Método no permitido.');
  const body = await raw(req);
  if (!verify(body, req.headers)) throw new L.HttpError(401, 'bad_signature', 'Firma no válida.');
  const ev = JSON.parse(body || '{}');
  if (ev.type !== 'payment.succeeded') return L.send(res, 200, { ok: true, ignored: ev.type });

  const d = ev.data || {};
  const md = d.metadata || {};
  const id = String(md.page_id || '').toLowerCase();
  if (!/^[a-f0-9]{6,32}$/.test(id)) { console.error('dodo: pago sin page_id', d.payment_id); return L.send(res, 200, { ok: true, ignored: 'no_page' }); }
  const where = 'paginas?id=eq.' + L.q(id);

  if (md.kind === 'page' || md.kind === 'page+slug') await L.db('PATCH', where, { is_permanent: true });
  if (md.slug) {
    try { await L.db('PATCH', where, { slug: String(md.slug) }); }
    catch (e) { console.error('dodo: no se pudo poner el enlace', id, md.slug, e.message); }   // la página queda permanente igual
  }
  console.log('dodo: activada', id, md.kind, d.payment_id, d.total_amount);
  L.send(res, 200, { ok: true });
});
/* hace falta el cuerpo tal cual llega para verificar la firma */
module.exports.config = { api: { bodyParser: false } };
