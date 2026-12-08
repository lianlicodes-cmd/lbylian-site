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

## Working rules

- GitHub `main` is the live site (Cloudflare Pages deploys it). Work on a branch; merge only when Lian says "merge".
