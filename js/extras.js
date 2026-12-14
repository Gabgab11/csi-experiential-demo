{
  /* logos turn to colour when touched (stay lit ~2s), hover handled in CSS */
  document.querySelectorAll('.strip').forEach(strip => {
    const timers = new WeakMap();
    strip.addEventListener('pointerdown', e => {
      const li = e.target.closest('.lg'); if (!li) return;
      strip.querySelectorAll('.lg.on').forEach(x => x !== li && x.classList.remove('on'));
      li.classList.add('on');
      clearTimeout(timers.get(li));
      timers.set(li, setTimeout(() => li.classList.remove('on'), 2200));
    });
  });
  /* giant footer wordmark fills the footer width exactly */
  const big = document.querySelector('.ftr .big'), fin = document.querySelector('.ftr .fin');
  if (big && fin) {
    const fit = () => { big.style.fontSize = '100px'; big.style.fontSize = (100 * fin.clientWidth / big.scrollWidth).toFixed(1) + 'px'; };
    new ResizeObserver(fit).observe(fin);
    document.fonts && document.fonts.ready.then(fit);
  }
  document.querySelectorAll('.ftr .totop').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }));
}
{
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* footer headline: split into words that rise in */
  document.querySelectorAll('.ftr h2.words').forEach(h => {
    let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.append(t); else { const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--w', i++); s.textContent = t; f.append(s); } }); c.replaceWith(f); }
      else walk(c);
    });
    walk(h);
  });
  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.x-rv,.ftr h2.words').forEach(el => io.observe(el));
  /* logo line speeds up with your scroll, then settles back to its calm pace */
  const lines = [...document.querySelectorAll('.strip .line')];
  const big = document.querySelector('.ftr .big');
  let lastY = scrollY, boost = 0, raf = 0;
  function tick() {
    raf = 0;
    boost *= .92;
    lines.forEach(l => { const a = l.getAnimations()[0]; if (a) a.playbackRate = 1 + boost; });
    if (big) { const r = big.getBoundingClientRect(); const p = Math.min(Math.max((innerHeight - r.top) / (r.height + innerHeight * .35), 0), 1); big.style.setProperty('--p', p.toFixed(3)); }
    if (boost > .02) raf = requestAnimationFrame(tick);
  }
  if (!RM) addEventListener('scroll', () => {
    const y = scrollY; boost = Math.min(boost + Math.abs(y - lastY) * .025, 6); lastY = y;
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  tick();
}

/* Back button on inner pages: returns to where the visitor was */
(function () {
  var p = location.pathname, home = /(^|\/)(index\.html)?$/.test(p);
  if (home) return;
  var b = document.createElement('a'); b.className = 'bk'; b.href = 'index.html';
  b.setAttribute('aria-label', 'Go back'); b.innerHTML = '<span>\u2190</span> Back';
  b.addEventListener('click', function (e) {
    var same = false; try { same = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (_) {}
    if (same && history.length > 1) { e.preventDefault(); history.back(); }
  });
  document.body.appendChild(b);
})();
