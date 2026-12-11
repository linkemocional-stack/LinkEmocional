/* Filtros y buscador para la pantalla "Elige tu diseño" (crear.html). Solo muestra u oculta tarjetas. */
(function () {
  var grid = document.getElementById('grid'); if (!grid) return;
  var st = { occ: '', dim: '', q: '' }, bar = null, built = false;
  var CHEV = '<svg class="cf-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var CK = '<svg class="cf-ck" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function info(w) {
    var chips = w.querySelectorAll('.chip'), b = w.querySelector('.tp b'), sm = w.querySelector('.tp small');
    return { tag: chips[0] ? chips[0].textContent.trim() : '', dim: chips[1] ? chips[1].textContent.trim() : '', text: ((b ? b.textContent : '') + ' ' + (sm ? sm.textContent : '')).toLowerCase() };
  }
  function closeAll() { [].forEach.call(document.querySelectorAll('.cf-dd.open'), function (d) { d.classList.remove('open'); d.querySelector('.cf-dd-list').hidden = true; d.querySelector('.cf-dd-btn').setAttribute('aria-expanded', 'false'); }); }
  function apply() {
    var n = 0;
    [].forEach.call(grid.querySelectorAll('.tpw'), function (w) {
      var i = info(w), ok = (!st.occ || i.tag === st.occ) && (!st.dim || i.dim === st.dim) && (!st.q || i.text.indexOf(st.q) >= 0);
      w.style.display = ok ? '' : 'none'; if (ok) n++;
    });
    var c = document.getElementById('crCount'); if (c) c.textContent = n + (n === 1 ? ' diseño' : ' diseños');
    var e = document.getElementById('crEmpty'); if (e) e.hidden = n > 0;
  }
  function build() {
    var ws = grid.querySelectorAll('.tpw'); if (!ws.length || built) return; built = true;
    var occ = {}; [].forEach.call(ws, function (w) { var t = info(w).tag; occ[t] = (occ[t] || 0) + 1; });
    var tags = Object.keys(occ).sort(function (a, b) { return occ[b] - occ[a]; });
    var h = '<div class="cf-bar"><div class="cf-dd" data-dd="occ"><button type="button" class="cf-dd-btn" aria-haspopup="listbox" aria-expanded="false"><span class="cf-dd-l">Ocasión</span><b id="crOccLabel">Todas</b>' + CHEV + '</button><ul class="cf-dd-list" role="listbox" hidden>';
    h += '<li tabindex="0" data-v="" class="on"><span>Todas</span><small>' + ws.length + '</small>' + CK + '</li>';
    tags.forEach(function (t) { h += '<li tabindex="0" data-v="' + esc(t) + '"><span>' + esc(t) + '</span><small>' + occ[t] + '</small>' + CK + '</li>'; });
    h += '</ul></div><div class="cf-seg" role="group" aria-label="Tipo de animación"><button type="button" class="on" data-dim="">Todos</button><button type="button" data-dim="2D">2D</button><button type="button" data-dim="3D">3D</button></div>';
    h += '<label class="cf-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="search" id="crQ" placeholder="Buscar diseño" autocomplete="off"></label>';
    h += '<span class="cf-count" id="crCount"></span></div>';
    bar = document.createElement('div'); bar.className = 'cat-filters cr-filters'; bar.innerHTML = h;
    grid.parentNode.insertBefore(bar, grid);
    var empty = document.createElement('div'); empty.id = 'crEmpty'; empty.hidden = true; empty.className = 'cat-empty';
    empty.innerHTML = '<b>No encontramos diseños con esos filtros</b><span>Prueba con otra ocasión o quita la búsqueda.</span>'; grid.parentNode.insertBefore(empty, grid.nextSibling);
    bar.addEventListener('click', function (e) {
      var d = e.target.closest('[data-dim]');
      if (d) { st.dim = d.getAttribute('data-dim'); [].forEach.call(bar.querySelectorAll('.cf-seg button'), function (x) { x.classList.toggle('on', x === d); }); apply(); return; }
      var btn = e.target.closest('.cf-dd-btn');
      if (btn) { var dd = btn.parentNode, open = !dd.classList.contains('open'); closeAll(); if (open) { dd.classList.add('open'); dd.querySelector('.cf-dd-list').hidden = false; btn.setAttribute('aria-expanded', 'true'); } e.stopPropagation(); return; }
      var li = e.target.closest('.cf-dd-list li');
      if (li) {
        st.occ = li.getAttribute('data-v'); [].forEach.call(bar.querySelectorAll('.cf-dd-list li'), function (x) { x.classList.toggle('on', x === li); });
        document.getElementById('crOccLabel').textContent = li.querySelector('span').textContent; closeAll(); apply();
      }
    });
    bar.addEventListener('keydown', function (e) { var li = e.target.closest && e.target.closest('.cf-dd-list li'); if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); li.click(); } });
    document.addEventListener('click', function (e) { if (!e.target.closest('.cf-dd')) closeAll(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
    document.getElementById('crQ').addEventListener('input', function () { st.q = this.value.trim().toLowerCase(); apply(); });
    apply();
  }
  new MutationObserver(function () { if (!built) build(); else if (bar) { /* se volvió a la lista */ apply(); } }).observe(grid, { childList: true });
  build();
})();
