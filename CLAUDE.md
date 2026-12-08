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

Exception for now: `website-refresh.html` still uses the CDN until its pending edits are finished. Switch it over then.

## Custom styles: shared ones live in css/site.css

- Custom CSS used on more than one page goes in `css/site.css`. Do not paste a copy into each page's `<style>` block.
- Each page links to it just before its own `<style>` block:
  `<link rel="stylesheet" href="css/site.css" />`
- A page's own `<style>` block is only for styles that page alone uses.
- **Paths inside files in `css/` are read from the `css/` folder**, not from the page. Fonts and images must start with `../`, for example `url("../fonts/tschichold.woff2")`. A path without `../` will silently fail (this broke the "by Lian" font once).
- Some older styles (for example `.by-lian`, `.font-headline`, the gallery and lightbox styles) still differ between pages and stay inline. Before moving one into `css/site.css`, check every page that uses it, because merging versions can change how a page looks.

## Working rules

- GitHub `main` is the live site (Cloudflare Pages deploys it). Work on a branch; merge only when Lian says "merge".
