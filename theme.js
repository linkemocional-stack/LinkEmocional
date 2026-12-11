/* Link Emocional — selector de tema claro / oscuro (se guarda en este navegador) */
(function () {
  var KEY = 'le-theme', root = document.documentElement;
  function current() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function apply(t) {
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#0c0a1d' : '#fbf8f3');
    var bs = document.querySelectorAll('.theme-btn');
    for (var i = 0; i < bs.length; i++) {
      bs[i].setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      bs[i].setAttribute('title', t === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
      bs[i].setAttribute('aria-label', t === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.theme-btn');
    if (!b) return;
    var t = current() === 'dark' ? 'light' : 'dark';
    apply(t);
    try { localStorage.setItem(KEY, t); } catch (_) {}
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY && e.newValue) apply(e.newValue === 'dark' ? 'dark' : 'light'); });
  document.addEventListener('DOMContentLoaded', function () { apply(current()); });
  apply(current());
})();
