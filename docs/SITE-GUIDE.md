# L by Lian website: plain-English guide

This guide explains how lbylian.com is built, so you can find, change or rebuild any part without help.

- The full list of labelled parts is in [FEATURE-INDEX.md](FEATURE-INDEX.md).
- The short rules for editing are in [CLAUDE.md](../CLAUDE.md) in the main folder.

---

## 1. How to find something

Every part of every English page has an invisible note above it in the code. The notes never show on the website. Anyone can see them with "View Source", so never put private things in them.

Each note starts with one of four labels:

| Label | Means | Example |
|---|---|---|
| `META:` | Hidden page settings in the `<head>` | `<!-- META: page-title \| ... -->` |
| `SECTION:` | A band or block of the page | `<!-- SECTION: pricing \| ... -->` |
| `FEATURE:` | One thing on the page: a button, arrow, image, quote, form box | `<!-- FEATURE: green-arrow \| ... -->` |
| `SCRIPT:` | A block of JavaScript, or a list you edit inside one | `// FEATURE: testimonial-list \| ...` |

After the label: the part's **name**, then what it is, then what to edit, split by `|`.

### Way 1: search the code

1. Open the page file (for the homepage: `index.html`).
2. Press **Cmd+F** (Mac) or **Ctrl+F** (Windows).
3. Type the name, for example `green-arrow`, or a label, for example `FEATURE:`.
4. The element you want starts on the line just under the note.

To search every file at once in VS Code: **Cmd+Shift+F** (Mac) or **Ctrl+Shift+F**, then type the name.

### Way 2: start from the website

1. Open the page in Chrome.
2. Right-click the thing you want, for example the green arrow, and choose **Inspect**.
3. The code panel opens on that element. The grey `<!-- FEATURE: ... -->` note just above it gives you its name.
4. Search for that name in the file.

### Way 3: the feature index

Open [FEATURE-INDEX.md](FEATURE-INDEX.md). It lists every name, page by page.

---

## 2. The pages

All pages sit in the main folder. French pages (`index-fr.html`, `about-fr.html`, `bespoke-websitesfr.html`, `website-refresh-fr.html`) are being retired and have no notes.

| File | What it is |
|---|---|
| `index.html` | Homepage: hero slideshow, headline with the green arrow, Sound familiar?, price tags, How I work, client quotes |
| `about.html` | About Lian: studio video, intro, moving photo strip, video with sound |
| `website-refresh.html` | Squarespace Website Refresh offer, price tags, services, FAQ |
| `bespoke-websites.html` | Bespoke Website and Brand + Bespoke offers, steps, FAQ |
| `aftercare.html` | Aftercare (maintenance) offer |
| `editorial-archive.html` | Editorial Archive: 8 older editorial and advertising photos in a page-turning book (js/archive-book.js). Linked from About only, not in the menu |
| `garden-case-study.html` | Garden Case Study offer: £195 a page, bundle prices |
| `squarespace-or-bespoke-website.html` | Article: which option is right, with a comparison table |
| `contact.html` | Enquiry form (Web3Forms) and thank-you message |
| `website-check.html` | Free website check (scores) and the email notes bar |
| `web-design-case-studies.html` | Case studies list (cards) |
| `catriona-rowbotham-garden-design-case-study.html` | Catriona case study |
| `case-study-l-by-lian.html` | L by Lian own website case study |
| `collections-gardens.html` | Photography: gardens collections |
| `collections-plants.html` | Photography: plant portraits gallery |
| `100-gardens.html`, `giverny.html`, `london-garden-photography.html`, `the_french_riviera.html`, `wentworth_house.html` | Photography galleries |
| `privacy-policy.html`, `t-and-c.html` | Legal pages |
| `404.html` | "Page not found" page. Cloudflare shows it for any wrong address |

---

## 3. Shared files

