"""Render site/og-image.png (1200x630) from scripts/og/og-image.html. Run: python3 scripts/og/render.py"""
import pathlib
from playwright.sync_api import sync_playwright
here=pathlib.Path(__file__).resolve().parent
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page(viewport={'width':1200,'height':630})
    pg.goto((here/'og-image.html').as_uri()); pg.wait_for_timeout(800)
    pg.screenshot(path=str(here.parent.parent/'site'/'og-image.png'))
    b.close()
