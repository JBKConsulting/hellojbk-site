# hellojbk.com

The JBK Consulting website. Plain HTML, CSS and JavaScript, no build step. Netlify publishes the `site/` folder.

## What's where

```
site/
  index.html            Home
  about/index.html      About
  404.html              Page not found (Netlify serves it automatically)
  assets/css/site.css   All site styles
  assets/css/review.css Review mode (remove before launch)
  assets/js/site.js     Contact form behavior
  assets/js/review.js   Review mode (remove before launch)
  assets/img/           Photos and the logo wordmarks (from Drive › JBK Consulting › Brand)
  assets/fonts/         Playfair Display and IBM Plex Sans, self-hosted (SIL Open Font License)
  favicon.*, apple-touch-icon.png, og-image.png
netlify.toml            Publish folder, redirects, headers
```

The header, footer and contact section are repeated in each page. If you change one, change it in `index.html`, `about/index.html` and `404.html` (no contact section there).

## Preview locally

```
cd site && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Before launch

- Remove review mode: delete `assets/css/review.css` and `assets/js/review.js`, and the two lines marked `REVIEW MODE` in each page. Then strip the `edited` and `added` classes.
- Delete the `X-Robots-Tag = "noindex"` line in `netlify.toml`.
- Wire the contact form to Netlify Forms and remove the "Preview only" note.
- Testimonials stay hidden unless approved in writing.