| File | What it does |
|---|---|
| `css/site.css` | Hand-written styles shared by all pages. A contents list sits at the top. |
| `css/styles.css` | Tailwind styles. **Built automatically, never edit by hand** (see section 5). |
| `tailwind.config.js` | Site colours and fonts for Tailwind. |
| `partials/header-en.html` | Shared header for galleries, Case Studies, Privacy, Terms. |
| `partials/header-en-switch.html` | Shared header with the EN/FR pill (About, Bespoke, Refresh, Contact). |
| `partials/menu-en.html` | Shared mobile menu. |
| `partials/footer-en.html` | Shared footer, including the "Say hello" side tab. |
| `tools/sync-chrome.py` | Copies the partials into every page. |
| `templates/starter-page.html` | Starting point for a new page. |
| `js/back-to-top.js` | Back-to-top arrow. |
| `js/archive-book.js` | Turns the pages of the book on the Editorial Archive page. |
| `js/check-box.js` | Small "How's your website doing?" boxes. Sends visitors to website-check.html. |
| `js/website-check-core.js` | The website check itself. |
| `js/website-check-page.js` | The website check page and the email notes bar. |
| `js/contact-form.js` | Contact form: sends it, shows the thank-you message. |
| `js/retouch.js` | Before/after drag sliders. |
| `assets/` | All images and videos. Gallery photos are in `assets/portfolio-images/`. |
| `fonts/` | Tschichold logo font. |
| `sitemap.xml` | List of pages for Google. |
| `robots.txt` | Tells search engines what they may visit, and where the sitemap is. |
| `_config.yml` | Tells GitHub Pages which behind-the-scenes files and folders to leave off the live site (`docs/`, `partials/`, `templates/`, `tools/`, `CLAUDE.md` and more). Add any new private folder here. |
| `_redirects` | Old addresses that forward to new ones. Only works on Cloudflare previews; GitHub Pages (the live site) ignores it. |
| `_headers` | How long browsers keep files. Only works on Cloudflare previews; GitHub Pages ignores it. |

The homepage, the two case studies and the French pages have their **own** header and menu. Edit those inside the page itself.

### Shared header, menu and footer: how to change them

1. Edit the file in `partials/`, never the copy inside a page.
2. Run `python3 tools/sync-chrome.py` in the main folder.
3. It copies the change into every page. `python3 tools/sync-chrome.py --check` only shows what would change.

---

## 4. Design rules

- **Corners:** 3px on all images, videos, buttons, boxes and panels (`.r3`, `.img-corner`). Only true circles stay round (icons, dots, arrows).
- **Buttons:** no boxes. Every button is dark blue words with a line underneath (on photos: white words, lime line). Add the class `hl-btn` to any new button. Not on menus, EN/FR, arrows or tags. **Button size** is set once in `css/site.css` for all English pages: 48px tall, 16px text on phone; 56px, 18px from tablet up. Add `hl-btn-lg` for the biggest buttons (hero View case studies on Home and About): 64px, 20px on desktop. The Contact Send button sets its own size in contact.html.
- **Text grid (Home):** headings start on the left edge, text starts on the same second line as the big headline. Use `text-grid` around a heading and its text (`on-b` on the text), or `on-b-only` for a line with no heading. The styles are in the Home page style block.
- **Colours** (set in `tailwind.config.js`):

| Name | Colour | Used for | Tailwind class |
|---|---|---|---|
| Lime (sulu) | `#bff47b` | Green arrow, thin lines, highlights | `bg-brand-sulu`, `text-brand-sulu` |
| Accent (same lime) | `#bff47b` | Thin lines, footer line | `text-brand-accent`, `border-brand-accent` |
| Secondary text (same dark blue) | `#00063d` | All secondary text. **No lighter grey anywhere.** | `text-brand-gray` |
| Dark blue | `#00063d` | Main text, logo, buttons and their lines | `text-brand-black` |
| Carrara (paper) | `#f1f2ec` | Page background | `bg-brand-carrara` |
| Forest | `#55701c` | Result numbers on the Catriona case study | `text-brand-forest` |
| Navy | `#00063d` | Contact form labels and thank-you text | written as `#00063d` in the contact.html style block |

- Never use see-through greys such as `text-black/60`. Use `text-brand-gray`.
- **Fonts:**
  - **Tschichold**: the "L by Lian" logo words. File `fonts/tschichold.woff2`, set up at the top of `css/site.css`.
  - **Syne**: all other text. Loaded from Google Fonts in each page's `<head>`.
- **Images:** keep them in `assets/`. Use lowercase file names with hyphens. When you replace an image, give it a **new file name**, or returning visitors may see the old one for a week.
- **Page titles:** every title names both "garden" and "landscape" designers. Never "landscapers" or "landscape architects".

