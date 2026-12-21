'use strict';
const L = require('./_lib');
const R = require('../render-core.js');

/* GET /api/scene?id=ID&i=N  -> HTML ya armado de la escena N de una página Pro (Calendario Pro / Power Link) */
module.exports = L.wrap(async function (req, res) {
  const id = String((req.query || {}).id || '').toLowerCase();
  const i = parseInt((req.query || {}).i, 10);
  if (!/^[a-f0-9]{6,32}$/.test(id) || !(i >= 0)) throw new L.HttpError(404, 'not_found', 'Escena no encontrada.');
  const row = await L.getPage('id', id);
  if (!row) throw new L.HttpError(404, 'not_found', 'Escena no encontrada.');
  const tpl = L.templateBySlug(row.plantilla);
  if (!tpl || tpl.kind !== 'power') throw new L.HttpError(404, 'not_found', 'Escena no encontrada.');
  if (L.pageState(row, Date.now()) === 'expired') throw new L.HttpError(410, 'expired', 'Esta página ya no está disponible.');
  const sc = (row.config && row.config.escenas || [])[i];
  const ct = sc && L.templateBySlug(sc.slug);
  /* puerta bloqueada por fecha: no se entrega antes (margen de zona horaria: el primer lugar del mundo en que ya es ese día) */
  const cfgR = row.config || {};
  if (sc && cfgR.modo === 'fecha') {
    let d = /^\d{4}-\d{2}-\d{2}$/.test(sc.fecha || '') ? sc.fecha : '';
    if (!d && /^\d{4}-\d{2}-\d{2}$/.test(cfgR.inicio || '')) { const x = new Date(cfgR.inicio + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + i); d = x.toISOString().slice(0, 10); }
    if (d && Date.now() < Date.parse(d + 'T00:00:00+14:00')) throw new L.HttpError(403, 'locked', 'Esta sorpresa todavía no se puede abrir.');
  }
  if (sc && ['carta', 'vale', 'mensaje'].indexOf(sc.tipo) >= 0) {
    return L.send(res, 200, { tipo: sc.tipo, label: sc.label || '', texto: sc.texto || '', enlace: sc.enlace || '' }, { 'Cache-Control': 'private, no-store' });
  }
  const html = ct ? L.loadTemplateHtml(ct.slug) : null;
  if (!html) throw new L.HttpError(404, 'not_found', 'Escena no encontrada.');
  L.sendHtml(res, 200, R.render(html, ct.kind, sc.cfg), { 'Cache-Control': 'private, max-age=120' });
});
