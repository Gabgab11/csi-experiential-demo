{
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);

  /* hero photos slowly dissolve to the next */
  document.querySelectorAll('.fade').forEach(box => {
    box.innerHTML = box.dataset.fade.split(',').map((k, i) => `<img src="img/${k}.jpg" alt=""${i ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`).join('');
    const imgs = [...box.children]; let i = 0;
    imgs[0].classList.add('on');
    if (!RM) setInterval(() => { if (document.hidden) return; imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on'); }, 6500);
  });

  /* intro words */
  const W = $('lw');
  W.innerHTML = W.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
  const words = [...W.children];

  /* scroll-linked motion */
  const nav = document.querySelector('.nav.over'), hero = $('hh'), strip = $('pstrip'), quote = $('qband');
  const clamp = v => Math.min(Math.max(v, 0), 1);
  let ticking = false;
  function update() {
    ticking = false;
    const vh = innerHeight;
    if (nav) nav.classList.toggle('solid', scrollY > 40);
    if (RM) return;
    const hr = hero.getBoundingClientRect();
    hero.style.setProperty('--hp', clamp(-hr.top / hr.height).toFixed(3));
    const wr = W.getBoundingClientRect();
    const n = Math.round(clamp((vh * .85 - wr.top) / (wr.height + vh * .35)) * words.length);
    words.forEach((s, i) => s.classList.toggle('lit', i < n));
    const sr = strip.getBoundingClientRect();
    strip.style.setProperty('--sp', ((clamp((vh - sr.top) / (vh + sr.height)) - .5) * -14).toFixed(2));
    const qr = quote.getBoundingClientRect();
    quote.style.setProperty('--qp', clamp((vh - qr.top) / (vh + qr.height)).toFixed(3));
  }
  if (RM) words.forEach(s => s.classList.add('lit'));
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
}
