'use strict';
const L = require('./_lib');
const R = require('../render-core.js');


// Íconos con los colores de Link Emocional (en vez de emojis básicos)
const SVG_DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="leg" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22"><stop offset="0" stop-color="#6fd6e8"/><stop offset=".55" stop-color="#8b6ff0"/><stop offset="1" stop-color="#b07cff"/></linearGradient></defs></svg>';
const IC = {
  ban: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2'
};
const ic = (n, stroke) => '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.15em;height:1.15em;vertical-align:-.2em;fill:none;stroke:' + (stroke || 'url(#leg)') + ';stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"><path d="' + IC[n] + '"/></svg>';
const HEART_BADGE = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:12px;height:12px;vertical-align:-2px;margin-right:5px"><defs><linearGradient id="lgh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fd6e8"/><stop offset="1" stop-color="#b07cff"/></linearGradient></defs><path fill="url(#lgh)" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = ms => new Date(ms).toLocaleDateString('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: '2-digit', year: 'numeric' });

const BASE_CSS = `*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{font-family:'Quicksand','Segoe UI',system-ui,sans-serif;color:#f2f0fb;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;
background:radial-gradient(circle at 15% -10%,rgba(139,111,240,.25),transparent 45%),linear-gradient(165deg,#050308,#0d0a1e 55%,#0c0818)}
.card{width:100%;max-width:420px;border-radius:26px;padding:28px 24px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);backdrop-filter:blur(8px)}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}
.chip{font-size:12px;font-weight:700;padding:7px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.25)}
h1{font-size:34px;line-height:1.1;margin:0 0 10px;font-weight:800;letter-spacing:-.01em}
p{margin:0 0 18px;color:#c9c2e6;line-height:1.55;font-size:15px}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;font-weight:800;font-size:15px;padding:15px 18px;border-radius:16px;color:#fff;background:linear-gradient(120deg,#25c26e,#1a9d57)}
.small{margin-top:18px;font-size:12px;color:#8f87ad;text-align:center}.small a{color:#b9a6ff}`;

function shell(title, body, extraCss) {
  return '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex,nofollow"><title>' + esc(title) + '</title><script src="/protection.js"></script>' +
    '<link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@500;700;800&display=swap" rel="stylesheet">' +
    '<style>' + BASE_CSS + (extraCss || '') + '</style></head><body>' + SVG_DEFS + body + '</body></html>';
}

function expiredPage(row, tpl) {
  const msg = encodeURIComponent('Hola! Mi página con ID ' + row.id + ' expiró y quiero reactivarla 💗');
  const wa = 'https://wa.me/' + L.WHATSAPP + '?text=' + msg;
  const css = `body{background:radial-gradient(circle at 20% 0,rgba(255,60,60,.28),transparent 50%),linear-gradient(165deg,#120305,#2a0507 60%,#0c0204)}
.card{border-color:rgba(255,90,90,.35);background:rgba(120,10,10,.22)}
.ico{width:58px;height:58px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:28px;background:linear-gradient(140deg,#e0322b,#8f1410);margin-bottom:18px}
h1 em{font-style:normal;color:#ff7a70}.note{border:1px solid rgba(255,90,90,.45);border-radius:14px;padding:12px 14px;font-size:13px;margin-bottom:14px;color:#ffd5d1}`;
  const pending = !row.is_permanent && (new Date(row.expires_at) - new Date(row.created_at) < 60000);   // guardada, aún sin pagar
  if (pending) {
    return shell('Aún no está lista · Link Emocional',
      '<main class="card"><div class="chips"><span class="chip">' + ic('clock') + ' AÚN NO ACTIVADA</span>' +
      '<span class="chip">' + esc(tpl ? tpl.emoji + ' ' + tpl.name : 'Link Emocional') + '</span></div>' +
      '<div class="ico">' + ic('clock', '#fff') + '</div><h1>Esta sorpresa todavía <em>no está lista</em></h1>' +
      '<p>Quien la creó aún no terminó de activarla. Vuelve a abrir este enlace en un rato.</p>' +
      '<div class="small">Hecho con <a href="/">Link Emocional</a></div></main>', css);
  }
  return shell('Página expirada · Link Emocional',
    '<main class="card"><div class="chips"><span class="chip">' + ic('ban') + ' PÁGINA EXPIRADA</span>' +
    '<span class="chip">' + esc(tpl ? tpl.emoji + ' ' + tpl.name : 'Link Emocional') + '</span>' +
    '<span class="chip">' + ic('cal') + ' Expiró el ' + fmtDate(new Date(row.expires_at).getTime()) + '</span></div>' +
    '<div class="ico">' + ic('clock', '#fff') + '</div><h1>Esta página ya no está <em>disponible</em></h1>' +
    '<p>Pídele a quien te la envió que la active nuevamente.</p>' +
    '<div class="note">Solo quien la creó puede reactivarla.</div>' +
    '<p style="font-size:13px;margin-bottom:10px">¿Sos el dueño? Escríbenos con el ID <b>' + esc(row.id) + '</b>.</p>' +
    '<a class="btn" href="' + esc(wa) + '" rel="noopener">Contactar por WhatsApp</a>' +
    '<div class="small">Hecho con <a href="/">Link Emocional</a></div></main>', css);
}

