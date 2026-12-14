/* CSI welcome gate: the logo builds itself, then a spotlight opens onto the page. Once per visit. */
(function () {
  /* play on a fresh visit or a reload; skip when moving between pages of the site or going back */
  var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  var type = nav.type || (performance.navigation && performance.navigation.type === 1 ? 'reload' : 'navigate');
  var internal = false;
  try { internal = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
  if (type === 'back_forward' || (type !== 'reload' && internal)) return;
  /* always start a gated load at the top of the page */
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  var opened = false;
  var touched = false;
  var toTop = function () { if (!location.hash && !touched) window.scrollTo(0, 0); };
  toTop();
  addEventListener('pageshow', toTop);
  addEventListener('load', function () { if (!opened) toTop(); });
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var f = document.createElement('link');
  f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Great+Vibes&display=block';
  document.head.appendChild(f);
  var g = document.createElement('div');
  g.className = 'csi-gate';
  g.setAttribute('role', 'dialog');
  g.setAttribute('aria-label', 'Welcome to CSI Experiential');
  g.innerHTML = '<div class="g-wrap"><div class="g-halo"></div>' + "<svg class=\"g-logo\" viewBox=\"0 0 1000 1000\" role=\"img\" aria-label=\"CSI, social elegance\"><defs><clipPath id=\"gDisc\"><circle cx=\"500\" cy=\"500\" r=\"455\"/></clipPath><clipPath id=\"gScript\"><rect class=\"g-wipe\" x=\"280\" y=\"800\" width=\"460\" height=\"110\"/></clipPath><linearGradient id=\"gGl\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".55\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs><circle class=\"g-draw\" cx=\"500\" cy=\"500\" r=\"470\" stroke=\"#d6d6d6\" stroke-width=\"32\" pathLength=\"1\" transform=\"rotate(-90 500 500)\" style=\"--t:1s;--d:.3s\"/><circle class=\"g-draw\" cx=\"500\" cy=\"500\" r=\"442\" stroke=\"#9a999b\" stroke-width=\"20\" pathLength=\"1\" transform=\"rotate(-90 500 500)\" style=\"--t:1s;--d:.45s\"/><circle class=\"g-disc\" cx=\"500\" cy=\"500\" r=\"432\" fill=\"#f9cdf1\"/><path class=\"g-fill\" d=\"M500.0,154.0 L611.1,379.1 L859.5,415.2 L679.7,590.4 L722.2,837.8 L500.0,721.0 L277.8,837.8 L320.3,590.4 L140.5,415.2 L388.9,379.1Z\" fill=\"#fff\"/><path class=\"g-draw\" d=\"M500.0,122.0 L620.5,366.2 L889.9,405.3 L695.0,595.3 L741.0,863.7 L500.0,737.0 L259.0,863.7 L305.0,595.3 L110.1,405.3 L379.5,366.2Z\" stroke=\"#d4a33a\" stroke-width=\"7\" pathLength=\"1\" style=\"--t:1.2s;--d:1.1s\"/><path class=\"g-draw\" d=\"M500.0,135.0 L616.7,371.4 L877.6,409.3 L688.8,593.3 L733.4,853.2 L500.0,730.5 L266.6,853.2 L311.2,593.3 L122.4,409.3 L383.3,371.4Z\" stroke=\"#7b2fa0\" stroke-width=\"8\" pathLength=\"1\" style=\"--t:1.2s;--d:1.18s\"/><path class=\"g-draw\" d=\"M500.0,144.0 L614.0,375.1 L869.0,412.1 L684.5,591.9 L728.1,845.9 L500.0,726.0 L271.9,845.9 L315.5,591.9 L131.0,412.1 L386.0,375.1Z\" stroke=\"#b07ad0\" stroke-width=\"3\" pathLength=\"1\" style=\"--t:1.2s;--d:1.26s\"/><path class=\"g-draw\" d=\"M500.0,154.0 L611.1,379.1 L859.5,415.2 L679.7,590.4 L722.2,837.8 L500.0,721.0 L277.8,837.8 L320.3,590.4 L140.5,415.2 L388.9,379.1Z\" stroke=\"#d4a33a\" stroke-width=\"5\" pathLength=\"1\" style=\"--t:1.2s;--d:1.34s\"/><g fill=\"#41194a\" font-family=\"'Cormorant Garamond',Georgia,serif\" font-weight=\"700\"><text class=\"g-ltr\" style=\"--d:2.3s\" x=\"206\" y=\"640\" font-size=\"340\">C</text><text class=\"g-ltr\" style=\"--d:2.42s\" x=\"420\" y=\"640\" font-size=\"340\">S</text><text class=\"g-ltr\" style=\"--d:2.56s\" x=\"624\" y=\"618\" font-size=\"182\">I</text></g><path class=\"g-ray\" style=\"--k:0\" d=\"M657.0,378.0 L666.0,282.0 Q657.0,276.0 648.0,282.0Z\"/><path class=\"g-ray\" style=\"--k:1\" d=\"M638.3,390.5 L557.7,330.3 Q547.9,334.9 548.3,345.7Z\"/><path class=\"g-ray\" style=\"--k:2\" d=\"M675.5,390.0 L766.9,341.6 Q767.0,330.7 757.1,326.4Z\"/><path class=\"g-ray\" style=\"--k:3\" d=\"M647.5,419.6 L607.0,478.2 Q611.2,487.3 621.0,485.8Z\"/><path class=\"g-ray\" style=\"--k:4\" d=\"M667.1,419.2 L697.1,486.1 Q707.0,487.2 710.9,477.9Z\"/><text clip-path=\"url(#gScript)\" x=\"500\" y=\"868\" text-anchor=\"middle\" font-family=\"'Great Vibes',cursive\" font-size=\"72\" fill=\"#555\">...social elegance</text><g clip-path=\"url(#gDisc)\"><rect class=\"g-glint\" x=\"200\" y=\"0\" width=\"160\" height=\"1000\" fill=\"url(#gGl)\"/></g></svg>" +
    '<div class="g-words"><b>CSI Experiential</b><span>Creating experiences. Producing impact.</span></div></div>' +
    '<div class="g-prog"></div>';
  document.body.insertBefore(g, document.body.firstChild);
  document.documentElement.classList.add('gate-on');
  var t = 0;
  function mark() { if (opened) touched = true; }
  ['touchstart', 'wheel', 'keydown'].forEach(function (e) { addEventListener(e, mark, true); });
  function open() {
    if (opened) return; opened = true; clearTimeout(t);
    toTop();
    g.classList.add('open');
    document.documentElement.classList.remove('gate-on');
    window.dispatchEvent(new Event('csi:gate-open'));
    /* iPhones restore the old position once the page unlocks; pin it to the top again, then let the browser remember positions normally (for Back) */
    requestAnimationFrame(toTop); setTimeout(toTop, 80); setTimeout(toTop, 300);
    setTimeout(function () {
      ['touchstart', 'wheel', 'keydown'].forEach(function (e) { removeEventListener(e, mark, true); });
      try { history.scrollRestoration = 'auto'; } catch (e) {}
    }, 700);
    setTimeout(function () { g.remove(); }, 1100);
  }
  function play() { g.classList.add('play'); t = setTimeout(open, RM ? 900 : 4300); }
  /* no skip button */
  addEventListener('keydown', function (e) { if (e.key === 'Escape') open(); });
  window.__csiGate = true;
  var started = false;
  function go() { if (!started) { started = true; requestAnimationFrame(play); } }
  if (document.fonts && document.fonts.load) {
    Promise.all([document.fonts.load('700 100px "Cormorant Garamond"'), document.fonts.load('72px "Great Vibes"')]).then(go, go);
  }
  setTimeout(go, 1200); /* never wait long for fonts */
})();
