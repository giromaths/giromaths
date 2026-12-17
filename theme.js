/* GiroMaths : thème clair / sombre + figure du bandeau des séquences (2026-12-17) */
(function () {
  var d = document.documentElement, t = null;
  try { t = localStorage.getItem('giro-theme'); } catch (e) {}
  d.dataset.theme = t || (window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  var GEO = '<svg class="geo" viewBox="0 0 520 225" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><path class="d" pathLength="1" d="M90 190L300 30L440 190Z"/><path class="d d2" pathLength="1" d="M153 142L372 142"/><path class="d d3" pathLength="1" d="M300 30V190"/><text x="296" y="22">A</text><text x="60" y="205">B</text><text x="445" y="205">C</text><text x="128" y="150">M</text><text x="378" y="150">N</text></svg>';
  function init() {
    var hero = document.querySelector('.seq-hero');
    if (hero && !hero.querySelector('.geo')) hero.insertAdjacentHTML('afterbegin', GEO);
    var b = document.createElement('button');
    b.className = 'theme-toggle'; b.type = 'button';
    b.innerHTML = '<span class="s">🌙 Mode sombre</span><span class="l">☀️ Mode clair</span>';
    b.onclick = function () {
      var n = d.dataset.theme === 'dark' ? 'light' : 'dark';
      d.dataset.theme = n;
      try { localStorage.setItem('giro-theme', n); } catch (e) {}
    };
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
