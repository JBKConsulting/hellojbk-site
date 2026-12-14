#!/usr/bin/env python3
"""Build the staging copy of the site for the claude.ai artifact.

Staging lives at https://claude.ai/artifact/1JiH9VpQdeLPyssN3mREvj and is where
changes get reviewed before they're pushed to GitHub (which publishes them to
hellojbk.com through Netlify).

The artifact viewer can't open folder URLs like about/, so this copies site/
into .staging/ and points page links at index.html files. Nothing in site/ changes.
The 404 page is left out: it only makes sense on Netlify.

Usage: python3 scripts/build-staging.py
Then publish every file in .staging/ to the artifact, keeping the same paths.
"""
import re, shutil
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src, out = root / "site", root / ".staging"
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(src, out, ignore=shutil.ignore_patterns("404.html", ".DS_Store"))

SEARCH = ('<meta name="claude:search" content="Staging copy of the JBK Consulting '
          'website: a home page and an about page for an operations consultancy, in '
          'cream, sand, orange and forest green with a large serif headline. Used to '
          'review changes before they go live.">')

for page in out.rglob("*.html"):
    s = page.read_text()
    # folder links -> explicit index.html (keeps #anchors)
    s = re.sub(r'href="((?:\.\./)*)(about/)?(\./)?(#[\w-]+)?"',
               lambda m: m.group(0) if not (m.group(1) or m.group(2) or m.group(3))
               else f'href="{m.group(1) or ""}{m.group(2) or ""}index.html{m.group(4) or ""}"', s)
    s = s.replace("</title>\n", "</title>\n" + SEARCH + "\n", 1)
    page.write_text(s)
    print(page.relative_to(out))
