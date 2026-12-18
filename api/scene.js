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
  const html = ct ? L.loadTemplateHtml(ct.slug) : null;
  if (!html) throw new L.HttpError(404, 'not_found', 'Escena no encontrada.');
  L.sendHtml(res, 200, R.render(html, ct.kind, sc.cfg), { 'Cache-Control': 'private, max-age=120' });
});
