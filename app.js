/* Link Emocional — app.js (utilidades compartidas de las pantallas nuevas) */
(function () {
  var C = window.LE_CONFIG || {};
  C.PRECIO_ENLACE_USD = 1.49; C.ENLACE_COMBO_USD = 0; C.PROMO_TIKTOK = false; C.PROMO_REFERIDOS = false;   /* precios vigentes (anulan valores viejos de config.js) */
  var LE = window.LE = { cfg: C };

  /* ---------- fondo de estrellas (igual que el sitio) ---------- */
  LE.stars = function () {
    var cv = document.getElementById('stars'); if (!cv) return;
    var g = cv.getContext('2d'), W, H, S = [];
    function rs() { W = cv.width = innerWidth; H = cv.height = innerHeight; S = []; for (var i = 0; i < 90; i++) S.push([Math.random() * W, Math.random() * H, Math.random() * 1.4 + .3, Math.random() * 6.28]); }
    rs(); addEventListener('resize', rs);
    (function f(t) {
      g.clearRect(0, 0, W, H);
      for (var i = 0; i < S.length; i++) { var s = S[i]; g.globalAlpha = .15 + .5 * Math.abs(Math.sin(t / 1400 + s[3])); g.fillStyle = '#fff'; g.fillRect(s[0], s[1], s[2], s[2]); }
      requestAnimationFrame(f);
    })(0);
  };

  /* ---------- sesión (Supabase Auth) ---------- */
  var ok = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY && C.SUPABASE_URL.indexOf('TU-PROYECTO') < 0 && C.SUPABASE_ANON_KEY.indexOf('TU_ANON') < 0);
  var sb = null;
  try {
    if (ok && window.supabase) sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY,
      { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  } catch (e) { sb = null; }
  LE.sb = sb; LE.configured = !!sb;
  LE.session = function () {
    if (!sb) return Promise.resolve(null);
    return sb.auth.getSession().then(function (r) { return r.data && r.data.session; }, function () { return null; });
  };
  LE.token = function () { return LE.session().then(function (s) { return s ? s.access_token : null; }); };
  LE.clearLocal = function () {
    try {
      var rm = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && (k.indexOf('le_own_') === 0 || k === 'le_ids' || k === 'le_last' || k === 'le_draft')) rm.push(k);
      }
      rm.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { }
  };
  // Cerrar sesion: primero pasa a tu cuenta lo creado en este dispositivo, luego limpia el dispositivo
  LE.logout = function () {
    var claims = LE.myIds().map(function (id) {
      var k = LE.editKey(id);
      return k ? LE.api('/api/page?id=' + id, { method: 'POST', body: { edit_key: k } }).catch(function () { }) : null;
    });
    var wait = new Promise(function (r) { setTimeout(r, 2500); });
    return Promise.race([Promise.all(claims), wait])
      .then(function () { return sb ? sb.auth.signOut().catch(function () { }) : null; })
      .then(function () {
        LE.clearLocal();
        // por si no hubo internet y el servidor no pudo cerrar la sesión: se borra igual en este dispositivo
        try {
          var rm = [];
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && /^sb-.+-auth-token(-code-verifier)?$/.test(k)) rm.push(k);
          }
          rm.forEach(function (k) { localStorage.removeItem(k); });
        } catch (e) { }
      });
  };
  LE.signOut = LE.logout;
  LE.userName = function (s) {
    var u = (s && s.user) || {}, m = u.user_metadata || {};
    return m.full_name || m.name || (u.email || '').split('@')[0] || 'Usuario';
  };
  LE.quota = function () { return LE.api('/api/quota'); };
  // Solo rutas internas (evita redirecciones a otros sitios)
  LE.safeNext = function (n, dflt) {
    n = String(n || '');
    return /^[a-zA-Z0-9\-_./?=&%]+$/.test(n) && n.indexOf('//') < 0 && n.charAt(0) !== '/' ? n : (dflt || 'mis-paginas.html');
  };

  /* ---------- identificador anonimo de este navegador (para los limites) ---------- */
  LE.device = function () {
    try {
      var d = localStorage.getItem('le_device');
      if (!d || !/^[a-f0-9]{24}$/.test(d)) {
        var a = new Uint8Array(12); (window.crypto || window.msCrypto).getRandomValues(a);
        d = Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
        localStorage.setItem('le_device', d);
      }
      return d;
    } catch (e) { return null; }
  };
  LE.left = function (iso) {
    var h = Math.max(1, Math.ceil((new Date(iso) - Date.now()) / 3600000));
    return h >= 48 ? Math.ceil(h / 24) + ' días' : h + (h === 1 ? ' hora' : ' horas');
  };

  /* ---------- llamadas a la API ---------- */
  LE.api = function (path, o) {
    o = o || {};
    return LE.token().then(function (t) {
      var h = { 'Content-Type': 'application/json' };
      if (t) h.Authorization = 'Bearer ' + t;
      var dv = LE.device(); if (dv) h['x-device'] = dv;
      if (o.editKey) h['x-edit-key'] = o.editKey;
      return fetch(path, { method: o.method || 'GET', headers: h, body: o.body ? JSON.stringify(o.body) : undefined });
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (d) {
        if (!r.ok) { var e = new Error((d && d.message) || 'Ocurrió un error.'); e.status = r.status; e.data = d || {}; throw e; }
        return d;
      });
    });
  };

  /* ---------- reloj del servidor ---------- */
  var off = 0;
  LE.setNow = function (serverNow) { if (serverNow) off = serverNow - Date.now(); };
  LE.now = function () { return Date.now() + off; };
  LE.hms = function (ms) {
    var s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return [h, m, x].map(function (n) { return (n < 10 ? '0' : '') + n; }).join(':');
  };
  LE.hm = function (ms) {
    var s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return h + 'h ' + (m < 10 ? '0' : '') + m + 'm ' + (x < 10 ? '0' : '') + x + 's';
  };

  /* ---------- guardado local de las paginas creadas en este dispositivo ---------- */
  LE.remember = function (id, key) {
    try {
      localStorage.setItem('le_own_' + id, key);
      var l = JSON.parse(localStorage.getItem('le_ids') || '[]');
      if (l.indexOf(id) < 0) { l.unshift(id); localStorage.setItem('le_ids', JSON.stringify(l.slice(0, 50))); }
      localStorage.setItem('le_last', id);
    } catch (e) { }
  };
  LE.editKey = function (id) { try { return localStorage.getItem('le_own_' + id); } catch (e) { return null; } };
  LE.myIds = function () { try { return JSON.parse(localStorage.getItem('le_ids') || '[]'); } catch (e) { return []; } };
  LE.lastId = function () { try { return localStorage.getItem('le_last'); } catch (e) { return null; } };

  /* ---------- UI ---------- */
  LE.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var tt;
  LE.toast = function (msg, err) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
    t.className = 'toast on' + (err ? ' err' : ''); t.textContent = msg;
    clearTimeout(tt); tt = setTimeout(function () { t.className = 'toast' + (err ? ' err' : ''); }, 2800);
  };
  LE.copy = function (text) {
    function fb() {
      var a = document.createElement('textarea'); a.value = text; a.style.position = 'fixed'; a.style.opacity = '0';
      document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) { } a.remove(); LE.toast('Enlace copiado ✓');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { LE.toast('Enlace copiado ✓'); }, fb); else fb();
  };
  LE.wa = function (text) { return 'https://wa.me/' + C.WHATSAPP + '?text=' + encodeURIComponent(text); };
  LE.price = function (usd) { return { usd: '$' + Number(usd).toFixed(2), bob: 'Bs ' + Math.round(usd * (C.USD_BOB || 10)) }; };

  LE.header = function (active) {
    var h = document.getElementById('top'); if (!h) return;
    h.className = 'top';
    h.innerHTML = '<a class="brand" href="index.html"><img src="img/logo-mark.svg" alt=""><span>Link Emocional</span></a><nav>' +
      '<a href="crear.html"' + (active === 'crear' ? ' class="on"' : '') + '>Crear</a>' +
      '<a href="mis-paginas.html"' + (active === 'mis' ? ' class="on"' : '') + '>Mis páginas</a>' +
      '<button class="theme-btn" type="button" aria-label="Cambiar tema" title="Cambiar tema"><svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg><svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg></button><span id="nAuthBox"><a id="nAuth" class="cta" href="login.html">Iniciar sesión</a></span></nav>';
    LE.session().then(function (s) {
      if (!s) return;
      var name = LE.userName(s), email = (s.user && s.user.email) || '';
      var box = document.getElementById('nAuthBox'); if (!box) return;
      box.innerHTML = '<button class="usr" id="nUser" aria-haspopup="true"><span class="av">' + LE.esc(name.charAt(0).toUpperCase()) + '</span>' +
        '<span class="nm">' + LE.esc(name) + '</span><span>▾</span></button>' +
        '<div class="umenu hidden" id="uMenu"><div class="who"><small>Sesión iniciada como</small><b>' + LE.esc(email) + '</b></div>' +
        '<a href="mis-paginas.html">📂 Mis páginas</a><button id="uOut">🚪 Cerrar sesión</button></div>';
      var menu = document.getElementById('uMenu');
      document.getElementById('nUser').onclick = function (e) { e.stopPropagation(); menu.classList.toggle('hidden'); };
      document.addEventListener('click', function () { menu.classList.add('hidden'); });
      document.getElementById('uOut').onclick = function () {
        this.disabled = true; this.textContent = 'Cerrando…';
        LE.logout().then(function () { location.href = 'index.html'; });
      };
    });
  };

  LE.modal = function (html) {
    var m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = '<div class="sheet"><button class="close" aria-label="Cerrar">✕</button>' + html + '</div>';
    function close() { m.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    m.querySelector('.close').onclick = close;
    document.addEventListener('keydown', esc);
    document.body.appendChild(m);
    m.closeModal = close;
    return m;
  };

  /* ---------- ventana "hacer permanente" / "reactivar" (pago) ---------- */
  var COMBO = (C.ENLACE_COMBO_USD != null) ? Number(C.ENLACE_COMBO_USD) : 0.49;
  LE.openPermanent = function (o) {
    var linkOnly = !!o.linkOnly, LINK_ALONE = Number(C.PRECIO_ENLACE_USD || 1.49);
    var base = linkOnly ? LINK_ALONE : ((o.price != null && Number(o.price) > 0) ? Number(o.price) : (C.PRECIO_PERMANENTE_USD || 2.49));
    var url = o.url || (location.origin + '/p/' + o.id);
    var tk = C.TIKTOK ? '@' + C.TIKTOK : 'nuestro TikTok';
    var html = '<h2>' + (o.expired ? 'Reactiva tu página' : 'Haz tu página permanente') + '</h2>' +
      '<p class="muted" style="margin:0 0 14px">Se queda online para siempre, sin cuenta regresiva y sin la etiqueta de Link Emocional.</p>' +
      '<div class="ck-sum"><div><b>' + LE.esc(o.name || 'Tu página') + '</b><small>Pago único · sin suscripción</small></div><div class="ck-p"><strong id="ckBase"></strong><small id="ckBaseB"></small></div></div>' +
      '<ul class="ticks"><li>Nunca expira</li><li>Sigues pudiendo editarla</li><li>Sin marca de Link Emocional</li><li>Enlace y QR personalizado</li></ul>' +
      '<label class="ck-opt"><input type="checkbox" id="ckLink"><span><b>Enlace con tu nombre <em>Incluido</em></b><small>Un enlace corto y fácil de decir: <i>/s/tu-nombre</i> · <span id="ckLinkP"></span></small></span></label>' +
      '<div class="ck-slug" id="ckSlugRow" hidden><span class="mono">/s/</span><input class="in" id="ckSlug" maxlength="32" placeholder="tu-nombre" autocapitalize="off" autocomplete="off" spellcheck="false"></div>' +
      '<p class="ck-err" id="ckErr" hidden></p>' +
      '<div class="ck-total"><span>Total</span><div><strong id="ckTot"></strong><small id="ckTotB"></small></div></div>' +
      '<button class="btn" id="ckCard" hidden>Pagar con tarjeta</button>' +
      '<p class="ck-note" id="ckNote" hidden>Se activa al instante, desde cualquier país.</p>' +
      '<details class="ck-alt" id="ckAlt"><summary id="ckAltS">Prefiero pagar por QR o transferencia (Bolivia)</summary>' +
      '<p class="ck-how" id="ckHow">Te escribimos por WhatsApp con el QR. Pagas, nos mandas el comprobante con el ID <b>' + LE.esc(o.id) + '</b> y activamos tu página en minutos.</p>' +
      '<a class="btn wa" id="ckWa" target="_blank" rel="noopener" href="#">Pedir el QR por WhatsApp</a>' +
      (C.QR_PAGO ? '<details class="ck-qr"><summary>Ver QR de pago (Bolivia)</summary><img src="' + LE.esc(C.QR_PAGO) + '" alt="QR de pago"><p class="hint">Después del pago, envíanos el comprobante con el ID <b>' + LE.esc(o.id) + '</b>.</p></details>' : '') +
      '</details>';
    var m = LE.modal(html);
    function $(id) { return m.querySelector('#' + id); }
    function money(u) { var p = LE.price(u); return { usd: p.usd, bob: p.bob }; }
    function slugVal() { var v = ($('ckSlug').value || '').toLowerCase().replace(/[^a-z0-9_-]/g, ''); return v; }
    function render() {
      var on = $('ckLink').checked, tot = linkOnly ? LINK_ALONE : base + (on ? COMBO : 0), a = money(base), t = money(tot);
      $('ckBase').textContent = a.usd; $('ckBaseB').textContent = a.bob;
      $('ckLinkP').textContent = COMBO > 0 ? '+' + money(COMBO).usd + ' (después costaría ' + money(C.PRECIO_ENLACE_USD || 0.99).usd + ')' : 'Incluido gratis con tu página';
      $('ckSlugRow').hidden = !on;
      $('ckTot').textContent = t.usd; $('ckTotB').textContent = t.bob + ' · referencia';
      var sl = on ? slugVal() : '';
      var accion = o.expired ? 'reactivar' : 'hacer permanente';
      $('ckWa').href = LE.wa('Hola! Quiero ' + accion + ' mi página 💗\nID: ' + o.id + '\nDiseño: ' + (o.name || '') + '\n' + url +
        (sl ? '\nEnlace con mi nombre: /s/' + sl : '') + '\nTotal: ' + t.usd + ' (' + t.bob + ')');
    }
    function err(t) { var e = $('ckErr'); e.textContent = t || ''; e.hidden = !t; }
    $('ckLink').onchange = function () { err(''); render(); if (this.checked) $('ckSlug').focus(); };
    $('ckSlug').oninput = function () { var p = this.selectionStart; this.value = slugVal(); err(''); render(); };
    if (linkOnly) {
      m.querySelector('h2').textContent = 'Tu enlace con nombre';
      m.querySelector('p.muted').textContent = 'Un enlace corto y fácil de decir para tu página permanente.';
      var ul = m.querySelector('ul.ticks'); if (ul) ul.remove();
      m.querySelector('.ck-opt').style.display = 'none'; $('ckLink').checked = true;
      var nm = m.querySelector('.ck-sum b'); if (nm) nm.textContent = 'Enlace /s/tu-nombre';
    } else if (o.slug) { $('ckLink').checked = true; }
    if (o.slug) $('ckSlug').value = String(o.slug).toLowerCase().replace(/[^a-z0-9_-]/g, '');
    render();
    /* pago con tarjeta: solo aparece cuando el servidor ya tiene Dodo configurado */
    $('ckAlt').open = true; $('ckAltS').style.display = 'none'; $('ckWa').textContent = 'Pagar por WhatsApp';
    fetch('/api/checkout').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.enabled) return;
      $('ckAlt').open = false; $('ckAltS').style.display = ''; $('ckWa').textContent = 'Pedir el QR por WhatsApp';
      var b = $('ckCard'); b.hidden = false; $('ckNote').hidden = false;
      $('ckWa').className = 'btn ghost';
      b.onclick = function () {
        var sl = $('ckLink').checked ? slugVal() : '';
        if ($('ckLink').checked && sl.length < 3) return err('Escribe el nombre de tu enlace (mínimo 3 letras o números).');
        b.disabled = true; b.textContent = 'Abriendo el pago…'; err('');
        LE.api('/api/checkout', { method: 'POST', body: { id: o.id, slug: sl || undefined } }).then(function (r) {
          location.href = r.url;
        }).catch(function (e) { b.disabled = false; b.textContent = 'Pagar con tarjeta'; err(e.message); });
      };
    }).catch(function () {});
    return m;
  };

  document.addEventListener('DOMContentLoaded', function () { LE.stars(); });
})();
