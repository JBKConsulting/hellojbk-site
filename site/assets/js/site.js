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
