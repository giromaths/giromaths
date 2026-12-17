/* GiroMaths : thème clair / sombre + figure du bandeau des séquences (2026-12-17) */
(function () {
  var d = document.documentElement, t = null;
  // Mode sombre seulement sur les pages relues une à une (les autres pages gardent leur thème clair, sans bouton)
  var OK = /(^|\/)(index|3eme|4eme|5eme|6eme|brevet|concours|culture|enigmes|podcasts|methode|vers-lycee|lycee-1ere|lycee-2nde|lycee-terminale|lycee-stmg|prepa-[a-z0-9-]+)\.html$|\/$|\/(3eme|4eme|5eme|6eme)\/[^\/]+\/index\.html$/.test(location.pathname);
  if (!OK) return;
  try { t = localStorage.getItem('giro-theme'); } catch (e) {}
  d.dataset.theme = t || (window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  var GEO = '<svg class="geo" viewBox="0 0 520 225" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><path class="d" pathLength="1" d="M90 190L300 30L440 190Z"/><path class="d d2" pathLength="1" d="M153 142L372 142"/><path class="d d3" pathLength="1" d="M300 30V190"/><text x="296" y="22">A</text><text x="60" y="205">B</text><text x="445" y="205">C</text><text x="128" y="150">M</text><text x="378" y="150">N</text></svg>';
  // En mode sombre, éclaircit les couleurs de niveau/rubrique posées en ligne (--accent, --c) pour garder des textes lisibles
  var VARS = ['--accent', '--c'];
  function recolor() {
    var dark = d.dataset.theme === 'dark';
    document.querySelectorAll('[style*="--accent:"],[style*="--c:"]').forEach(function (el) {
      VARS.forEach(function (v) {
        var o = el.getAttribute('data-o' + v);
        if (o === null) {
          var cur = el.style.getPropertyValue(v).trim();
          if (!/^#[0-9a-f]{3,8}$/i.test(cur)) return;
          o = cur; el.setAttribute('data-o' + v, o);
        }
        el.style.setProperty(v, dark ? 'color-mix(in srgb,' + o + ' 68%,#fff)' : o);
      });
    });
  }
  function init() {
    var hero = document.querySelector('.seq-hero');
    if (hero && !hero.querySelector('.geo')) hero.insertAdjacentHTML('afterbegin', GEO);
    var b = document.createElement('button');
    b.className = 'theme-toggle'; b.type = 'button';
    b.innerHTML = '<span class="s">🌙 Mode sombre</span><span class="l">☀️ Mode clair</span>';
    b.onclick = function () {
      var n = d.dataset.theme === 'dark' ? 'light' : 'dark';
      d.dataset.theme = n;
      recolor();
      try { localStorage.setItem('giro-theme', n); } catch (e) {}
    };
    document.body.appendChild(b);
    recolor();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
