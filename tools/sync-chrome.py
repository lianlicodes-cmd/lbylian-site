#!/usr/bin/env python3
"""Copy shared pieces (footer, and the gallery header and menu) into every page.

Edit partials/footer-en.html or partials/footer-fr.html, then run:

    python3 tools/sync-chrome.py

Other shared pieces use named markers; the name is the file in partials/:
    <!-- SHARED:header-en START --> ... <!-- SHARED:header-en END -->
    (filled from partials/header-en.html; links to the page itself get aria-current="page")

Each page holds its footer between these two markers:
    <!-- FOOTER:START ... -->  ...  <!-- FOOTER:END -->
The script replaces what is between them with the English or French
master, chosen from the page's <html lang="...">. Run with --check to
see which pages would change without writing anything.
"""
import glob, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
START = "<!-- FOOTER:START (shared: edit partials/footer-en.html or footer-fr.html, then run python3 tools/sync-chrome.py) -->"
END = "<!-- FOOTER:END -->"
PAT = re.compile(r"<!-- FOOTER:START[^>]*-->[\s\S]*?<!-- FOOTER:END -->")
SHARED = re.compile(r"<!-- SHARED:([a-z0-9-]+) START -->[\s\S]*?<!-- SHARED:\1 END -->")


def master(lang):
    name = "footer-fr.html" if lang.startswith("fr") else "footer-en.html"
    return (ROOT / "partials" / name).read_text(encoding="utf-8").strip()


# EN/FR switch targets for pages using a "-switch" master: page -> its French twin.
FR_TWIN = {
    "about.html": "about-fr.html",
    "bespoke-websites.html": "bespoke-websitesfr.html",
    "website-refresh.html": "website-refresh-fr.html",
    "contact.html": "index-fr.html",  # no French contact page yet
}


def shared(name, page=""):
    html = (ROOT / "partials" / f"{name}.html").read_text(encoding="utf-8").strip()
    if "{{EN}}" in html or "{{FR}}" in html:
        html = html.replace("{{EN}}", page).replace("{{FR}}", FR_TWIN[page])
    return html


def mark_current(html, page):
    """Add aria-current="page" to menu links that point at this page."""
    pat = re.compile(r'<a\b(?![^>]*aria-current)([^>]*?)href="' + re.escape(page) + r'"')
    return pat.sub(lambda m: '<a aria-current="page"' + m.group(1) + 'href="' + page + '"', html)


def main():
    check = "--check" in sys.argv
    changed = []
    for path in sorted(ROOT.glob("*.html")) + sorted(ROOT.glob("templates/*.html")):
        s = path.read_text(encoding="utf-8")
        if not PAT.search(s) and not SHARED.search(s):
            continue
        lang = re.search(r'<html lang="([^"]+)"', s).group(1)
        new = PAT.sub(lambda m: START + "\n        " + master(lang) + "\n        " + END, s, count=1)
        new = SHARED.sub(lambda m: f"<!-- SHARED:{m.group(1)} START -->\n" + mark_current(shared(m.group(1), path.name), path.name) + f"\n<!-- SHARED:{m.group(1)} END -->", new)
        if new != s:
            changed.append(path.name)
            if not check:
                path.write_text(new, encoding="utf-8")
    verb = "would change" if check else "updated"
    print(f"{len(changed)} page(s) {verb}: " + (", ".join(changed) or "none"))


if __name__ == "__main__":
    main()
