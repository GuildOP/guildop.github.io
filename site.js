// Language and light mode. Runs before the page is drawn, and remembers the choice in this browser only.
(function () {
  var root = document.documentElement, store;
  try { store = window.localStorage; } catch (e) { store = {}; }
  root.lang = store.lang || (/^fr/i.test(navigator.language) ? 'fr' : 'en');
  root.dataset.theme = store.theme === 'light' ? 'light' : 'dark';
  document.addEventListener('DOMContentLoaded', function () {
    var sun = document.getElementById('sun'), buttons = document.querySelectorAll('[data-lang]');
    function show() {
      sun.setAttribute('aria-pressed', root.dataset.theme === 'light');
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === root.lang); });
    }
    sun.onclick = function () { store.theme = root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; show(); };
    buttons.forEach(function (b) { b.onclick = function () { store.lang = root.lang = b.dataset.lang; show(); }; });
    show();
  });
})();
