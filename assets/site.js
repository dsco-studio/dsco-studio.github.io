// Dil secimi: ?lang=tr|en, sonra kayitli secim, sonra tarayici dili
(function () {
  var buttons = document.querySelectorAll('.lang button');
  function set(lang, keep) {
    document.body.classList.remove('tr', 'en');
    document.body.classList.add(lang);
    document.documentElement.lang = lang;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.set === lang ? 'true' : 'false'); });
    var t = document.body.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    if (keep) { try { localStorage.setItem('dsco-lang', lang); } catch (e) {} }
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.set, true); }); });
  var q = location.search.match(/lang=(tr|en)/), saved = null;
  try { saved = localStorage.getItem('dsco-lang'); } catch (e) {}
  var nav = (navigator.language || 'tr').toLowerCase();
  set(q ? q[1] : (saved || (nav.indexOf('tr') === 0 ? 'tr' : 'en')));
  var y = document.querySelectorAll('[data-year]');
  y.forEach(function (n) { n.textContent = new Date().getFullYear(); });
})();
