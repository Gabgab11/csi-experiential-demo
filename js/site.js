{
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  /* theme (shared with the home page) */
  const setTheme = t => { root.classList.toggle('light', t === 'light'); try { localStorage.setItem('csi-theme', t); } catch (e) {} };
  $$('.tb').forEach(b => b.addEventListener('click', () => setTheme(root.classList.contains('light') ? 'dark' : 'light')));

  /* mobile drawer */
  const dr = $('.drawer');
  $('.mb')?.addEventListener('click', () => { dr.classList.add('open'); dr.querySelectorAll('a').forEach((a, i) => a.style.transitionDelay = (i * 45 + 60) + 'ms'); });
  dr?.querySelector('.x')?.addEventListener('click', () => dr.classList.remove('open'));

  /* hero words */
  $$('.hero h1').forEach(h => { h.textContent.trim().split(/\s+/).forEach((w, i, a) => { const s = document.createElement('span'); s.style.setProperty('--w', i); s.textContent = w; if (!i) h.textContent = ''; h.append(s); if (i < a.length - 1) h.append(' '); }); });

  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* lightbox */
  const lb = $('.lb'); let set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; const b = set[at]; lb.querySelector('img').src = b.dataset.full; lb.querySelector('img').alt = b.dataset.cap || ''; lb.querySelector('.cap').textContent = b.dataset.cap || ''; }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-full]'); if (!b || !lb) return;
    const g = b.closest('[data-g]'); set = g ? [...g.querySelectorAll('[data-full]')] : [b];
    show(set.indexOf(b)); lb.classList.add('open'); lb.querySelector('.x').focus();
  });
  if (lb) {
    lb.querySelector('.x').onclick = () => lb.classList.remove('open');
    lb.querySelector('.pv').onclick = () => show(at - 1);
    lb.querySelector('.nx').onclick = () => show(at + 1);
    lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
  }
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { lb?.classList.remove('open'); dr?.classList.remove('open'); }
    if (lb?.classList.contains('open')) { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); }
  });

  /* scroll-driven motion: progress bar, nav hide, parallax, sideways reel */
  const prog = $('.prog'), nav = $('.nav');
  const PHONE = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  const par = $$(PHONE ? '.stackp [data-par]' : '[data-par]');
  const reels = $$('.hs');
  let lastY = scrollY, ticking = false;
  function sizeReels() {
    reels.forEach(r => {
      const tr = r.querySelector('.track');
      const native = RM || innerWidth < 700;
      r.classList.toggle('native', native);
      r.style.height = native ? '' : (innerHeight + Math.max(0, tr.scrollWidth - innerWidth) + 'px');
    });
  }
  function update() {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (nav && !document.querySelector('.drawer.open')) nav.classList.toggle('hide', y > lastY && y > 300);
    lastY = y;
    if (RM) return;
    const vh = innerHeight;
    par.forEach(el => {
      const r = el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
      const k = parseFloat(el.dataset.par) || .1;
      el.style.transform = `translate3d(0,${((r.top + r.height / 2) - vh / 2) * -k}px,0)`;
    });
    reels.forEach(r => {
      if (r.classList.contains('native')) return;
      const tr = r.querySelector('.track'), rr = r.getBoundingClientRect();
      const run = r.offsetHeight - vh, p = Math.min(Math.max(-rr.top / Math.max(run, 1), 0), 1);
      tr.style.transform = `translate3d(${-p * Math.max(0, tr.scrollWidth - innerWidth)}px,0,0)`;
    });
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  const rz = new ResizeObserver(() => { sizeReels(); update(); }); rz.observe(document.body);
  addEventListener('load', () => { sizeReels(); update(); });
  sizeReels(); update();

  /* contact form → WhatsApp / email / copy */
  const f = $('#enq');
  if (f) {
    const msg = () => {
      const d = Object.fromEntries(new FormData(f));
      return `Hello CSI Experiential,\n\nName: ${d.name}\nPhone/email: ${d.reach}\nEvent type: ${d.type}\nDate: ${d.date || 'TBC'}\nVenue/city: ${d.venue || 'TBC'}\nGuests: ${d.guests || 'TBC'}\nServices: ${[...f.querySelectorAll('[name=svc]:checked')].map(x => x.value).join(', ') || 'Not sure yet'}\n\n${d.msg || ''}`;
    };
    const note = $('#note');
    const ok = () => { if (!f.reportValidity()) return false; return true; };
    $('#waB').onclick = () => { if (ok()) { $('#waB').href = 'https://wa.me/2348069204058?text=' + encodeURIComponent(msg()); note.textContent = 'Opening WhatsApp with your message filled in.'; } else return false; };
    $('#mailB').onclick = () => { if (ok()) { $('#mailB').href = 'mailto:csieventsmedia@gmail.com?subject=' + encodeURIComponent('Event enquiry') + '&body=' + encodeURIComponent(msg()); note.textContent = 'If no email app opens, use Copy and send to csieventsmedia@gmail.com.'; } else return false; };
    $('#cpB').onclick = async () => { if (!ok()) return; try { await navigator.clipboard.writeText(msg()); note.textContent = 'Message copied. Paste it into WhatsApp, Instagram or email.'; } catch (e) { note.textContent = 'Copy is blocked here. Please send the details to csieventsmedia@gmail.com.'; } };
    f.addEventListener('submit', e => e.preventDefault());
  }
}
