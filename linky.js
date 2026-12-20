/* Linky · el asistente de Link Emocional. Sin IA externa: ideas, guías y respuestas propias. */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('embed') === '1' || window.__linky) return;
  window.__linky = true;
  var D = window.LINKY_DATA;
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  (D ? Promise.resolve() : load('linky-data.js').then(function () { return load('linky-faq.js'); })).then(function () { D = window.LINKY_DATA; init(); }).catch(function () {});

  function init() {
    /* ---------------- utilidades ---------------- */
    var STOP = 'el la los las un una unos unas de del al a en y o u que se me te mi tu su por para con sin como cual cuales es son ser soy eres hay muy mas ya no si lo le les mis tus sus este esta esto estos estas ese esa eso quiero quisiera necesito puedo puede podria podrias dime dame ayuda ayudame favor porfa porfavor hola'.split(' ');
    function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
    var SUF = ['amiento', 'ciones', 'cion', 'mente', 'ando', 'iendo', 'ados', 'adas', 'ado', 'ada', 'idos', 'idas', 'ido', 'ida', 'ar', 'er', 'ir', 'os', 'as', 'es', 's', 'o', 'a'];
    function stem(w) { if (w.length <= 4) return w; for (var i = 0; i < SUF.length; i++) { var f = SUF[i]; if (w.length - f.length >= 4 && w.slice(-f.length) === f) return w.slice(0, -f.length); } return w; }
    function toks(t) { return norm(t).split(' ').filter(function (w) { return w && STOP.indexOf(w) < 0; }).map(stem); }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function pick(a, key) {
      var u = pick.u || (pick.u = {}), h = u[key] || (u[key] = []), n = 0, i;
      do { i = Math.floor(Math.random() * a.length); n++; } while (h.indexOf(i) >= 0 && n < 30 && h.length < a.length);
      h.push(i); if (h.length > Math.min(12, a.length - 1)) h.shift(); return a[i];
    }
    function md(t) {
      var out = [], lines = String(t).split('\n'), list = null;
      lines.forEach(function (l) {
        var raw = esc(l).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>').replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, '$1<i>$2</i>')
          .replace(/\[([^\]]+)\]\(((?:[a-z0-9_\-\/.?=&#]+|https:\/\/wa\.me\/[0-9?=a-zA-Z%&]*))\)/g, '<a href="$2">$1</a>');
        var m = /^- (.*)/.exec(raw), n = /^(\d+)\. (.*)/.exec(raw);
        if (m || n) { var tag = m ? 'ul' : 'ol'; if (list !== tag) { if (list) out.push('</' + list + '>'); out.push('<' + tag + '>'); list = tag; } out.push('<li>' + (m ? m[1] : n[2]) + '</li>'); }
        else { if (list) { out.push('</' + list + '>'); list = null; } out.push(raw === '' ? '<br>' : '<p>' + raw + '</p>'); }
      });
      if (list) out.push('</' + list + '>');
      return out.join('');
    }

    /* ---------------- contexto ---------------- */
    var path = location.pathname.split('/').pop() || 'index.html';
    var PAGE = /crear/.test(path) ? 'crear' : /estudio/.test(path) ? 'estudio' : /listo/.test(path) ? 'listo' : /mis-paginas/.test(path) ? 'mis' : /index|^$/.test(path) ? 'home' : 'site';
    var TPLS = null, TCACHE = null;
    function tpls() { if (TCACHE) return TCACHE; return (TCACHE = fetch('templates.json').then(function (r) { return r.json(); }).then(function (d) { TPLS = d.templates; return TPLS; }).catch(function () { TPLS = []; return TPLS; })); }
    tpls();
    function tplBy(slug) { return (TPLS || []).filter(function (t) { return t.slug === slug; })[0]; }
    function curSlug() { var q = new URLSearchParams(location.search); return q.get('t') || ''; }
    var S = (function () { try { return JSON.parse(sessionStorage.getItem('linky') || '{}'); } catch (e) { return {}; } })();
    function saveS() { try { sessionStorage.setItem('linky', JSON.stringify({ name: S.name, motivo: S.motivo, tono: S.tono, greeted: S.greeted })); } catch (e) {} }
    var LAST = null;   /* ultimo campo de texto enfocado */
    function labelOf(el) {
      var f = el.closest('.fld,.fl,div'); var l = f && f.querySelector('label,.l,.st-lbl');
      var t = (l && l.textContent) || el.getAttribute('aria-label') || el.placeholder || '';
      return t.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40);
    }
    function kindOf(label, el) {
      var n = norm(label);
      if (/titul|encabez|asunto/.test(n)) return 'titulo';
      if (/firma|de parte|despedida|remitente/.test(n)) return 'firma';
      if (/para quien|nombre|apodo|destinat/.test(n)) return 'nombre';
      if (/mensaje|carta|texto|final|dedicat|descrip|frase|cuerpo|historia|palabras|nota|razon|deseo|poema/.test(n)) return 'mensaje';
      return el && el.tagName === 'TEXTAREA' ? 'mensaje' : 'corto';
    }
    document.addEventListener('focusin', function (e) {
      var el = e.target; if (!el || !el.matches || !el.matches('input[type=text],input:not([type]),textarea')) return;
      if (el.closest('#linky')) return;
      var label = labelOf(el); LAST = { el: el, label: label, kind: kindOf(label, el) };
      hint();
    });

    /* ---------------- datos auxiliares ---------------- */
    var MOT = D.motivos, byId = {}; MOT.forEach(function (m) { byId[m.id] = m; m._t = toks(m.n + ' ' + m.w); });
    var TON = { romantico: ['romantic', 'enamor', 'cariñ', 'carin', 'amoroso', 'tierno', 'dulce', 'cursi'], divertido: ['divertid', 'gracios', 'chistos', 'humor', 'broma', 'risa', 'comico', 'jugueton'], emotivo: ['emotiv', 'sentiment', 'llorar', 'profund', 'sincero', 'emocion', 'conmov'] };
    function detTono(t) { var n = norm(t); for (var k in TON) { if (TON[k].some(function (w) { return n.indexOf(norm(w)) >= 0; })) return k; } return ''; }
    function detMotivo(t) {
      var q = toks(t), best = null, bs = 0;
      MOT.forEach(function (m) { var s = 0, head = toks(m.w.split(' ').slice(0, 3).join(' ')); q.forEach(function (w) { if (m._t.indexOf(w) >= 0) s += head.indexOf(w) >= 0 ? 3 : 1; }); if (s > bs) { bs = s; best = m; } });
      return bs ? best : null;
    }
    function detName(t) { var m = /(?:se llama|su nombre es|nombre es|llamad[oa])\s+([A-Za-zÁÉÍÓÚÑáéíóúñ]{2,20})/i.exec(t); return m ? m[1].replace(/^./, function (c) { return c.toUpperCase(); }) : ''; }
    function fill(s, name) {
      if (name) return s.replace(/\{n\}(.)/g, function (x, c) { return name + ', ' + c.toLowerCase(); });
      return s.replace(/\{n\}(.)/g, function (x, c) { return c.toUpperCase(); });
    }
    function fmtPrice(u) { var C = window.LE_CONFIG || {}; return '$' + Number(u).toFixed(2) + ' (≈ Bs ' + Math.round(u * (C.USD_BOB || 10)) + ')'; }

    /* ---------------- generador de ideas ---------------- */
    function genMessage(m, tono, name, short) {
      var key = m.id;
      if (tono && tono !== 'x' && (tono === 'romantico' && !m.rom)) tono = 'emotivo';
      if (short) return fill(pick(m.m, key + 'm') + (Math.random() < .5 ? '. ' + pick(m.z, key + 'z') : ''), name).replace('{n}', '');
      var T = tono && D.tonos[tono], op = (T && Math.random() < .6) ? pick(T.o, tono + 'o') : pick(m.a, key + 'a');
      var c1 = pick(m.c, key + 'c'), c2 = Math.random() < .6 ? pick(m.c, key + 'c') : '';
      if (c2 === c1) c2 = '';
      var cl = (T && Math.random() < .7) ? pick(T.z, tono + 'z') : pick(m.z, key + 'z');
      return fill(op, name) + ' ' + c1 + (c2 ? ' ' + c2 : '') + '\n\n' + cl.replace('{n}', '');
    }
    function genTitle(m, name) {
      var base = pick(m.m, m.id + 't');
      if (name && Math.random() < .4) return pick(['Para ' + name, name + ', esto es para ti', 'Hoy es para ti, ' + name], 'tn');
      return base;
    }
    function genFirma() { return pick(D.firmas, 'firma'); }

    /* ---------------- motor de respuestas ---------------- */
    var FAQ = D.faq, IDF = {}, TITLES = {
      'seccion': 'Para qué sirve esta sección', 'guia-diseno': 'Guía de este diseño', 'candado': 'Candado', 'cuenta-regresiva': 'Cuenta regresiva', 'qr-personalizado': 'QR personalizado y tarjeta', 'mis-paginas-guia': 'Qué pasa con mis páginas', 'pagos-paises': 'Países y pagos', 'cal-tema': 'Temas del calendario',
      'que-es': 'Qué es Link Emocional', 'como-creo': 'Cómo creo mi página', 'gratis': 'La prueba gratis', 'expira': 'Qué pasa a las 16 horas', 'permanente': 'Cómo hago permanente', 'precios': 'Cuánto cuesta', 'niveles': 'Qué incluye cada nivel', 'enlace-nombre': 'Enlace con mi nombre', 'compartir': 'Cómo comparto', 'editar': 'Cómo edito después', 'fotos': 'Fotos', 'musica': 'Música', 'diseno': '¿Qué diseño elijo?', '2d3d': '2D o 3D', 'celular': 'Celular o PC', 'cuenta': 'Cuenta', 'limite': 'Límite de páginas', 'reembolso': 'Reembolsos', 'privacidad': 'Privacidad', 'contacto': 'Hablar con una persona', 'error': 'Algo no funciona', 'regalo-nombre': 'Ideas de regalo', 'cal-que': 'Calendario Pro', 'cal-ideas': 'Ideas para los días', 'cal-fecha': 'Apertura por fecha', 'pow-que': 'Power Link', 'pow-libre': 'Cómo uso el Diseño libre', 'pow-contador': 'El contador', 'pow-boton': 'Botón sorpresa', 'pow-efectos': 'Efectos de partículas', 'pow-ideas': 'Ideas para armar mi Power Link', 'pro-precio': 'Precio de los Pro', 'pro-activar': 'Cómo se activa un Pro', 'pro-musica': 'Música y fotos en los Pro', 'cal-personalizar': 'Guíame con el Calendario Pro', 'pow-personalizar': 'Guíame con el Power Link', 'pro-diferencia': 'Calendario o Power Link', 'pro-editar': 'Editar mi Pro después', 'pro-compartir': 'Cómo comparto un Pro', 'pow-animacion': 'Animaciones', 'pow-plantillas': 'Plantillas del Diseño libre', 'pow-capas': 'Capas y deshacer', 'cuando-enviar': 'Cuándo lo envío', 'musica-elegir': 'Qué canción elijo', 'fotos-tips': 'Consejos de fotos', 'movil-estudio': 'Estudio en el celular'
    };
    var VOC = {};
    FAQ.forEach(function (f) { f._s = {}; toks(f.k).forEach(function (w) { f._s[w] = 1; VOC[w] = (VOC[w] || 0) + 1; }); });
    Object.keys(VOC).forEach(function (w) { IDF[w] = Math.log(1 + FAQ.length / VOC[w]); });
    function bestFaq(text) {
      var q = toks(text).filter(function (w) { return VOC[w]; }), tot = 0; if (!q.length) return [];
      q.forEach(function (w) { tot += IDF[w]; });
      var r = FAQ.map(function (f) { var s = 0; q.forEach(function (w) { if (f._s[w]) s += IDF[w]; }); return { f: f, s: s / tot, raw: s }; })
        .filter(function (x) { return x.raw > 0; }).sort(function (a, b) { return b.s - a.s || b.raw - a.raw; });
      return r.slice(0, 3);
    }
    function dyn(a) {
      var C = window.LE_CONFIG || {};
      if (a.indexOf('{{precios}}') >= 0) {
        var N = C.NIVELES || [], l = N.map(function (n) { return '- **' + n.nombre + '**: desde ' + fmtPrice(n.min); }).join('\n');
        a = 'Los precios son **únicos** (sin mensualidad) y dependen del diseño:\n' + (l || '- Mira la sección [Planes](index.html#planes)') + '\n\nEl **enlace con tu nombre es gratis** al hacer permanente tu página. Todos los precios se ven en dólares y en bolivianos en [Planes](index.html#planes).';
      }
      if (a.indexOf('{{preciospro}}') >= 0) {
        var cal = tplBy('calendario-pro'), pw = tplBy('power-link');
        a = 'Productos Pro (pago único):\n- **Calendario Pro**: ' + (cal ? fmtPrice(cal.price) : 'mira el estudio') + '. Hasta 31 días, cada uno con un diseño distinto.\n- **Power Link**: ' + (pw ? fmtPrice(pw.price) : 'mira el estudio') + '. Hasta 12 escenas con editor libre.\n\nSe guardan desde el [estudio](estudio.html?t=power-link) y se activan con el pago.';
      }
      return a;
    }

    /* ---------------- interfaz ---------------- */
    var css = document.createElement('style');
    css.textContent = [
      '#linky,#linky *{box-sizing:border-box;font-family:Figtree,"Segoe UI",system-ui,sans-serif}',
      '#lk-fab{position:fixed;left:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:58;display:flex;align-items:center;gap:8px;height:54px;padding:0 4px;border:0;background:none;cursor:pointer;transition:bottom .25s}',
      '#lk-fab .dot{position:relative;width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#6fd6e8,#8b6ff0 70%,#b07cff);display:grid;place-items:center;box-shadow:0 10px 26px rgba(80,60,200,.45),inset 0 1px 0 rgba(255,255,255,.4)}',
      '#lk-fab .dot::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:2px solid rgba(139,111,240,.45);animation:lkp 2.6s ease-out infinite}',
      '@keyframes lkp{0%{transform:scale(.88);opacity:.9}100%{transform:scale(1.3);opacity:0}}',
      '#lk-fab svg{width:26px;height:26px;fill:#fff}',
      '#lk-fab .tag{background:#1b1540;color:#fff;font-weight:800;font-size:13px;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.18);box-shadow:0 6px 18px rgba(0,0,0,.3);white-space:nowrap;animation:lkin .5s}',
      '@keyframes lkin{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}',
      '#lk-hint{position:fixed;left:14px;z-index:58;max-width:min(78vw,300px);background:#1b1540;color:#fff;font:700 13px/1.3 Figtree,sans-serif;padding:10px 14px;border-radius:16px;border:1px solid rgba(255,255,255,.2);box-shadow:0 8px 22px rgba(0,0,0,.35);cursor:pointer;animation:lkin .35s}',
      '#lk-hint b{color:#7fdcf0}',
      '#lk-pn{position:fixed;z-index:70;left:0;right:0;bottom:0;height:min(78vh,640px);display:none;flex-direction:column;background:#120e2b;color:#f3efff;border-radius:22px 22px 0 0;border:1px solid rgba(255,255,255,.14);box-shadow:0 -12px 50px rgba(0,0,0,.5)}',
      '#lk-pn.on{display:flex;animation:lkup .28s ease}',
      '@keyframes lkup{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}',
      '@media(min-width:700px){#lk-pn{left:16px;right:auto;bottom:16px;width:392px;height:min(620px,calc(100vh - 32px));border-radius:22px}}',
      '#lk-hd{display:flex;align-items:center;gap:11px;padding:14px 14px 12px;border-bottom:1px solid rgba(255,255,255,.1)}',
      '#lk-hd .av{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#6fd6e8,#8b6ff0);display:grid;place-items:center;flex:none}#lk-hd .av svg{width:22px;height:22px;fill:#fff}',
      '#lk-hd b{display:block;font-size:16px}#lk-hd small{color:#a99fcf;font-weight:600;font-size:12px}',
      '#lk-hd .x{margin-left:auto;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:none;color:#fff;font-size:18px;cursor:pointer}',
      '#lk-ms{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}',
      '.lk-b{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14.5px;line-height:1.45;animation:lkin .3s}',
      '.lk-b p{margin:0 0 6px}.lk-b p:last-child{margin:0}.lk-b ul,.lk-b ol{margin:4px 0 6px 18px;padding:0}.lk-b li{margin:2px 0}.lk-b a{color:#7fdcf0;font-weight:700}.lk-b code{background:rgba(255,255,255,.12);padding:1px 6px;border-radius:6px}',
      '.lk-b.bot{align-self:flex-start;background:#221b4a;border-bottom-left-radius:5px}',
      '.lk-b.me{align-self:flex-end;background:linear-gradient(135deg,#6fd6e8,#8b6ff0);color:#10101f;font-weight:600;border-bottom-right-radius:5px}',
      '.lk-b.idea{background:#2b2160;border:1px solid rgba(139,111,240,.5);font-size:15px}',
      '.lk-b.idea p{white-space:pre-wrap}',
      '.lk-dots{display:flex;gap:4px;padding:4px 2px}.lk-dots i{width:7px;height:7px;border-radius:50%;background:#a99fcf;animation:lkd 1s infinite}.lk-dots i:nth-child(2){animation-delay:.15s}.lk-dots i:nth-child(3){animation-delay:.3s}',
      '@keyframes lkd{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}',
      '.lk-ch{display:flex;flex-wrap:wrap;gap:7px;align-self:flex-start;max-width:96%}',
      '.lk-ch button,.lk-ac button{font:700 13px Figtree,sans-serif;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);color:#f3efff;border-radius:999px;padding:8px 13px;cursor:pointer}',
      '.lk-ch button:active,.lk-ac button:active{transform:scale(.96)}',
      '.lk-ac{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.lk-ac button{padding:6px 11px;font-size:12.5px}.lk-ac .pri{background:linear-gradient(135deg,#6fd6e8,#8b6ff0);color:#10101f;border-color:transparent}',
      '#lk-in{display:flex;gap:8px;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(255,255,255,.1)}',
      '#lk-in input{flex:1;min-width:0;font:600 15px Figtree,sans-serif;color:#fff;background:#1d1745;border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:11px 15px;outline:none}',
      '#lk-in button{width:44px;height:44px;border-radius:50%;border:0;background:linear-gradient(135deg,#6fd6e8,#8b6ff0);cursor:pointer;display:grid;place-items:center}#lk-in button svg{width:20px;height:20px;fill:#10101f}',
      'html[data-linky-open] #lk-fab,html[data-linky-open] #lk-hint{display:none}'
    ].join('');
    document.head.appendChild(css);
    var SPARK = '<svg viewBox="0 0 24 24"><path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z"/></svg>';
    var root = document.createElement('div'); root.id = 'linky';
    root.innerHTML = '<button id="lk-fab" type="button" aria-label="Abrir Linky, tu guía"><span class="dot">' + SPARK + '</span></button>' +
      '<div id="lk-pn" role="dialog" aria-label="Linky, asistente de Link Emocional"><div id="lk-hd"><span class="av">' + SPARK + '</span><div><b>Linky</b><small>Tu guía en Link Emocional</small></div><button class="x" type="button" aria-label="Cerrar">✕</button></div><div id="lk-ms"></div><form id="lk-in"><input type="text" placeholder="Escríbeme tu duda o pide ideas…" autocomplete="off" maxlength="200"><button type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24"><path d="M3 20l18-8L3 4v6l11 2-11 2z"/></svg></button></form></div>';
    document.body.appendChild(root);
    var fab = root.querySelector('#lk-fab'), pn = root.querySelector('#lk-pn'), ms = root.querySelector('#lk-ms'), inp = root.querySelector('#lk-in input'), form = root.querySelector('#lk-in');
    var pending = null, lastIdea = null;

    function scroll() { ms.scrollTop = ms.scrollHeight; }
    function bubble(cls, html) { var d = document.createElement('div'); d.className = 'lk-b ' + cls; d.innerHTML = html; ms.appendChild(d); scroll(); return d; }
    function chips(list) {
      if (!list || !list.length) return;
      var d = document.createElement('div'); d.className = 'lk-ch';
      list.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = function () { d.remove(); user(c); }; d.appendChild(b); });
      ms.appendChild(d); scroll();
    }
    function waBtn() { var d = document.createElement('div'); d.className = 'lk-ch'; var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Escribir por WhatsApp'; b.onclick = function () { window.open(D.wa, '_blank'); }; d.appendChild(b); ms.appendChild(d); scroll(); }
    function typing(then, delay) {
      var d = document.createElement('div'); d.className = 'lk-b bot'; d.innerHTML = '<div class="lk-dots"><i></i><i></i><i></i></div>'; ms.appendChild(d); scroll();
      setTimeout(function () { d.remove(); then(); }, delay || (350 + Math.random() * 350));
    }
    function say(text, ch, extra) { typing(function () { bubble('bot', md(dyn(text))); if (extra) extra(); chips(ch); }); }
    function user(t) { bubble('me', esc(t)); respond(t); }

    /* mostrar una idea con acciones */
    function showIdea(kind, m, tono, name, opts) {
      opts = opts || {};
      var text = kind === 'titulo' ? genTitle(m, name) : kind === 'firma' ? genFirma() : genMessage(m, tono, name, opts.short);
      lastIdea = { kind: kind, m: m, tono: tono, name: name, text: text };
      typing(function () {
        var b = bubble('bot idea', '<p>' + esc(text) + '</p>');
        var ac = document.createElement('div'); ac.className = 'lk-ac';
        function add(t, fn, c) { var x = document.createElement('button'); x.type = 'button'; x.textContent = t; if (c) x.className = c; x.onclick = fn; ac.appendChild(x); }
        var canUse = LAST && LAST.el && LAST.el.isConnected;
        if (canUse) add('Usar en «' + LAST.label.slice(0, 18) + '»', function () { useIdea(text); }, 'pri');
        add('Copiar', function () { copy(text); });
        add('Otra idea', function () { showIdea(kind, m, tono, name, opts); });
        if (kind === 'mensaje') { add('Más corta', function () { showIdea('mensaje', m, tono, name, { short: true }); }); }
        if (kind === 'mensaje' && D.tonos) { add('Otro tono', function () { pending = { type: 'tono', m: m, name: name }; askTono(m); }); }
        b.appendChild(ac); scroll();
      });
    }
    function useIdea(text) {
      if (!LAST || !LAST.el || !LAST.el.isConnected) return copy(text);
      var el = LAST.el, max = el.maxLength > 0 ? el.maxLength : 0, v = text;
      if (max && v.length > max) { v = v.slice(0, max); var i = Math.max(v.lastIndexOf('. '), v.lastIndexOf('.')); if (i > max * .5) v = v.slice(0, i + 1); }
      el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
      say('Listo, lo puse en **' + LAST.label + '**. Edítalo a tu gusto para que suene a ti.', ['Otra idea', 'Gracias']);
      if (window.matchMedia('(max-width:699px)').matches) close();
    }
    function copy(text) {
      var done = function () { bubble('bot', md('Copiado. Pégalo donde quieras.')); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
      function fallback() { var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) { bubble('bot', md('No pude copiarlo; mantén presionado el texto para copiarlo.')); } t.remove(); }
    }
    function askMotivo(next, intro) {
      pending = { type: 'motivo', next: next };
      say(intro || '¿Para qué ocasión es?', MOT.map(function (m) { return m.n; }));
    }
    function askTono(m) {
      var opts = [];
      if (m.rom) opts.push('Romántico'); opts.push('Divertido'); opts.push('Emotivo'); opts.push('Sin preferencia');
      say('¿Con qué tono lo quieres?', opts);
    }
    function flowIdea(m, tono, name, kind) {
      S.motivo = m.id; if (tono) S.tono = tono; if (name) S.name = name; saveS();
      showIdea(kind || 'mensaje', m, tono || S.tono || '', name || S.name || '');
    }
    function flowDisenos(m) {
      S.motivo = m.id; saveS();
      tpls().then(function () {
        var items = (D.disenos[m.id] || []).map(function (s) { return tplBy(s); }).filter(Boolean);
        if (!items.length) return say('Mira el [catálogo](index.html#disenos) y filtra por tipo.');
        typing(function () {
          bubble('bot', md('Para **' + m.n.toLowerCase() + '** te recomiendo estos diseños:\n' + items.map(function (t) { return '- [' + esc(t.name) + '](crear.html?t=' + t.slug + ') · ' + (t.dim || '') + (t.tag ? ' · ' + t.tag : ''); }).join('\n') + '\n\nToca uno para abrirlo.'));
          chips(['Ideas de mensaje para esto', 'Otra ocasión']);
        });
      });
    }
    function flowEstructura(m) {
      var map = { cumple: 'cumple', aniversario: 'aniversario', teamo: 'declaracion', propuesta: 'declaracion', perdon: 'perdon', mama: 'mama', papa: 'mama', amistad: 'amistad', extrano: 'distancia', gracias: 'amistad' };
      var k = map[m.id] || 'sorpresa', arr = D.estructuras[k];
      S.motivo = m.id; saveS();
      say('Esta es una estructura que funciona muy bien para **' + m.n.toLowerCase() + '** (cada punto es una escena):\n' + arr.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n') + '\n\nEn el Power Link la armas con el **Diseño libre**, o mezclas con nuestros diseños.', ['Otra estructura', 'Cómo uso el Diseño libre', 'Ideas de mensaje para esto']);
    }
    function flowCalIdeas() {
      var arr = D.diasIdeas.slice(); for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
      var pick8 = arr.slice(0, 8).map(function (s) { return s.replace(/^Día \d+: /, ''); });
      say('Ideas para llenar los días (usa las que quieras):\n' + pick8.map(function (x) { return '- ' + x.charAt(0).toUpperCase() + x.slice(1); }).join('\n'), ['Otras ideas', 'Cómo funciona el calendario', 'Ideas de mensaje']);
    }
    function flowGuia() {
      tpls().then(function () {
        var t = tplBy(curSlug());
        if (!t) return say('Aún no elegiste un diseño. Dime **para qué ocasión** es y te recomiendo.', ['¿Qué diseño elijo?']);
        var groups = (t.groups || []).map(function (g) { return g.title; }).filter(Boolean);
        var nf = 0; (t.groups || []).forEach(function (g) { nf += (g.fields || []).length; });
        var txt = '**' + t.name + '**' + (t.desc ? ': ' + t.desc : '') + '\n\n';
        if (groups.length) txt += 'Esto puedes personalizar:\n' + (t.groups || []).filter(function (g) { return g.title; }).map(function (g) { var fl = (g.fields || []).map(function (f) { return f.label; }).filter(Boolean).slice(0, 5).join(', '); return '- **' + g.title + '**' + (fl ? ': ' + fl : '') + (g.prem ? ' (Premium, se activa al hacerla permanente)' : ''); }).join('\n') + '\n\n';
        txt += 'Mi consejo:\n1. Empieza por los **textos principales** (título y mensaje).\n2. Luego sube tus **fotos** (mejor verticales y con buena luz).\n3. Cambia la **música** al final.\n4. Toca **Vista previa** antes de crear.';
        say(txt, ['Ideas de mensaje', 'Fotos', 'Música', 'Cómo publico']);
      });
    }

    var SECC = [
      [/candado/, 'El **Candado** pide un código antes de abrir tu página. Tú eliges el código y una pista (por ejemplo «nuestra fecha especial»). Es **Premium**: funciona cuando tu página es permanente, sin costo extra. En la prueba gratis no se ve.'],
      [/cuenta regresiva/, 'La **Cuenta regresiva** bloquea tu página hasta una fecha y hora. Antes de esa hora, quien abra el enlace solo ve el reloj y tu mensaje de espera; el contenido ni siquiera se envía. Perfecto para un cumpleaños a medianoche. Es **Premium** (página permanente).'],
      [/musica|cancion|audio/, 'Aquí eliges la **música de fondo**. En la prueba gratis se usa la del diseño; al hacerla permanente puedes subir tu propia canción. Elige una que signifique algo para ustedes.'],
      [/foto|imagen|galeria|recuerdo/, 'Aquí van tus **fotos**. Mejor verticales, con buena luz y de momentos que se recuerden con cariño. En la prueba gratis puedes subir hasta 3.'],
      [/enlace|link|boton/, 'En esta sección puedes poner un **enlace o botón** (por ejemplo a una canción de Spotify o YouTube). Es Premium: se activa al hacer permanente tu página.'],
      [/color|tema|estilo|fondo|apariencia/, 'Aquí cambias el **estilo visual**: colores, fondo y apariencia. Elige uno que combine con la persona y con la ocasión.'],
      [/dato|general|titulo|nombre|texto|mensaje|carta|final|portada/, 'Aquí van los **textos principales**: para quién es, el título y tu mensaje. Escríbelo como si hablaras con esa persona; las frases cortas y sinceras emocionan más.']
    ];
    function flowSeccion() {
      var el = LAST && LAST.el && LAST.el.isConnected ? LAST.el : null, g = el && el.closest('details,.grp,.st-sec,fieldset');
      if (!g) { var o = document.querySelector('details[open] > summary'); g = o ? o.parentNode : null; }
      var tt = g ? ((g.querySelector('summary,legend,h2,h3') || {}).textContent || '') : '';
      var n = norm(tt), r = null; SECC.forEach(function (x) { if (!r && x[0].test(n)) r = x[1]; });
      if (!g || !r) return say('Toca un campo o abre una sección y te explico para qué sirve y qué poner. También puedes pedirme **Guía de este diseño** para ver todo lo que se puede personalizar.', ['Guía de este diseño', 'Ideas de mensaje']);
      say('**' + tt.replace(/Premium|Opcional/gi, '').trim() + '**\n\n' + r, ['Ideas de mensaje', 'Fotos', 'Música', 'Cómo publico']);
    }
    function flowCampo() {
      if (!LAST || !LAST.el || !LAST.el.isConnected) return say('Toca primero un campo de texto y te doy ideas para ese campo.', ['Ideas de mensaje']);
      var m = byId[S.motivo];
      if (!m) { pending = { type: 'motivo', next: 'campo' }; return say('Para darte buenas ideas dime **la ocasión**:', MOT.map(function (x) { return x.n; })); }
      var kind = LAST.kind;
      if (kind === 'nombre') return say('En «' + LAST.label + '» va un nombre o apodo. Un apodo cariñoso suele emocionar más que el nombre completo.', ['Ideas de mensaje']);
      if (kind === 'titulo') return showIdea('titulo', m, '', S.name || '');
      if (kind === 'firma') return showIdea('firma', m, '', '');
      if (kind === 'corto') return showIdea('titulo', m, '', S.name || '');
      showIdea('mensaje', m, S.tono || '', S.name || '');
    }
    function tip(kind) {
      var a = D.tipsCampo[kind]; say('**Consejos para ' + ({ foto: 'las fotos', musica: 'la música', mensaje: 'tu mensaje', titulo: 'el título' }[kind]) + '**\n' + a.map(function (x) { return '- ' + x; }).join('\n'), kind === 'mensaje' ? ['Ideas de mensaje'] : ['Cómo hago permanente']);
    }

    /* ---------------- decidir la respuesta ---------------- */
    function respond(text) {
      var n = norm(text), nm = detName(text); if (nm) { S.name = nm; saveS(); }
      /* respuestas a preguntas pendientes */
      var mo = detMotivo(text), tn = detTono(text);
      if (/otra ocasion|cambiar ocasion/.test(n)) return askMotivo(pending && pending.next || 'idea');
      if (pending && pending.type === 'motivo') {
        var chosen = MOT.filter(function (m) { return norm(m.n) === n; })[0] || mo;
        if (chosen) { var nx = pending.next; pending = null; return after(nx, chosen); }
      }
      if (pending && pending.type === 'tono') {
        var tt = /romant/.test(n) ? 'romantico' : /diverti/.test(n) ? 'divertido' : /emotiv/.test(n) ? 'emotivo' : /sin pref|neutral|cualquiera/.test(n) ? 'x' : tn;
        if (tt) { var pm = pending.m, pnm = pending.name; pending = null; S.tono = tt === 'x' ? '' : tt; saveS(); return showIdea('mensaje', pm, S.tono, pnm || S.name || ''); }
      }
      /* atajos exactos */
      if (/^otra idea$|^otra$|^otras ideas$|^mas ideas$|^dame otra$/.test(n)) {
        if (lastIdea) return showIdea(lastIdea.kind, lastIdea.m, lastIdea.tono, lastIdea.name);
        if (/otras ideas/.test(n)) return flowCalIdeas();
        return askMotivo('idea');
      }
      if (/ideas de mensaje para esto/.test(n) && byId[S.motivo]) return flowIdea(byId[S.motivo], S.tono, S.name, 'mensaje');
      if (/^otra estructura$/.test(n)) return askMotivo('estructura', 'Elige otra ocasión:');
      if (/ideas para (este|el) campo|ideas para /.test(n) && LAST && /ideas para/.test(n) && !/dias|calendario|armar|power/.test(n)) return flowCampo();
      if (/guia de este diseno|guia del diseno|sobre este diseno|que tiene este diseno/.test(n)) return flowGuia();
      if (/^fotos?$|consejos.*fotos/.test(n)) return tip('foto');
      if (/^musica$|consejos.*musica/.test(n)) return tip('musica');
      if (/^como publico|como publicar/.test(n)) return say('Cuando termines, toca el botón **Crear página** (abajo). Te lleva a la pantalla «¡Lista!» con tu enlace para compartir. Lo pruebas gratis 16 horas y luego lo haces permanente.', ['Qué pasa a las 16 horas', 'Cómo hago permanente']);
      if (/^gracias$|^ok$|^listo$|^vale$/.test(n)) return say(D.charla[1].a);
      /* ideas */
      var wantsIdea0 = /\b(idea|ideas|mensaje|mensajes|frase|frases|dedicatoria|dedicatorias|carta|escribir|redactar|redacta|palabras|que le (pongo|escribo|digo)|que pongo|que escribo|que digo|inspirac|texto|titulo|firma)\b/.test(n) && !/como (uso|pongo musica|subo)|cuanto|precio/.test(n);
      var wantsIdea = wantsIdea0 || (!!mo && /(quiero|necesito|busco|algo|hazme|haz|dame|ayuda|regalo|sorpresa|gracioso|romantic|emotiv|divertid|bonito|lindo)/.test(n) && !/diseno|plantilla|precio|cuanto|calendario|power/.test(n));
      if (!wantsIdea && mo && n.split(' ').length <= 8 && !/\?|diseno|plantilla|precio|cuanto|calendario|power|como|que es/.test(n)) wantsIdea = true;
      var wantsDesign = /(que|cual) (diseno|plantilla)|diseno (elijo|me|recom)|recomiend|recomienda|elegir (un )?diseno|que regalo|sugier/.test(n) || FAQ[0] && /ayudame a elegir/.test(n);
      var wantsStruct = /(armar|estructura|guion|escenas|que escenas|como armo|organizar).*(power|escena|sorpresa|presentacion)|ideas para armar|estructura/.test(n);
      var wantsCal = /ideas.*(dias|calendario)|que pongo.*(dia|calendario)|cada dia/.test(n);
      if (wantsCal) return flowCalIdeas();
      if (wantsStruct) { if (mo) return flowEstructura(mo); return askMotivo('estructura', 'Te propongo una estructura. ¿Para qué ocasión es?'); }
      if (wantsDesign) { if (mo) return flowDesenos2(mo); return askMotivo('diseno', 'Con gusto. ¿Para qué ocasión es?'); }
      if (wantsIdea) {
        var kind = /titulo/.test(n) ? 'titulo' : /firma/.test(n) ? 'firma' : /frase corta|cortito|corto|breve/.test(n) ? 'corto' : 'mensaje';
        if (!mo && LAST && LAST.kind && /campo|este|aqui/.test(n)) return flowCampo();
        if (!mo && byId[S.motivo] && /otra|mas|nueva/.test(n)) mo = byId[S.motivo];
        if (mo) {
          if (kind === 'corto') { S.motivo = mo.id; saveS(); return showIdea('mensaje', mo, tn, nm || S.name || '', { short: true }); }
          if (kind === 'mensaje' && !tn && !S.tono && !/sin pref/.test(n)) { S.motivo = mo.id; saveS(); pending = { type: 'tono', m: mo, name: nm || S.name || '' }; return askTono(mo); }
          return flowIdea(mo, tn, nm, kind);
        }
        return askMotivo(kind === 'titulo' ? 'titulo' : kind === 'firma' ? 'firma' : 'idea', 'Claro. ¿Para qué ocasión necesitas el mensaje?');
      }
      if (/^(hola|holi|hey|buenas|buenos dias|buenas tardes|buenas noches|que tal|saludos)\b/.test(n) && n.split(' ').length < 4) return say('¡Hola! Soy **Linky** ✨ Puedo darte ideas de mensajes, ayudarte a elegir diseño y resolver dudas. ¿Por dónde empezamos?', ['Ideas para un mensaje', '¿Qué diseño elijo?', 'Cuánto cuesta']);
      /* chips = titulos exactos */
      for (var id0 in TITLES) { if (norm(TITLES[id0]) === n) return answer(FAQ.filter(function (f) { return f.id === id0; })[0]); }
      /* precios sin mencionar Pro */
      if (/(cuanto|precio|costo|cuesta|vale)/.test(n) && !/(pro|calendario|power|libre)/.test(n)) return answer(FAQ.filter(function (f) { return f.id === 'precios'; })[0]);
      if (/(cuanto|precio|costo|cuesta|vale)/.test(n) && /(pro|calendario|power)/.test(n)) return answer(FAQ.filter(function (f) { return f.id === 'pro-precio'; })[0]);
      var direct = /que cancion|que musica elijo|cancion recomendada/.test(n) ? 'musica-elegir' : /contador|tiempo juntos en vivo/.test(n) ? 'pow-contador' : /boton sorpresa/.test(n) ? 'pow-boton' : /(efecto|particula)/.test(n) ? 'pow-efectos' : /(animacion|animar)/.test(n) ? 'pow-animacion' : /(capas|deshacer)/.test(n) ? 'pow-capas' : '';
      if (direct) return answer(FAQ.filter(function (f) { return f.id === direct; })[0]);
      /* guia por producto */
      if (/(calendario)/.test(n) && /(personaliz|ayuda|ayudame|guia|armar|armo|hacer|crear|como)/.test(n) && !/(precio|cuesta|cuanto)/.test(n)) return answer(FAQ.filter(function (f) { return f.id === 'cal-personalizar'; })[0]);
      if (/(power)/.test(n) && /(personaliz|ayuda|ayudame|guia|armar|armo|hacer|crear|como)/.test(n) && !/(precio|cuesta|cuanto)/.test(n)) return answer(FAQ.filter(function (f) { return f.id === 'pow-personalizar'; })[0]);
      if (/(diferencia|cual es mejor|cual elijo)/.test(n) && /(calendario|power)/.test(n)) return answer(FAQ.filter(function (f) { return f.id === 'pro-diferencia'; })[0]);
      /* FAQ */
      var r = bestFaq(text);
      if (r.length && r[0].s >= .45 && (!r[1] || r[0].s - r[1].s >= .12 || r[0].raw >= r[1].raw * 1.25)) return answer(r[0].f);
      if (r.length && r[0].s >= .3) {
        say('Creo que preguntas por alguna de estas. ¿Cuál?', r.map(function (x) { return TITLES[x.f.id] || x.f.id; }));
        return;
      }
      /* charla */
      for (var i = 0; i < D.charla.length; i++) { var c = D.charla[i]; if (toks(c.k).some(function (w) { return toks(text).indexOf(w) >= 0; })) return say(c.a, ['Ideas para un mensaje', '¿Qué diseño elijo?', 'Cuánto cuesta']); }
      /* titulos de FAQ escritos tal cual (chips) */
      for (var id in TITLES) { if (norm(TITLES[id]) === n) return answer(FAQ.filter(function (f) { return f.id === id; })[0]); }
      say('No estoy seguro de haber entendido. Puedo darte **ideas de mensajes**, ayudarte a **elegir diseño**, o resolver dudas de precios, música, fotos y del Calendario Pro y Power Link.\n\nSi es algo muy específico, escríbenos y te ayudamos.', ['Ideas para un mensaje', '¿Qué diseño elijo?', 'Cuánto cuesta', 'Hablar con una persona']);
    }
    function flowDesenos2(m) { return flowDisenos(m); }
    function after(next, m) {
      if (next === 'diseno') return flowDisenos(m);
      if (next === 'estructura') return flowEstructura(m);
      if (next === 'calideas') return flowCalIdeas();
      S.motivo = m.id; saveS();
      if (next === 'titulo') return flowIdea(m, '', S.name, 'titulo');
      if (next === 'firma') return flowIdea(m, '', S.name, 'firma');
      if (next === 'campo') return flowCampo();
      pending = { type: 'tono', m: m, name: S.name || '' }; askTono(m);
    }
    function answer(f) {
      if (f.act === 'disenos') { return askMotivo('diseno', f.a); }
      if (f.act === 'estructuras') { return askMotivo('estructura', f.a); }
      if (f.act === 'calideas') { return flowCalIdeas(); }
      if (f.act === 'guia') { return flowGuia(); }
      if (f.act === 'seccion') { return flowSeccion(); }
      say(f.a, f.chips, f.act === 'wa' ? waBtn : null);
    }

    /* ---------------- apertura, saludo y sugerencias ---------------- */
    function greet() {
      if (ms.children.length) return;
      var ch;
      if (PAGE === 'crear' && curSlug()) {
        tpls().then(function () {
          var t = tplBy(curSlug()), nm = t ? t.name : 'tu diseño';
          say('¡Hola! Soy **Linky**. Estás armando **' + nm + '**. Te explico qué lleva cada sección, te doy ideas para tus textos y te digo qué poner en cada campo. Toca cualquier campo y pídeme ideas, o abre una sección y pregúntame para qué sirve.', ['Guía de este diseño', 'Para qué sirve esta sección', 'Ideas de mensaje', 'Candado', 'Cómo publico']);
        });
        return;
      }
      if (PAGE === 'estudio') {
        var pw = /power/.test(curSlug()) || /power/.test(document.title.toLowerCase());
        say('¡Hola! Soy **Linky**. Estás en el estudio del **' + (pw ? 'Power Link' : 'Calendario Pro') + '**. Te ayudo a decidir qué poner, con ideas de mensajes y estructuras.', pw ? ['Ideas para armar mi Power Link', 'Cómo uso el Diseño libre', 'Ideas de mensaje', 'Cómo se activa un Pro'] : ['Ideas para los días del calendario', 'Ideas de mensaje', 'Cómo funciona el calendario', 'Cómo se activa un Pro']);
        return;
      }
      if (PAGE === 'listo') return say('¡Hola! Soy **Linky**. Tu página está lista. Te ayudo a compartirla, a personalizar tu QR o a hacerla permanente.', ['Cómo comparto', 'QR personalizado y tarjeta', 'Qué pasa a las 16 horas', 'Cómo hago permanente']);
      if (PAGE === 'mis') return say('¡Hola! Soy **Linky**. Aquí ves tus páginas: gratis (16 h), pendientes de pago y permanentes. Te explico qué hacer con cada una.', ['Qué pasa con mis páginas', 'Cómo hago permanente', 'Cómo edito después']);
      say('¡Hola! Soy **Linky**, tu guía en Link Emocional. Te ayudo con **ideas de mensajes**, a **elegir el diseño** perfecto y a resolver cualquier duda.', ['Ideas para un mensaje', '¿Qué diseño elijo?', 'Cuánto cuesta', 'Cómo funciona', 'Calendario Pro y Power Link']);
    }
    function open() {
      document.documentElement.setAttribute('data-linky-open', '1'); pn.classList.add('on'); removeHint(); greet();
      if (!matchMedia('(max-width:699px)').matches) setTimeout(function () { inp.focus(); }, 50);
    }
    function close() { document.documentElement.removeAttribute('data-linky-open'); pn.classList.remove('on'); }
    fab.onclick = open; root.querySelector('.x').onclick = close;
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pn.classList.contains('on')) close(); });
    form.onsubmit = function (e) { e.preventDefault(); var t = inp.value.trim(); if (!t) return; inp.value = ''; user(t); };
    window.linkyOpen = open;

    /* pista flotante al enfocar un campo */
    var hintEl = null, hinted = {}, hintT = 0;
    function removeHint() { if (hintEl) { hintEl.remove(); hintEl = null; } clearTimeout(hintT); }
    function hint() {
      if (pn.classList.contains('on') || !LAST || LAST.kind === 'nombre' || !LAST.label) return;
      var key = PAGE + '|' + LAST.label; if (hinted[key]) return; hinted[key] = 1;
      removeHint(); hintEl = document.createElement('div'); hintEl.id = 'lk-hint';
      hintEl.innerHTML = 'Ideas para <b>«' + esc(LAST.label) + '»</b>. Toca aquí';
      hintEl.style.bottom = (parseInt(fab.style.bottom || '16', 10) + 66) + 'px';
      hintEl.onclick = function () { open(); setTimeout(function () { user('Ideas para este campo'); }, 400); };
      root.appendChild(hintEl); hintT = setTimeout(removeHint, 6000);
    }

    /* evitar tapar botones fijos de la parte baja de la página */
    function adjust() {
      var b = 16, els = document.querySelectorAll('.st-bar,#bar'), best = 0;
      [].forEach.call(els, function (e) { var cs = getComputedStyle(e); if (cs.position === 'fixed' && !e.hidden && e.offsetHeight) best = Math.max(best, e.offsetHeight); });
      var bc = document.getElementById('bCreate'); if (bc) { var p = bc; while (p && p !== document.body) { if (getComputedStyle(p).position === 'fixed') { if (p.offsetHeight < 140) best = Math.max(best, p.offsetHeight); break; } p = p.parentElement; } }
      b = best ? best + 14 : 16; fab.style.bottom = 'calc(' + b + 'px + env(safe-area-inset-bottom,0px))';
    }
    adjust(); setInterval(adjust, 1200); addEventListener('resize', adjust);

    /* etiqueta "Linky" la primera vez */
    try {
      if (!sessionStorage.getItem('linky-tag')) {
        var tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = 'Linky · tu guía'; fab.appendChild(tag);
        sessionStorage.setItem('linky-tag', '1'); setTimeout(function () { tag.remove(); }, 6500);
      }
    } catch (e) {}
  }
})();
