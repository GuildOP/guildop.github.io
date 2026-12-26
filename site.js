// Language and light mode. Runs before the page is drawn, and remembers the choice in this browser only.
(function () {
  var root = document.documentElement, store;
  try { store = window.localStorage; } catch (e) { store = {}; }
  root.dataset.theme = store.theme === 'light' ? 'light' : 'dark';
  document.addEventListener('DOMContentLoaded', function () {
    var sun = document.getElementById('sun'), menu = document.querySelector('.lang'), links = [].slice.call(menu.querySelectorAll('a'));
    // The English address sends each person to their language: the one they picked, or the first one of their browser that we speak.
    if (location.pathname === '/' && store.lang !== 'en') {
      var wanted = store.lang ? [store.lang] : navigator.languages || [navigator.language || 'en'];
      for (var i = 0; i < wanted.length; i++) {
        var full = wanted[i].toLowerCase(), short = full.split('-')[0];
        var link = links.filter(function (a) { return a.lang.toLowerCase() === full; })[0] || links.filter(function (a) { return a.lang.split('-')[0] === short; })[0];
        if (link) { if (link.lang !== 'en') location.replace(link.pathname + location.search + location.hash); break; }
      }
    }
    links.forEach(function (a) { a.addEventListener('click', function () { store.lang = a.lang; a.hash = location.hash; }); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
    function show() { sun.setAttribute('aria-pressed', root.dataset.theme === 'light'); }
    sun.onclick = function () { store.theme = root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; show(); };
    show();
  });
})();
