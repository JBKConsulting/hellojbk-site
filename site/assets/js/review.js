// REVIEW MODE: remove before launch. Adds the "Show copy changes" button,
// which highlights lines edited (gold) or new (orange) against the live Wix copy.
// To remove: delete this file and review.css, and their two tags in each page.
(() => {
  if (!document.querySelector('.edited, .added')) return;
  const btn = document.createElement('button');
  btn.className = 'review-toggle';
  btn.setAttribute('aria-pressed', 'false');
  btn.textContent = 'Show copy changes';
  const legend = document.createElement('div');
  legend.className = 'legend';
  legend.setAttribute('role', 'note');
  legend.innerHTML =
    '<div><i style="background:rgba(255,201,60,.9)"></i>Edited from your live copy</div>' +
    '<div style="margin-top:6px"><i style="background:rgba(255,107,26,.6)"></i>New copy I drafted</div>' +
    '<div style="margin-top:8px;color:#4D4D4D">Everything else is word-for-word from hellojbk.com.</div>';
  document.body.append(btn, legend);
  btn.addEventListener('click', () => {
    const on = document.body.classList.toggle('review');
    btn.setAttribute('aria-pressed', on);
    btn.textContent = on ? 'Hide copy changes' : 'Show copy changes';
  });
})();