function notFoundPage() {
  return shell('No encontrada · Link Emocional',
    '<main class="card" style="text-align:center"><h1>Esta página no existe</h1>' +
    '<p>Revisa que el enlace esté completo o pide que te lo envíen de nuevo.</p>' +
    '<a class="btn" style="background:linear-gradient(120deg,#6fd6e8,#8b6ff0)" href="/">Ir a Link Emocional</a></main>');
}

// Etiqueta "Hecho con..." + cuenta regresiva (solo la ve quien creó la página en este dispositivo)
function badgeScript(row, serverNow) {
  const exp = new Date(row.expires_at).getTime();
  return '<script>(function(){var ID=' + JSON.stringify(row.id) + ',EXP=' + exp + ',SN=' + serverNow + ';' +
    'var off=SN-Date.now();function now(){return Date.now()+off}' +
    'var f="font:700 11px/1 Quicksand,system-ui,sans-serif;z-index:2147483000;position:fixed;text-decoration:none;color:#fff;";' +
    'var t=document.createElement("a");t.href="/";t.target="_blank";t.rel="noopener";t.innerHTML=' + JSON.stringify(HEART_BADGE + 'Hecho con Link Emocional') + ';' +
    't.style.cssText=f+"left:50%;transform:translateX(-50%);bottom:calc(4px + env(safe-area-inset-bottom,0px));opacity:.5;padding:4px 8px;white-space:nowrap;text-shadow:0 0 6px #000";' +
    'document.body.appendChild(t);' +
    'var own=false;try{own=!!localStorage.getItem("le_own_"+ID)}catch(e){}' +
    'if(own){var p=document.createElement("a");p.href="/listo.html?id="+ID;' +
    'p.style.cssText=f+"left:8px;top:calc(6px + env(safe-area-inset-top,0px));padding:7px 10px;border-radius:99px;background:rgba(20,10,40,.72);border:1px solid rgba(255,255,255,.25);backdrop-filter:blur(6px)";' +
    'document.body.appendChild(p);' +
    'function tick(){var s=Math.max(0,Math.floor((EXP-now())/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;' +
    'p.innerHTML=' + JSON.stringify(ic('clock', '#fff') + ' ') + '+[h,m,x].map(function(n){return(n<10?"0":"")+n}).join(":")}tick();setInterval(tick,1000)}' +
    'var left=EXP-now();if(left>0&&left<2147483000)setTimeout(function(){location.reload()},left+600);' +
    '})();</script>';
}


