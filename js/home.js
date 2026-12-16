{
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);

  /* hero photos slowly dissolve to the next: only the first loads up front;
     each next photo is fetched and decoded a few seconds before its turn */
  const SIZES = '(max-aspect-ratio: 1/1) 125svh, 100vw';
  const mk = ([k, ws, pos], first) => {
    const im = new Image();
    im.sizes = SIZES; im.decoding = 'async'; im.alt = '';
    if (first) im.fetchPriority = 'high';
    im.srcset = ws.map(w => `img/w/${k}-${w}.webp ${w}w`).join(', ');
    im.src = `img/${k}.jpg`;
    if (pos) im.style.objectPosition = pos;
    return im;
  };
  document.querySelectorAll('.fade').forEach(box => {
    const list = JSON.parse(box.dataset.fade);
    const imgs = [mk(list[0], true)];
    box.appendChild(imgs[0]); imgs[0].classList.add('on');
    if (RM || list.length < 2) return;
    let i = 0, visible = true, ready = null;
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(box);
    const prep = () => {
      const j = (i + 1) % list.length;
      if (!imgs[j]) { imgs[j] = mk(list[j]); box.appendChild(imgs[j]); }
      ready = (imgs[j].decode ? imgs[j].decode() : Promise.resolve()).catch(() => {});
    };
    setTimeout(prep, 2500);
    setInterval(() => {
      if (!visible || document.hidden || !ready) return;
      const cur = i; ready.then(() => {
        imgs[cur].classList.remove('on'); i = (cur + 1) % list.length; imgs[i].classList.add('on');
        ready = null; setTimeout(prep, 2500);
      });
      ready = null;
    }, 6500);
  });

  /* intro words */
  const W = $('lw');
  W.textContent.trim().split(/\s+/).forEach((w, i, a) => { const s = document.createElement('span'); s.textContent = w; if (!i) W.textContent = ''; W.append(s); if (i < a.length - 1) W.append(' '); });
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

  /* phones: swipe row with arrows and a progress line */
  const strip2 = document.getElementById('pstrip');
  if (strip2) { const strip = strip2;
    const nav2 = document.createElement('div'); nav2.className = 'snav';
    nav2.innerHTML = '<button type="button" class="sar" aria-label="Previous">\u2039</button><div class="sbar"><i></i></div><button type="button" class="sar" aria-label="Next">\u203a</button>';
    strip.after(nav2);
    const [prev, next] = nav2.querySelectorAll('.sar'), bar = nav2.querySelector('.sbar');
    const step = () => { const a = strip.querySelector('a'); return a ? a.getBoundingClientRect().width + 12 : 200; };
    prev.onclick = () => strip.scrollBy({ left: -step(), behavior: 'smooth' });
    next.onclick = () => strip.scrollBy({ left: step(), behavior: 'smooth' });
    let q = 0;
    const sync = () => { q = 0; const m = strip.scrollWidth - strip.clientWidth, x = strip.scrollLeft;
      bar.style.setProperty('--sb', m > 0 ? (x / m).toFixed(3) : 0);
      prev.disabled = x < 4; next.disabled = x > m - 4; };
    strip.addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(sync); }, { passive: true });
    addEventListener('resize', sync); sync();
  }

/* quote band video: loads only near the screen, plays only while visible */
(() => {
  const v = document.getElementById('qvid'); if (!v) return;
  const tall = matchMedia('(max-width: 760px)').matches;
  if (tall) v.poster = v.dataset.tallposter;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let loaded = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      if (!loaded) { loaded = true; v.src = tall ? v.dataset.tall : v.dataset.wide; }
      if (!still) { const p = v.play(); if (p) p.catch(() => {}); }
    } else if (loaded) v.pause();
  }, { rootMargin: '300px 0px' }).observe(v);
})();
