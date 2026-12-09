#!/usr/bin/env python3
"""Copy shared pieces (footer, and the gallery header and menu) into every page.

Edit partials/footer-en.html or partials/footer-fr.html, then run:

    python3 tools/sync-chrome.py

Other shared pieces use named markers; the name is the file in partials/:
    <!-- SHARED:header-gallery START --> ... <!-- SHARED:header-gallery END -->
    (filled from partials/header-gallery.html)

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


def main():
    check = "--check" in sys.argv
    changed = []
    for path in sorted(ROOT.glob("*.html")):
        s = path.read_text(encoding="utf-8")
        if not PAT.search(s) and not SHARED.search(s):
            continue
        lang = re.search(r'<html lang="([^"]+)"', s).group(1)
        new = PAT.sub(lambda m: START + "\n        " + master(lang) + "\n        " + END, s, count=1)
        new = SHARED.sub(lambda m: f"<!-- SHARED:{m.group(1)} START -->\n" + (ROOT / "partials" / f"{m.group(1)}.html").read_text(encoding="utf-8").strip() + f"\n<!-- SHARED:{m.group(1)} END -->", new)
        if new != s:
            changed.append(path.name)
            if not check:
                path.write_text(new, encoding="utf-8")
    verb = "would change" if check else "updated"
    print(f"{len(changed)} page(s) {verb}: " + (", ".join(changed) or "none"))


if __name__ == "__main__":
    main()