---

## 5. Tailwind: rebuild the styles after changing classes

Most styling uses Tailwind classes written in the HTML, like `text-brand-gray` or `md:w-[160px]`. They only work after you rebuild `css/styles.css`.

Run this in the main folder:

```
npx tailwindcss@3 -c tailwind.config.js -i src/tailwind.css -o css/styles.css --minify
```

Then commit `css/styles.css` together with the HTML change.

---

## 6. How the Contact form works

1. The visitor fills in name, email, website (optional) and message on `contact.html`.
2. `js/contact-form.js` sends it to **Web3Forms** (`api.web3forms.com`).
3. Web3Forms emails it to **hello@lbylian.com**. The key that links the form to your inbox is `FORM_KEY` near the top of `js/contact-form.js`. The website check notes bar uses the same key in `js/website-check-page.js`.
4. If it works, the form disappears and only the thank-you message shows (`FEATURE: contact-thank-you`).
5. If it fails, a red error shows (`FEATURE: contact-form-error`).
6. A hidden "botcheck" tick box catches spam robots. Do not remove it.

To change where messages go: log in to web3forms.com with hello@lbylian.com.

---

## 7. Where titles and descriptions live

In each page's `<head>`, near the top:

| Search for | What it is |
|---|---|
| `META: page-title` | The `<title>`: browser tab and blue link text on Google |
| `META: meta-description` | Text under the link on Google (150 to 160 characters) |
| `META: canonical-url` | The page's one true address |
| `META: social-share-card` | Title, text and image for shared links (`og:` tags) |
| `META: schema-json-ld` | Hidden data for Google (business, services, FAQ) |

FAQ pages (Bespoke, Refresh) repeat their questions in the schema. If you change an FAQ answer on the page, change it in the schema too.

---

## 8. How to add a page

1. Copy `templates/starter-page.html` into the main folder.
2. Rename it: lowercase with hyphens, for example `case-study-will.html`.
3. Follow the note at its top: fill in every `[SQUARE BRACKET]` (title, description, canonical address, share card).
4. Change `noindex` to `index, follow` when the page is ready.
5. Run `python3 tools/sync-chrome.py` to fill in the header, menu and footer.
6. Rebuild Tailwind (section 5).
7. Add the page to `sitemap.xml`, see below.
8. Add a link to it in the menu: edit `partials/menu-en.html` and `partials/header-en.html`, run the sync script, and also edit the homepage and case study menus by hand.
9. Add `SECTION:` and `FEATURE:` notes as you build, in the same format.

### Update the sitemap

Open `sitemap.xml` and add one line, in alphabetical order, with the full address:

```
  <url><loc>https://lbylian.com/case-study-will.html</loc></url>
```

When you delete or rename a page, remove or change its line. `_redirects` does not work on the live site (GitHub Pages), so an old address will show the 404 page.

---

## 9. How to publish (deploy)

- The code lives on **GitHub** in `lianlicodes-cmd/lbylian-site`.
- **The live site, lbylian.com, is served by GitHub Pages** from the `main` branch (the `CNAME` file holds the address). It updates a minute or two after each change to `main`.
- **Previews:** Cloudflare Pages also watches the repo and makes a free preview of every branch at `https://BRANCH-NAME.lbylian-site.pages.dev`.
- **Safe way to work:** make a new branch, change things there, and push it. Check the preview on desktop and phone. When happy, merge the branch into `main` to go live.
- GitHub Pages leaves out the files listed in `_config.yml`, and any file or folder whose name starts with `_`. Anything else in the repo can be opened by anyone who guesses its address, so never put private things in the repo.
- No Tailwind build runs on either service. That is why `css/styles.css` must be rebuilt and committed by you.

---

## 10. Before you finish any change

- Check the page on a phone-width window and on desktop.
- Shared header, menu or footer changed? Run `python3 tools/sync-chrome.py`.
- Tailwind classes changed? Rebuild `css/styles.css`.
- New page? Add it to `sitemap.xml`.
- New or renamed part? Add or update its `FEATURE:` note, then rebuild the feature index (ask AI, or update [FEATURE-INDEX.md](FEATURE-INDEX.md) by hand).
