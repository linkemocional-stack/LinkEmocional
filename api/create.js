'use strict';
const L = require('./_lib');

/* POST /api/create   { slug, config }   (opcional: Authorization: Bearer <token de sesion>)
   Crea la pagina con vencimiento a las FREE_HOURS horas. */
module.exports = L.wrap(async function (req, res) {
  if (req.method !== 'POST') throw new L.HttpError(405, 'method', 'Método no permitido.');
  const b = L.readBody(req);
  const tpl = L.templateBySlug(String(b.slug || ''));
  if (!tpl) throw new L.HttpError(400, 'bad_template', 'Ese diseño no existe.');
  const isPower = tpl.kind === 'power';
  const config = isPower ? L.sanitizePower(tpl, b.config)   // Pro: sin prueba gratis, todas las fotos desde el inicio
    : L.trialClamp(tpl, L.sanitizeConfig(tpl, b.config));   // prueba: máx. 3 fotos y sin música propia

  const user = await L.getUser(req);
  const ip = L.ipHash(req);

  if (isPower) {   // producto Pro: pide cuenta, no gasta el cupo gratis y no se activa hasta pagar (máx. 3 pendientes de pago)
    if (!user) throw new L.HttpError(401, 'auth', 'Inicia sesión para guardar tu creación.', { needLogin: true });
    if (!L.isAdmin(user)) {
      const open = await L.db('GET', 'paginas?select=id&owner=eq.' + user.id + '&is_permanent=eq.false&plantilla=in.(calendario-pro,power-link)&limit=5');
      if (open && open.length >= 3) throw new L.HttpError(429, 'limit', 'Ya tienes 3 creaciones Pro pendientes de pago. Activa una o bórrala desde Mis páginas.');
    }
  }
  /* "Crear y pagar": se guarda inactiva hasta pagar y no gasta el cupo gratis (requiere cuenta, máx. 3 pendientes de pago) */
  const payFirst = !isPower && b.pay === true;
  if (payFirst) {
    if (!user) throw new L.HttpError(401, 'auth', 'Inicia sesión para pagar y guardar tu página.', { needLogin: true });
    if (!L.isAdmin(user)) {
      const recent = await L.db('GET', 'paginas?select=created_at,expires_at&owner=eq.' + user.id + '&is_permanent=eq.false&created_at=gte.' + L.q(new Date(Date.now() - 86400000).toISOString()) + '&limit=30');
      const pend = (recent || []).filter(r => new Date(r.expires_at) - new Date(r.created_at) < 60000).length;
      if (pend >= 3) throw new L.HttpError(429, 'limit', 'Ya tienes 3 páginas pendientes de pago. Paga una o bórrala desde Mis páginas.');
    }
  }
  const qt = (isPower || payFirst) ? { remaining: null } : await L.quota(req, user);
  if (qt.remaining !== null && qt.remaining <= 0) {
    if (!user) {
      throw new L.HttpError(429, 'limit', 'Ya usaste tu página de prueba. Inicia sesión para seguir creando más páginas.',
        { needLogin: true });
    }
    const left = qt.resetAt ? L.humanLeft(new Date(qt.resetAt).getTime() - Date.now()) : null;
    throw new L.HttpError(429, 'limit', (qt.limit === 1 ? 'Ya usaste tu página gratis.' : 'Ya usaste tus páginas gratis.') + (left ? ' Puedes crear otra en ' + left + '.' : '') +
      ' Mientras tanto puedes hacer permanente alguna de las tuyas o comprar esta con «Crear y pagar».', { needLogin: false, resetAt: qt.resetAt });
  }

  const row = {
    id: L.randomId(),
    plantilla: tpl.slug,
    config,
    owner: user ? user.id : null,
    owner_email: user ? user.email : null,
    ip_hash: ip,
    device_id: L.deviceHash(req),
    guest: !user,
    edit_key: L.randomKey(),
    is_permanent: false,
    expires_at: new Date(Date.now() + ((isPower || payFirst) ? -1000 : L.FREE_HOURS * 3600 * 1000)).toISOString()   // Pro / pagar primero: inactiva hasta pagar
  };
  let out;
  try {
    out = await L.db('POST', 'paginas', row, { Prefer: 'return=representation' });
  } catch (e) {   // columnas nuevas todavia no creadas (migracion pendiente)
    if (e.dbCode === 'PGRST204' || e.dbCode === '42703' || /device_id|guest/.test(e.message || '')) {
      delete row.device_id; delete row.guest;
      out = await L.db('POST', 'paginas', row, { Prefer: 'return=representation' });
    } else throw e;
  }
  const saved = out && out[0] ? out[0] : row;
  L.send(res, 200, {
    id: saved.id,
    edit_key: saved.edit_key,
    url: L.baseUrl(req) + '/p/' + saved.id,
    expires_at: saved.expires_at,
    now: Date.now()
  });
});
