// Contact form: Netlify Forms. The form is plain HTML that Netlify picks up at publish time
// (data-netlify), so it still submits without JavaScript. With JavaScript it posts in place and shows a
// note under the button. Off Netlify (the claude.ai staging copy) nothing is sent.
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const live = /(^|\.)hellojbk\.com$|\.netlify\.app$/.test(location.hostname);
  const btn = form.querySelector('button[type="submit"]');
  const say = text => {
    let done = form.querySelector('.form-done');
    if (!done) {
      done = document.createElement('p');
      done.className = 'form-done';
      done.setAttribute('role', 'status');
      form.appendChild(done);
    }
    done.textContent = text;
  };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const missing = [...form.querySelectorAll('[required]')].filter(i =>
      !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    form.querySelectorAll('input').forEach(i => (i.style.borderColor = ''));
    if (missing.length) {
      missing.forEach(i => (i.style.borderColor = '#FF6B1A'));
      missing[0].focus();
      say('A few fields need a second look.');
      return;
    }
    if (!live) {
      say('Staging copy: nothing was sent. On the live site, this lands in Jess’s inbox.');
      return;
    }
    btn.disabled = true;
    say('Sending…');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: (() => {
          // checkbox picks go out as one readable line in "topic" (Netlify keeps only the last of same-named values)
          const data = new FormData(form);
          data.set('topic', data.getAll('topic[]').join(', ') || 'Not specified');
          data.delete('topic[]');
          return new URLSearchParams(data).toString();
        })()
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      say('Thanks, it’s in my inbox. I’ll get back to you within two business days.');
    } catch {
      btn.disabled = false;
      say('That didn’t go through. Try again, or email me at jess@hellojbk.com.');
    }
  });
})();

// Phone menu: at 760px and below, Services and About fold into a drop-down behind the menu button.
// The button stays hidden without JavaScript, so the bar falls back to just Let's chat (links are in the footer).
(() => {
  const header = document.querySelector('header');
  const btn = header && header.querySelector('.menu-btn');
  if (!btn) return;
  btn.hidden = false;
  const set = open => {
    header.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  };
  btn.addEventListener('click', () => set(!header.classList.contains('menu-open')));
  header.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) { set(false); btn.focus(); }
  });
  document.addEventListener('click', e => { if (!header.contains(e.target)) set(false); });
  matchMedia('(min-width: 761px)').addEventListener('change', e => { if (e.matches) set(false); });
})();

// Motion: soft build-on as things scroll into view, once per page load. The <head> script only adds
// .js-anim when the visitor hasn't asked for reduced motion; without it, everything shows as is.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('js-anim')) return;
  const sel = '.page-title h1, .hero h1, .hero .kicker, .hero .lede, .hero .ctas, .sec-head, .card, .how .item, .band .more, .meet .wrap > *, .story h2, .story p, .built-grid > li, .step, .contact .intro, #contact-form, .lost .wrap > :not(.lost-art)';
  const items = [...document.querySelectorAll(sel)];
  // a short stagger between neighbours that share a parent (cards in a row, steps, paragraphs)
  items.forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.matches(sel));
    const i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i, 4) * 0.09 + 's');
  });
  const targets = [...items, ...document.querySelectorAll('.hero-art, .collage')];
  root.classList.add('anim-ready');
  const show = el => el.classList.add('in');
  if (!('IntersectionObserver' in window)) return targets.forEach(show);
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(el => io.observe(el));
})();
