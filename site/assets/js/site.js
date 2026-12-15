// Contact form: front-end check only for now. Netlify Forms gets wired up in
// setup step 5; until then nothing is sent anywhere.
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const missing = [...form.querySelectorAll('[required]')].filter(i =>
      !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    form.querySelectorAll('input').forEach(i => (i.style.borderColor = ''));
    let done = form.querySelector('.form-done');
    if (!done) {
      done = document.createElement('p');
      done.className = 'form-done';
      done.setAttribute('role', 'status');
      form.appendChild(done);
    }
    if (missing.length) {
      missing.forEach(i => (i.style.borderColor = '#FF6B1A'));
      missing[0].focus();
      done.textContent = 'A few fields need a second look.';
      return;
    }
    done.textContent = 'Looks good. In the live version, this is where your note would land in Jess’s inbox.';
  });
})();

// Motion: soft build-on as things scroll into view, once per page load. The <head> script only adds
// .js-anim when the visitor hasn't asked for reduced motion; without it, everything shows as is.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('js-anim')) return;
  const sel = '.page-title h1, .hero h1, .hero .kicker, .hero .lede, .hero .ctas, .sec-head, .card, .how .item, .how .more, .meet .wrap > *, .story h2, .story p, .built-grid li, .step, .contact .intro, #contact-form, .lost .wrap > :not(.lost-art)';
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
