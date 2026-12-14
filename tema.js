/* Tema claro / oscuro: sigue al sistema hasta que eliges uno; se recuerda en este navegador. */
(function () {
  var b = document.querySelector('.tema'); if (!b) return;
  var raiz = document.documentElement;
  function actual() { return raiz.dataset.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') }
  function pinta() { var c = actual() === 'light'; b.textContent = c ? '☾' : '☀'; b.setAttribute('aria-pressed', c ? 'true' : 'false') }
  b.addEventListener('click', function () {
    var n = actual() === 'light' ? 'dark' : 'light'; raiz.dataset.theme = n;
    try { localStorage.setItem('oposican_tema', n) } catch (e) {}
    pinta();
  });
  pinta();
})();
