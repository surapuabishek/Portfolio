(function () {
  const root = document.documentElement;
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  window.scrollTo(0, 0);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap;
  const ST = window.ScrollTrigger;
  const motion = !!(G && ST) && !reduce;
  if (G && ST) G.registerPlugin(ST);

  /* ---------- Build illustrations ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
  const hand = document.getElementById('hand');
  if (hand) {
    const P = [[200, 262], [166, 238], [142, 210], [124, 186], [110, 166], [176, 170], [171, 130], [168, 104], [166, 80], [201, 164], [201, 120], [201, 92], [201, 66], [226, 170], [231, 128], [234, 102], [236, 80], [249, 182], [259, 150], [265, 130], [269, 112]];
    const E = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];
    E.forEach(([a, b]) => hand.appendChild(mk('line', { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], stroke: '#F7F3EA', 'stroke-width': 1.4, 'stroke-opacity': .8 })));
    P.forEach(([x, y], i) => hand.appendChild(mk('circle', { cx: x, cy: y, r: i % 4 === 0 && i ? 4.2 : 3, fill: i === 8 ? '#25231F' : '#F7F3EA', stroke: i === 8 ? '#F7F3EA' : 'none' })));
    const ring = mk('circle', { cx: 166, cy: 80, r: 8, fill: 'none', stroke: '#F7F3EA', 'stroke-width': 1, class: 'tip-ring' });
    hand.appendChild(ring);
    hand.appendChild(mk('path', { d: 'M300 70 l0 22 l6 -6 l5 10 l4 -2 l-5 -10 l8 0 z', fill: '#25231F', stroke: '#F7F3EA', 'stroke-width': 1 }));
    hand.appendChild(mk('line', { x1: 176, y1: 80, x2: 292, y2: 76, stroke: '#F7F3EA', 'stroke-dasharray': '2 4', 'stroke-opacity': .7 }));
  }
  const qg = document.getElementById('qgrid');
  if (qg) {
    const answered = new Set([1, 2, 3, 4, 5, 6, 9, 12]);
    for (let i = 0; i < 20; i++) {
      const n = i + 1, c = i % 4, r = Math.floor(i / 4);
      const x = 272 + c * 25, y = 40 + r * 30;
      const on = answered.has(n), cur = n === 7;
      qg.appendChild(mk('rect', { x: x + .5, y: y + .5, width: 19, height: 19, fill: on ? '#EEE7DB' : 'none', stroke: cur ? '#F7F3EA' : 'rgba(238,231,219,.45)', 'stroke-width': cur ? 1.6 : 1 }));
      const t = mk('text', { x: x + 10, y: y + 13.5, 'text-anchor': 'middle', 'font-size': 7.5, class: 'svg-mono', fill: on ? '#914832' : '#EEE7DB' });
      t.textContent = String(n).padStart(2, '0');
      qg.appendChild(t);
    }
  }

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (motion && window.Lenis) {
    try {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
      lenis.on('scroll', ST.update);
      G.ticker.add(t => lenis.raf(t * 1000));
      G.ticker.lagSmoothing(0);
    } catch (e) { lenis = null; }
  }
  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: el.id === 'home' ? -200 : -64, duration: 1.5 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      closeMenu();
      scrollToEl(el);
    });
  });

  /* ---------- Nav ---------- */
  const nav = document.getElementById('nav');
  const menu = document.getElementById('menu');
  const menuBtn = document.getElementById('menuBtn');
  let menuOpen = false;
  function closeMenu() { if (!menuOpen) return; menuOpen = false; menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = 'Menu'; lenis && lenis.start(); }
  menuBtn.addEventListener('click', () => {
    if (menuOpen) { closeMenu(); return; }
    menuOpen = true; menu.classList.add('open'); menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.textContent = 'Close'; nav.classList.remove('hide'); lenis && lenis.stop();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const ringEl = document.getElementById('progRing');
  const CIRC = 2 * Math.PI * 22;


  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 8);
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, y / max) : 0;
    ringEl.style.strokeDashoffset = (CIRC * (1 - p)).toFixed(1);
  }


  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  document.getElementById('toTop').addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.8 }); else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  const navLinks = [...document.querySelectorAll('.links a')];
  const map = { education: 'experience' };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const id = map[en.target.id] || en.target.id;
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
  }

  /* ---------- Project details ---------- */
  document.querySelectorAll('.toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const proj = btn.closest('.project');
      const open = proj.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.firstChild.textContent = open ? 'Hide Details ' : 'View Project ';
      setTimeout(() => ST && ST.refresh(), 750);
    });
  });

  /* ---------- Résumé request & form ---------- */

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const body = msg.value.trim();
    if (!name || !body) { status.textContent = 'Add your name and a message first.'; return; }
    const text = `Hi Surapu,\n\n${body}\n\n— ${name}${email ? ' (' + email + ')' : ''}`;
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch (err) { }
    if (copied) {
      status.textContent = 'Your message is copied. Paste it into a LinkedIn message to send it — this form can’t send directly yet.';
    } else {
      msg.select();
      status.textContent = 'This form can’t send directly yet. Copy your message and send it on LinkedIn.';
    }
  });

  /* ---------- Hero entrance ---------- */
  function heroIn() {
    if (!motion) return;
    G.from('.hero-title .w', { yPercent: 115, rotate: 2, duration: 1.3, ease: 'expo.out', stagger: 0.075 });
    G.from('.hero .fade-up', { y: 26, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1, delay: 0.35 });
    G.from('.hero-mark-inner', { scale: 0.86, opacity: 0, duration: 1.8, ease: 'expo.out', delay: 0.1 });
    G.from('.mark-tag', { opacity: 0, duration: 1, delay: 0.9, stagger: 0.15 });
  }

  /* ---------- Intro ---------- */
  const intro = document.getElementById('intro');
  const introOn = root.classList.contains('show-intro');
  function finishIntro() {
    if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
    root.classList.remove('show-intro');
    lenis && lenis.start();
    ST && ST.refresh();
  }
  if (!introOn || !motion) {
    finishIntro();
    heroIn();
  } else {
    lenis && lenis.stop();
    const failsafe = setTimeout(() => { finishIntro(); }, 9000);
    const cap = intro.querySelector('.cap-text');
    'SURAPU ABISHEK'.split('').forEach(ch => { const s = document.createElement('span'); s.textContent = ch; cap.appendChild(s); });
    let tl = null, heroStarted = false;
    const startHero = () => { if (!heroStarted) { heroStarted = true; heroIn(); } };
    document.getElementById('skip').addEventListener('click', () => {
      if (tl) tl.kill();
      clearTimeout(failsafe);
      startHero();
      G.to(intro, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut', onComplete: finishIntro });
    });

    const build = () => {
      const cam = intro.querySelector('.cam');
      const mono = intro.querySelector('.mono');
      const s = mono.querySelector('.ms'), a = mono.querySelector('.ma');
      const cx = innerWidth / 2, cy = innerHeight / 2;
      const rs = s.getBoundingClientRect(), ra = a.getBoundingClientRect();
      const pt = (x, y) => ({ x: cx - x, y: cy - y });
      const p1 = pt(rs.left + rs.width * 0.66, rs.top + rs.height * 0.30);   // upper curve of S
      const p2 = pt(rs.left + rs.width * 0.36, rs.top + rs.height * 0.66);   // lower spine of S
      const pj = pt((rs.right + ra.left) / 2 + rs.width * 0.05, ra.top + ra.height * 0.58); // where S meets A
      G.set([cam, mono], { force3D: false });
      G.set(cam, { scale: 13, transformOrigin: '50% 50%' });
      G.set(mono, { x: p1.x, y: p1.y });
      G.set('.light', { xPercent: -90 });

      tl = G.timeline({ onComplete: () => { clearTimeout(failsafe); finishIntro(); } });
      tl.to(mono, { opacity: 1, duration: 0.7, ease: 'power1.out' }, 0)
        .to(mono, { x: p2.x, y: p2.y, duration: 1.15, ease: 'sine.inOut' }, 0)
        .to(cam, { scale: 9.5, duration: 1.15, ease: 'sine.inOut' }, 0)
        .to(mono, { x: pj.x, y: pj.y, duration: 0.8, ease: 'power1.inOut' }, 1.15)
        .to(cam, { scale: 6.5, duration: 0.8, ease: 'power1.inOut' }, 1.15)
        .to(mono, { x: 0, y: 0, duration: 1.45, ease: 'expo.inOut' }, 1.85)
        .to(cam, { scale: 1, duration: 1.45, ease: 'expo.inOut' }, 1.85)
        .to('.light', { xPercent: 90, duration: 3.4, ease: 'sine.inOut' }, 0)
        .to('.cap-rule', { scaleX: 1, duration: 0.9, ease: 'expo.out' }, 2.75)
        .from(cap.children, { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.03 }, 2.8)
        .add(startHero, 3.75)
        .to(cam, { y: -innerHeight * 0.12, scale: 0.92, duration: 1.1, ease: 'expo.inOut' }, 3.7)
        .to('.intro-cap', { y: -40, opacity: 0, duration: 0.7, ease: 'power2.in' }, 3.7)
        .to(intro, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, 3.7);
    };
    let built = false;
    const go = () => { if (built) return; built = true; build(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    setTimeout(go, 1400);
  }

  /* ---------- Scroll motion ---------- */
  if (motion) {
    G.to('.hero-bg-track', { xPercent: -50, duration: 60, ease: 'none', repeat: -1 });

    const markInner = document.querySelector('.hero-mark-inner');
    if (matchMedia('(pointer:fine)').matches) {
      const qx = G.quickTo('.mark', 'x', { duration: 1.2, ease: 'power3.out' });
      const qy = G.quickTo('.mark', 'y', { duration: 1.2, ease: 'power3.out' });
      document.querySelector('.hero').addEventListener('pointermove', e => {
        qx((e.clientX / innerWidth - 0.5) * 30);
        qy((e.clientY / innerHeight - 0.5) * 24);
      });
    }
    G.to(markInner, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.hero-title', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    G.utils.toArray('.reveal').forEach(el => {
      G.from(el, { y: 46, opacity: 0.2, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });

    G.utils.toArray('.preview').forEach(pv => {
      G.fromTo(pv, { clipPath: 'inset(9% 7% 9% 7%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: pv, start: 'top 95%', end: 'top 35%', scrub: 0.6 } });
      G.fromTo(pv.querySelector('.art'), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: pv, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    const bar = document.getElementById('budgetBar');
    if (bar) G.from(bar, { attr: { width: 0 }, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: bar, start: 'top 85%', once: true } });

    G.fromTo('.tl-line i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 60%', scrub: true } });

    G.from('.foot-mark', { yPercent: 45, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
  }
})();
