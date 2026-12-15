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
scripts/build-staging.py  Builds the staging copy (.staging/, not committed)
netlify.toml            Publish folder, redirects, headers
```

The header, footer and contact section are repeated in each page. If you change one, change it in `index.html`, `about/index.html` and `404.html` (no contact section there).

## How changes ship

1. **Staging:** edit `site/`, run `python3 scripts/build-staging.py`, and publish `.staging/` to the staging artifact (https://claude.ai/artifact/1JiH9VpQdeLPyssN3mREvj). Review there.
2. **Ship:** when it's approved, commit and push to `main`. Netlify publishes it.

Batch changes before pushing. On Netlify's free plan each publish costs 15 of the 300 monthly credits, and the site pauses if they run out.

Staging can't test what only Netlify does (form submissions, redirects, headers). Check those on the netlify.app address.

## Preview locally

```
cd site && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Before launch

- Remove review mode: delete `assets/css/review.css` and `assets/js/review.js`, and the two lines marked `REVIEW MODE` in each page. Then strip the `edited` and `added` classes.
- Delete the `X-Robots-Tag = "noindex"` line in `netlify.toml`.
- Contact form is wired to Netlify Forms (Dec 15). Netlify needs form detection on, and an email notification to jess@hellojbk.com set under Forms › contact.
- Testimonials stay hidden unless approved in writing.