// ---- Candado y cuenta regresiva (premium: solo páginas permanentes) ----
const TZ_OK = ['-3', '-4', '-5', '-6', '1'];
function gateOpenAt(cfg) {
  if (!cfg || !/^\d{4}-\d{2}-\d{2}$/.test(cfg.gateDate || '')) return 0;
  const tm = /^(\d{2}):(\d{2})$/.exec(cfg.gateTime || '00:00') || [0, '00', '00'];
  const tz = TZ_OK.indexOf(String(cfg.gateTz)) >= 0 ? Number(cfg.gateTz) : -4;
  const p = cfg.gateDate.split('-').map(Number);
  return Date.UTC(p[0], p[1] - 1, p[2], Number(tm[1]), Number(tm[2])) - tz * 3600000;
}
const GATE_CSS = `body{background:radial-gradient(circle at 20% -10%,rgba(139,111,240,.32),transparent 50%),radial-gradient(circle at 90% 110%,rgba(111,214,232,.16),transparent 45%),linear-gradient(165deg,#07041a,#120a2e 60%,#0a0620)}
.card{text-align:center;padding:34px 22px 26px}.ico{width:60px;height:60px;border-radius:20px;margin:0 auto 18px;display:flex;align-items:center;justify-content:center;background:linear-gradient(140deg,#6fd6e8,#8b6ff0);box-shadow:0 10px 30px rgba(139,111,240,.4)}
h1{font-size:28px}h1 em{font-style:normal;background:linear-gradient(100deg,#6fd6e8,#b9a6ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.cd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:22px 0 6px}.cd div{border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);border-radius:16px;padding:13px 4px}
.cd b{display:block;font-size:30px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1}.cd span{display:block;margin-top:6px;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:#a79fcb;font-weight:700}
.when{font-size:13px;color:#a79fcb;margin:14px 0 0}.msg{margin:16px 0 0;font-size:15px;color:#e6e1ff;font-style:italic}`;
function countdownPage(openAt, cfg, serverNow) {
  const when = new Date(openAt).toLocaleString('es-BO', { timeZone: 'America/La_Paz', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const msg = (cfg.gateMsg || '').trim();
  const js = '<script>(function(){var T=' + openAt + ',off=' + serverNow + '-Date.now();function p(n){return(n<10?"0":"")+n}' +
    'function tick(){var s=Math.max(0,Math.floor((T-(Date.now()+off))/1000));if(s<=0){location.reload();return}' +
    'var d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),x=s%60,a=document.querySelectorAll(".cd b");' +
    'a[0].textContent=d;a[1].textContent=p(h);a[2].textContent=p(m);a[3].textContent=p(x)}tick();setInterval(tick,1000)})();</script>';
  return shell('Una sorpresa en camino',
    '<main class="card"><div class="ico">' + ic('clock', '#fff') + '</div>' +
    '<h1>Tu sorpresa se abre <em>pronto</em></h1><p style="margin:0">Alguien preparó algo especial para ti. Todavía no es el momento.</p>' +
    '<div class="cd"><div><b>0</b><span>días</span></div><div><b>00</b><span>horas</span></div><div><b>00</b><span>min</span></div><div><b>00</b><span>seg</span></div></div>' +
    '<div class="when">Se abre el ' + esc(when) + ' (hora de Bolivia)</div>' +
    (msg ? '<div class="msg">“' + esc(msg) + '”</div>' : '') +
    '</main>' + js, GATE_CSS);
}
// Candado genérico para los diseños que no traen el suyo
function lockOverlay(cfg) {
  const code = String(cfg.code || '').trim().toLowerCase();
  const css = '#leLock{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 20% 0,rgba(139,111,240,.35),transparent 55%),#0a0620;font-family:Quicksand,system-ui,sans-serif;color:#f2f0fb}' +
    '#leLock .b{width:100%;max-width:360px;text-align:center}#leLock .i{width:58px;height:58px;border-radius:19px;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;background:linear-gradient(140deg,#6fd6e8,#8b6ff0)}' +
    '#leLock h2{margin:0 0 6px;font-size:24px}#leLock p{margin:0 0 16px;color:#b9b2d9;font-size:14px}#leLock input{width:100%;font:inherit;font-size:17px;text-align:center;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#fff;outline:none}' +
    '#leLock button{margin-top:12px;width:100%;font:inherit;font-weight:800;padding:14px;border:0;border-radius:14px;color:#fff;background:linear-gradient(120deg,#8b6ff0,#6fd6e8);cursor:pointer}#leLock .e{height:18px;margin-top:8px;font-size:13px;color:#ff9a9a}';
  const lock = '<svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const html = '<div id="leLock"><div class="b"><div class="i">' + lock + '</div><h2>Esta sorpresa tiene candado</h2><p>' + esc(cfg.hint || 'Escribe el código para abrirla') + '</p>' +
    '<input id="leLockIn" autocomplete="off" autocapitalize="off" placeholder="Código"><button id="leLockBt" type="button">Abrir</button><div class="e" id="leLockEr"></div></div></div>';
  const js = '<script>(function(){var C=' + JSON.stringify(code) + ',i=document.getElementById("leLockIn"),e=document.getElementById("leLockEr");' +
    'function go(){if(i.value.trim().toLowerCase()===C){document.getElementById("leLock").remove()}else{e.textContent="Ese no es el código. Inténtalo de nuevo.";i.select()}}' +
    'document.getElementById("leLockBt").onclick=go;i.addEventListener("keydown",function(ev){if(ev.key==="Enter")go()});' +
    'try{document.documentElement.style.overflow="hidden"}catch(x){}var o=new MutationObserver(function(){if(!document.getElementById("leLock")){document.documentElement.style.overflow="";o.disconnect()}});o.observe(document.body,{childList:true});})();</script>';
  return '<style>' + css + '</style>' + html + js;
}

module.exports = L.wrap(async function (req, res) {
  const query = req.query || {};
  const id = query.id ? String(query.id).toLowerCase() : '';
  const slug = query.slug ? String(query.slug).toLowerCase() : '';
  let row = null;
  if (/^[a-f0-9]{6,32}$/.test(id)) row = await L.getPage('id', id);
  else if (/^[a-z0-9_-]{3,32}$/.test(slug)) row = await L.getPage('slug', slug);
  if (!row) return L.sendHtml(res, 404, notFoundPage());

  const tpl = L.templateBySlug(row.plantilla);
  const now = Date.now();
  if (L.pageState(row, now) === 'expired') return L.sendHtml(res, 200, expiredPage(row, tpl));

  const html = tpl ? L.loadTemplateHtml(tpl.kind === 'power' ? (tpl.player || 'power-player') : tpl.slug) : null;
  if (!html) return L.sendHtml(res, 500, shell('Error', '<main class="card"><h1>Diseño no disponible</h1><p>Escríbenos por WhatsApp y lo resolvemos.</p></main>'));

  const perm = L.pageState(row, now) === 'permanent';
  let cfg = row.config;
  if (cfg && typeof cfg === 'object') {
    // Candado y cuenta regresiva son Premium: solo cuentan en páginas permanentes
    if (!perm) { cfg = Object.assign({}, cfg, { lockOn: false, gateDate: '' }); }
    else {
      const at = gateOpenAt(cfg);
      if (at && at > now) return L.sendHtml(res, 200, countdownPage(at, cfg, now));
    }
  }
  let out = tpl.kind === 'power' ? R.render(html, 'st', L.powerMeta(row, tpl)) : R.render(html, tpl.kind, cfg);
  if (perm && cfg && cfg.lockOn && cfg.code && html.indexOf('id="lockIn"') < 0) {
    out = out.replace('</body>', function () { return lockOverlay(cfg) + '</body>'; });
  }
  if (perm) out = out.replace('<div class="made">Hecho con Link Emocional</div>', '');
  const base = L.baseUrl(req);
  const head = '<meta name="robots" content="noindex,nofollow"><meta property="og:type" content="website">' +
    '<meta property="og:title" content="Alguien te preparó una sorpresa 💗">' +
    '<meta property="og:description" content="' + (perm ? 'Abre este regalo digital.' : 'Abre este regalo digital hecho con Link Emocional.') + '">' +
    '<meta property="og:image" content="' + esc(base) + '/og-image.jpg">';
  out = out.replace('</head>', function () { return head + '</head>'; });
  if (!row.is_permanent) out = out.replace('</body>', function () { return badgeScript(row, now) + '</body>'; });
  L.sendHtml(res, 200, out);
});
