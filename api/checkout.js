'use strict';
/* Link Emocional — cobro automático con Dodo Payments.
   GET  /api/checkout            -> { enabled: true|false }  (si ya está configurado)
   POST /api/checkout {id, slug?} -> { url }  (enlace de pago de Dodo para hacer permanente esa página)
   El PRECIO lo calcula el servidor (templates.json + extras); nunca se confía en lo que manda el navegador.
   Variables en Vercel: DODO_API_KEY, DODO_PRODUCT_ID, DODO_WEBHOOK_KEY, DODO_ENV (test | live). */
const L = require('./_lib');

const KEY = process.env.DODO_API_KEY || '';
const PRODUCT = process.env.DODO_PRODUCT_ID || '';
const HOST = (process.env.DODO_ENV || 'live') === 'test' ? 'https://test.dodopayments.com' : 'https://live.dodopayments.com';
const LINK_ALONE = 1.49;    // enlace con tu nombre, solo
const LINK_COMBO = 0;       // enlace con tu nombre: incluido gratis junto con la página
const SLUG_RE = /^[a-z0-9_-]{3,32}$/;
const RESERVED = ['api', 'admin', 'crear', 'listo', 'login', 'p', 's', 'mis-paginas', 'terminos', 'privacidad', 'reembolsos'];

module.exports = L.wrap(async function (req, res) {
  const enabled = !!(KEY && PRODUCT && process.env.DODO_WEBHOOK_KEY);
  if (req.method === 'GET') return L.send(res, 200, { enabled });
  if (req.method !== 'POST') throw new L.HttpError(405, 'method', 'Método no permitido.');
  if (!enabled) throw new L.HttpError(503, 'not_configured', 'El pago con tarjeta todavía no está activo. Usa WhatsApp.');

  const b = L.readBody(req);
  const id = String(b.id || '').toLowerCase();
  if (!/^[a-f0-9]{6,32}$/.test(id)) throw new L.HttpError(400, 'bad_id', 'ID de página no válido.');
  const row = await L.getPage('id', id);
  if (!row) throw new L.HttpError(404, 'not_found', 'No existe esa página.');
  const tpl = L.templateBySlug(row.plantilla);

  let slug = String(b.slug || '').toLowerCase().trim();
  if (slug) {
    if (!SLUG_RE.test(slug) || RESERVED.indexOf(slug) >= 0) throw new L.HttpError(400, 'bad_slug', 'Usa 3 a 32 letras minúsculas, números, guion o guion bajo.');
    const used = await L.db('GET', 'paginas?select=id&slug=eq.' + L.q(slug) + '&limit=1');
    if (used && used[0] && used[0].id !== id) throw new L.HttpError(409, 'slug_taken', 'Ese nombre de enlace ya está en uso.');
  }

  let cents, kind;
  if (row.is_permanent) {
    if (!slug) throw new L.HttpError(400, 'already', 'Esta página ya es permanente.');
    kind = 'slug'; cents = Math.round(LINK_ALONE * 100);
  } else {
    const base = Number(tpl && tpl.price);
    if (!(base > 0)) throw new L.HttpError(400, 'no_price', 'Este diseño no tiene precio de venta.');
    kind = slug ? 'page+slug' : 'page';
    cents = Math.round(base * 100) + (slug ? Math.round(LINK_COMBO * 100) : 0);
  }

  const site = (process.env.SITE_URL || L.baseUrl(req)).replace(/\/+$/, '');
  const r = await fetch(HOST + '/checkouts', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      product_cart: [{ product_id: PRODUCT, quantity: 1, amount: cents }],
      return_url: site + '/listo.html?id=' + id + '&pagado=1',
      metadata: { page_id: id, kind: kind, slug: slug || '', cents: String(cents) }
    })
  });
  const d = await r.json().catch(() => null);
  if (!r.ok || !d || !d.checkout_url) {
    console.error('dodo checkout', r.status, JSON.stringify(d));
    throw new L.HttpError(502, 'dodo', 'No pudimos abrir el pago. Intenta de nuevo o usa WhatsApp.');
  }
  L.send(res, 200, { url: d.checkout_url });
});
