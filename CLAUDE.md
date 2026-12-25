# Notes for anyone editing this site (people and AI tools)

## Styles: Tailwind is built, not loaded from a CDN

- **Never add the Tailwind CDN script** (`<script src="https://cdn.tailwindcss.com">`) to any page.
  It makes every visitor's browser build the styles on every visit, which is slow.
- **Never add a `tailwind.config = { ... }` block** inside a page.
- Every page links to the one built file, at the end of `<head>`:
  `<link rel="stylesheet" href="css/styles.css" />`
- Colours, fonts and other theme settings live **only** in `tailwind.config.js`.
- `css/styles.css` is generated. Do not edit it by hand.

### After adding or changing Tailwind classes in any HTML page, rebuild:

```
npx tailwindcss@3 -c tailwind.config.js -i src/tailwind.css -o css/styles.css --minify
```

Then commit `css/styles.css` with the HTML change. If you skip this, new classes will have no effect.

## Custom styles: shared ones live in css/site.css

- Custom CSS used on more than one page goes in `css/site.css`. Do not paste a copy into each page's `<style>` block.
- Each page links to it just before its own `<style>` block:
  `<link rel="stylesheet" href="css/site.css" />`
- A page's own `<style>` block is only for styles that page alone uses.
- **Paths inside files in `css/` are read from the `css/` folder**, not from the page. Fonts and images must start with `../`, for example `url("../fonts/tschichold.woff2")`. A path without `../` will silently fail (this broke the "by Lian" font once).
- Some older styles (for example `.by-lian`, `.font-headline`, the gallery and lightbox styles) still differ between pages and stay inline. Before moving one into `css/site.css`, check every page that uses it, because merging versions can change how a page looks.

## Images

- All images and videos live in this repo, under `assets/` (gallery photos in `assets/portfolio-images/`).
- **Never link to images in another repo or on raw.githubusercontent.com**, not even as an `onerror` fallback. The site once depended on an old repo for 35 gallery photos without anyone noticing.
- Use clean file names: lowercase, hyphens, no spaces.
- After adding a photo to a gallery page, run `python3 tools/make-gallery-sizes.py`. It makes the small copies the photo grid loads (`js/gallery-photos.js`).
- **When you replace an image, give it a new file name** and update the links. Browsers keep images in `assets/` for a week (see `_headers`), so a changed image with the same name may not show for returning visitors.

## Shared footer, header and menu

- The footer lives once, in `partials/footer-en.html` and `partials/footer-fr.html`.
- Every page holds a copy between `<!-- FOOTER:START ... -->` and `<!-- FOOTER:END -->`. **Do not edit those copies.**
- To change the footer: edit the master file, then run `python3 tools/sync-chrome.py`. It copies the right language into every page (`--check` shows what would change).
- English pages without a French version (the 6 galleries, Collections Gardens, Case Studies, Privacy, Terms) share their header and mobile menu: `partials/header-en.html` and `partials/menu-en.html`, between `<!-- SHARED:name START -->` and `<!-- SHARED:name END -->` markers. The script marks the link to the current page with `aria-current="page"` automatically. Same rule: edit the master, run the script.
- About, Bespoke, Refresh and Contact share `partials/header-en-switch.html` (header with the EN/FR pill) and `partials/menu-en.html`. The FR link on each page comes from `FR_TWIN` in `tools/sync-chrome.py`: add a line there when a new page gets a French twin.
- The French pages, the homepage (EN and FR) and the two case studies still have their own menus.
- New pages: copy `templates/starter-page.html` to the main folder, rename it, and follow the note at its top. It already has the head, frame, shared header, menu, footer and back-to-top arrow. The script keeps the starter up to date too. `/templates/*` is redirected so visitors never see it.

## Working rules

- GitHub `main` is the live site (Cloudflare Pages deploys it). Work on a branch; merge only when Lian says "merge".
