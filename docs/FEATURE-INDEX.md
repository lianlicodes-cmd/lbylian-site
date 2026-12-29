# Feature index

Every labelled part of the English pages, page by page.
This file is made from the notes in the code. To find a part: open the page file and search for its name (for example `home-h1`).

Kinds of label:
- `META:` hidden page settings in the head (title, description, share card, schema)
- `SECTION:` a band or block of the page
- `FEATURE:` one element (a button, arrow, image, quote, form box...)
- `SCRIPT:` a block of JavaScript, or a list you edit inside one

## Shared parts (edit the partial, then run `python3 tools/sync-chrome.py`)

### partials/footer-en.html

| Label | Name | What it is |
|---|---|---|
| FEATURE | `footer-logo` | Big L by Lian logo with lime line and Lian drawing |
| SECTION | `footer-info-row` | Full-width row: email, location, social icons |
| FEATURE | `footer-email` | Email link hello@lbylian.com |
| FEATURE | `footer-location` | Sheffield location tag |
| FEATURE | `footer-social` | Instagram and LinkedIn links |
| FEATURE | `footer-instagram-icon` | Instagram link, in words |
| FEATURE | `footer-linkedin-icon` | LinkedIn link, in words |
| FEATURE | `footer-legal` | Copyright line (the year is filled in by script), Privacy Policy and Terms links, credit line |
| FEATURE | `say-hello-tab` | "Say hello" side tab with Lian drawing: fades out while words or pictures are under it, then comes back (js/say-hello.js), hidden on the Contact page (css/site.css .say-hello-tab) |

### partials/header-en-switch.html

| Label | Name | What it is |
|---|---|---|
| FEATURE | `shared-logo` | L by Lian logo, top left, links home |
| FEATURE | `shared-desktop-nav` | Desktop menu: Work, Services, About, Contact. Hidden under 1024px wide |
| FEATURE | `shared-work-dropdown` | Desktop Work dropdown: case studies and galleries |
| FEATURE | `shared-services-dropdown` | Desktop Services dropdown |
| FEATURE | `language-toggle-desktop` | EN / FR pill. The FR link comes from FR_TWIN in tools/sync-chrome.py |
| FEATURE | `language-toggle-and-menu-button-mobile` | EN / FR pill and the word Menu on phones and tablets |

### partials/header-en.html

| Label | Name | What it is |
|---|---|---|
| FEATURE | `shared-logo` | L by Lian logo, top left, links home. Drawing = inline svg, words = Tschichold font (.by-lian) |
| FEATURE | `shared-desktop-nav` | Desktop menu: Work, Services, About, Contact. Hidden under 1024px wide |
| FEATURE | `shared-work-dropdown` | Desktop Work dropdown: case studies and galleries |
| FEATURE | `shared-services-dropdown` | Desktop Services dropdown: Refresh, Bespoke, Aftercare and more |
| FEATURE | `shared-menu-button` | The word Menu, opens the mobile menu on phones and tablets |

### partials/menu-en.html

| Label | Name | What it is |
|---|---|---|
| FEATURE | `mobile-menu-top-bar` | The words Menu and Close at the top of the mobile menu |
| FEATURE | `mobile-menu-links` | List of links in the mobile menu |
| FEATURE | `mobile-work-list` | Work list, opens and closes when tapped |
| FEATURE | `mobile-services-list` | Services list, opens and closes when tapped |

## Pages

### 100-gardens.html

Page title: 100 Gardens | Garden Photography Collection | L by Lian

| Label | Name | What it is |
|---|---|---|
| SECTION | `page-shell` | Wrapper around the whole page inside the thin frame |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `gallery-intro` | Title and intro text of the 100 Gardens gallery |
| FEATURE | `gallery-h1` | Main headline of the 100 Gardens gallery |
| SECTION | `gallery` | Photo grid |
| FEATURE | `gallery-grid` | Empty grid that the script fills with photos. EDIT THE PHOTO LIST in the script at the bottom: search for const GALLERY |
| SECTION | `commission-enquiries` | Commission enquiries paragraph with an email link |
| FEATURE | `commission-email-link` | Email link to hello@lbylian.com |
| FEATURE | `gallery-lightbox` | Full-screen photo viewer, opens when a photo is clicked. Styles .lightbox, .lb-* in the page style block |
| FEATURE | `lightbox-close` | The word Close in the photo viewer |
| FEATURE | `lightbox-photo` | Where the big photo appears |
| FEATURE | `lightbox-caption` | Caption under the big photo, taken from the GALLERY list |
| FEATURE | `lightbox-prev-arrow` | The word Previous in the photo viewer |
| FEATURE | `lightbox-next-arrow` | The word Next in the photo viewer |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-gallery-lightbox` | Mobile menu, footer year, back to top, the GALLERY photo list and the lightbox. To add a photo: copy one line in const GALLERY |
| FEATURE | `gallery-photo-list` | EDIT GALLERY PHOTOS HERE. One entry per photo, in the order shown. Files live in assets/ or assets/portfolio-images/ |

### 404.html

Page title: This page has overgrown · L by Lian

| Label | Name | What it is |
|---|---|---|
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `not-found-page` | Page shown when an address does not exist. Cloudflare Pages uses 404.html automatically |
| FEATURE | `not-found-logo` | Big L by Lian logo drawing, links home |
| FEATURE | `not-found-h1` | Headline telling the visitor the page is missing |
| FEATURE | `not-found-buttons` | Three underlined text links: Home, Case studies, Contact (.hl-btn) |

### about.html

Page title: About Lian · Garden & Landscape Web Designer, Sheffield

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `about-hero-video` | Full-width, edge-to-edge looping studio video at the top with the View case studies button (.hero-bleed, .hero-16x9 in css/site.css) |
| FEATURE | `about-hero-video` | Studio video of Lian. Swap the file in assets/ with a NEW file name and update src and poster |
| SECTION | `about-intro` | Headline Fresh. Artful. Authentic. and the intro text |
| FEATURE | `about-h1` | Main headline (.font-headline) |
| FEATURE | `about-credentials` | Small line of facts: 20+ years, Paris and London, Gardens Illustrated, Sheffield |
| SECTION | `editorial-archive` | Editorial Archive heading and the moving photo strip |
| FEATURE | `photo-belt` | Moving strip of magazine photos (.belt, .belt-set). The list is written TWICE so the loop has no gap: change both lists |
| FEATURE | `photo-belt-link` | The whole moving strip is one link to editorial-archive.html (.belt-link) |
| FEATURE | `photo-belt-list-1` | First copy of the photo strip images |
| FEATURE | `photo-belt-list-2` | Second, identical copy of the photo strip (needed for the seamless loop) |
| FEATURE | `editorial-archive-link` | Underlined text link to editorial-archive.html, under the strip |
| SECTION | `about-your-work-video` | Video of Lian talking about how a website can reflect your work |
| FEATURE | `about-studio-video` | Tap-to-play video with sound. File assets/lian-your-work-loop-576.mp4, cover image in poster |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |

### aftercare.html

Page title: Website Aftercare: Garden &amp; Landscape Designers | L by Lian

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `aftercare-hero` | Full-width garden photo with the white headline |
| FEATURE | `aftercare-hero-image` | Hero photo: clipped evergreens at Wentworth. Every service page has its OWN hero photo (Lian, 27 Dec 2026). Swap the file in assets/portfolio-images/ with a NEW file name |
| FEATURE | `aftercare-h1` | White headline: Aftercare, website maintenance for garden and landscape designers |
| FEATURE | `aftercare-hero-credit` | Photo credit under the hero photo, same style as the homepage |
| SECTION | `aftercare-offers` | Tending your online garden intro and the two wide price tags |
| FEATURE | `aftercare-intro` | Tending your online garden heading and text |
| FEATURE | `price-tag-aftercare` | Aftercare price tag: seasonal visit metaphor, what is included, price |
| FEATURE | `price-button-aftercare` | Underlined text link to contact.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `price-tag-extra` | Extra price tag: bigger jobs, by quote |
| FEATURE | `price-button-extra` | Underlined text link to contact.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| SECTION | `aftercare-website-check` | Free website check box |
| FEATURE | `website-check-box` | Address box and button. Script js/check-box.js, style .check-box in css/site.css |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |
| SCRIPT | `website-check-core-file` | js/website-check-core.js: the checks themselves, shared by the box and the check page |
| SCRIPT | `check-box-file` | js/check-box.js sends the website check box to website-check.html |

### bespoke-websites.html

Page title: Bespoke Websites: Garden & Landscape Designers | L by Lian

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `bespoke-hero` | Full-width garden photo with the white headline on top |
| FEATURE | `bespoke-hero-image` | Hero photo. Swap the file in assets/portfolio-images/ with a NEW file name |
| FEATURE | `bespoke-h1` | White headline: Bespoke websites for garden and landscape designers |
| FEATURE | `bespoke-hero-credit` | Photo credit under the hero photo, same style as the homepage |
| SECTION | `bespoke-offers` | Show the quality of your work intro and the two wide price tags (wide price tags, .price-tag-wrap plus the wide modifier class, in css/site.css) |
| FEATURE | `bespoke-intro-heading` | Show the quality of your work. Attract the clients who appreciate it. plus the three promises |
| FEATURE | `price-tag-bespoke` | Bespoke Website price tag: garden metaphor line, what is included, price, quote, button |
| FEATURE | `client-provides` | What the client gives Lian before the start. No ticks on purpose: ticks mean "included". Same on bespoke-websitesfr.html |
| FEATURE | `offer-quote-bespoke` | Short client quote on the Bespoke tag (.offer-quote in css/site.css) |
| FEATURE | `price-button-bespoke` | Underlined text link to contact.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `price-tag-brand-bespoke` | Brand plus Bespoke price tag. Its id brand-bespoke lets links jump here (bespoke-websites.html#brand-bespoke) |
| FEATURE | `offer-quote-brand-bespoke` | Short client quote on the Brand plus Bespoke tag |
| FEATURE | `price-button-brand-bespoke` | Underlined text link to contact.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| SECTION | `bespoke-selected-work` | Three photos: Nelly Blumenthal, Creative Cultivation, L by Lian. On phones only the middle one shows (hidden sm:block) |
| SECTION | `bespoke-how-i-work` | How I work: six numbered steps |
| FEATURE | `bespoke-steps` | Six step cards 01 to 06. Edit the words inside each article |
| SECTION | `bespoke-faq` | Frequently asked questions. Each question opens and closes when clicked (script at the bottom of this page). Keep the FAQ schema in the head in step if you change answers |
| FEATURE | `faq-item` | One question and answer. Copy a whole article to add a question. .faq-trigger = the question button, .faq-panel = the answer |
| SECTION | `bespoke-closing-cta` | Closing box with only the free website check (Is your website losing leads?) |
| FEATURE | `closing-dot-grid` | Faint dotted pattern behind the closing box (.dot-grid) |
| FEATURE | `website-check-box` | Free website check box, the only thing in this closing box. Heading "Is your website losing leads?" is the section heading (h2, text-xl md:text-3xl). Script js/check-box.js, style .check-box in css/site.css |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-faq-and-helpers` | Footer year, mobile menu, dropdowns and the FAQ open and close |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |
| SCRIPT | `website-check-core-file` | js/website-check-core.js: the checks themselves, shared by the box and the check page |
| SCRIPT | `check-box-file` | js/check-box.js sends the website check box to website-check.html |

### case-study-l-by-lian.html

Page title: L by Lian Case Study · Garden &amp; Landscape Designer Websites

| Label | Name | What it is |
|---|---|---|
| SECTION | `case-header` | Top bar. This page has its OWN header (not the shared partial). It swaps to a step bar on scroll |
| FEATURE | `case-logo` | L by Lian logo, top left, links home |
| FEATURE | `case-desktop-nav` | Desktop menu (hidden under 1024px) |
| FEATURE | `case-work-dropdown` | Desktop Work dropdown |
| FEATURE | `case-services-dropdown` | Desktop Services dropdown |
| FEATURE | `case-menu-button` | The word Menu, opens the mobile menu |
| FEATURE | `sticky-step-bar` | Second header that appears on scroll with steps 1 to 5. Links jump to #before, #structure, #screens, #build-qa, #results |
| FEATURE | `step-dot` | Round numbered dot with a lime border (.step-dot). Same style in the sticky bar and the page stepper |
| SECTION | `case-mobile-menu` | Mobile menu panel (own copy on this page) |
| FEATURE | `case-mobile-work-list` | Work list in the mobile menu |
| FEATURE | `case-mobile-services-list` | Services list in the mobile menu |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `case-hero` | Lian's own homepage on a dark blue band that runs edge to edge, same size as the homepage hero (.home-hero-photo in css/site.css) |
| FEATURE | `case-hero-image` | Picture of the homepage (the logo slide): phone, tablet, then laptop. Always shown whole. The picture is a link to all case studies. Style: .case-hero-homepage in this page's style block. Swap with NEW file names in assets/ |
| FEATURE | `case-hero-credit` | Whose website is in the picture: name and one line |
| SECTION | `case-title` | Green arrow and headline |
| FEATURE | `green-arrow-case-study` | Big lime triangle beside the headline, same as the homepage green arrow. Desktop and tablet only |
| FEATURE | `case-h1` | Main headline: How L by Lian rebuilt its own website |
| SECTION | `project-summary` | Project Summary box with lime border |
| SECTION | `page-stepper` | Big numbered steps 1 to 5. When they scroll away the sticky step bar appears in the header |
| SECTION | `step-1-problem` | 1. The Problem: two old website screenshots |
| FEATURE | `dot-grid-background` | Faint dotted pattern behind the section (.dot-grid) |
| FEATURE | `old-site-desktop-image` | Old photography site screenshot |
| FEATURE | `old-site-mobile-image` | Old mobile site screenshot |
| SECTION | `step-2-structure` | 2. Structure: sitemap and style guide panels |
| FEATURE | `sitemap-image` | Site map, written as real words (not a picture). Add or remove a page by editing the lists. Style: .site-map in this page's style block |
| FEATURE | `style-guide-panel` | Style guide: letters, colours and details, written as real words (not a picture). Style: .style-board in this page's style block |
| SECTION | `step-3-design` | 3. Design: logo and business card, then page screenshots |
| FEATURE | `business-card-image` | Business card and favicon picture |
| FEATURE | `lightbox-trigger` | Clickable screenshot that opens big in the lightbox (.lb-item, data-src = the big picture) |
| SECTION | `mid-page-cta` | Make it obvious. Make it beautiful. box with two underlined text links |
| FEATURE | `cta-email-button` | Underlined text link that opens an email |
| FEATURE | `cta-contact-button` | Underlined text link to contact.html |
| SECTION | `step-4-build-test` | 4. Build and test |
| SECTION | `step-5-result` | 5. The Result |
| FEATURE | `lightbox` | Dark full-screen picture viewer, hidden until a screenshot is clicked |
| FEATURE | `lightbox-close` | Close button of the lightbox |
| SECTION | `case-study-nav` | Previous and next case study links. Style .case-nav in css/site.css |
| SECTION | `footer-wrapper` | Holds the shared footer below. Edit partials/footer-en.html, not here |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-stepper-lightbox` | Footer year, mobile menu, dropdowns, sticky step bar, lightbox, back to top |

### catriona-rowbotham-garden-design-case-study.html

Page title: Catriona Rowbotham · Garden &amp; Landscape Designer Website

| Label | Name | What it is |
|---|---|---|
| SECTION | `case-header` | Top bar. This page has its OWN header (not the shared partial). It swaps to a step bar when you scroll past the steps (Stepper script at the bottom) |
| FEATURE | `case-logo` | L by Lian logo, top left, links home |
| FEATURE | `case-desktop-nav` | Desktop menu: Work, Services, About, Contact (hidden under 1024px) |
| FEATURE | `case-work-dropdown` | Desktop Work dropdown |
| FEATURE | `case-services-dropdown` | Desktop Services dropdown |
| FEATURE | `case-menu-button` | The word Menu, opens the mobile menu |
| FEATURE | `sticky-step-bar` | Second header that appears on scroll with numbered steps 1 to 5. Each link jumps to a section id (#problem, #immersive, #story, #proof, #result) |
| SECTION | `case-mobile-menu` | Mobile menu panel (own copy on this page) |
| FEATURE | `case-mobile-work-list` | Work list in the mobile menu |
| FEATURE | `case-mobile-services-list` | Services list in the mobile menu |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `case-hero` | Catriona's real website, full width, same pictures and size as her slide on the homepage (.home-hero-photo in css/site.css) |
| FEATURE | `case-hero-image` | Hero picture: wide desktop, phone, then all other screens. Swap with NEW file names in assets/ |
| FEATURE | `case-hero-credit` | Photo credit under the hero |
| SECTION | `case-title` | Headline and intro |
| FEATURE | `case-h1` | Main headline: How Catriona Rowbotham website came to feel like her gardens |
| SECTION | `project-summary` | Project Summary box, same style as the L by Lian case study |
| SECTION | `page-stepper` | Numbered steps 1 to 5 under the summary. When it scrolls off screen the sticky step bar appears in the header |
| SECTION | `step-1-problem` | 1. The Problem, with the old website screenshot |
| FEATURE | `problem-before-image` | Old website screenshot |
| SECTION | `step-2-immersive` | 2. Immersive pages: homepage video and before/after portfolio pages |
| FEATURE | `immersive-homepage-video` | Video of the new homepage carousel |
| FEATURE | `portfolio-before-image` | Old Homeowner Portfolio page |
| FEATURE | `portfolio-after-image` | New Homeowner Portfolio page |
| FEATURE | `immersive-screenshot` | Screenshot of the new garden page (.img-corner) |
| SECTION | `step-3-story` | 3. Her story: old and new About page |
| FEATURE | `about-before-image` | Old About page |
| FEATURE | `about-after-image` | New About page |
| SECTION | `step-4-proof` | 4. Proof: old and new Kind words section |
| FEATURE | `kind-words-before-image` | Old Kind words section |
| FEATURE | `kind-words-after-image` | New Kind words section |
| SECTION | `photography-intro` | From Flat Phone Snaps to Lived-In, Textural Images |
| SECTION | `photo-before-after-slider` | Drag slider: phone snap versus professional photo. Script js/retouch.js |
| FEATURE | `photo-slider-after-image` | After picture (professional shoot) |
| FEATURE | `photo-slider-before-image` | Before picture (phone snap) |
| FEATURE | `photo-slider-handle` | Drag handle (input type range, .retouch-range) |
| FEATURE | `photo-slider-caption` | Caption that changes as you drag |
| SECTION | `retouch-chairs-slider` | Retouching: Distractions Removed. Second drag slider (stacked chairs removed) |
| FEATURE | `chairs-after-image` | After retouch picture |
| FEATURE | `chairs-before-image` | Before retouch picture |
| FEATURE | `chairs-slider-handle` | Drag handle |
| FEATURE | `chairs-slider-caption` | Caption that changes as you drag |
| SECTION | `image-seo` | Image SEO and file preparation, with an alt text screenshot |
| FEATURE | `image-seo-screenshot` | Screenshot of the alt text work |
| SECTION | `catriona-quote` | Big centred client quote from Catriona |
| SECTION | `step-5-result` | 5. The Result with four results |
| FEATURE | `result-website-link` | Thumbnail of Catriona's website with a text link under it. Picture and words are one link: opens her live website in a new tab |
| FEATURE | `result-boxes` | Four results in plain text, big dark blue numbers or words |
| SECTION | `photography-offer` | Do your photos tell your gardens story? box |
| FEATURE | `photography-offer-button` | Underlined text link to collections-gardens.html |
| SECTION | `case-study-nav` | Previous and next case study links. Style .case-nav in css/site.css |
| SECTION | `footer-wrapper` | Holds the shared footer below. Edit the footer in partials/footer-en.html, not here |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns, back to top |
| SCRIPT | `retouch-file` | js/retouch.js runs the before/after drag slider |
| SCRIPT | `stepper` | Shows the sticky step bar when the page steps scroll away and highlights the current step |

### collections-gardens.html

Page title: Gardens · Photography · L by Lian

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `collections-intro` | Gardens title and intro line |
| FEATURE | `collections-h1` | Main headline: Gardens |
| SECTION | `collections-cards` | Two big cards: Gardens (100 Gardens) and Plant Portraits |
| FEATURE | `card-gardens` | Gardens card picture, links to the 100 Gardens gallery |
| FEATURE | `card-plant-portraits` | Plant Portraits card picture, links to collections-plants.html |
| SECTION | `featured-projects` | Four project cards: London garden, Giverny, French Riviera, Wentworth House |
| FEATURE | `card-london-garden` | London Garden card, links to london-garden-photography.html |
| FEATURE | `card-giverny` | Giverny card, links to giverny.html |
| FEATURE | `card-french-riviera` | French Riviera card, links to the_french_riviera.html |
| FEATURE | `card-wentworth` | Wentworth House card, links to wentworth_house.html |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SECTION | `photography-offer` | Do your photos tell your gardens story? box |
| FEATURE | `photography-offer-button` | Ask about a shoot: big underlined link to contact.html (.main-link in css/site.css) |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |

### collections-plants.html

Page title: Plant Portraits · Photography · L by Lian

| Label | Name | What it is |
|---|---|---|
| SECTION | `page-shell` | Wrapper around the whole page inside the thin frame |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `gallery-intro` | Title and intro text of the Plant portraits gallery |
| FEATURE | `gallery-h1` | Main headline of the Plant portraits gallery |
| SECTION | `gallery` | Photo grid |
| FEATURE | `gallery-grid` | Empty grid that the script fills with photos. EDIT THE PHOTO LIST in the script at the bottom: search for const GALLERY |
| FEATURE | `gallery-lightbox` | Full-screen photo viewer, opens when a photo is clicked. Styles .lightbox, .lb-* in the page style block |
| FEATURE | `lightbox-close` | The word Close in the photo viewer |
| FEATURE | `lightbox-photo` | Where the big photo appears |
| FEATURE | `lightbox-caption` | Caption under the big photo, taken from the GALLERY list |
| FEATURE | `lightbox-prev-arrow` | The word Previous in the photo viewer |
| FEATURE | `lightbox-next-arrow` | The word Next in the photo viewer |
| SECTION | `photography-offer` | Do your photos tell your gardens story? box with a button to the collections page |
| FEATURE | `photography-offer-button` | Underlined text link to collections-gardens.html |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-gallery-lightbox` | Mobile menu, footer year, back to top, the GALLERY photo list and the lightbox. To add a photo: copy one line in const GALLERY |
| FEATURE | `gallery-photo-list` | EDIT GALLERY PHOTOS HERE. One entry per photo, in the order shown. Files live in assets/ or assets/portfolio-images/ |

### contact.html

Page title: Contact · Web Designer for Garden &amp; Landscape Designers

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `contact-intro-and-form` | Headline, intro and the enquiry form |
| FEATURE | `contact-h1` | Headline: Is your website growing as well as your gardens? |
| FEATURE | `contact-intro` | Short intro under the headline. Line length capped at about 60 characters (max-w-[60ch]) so it is easy to read |
| FEATURE | `contact-form` | Enquiry form. Sent by js/contact-form.js to Web3Forms, which emails hello@lbylian.com. Styles .contact-form in this page style block (top of the file) |
| FEATURE | `contact-name-field` | Name box (required) |
| FEATURE | `contact-email-field` | Email box (required). Replies go to this address |
| FEATURE | `contact-website-field` | Website address box (optional) |
| FEATURE | `contact-message-field` | Big message box (.contact-form-textarea) |
| FEATURE | `contact-send-button` | Dark blue boxed Send button, white words, 56px tall. The ONE boxed button on the site. Styles: .contact-form-send in this page style block. The reply-time note sits beside it |
| FEATURE | `contact-spam-trap` | Hidden tick box that only spam robots fill in. Do not remove |
| FEATURE | `contact-form-error` | Red error message, hidden until sending fails |
| FEATURE | `contact-thank-you` | Thank-you message. Hidden until the form is sent, then the form disappears and only this shows (js/contact-form.js) |
| FEATURE | `contact-email-link` | Prefer email? line with a link to hello@lbylian.com |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |
| SCRIPT | `contact-form-file` | js/contact-form.js sends the form to Web3Forms and shows the thank-you message |

### editorial-archive.html

Page title: Editorial Archive | Websites for Garden &amp; Landscape Designers

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `archive-intro` | Page headline and the short text under it |
| FEATURE | `archive-h1` | Main headline |
| FEATURE | `archive-garden-line` | The one line that ties the old work to garden and landscape clients |
| SECTION | `archive-grid` | Grid of 49 photos, whole pictures. Each photo-row is a pair on phones; on laptops two pairs share a line. Styles: Archive grid in the style block above |
| FEATURE | `archive-photo-portrait-brown-hat-green-garden` | Portrait in a brown hat |
| FEATURE | `archive-photo-martin-parr-garden-portrait` | Martin Parr in his garden |
| FEATURE | `archive-photo-aran-islands-brown-cardigan-reportage` | Aran Islands, brown cardigan (file is 500 x 348px, small) |
| FEATURE | `archive-photo-george-davies-you-magazine-spread` | George Davies, You magazine (file is 500 x 344px, small) |
| FEATURE | `archive-photo-nova-magazine-cover-baby-hooligan` | Nova cover, tartan (file is 370 x 500px, small) |
| FEATURE | `archive-photo-ines-de-la-fressange-fifi-chachnil-spread` | Ines de la Fressange and Fifi Chachnil (file is 500 x 353px, small) |
| FEATURE | `archive-photo-two-women-sunflower-garden` | Two women in a sunflower garden |
| FEATURE | `archive-photo-martin-parr-bookshelves-portrait` | Martin Parr, bookshelves |
| FEATURE | `archive-photo-fiac-galerie-kreo-madame-figaro` | FIAC, Kreo (file is 500 x 413px, small) |
| FEATURE | `archive-photo-portrait-black-dress-paris-mantelpiece` | Black dress on a mantelpiece |
| FEATURE | `archive-photo-20-ans-burger-fashion-portrait` | 20 Ans, burger |
| FEATURE | `archive-photo-jenny-mannerheim-shoe-pile-portrait` | Jenny Mannerheim, shoes |
| FEATURE | `archive-photo-nova-magazine-cover-on-arrete-de-se-cacher` | Nova cover, red hat (file is 363 x 500px, small) |
| FEATURE | `archive-photo-portrait-behind-net-on-beach` | Portrait behind a net |
| FEATURE | `archive-photo-metropolitan-magazine-one-table-one-day` | Metropolitan, One table one day (file is 500 x 286px, small) |
| FEATURE | `archive-photo-martin-parr-kitchen-portrait` | Martin Parr, kitchen |
| FEATURE | `archive-photo-hassan-hajjaj-voyager-magazine` | Hassan Hajjaj, Voyager (file is 387 x 500px, small) |
| FEATURE | `archive-photo-adrienne-pauly-magies-noires-spread` | Adrienne Pauly, Magies noires (file is 500 x 358px, small) |
| FEATURE | `archive-photo-portrait-yellow-dress-sunlight` | Portrait in a yellow dress |
| FEATURE | `archive-photo-madame-figaro-psychanalyse-du-sac` | Madame Figaro, handbag story (file is 500 x 359px, small) |
| FEATURE | `archive-photo-matthew-truscott-metropolitan-magazine-page` | Matthew Truscott, Metropolitan |
| FEATURE | `archive-photo-natalie-massenet-portrait` | Natalie Massenet, portrait |
| FEATURE | `archive-photo-fiac-mouvements-modernes-madame-figaro` | FIAC, Mouvements Modernes (file is 500 x 382px, small) |
| FEATURE | `archive-photo-matthew-truscott-spring-blossom` | Matthew Truscott, blossom |
| FEATURE | `archive-photo-teatime-with-martin-parr-socks` | Teatime with Martin Parr, socks |
| FEATURE | `archive-photo-london-fashion-week-satin-dresses` | London Fashion Week, satin |
| FEATURE | `archive-photo-irina-volkonskii` | PLACEHOLDER, small copy (241 x 320px): Irina Volkonskii, red shoes |
| FEATURE | `archive-photo-little-boots-rwd-magazine-spread` | Little Boots, RWD (file is 500 x 268px, small) |
| FEATURE | `archive-photo-london-fashion-week-pink-costume` | London Fashion Week, pink |
| FEATURE | `archive-photo-20-ans-messy-bedroom-fashion-story` | 20 Ans, messy bedroom |
| FEATURE | `archive-photo-peugeot` | Peugeot 206 advert with the baby |
| FEATURE | `archive-photo-nova-magazine-cover-paris-ouvert-lete` | Nova cover, blue dress (file is 376 x 500px, small) |
| FEATURE | `archive-photo-aran-islands-white-jumper-reportage` | Aran Islands, white jumper (file is 500 x 339px, small) |
| FEATURE | `archive-photo-george-davies-sewing-studio-portrait` | George Davies, studio |
| FEATURE | `archive-photo-natalie-massenet-luxe-sur-toute-la-ligne` | Natalie Massenet, page 1 |
| FEATURE | `archive-photo-clementine` | Clementine with the birdcage |
| FEATURE | `archive-photo-fiac-dansk-mobelkunst-madame-figaro` | FIAC, Dansk Møbelkunst (file is 361 x 500px, small) |
| FEATURE | `archive-photo-mademoiselle-magazine-bracelets-shoes-spread` | Mademoiselle, bracelets and shoes (file is 500 x 344px, small) |
| FEATURE | `archive-photo-madame-figaro-asos-spread` | Madame Figaro, ASOS (file is 500 x 292px, small) |
| FEATURE | `archive-photo-nova-magazine-cover-anarchicos` | Nova cover, Anarchicos (file is 367 x 500px, small) |
| FEATURE | `archive-photo-portrait-red-lamp-dark-room` | Portrait with a red lamp |
| FEATURE | `archive-photo-living-north-resident-souvenir-gallery` | Living North Resident, Souvenir Gallery (file is 351 x 500px, small) |
| FEATURE | `archive-photo-madame-figaro-pier-dog-story` | Madame Figaro, pier |
| FEATURE | `archive-photo-martin-parr-teatime-madame-figaro-article` | Martin Parr, online article (file is 370 x 500px, small) |
| FEATURE | `archive-photo-madame-figaro-beach-book-story` | Madame Figaro, beach |
| FEATURE | `archive-photo-lolita-lempicka` | PLACEHOLDER, small copy (320 x 320px): Lolita Lempicka group on the sofas |
| FEATURE | `archive-photo-portrait-laughing-blue-hooded-top` | Laughing, blue hooded top |
| FEATURE | `archive-photo-natalie-massenet-net-a-porter-page` | Natalie Massenet, page 2 |
| FEATURE | `archive-photo-julia-nova-magazine-tartan-suitcase` | Julia, Nova magazine |
| SECTION | `clients-belt` | Who I have worked with: moving strip of client names, same as the homepage (.clients-band, .clients-belt, .client-pill in css/site.css) |
| FEATURE | `client-pills` | One pill per client name. Copy one div to add a client. The list is written TWICE so the loop has no gap: change both lists, and the homepage |
| SECTION | `archive-next-step` | One button to the current work |
| FEATURE | `archive-case-studies-button` | Underlined text link to web-design-case-studies.html. Style: .hl-btn in css/site.css |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |

### garden-case-study.html

Page title: Garden Case Study Pages: Garden &amp; Landscape Designers | L by Lian

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `case-study-offer-hero` | Full-width garden photo with the white headline |
| FEATURE | `case-study-offer-hero-image` | Hero photo. Swap the file in assets/portfolio-images/ with a NEW file name |
| FEATURE | `case-study-offer-h1` | White headline: Garden Case Study, new project pages for garden and landscape designers |
| FEATURE | `case-study-offer-hero-credit` | Photo credit under the hero photo, same style as the homepage |
| SECTION | `case-study-offers` | Send me the photos intro, the two wide price tags and the extras line |
| FEATURE | `case-study-offer-intro` | Send me the photos. I will handle the rest. Heading and text |
| FEATURE | `price-tag-one-garden` | One garden price tag: garden metaphor line, what is included, price |
| FEATURE | `price-button-one-garden` | Underlined text link to contact.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `price-tag-several-gardens` | Several gardens price tag: bundle prices (3 for £495, 5 for £775) |
| FEATURE | `price-button-several-gardens` | Underlined text link to contact.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `case-study-offer-extras` | Line under the price tags: photography and writing, by quote |
| SECTION | `case-study-offer-website-check` | Free website check box |
| FEATURE | `website-check-box` | Address box and button. Script js/check-box.js, style .check-box in css/site.css |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |

### giverny.html

Page title: Gardens · Giverny · L by Lian

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `gallery-intro` | Title and intro text of the Giverny (Monet garden) gallery |
| FEATURE | `gallery-h1` | Main headline of the Giverny (Monet garden) gallery |
| FEATURE | `gallery-hero-image` | Big featured photo above the grid (.hero-card in css/site.css, .hero-media in this page style block) |
| SECTION | `gallery` | Photo grid |
| FEATURE | `gallery-grid` | Empty grid that the script fills with photos. EDIT THE PHOTO LIST in the script at the bottom: search for const GALLERY |
| FEATURE | `gallery-lightbox` | Full-screen photo viewer, opens when a photo is clicked. Styles .lightbox, .lb-* in the page style block |
| FEATURE | `lightbox-close` | The word Close in the photo viewer |
| FEATURE | `lightbox-photo` | Where the big photo appears |
| FEATURE | `lightbox-caption` | Caption under the big photo, taken from the GALLERY list |
| FEATURE | `lightbox-prev-arrow` | The word Previous in the photo viewer |
| FEATURE | `lightbox-next-arrow` | The word Next in the photo viewer |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-gallery-lightbox` | Mobile menu, footer year, back to top, the GALLERY photo list and the lightbox. To add a photo: copy one line in const GALLERY |
| FEATURE | `gallery-photo-list` | EDIT GALLERY PHOTOS HERE. One entry per photo, in the order shown. Files live in assets/ or assets/portfolio-images/ |

### index.html

Page title: Web Designer for Garden & Landscape Designers | L by Lian

| Label | Name | What it is |
|---|---|---|
| SECTION | `home-header` | Top bar that stays at the top when you scroll: logo, menu, EN/FR switch |
| FEATURE | `home-logo` | L by Lian logo, top left, links to the homepage. The drawing is an inline svg, the words use the Tschichold font |
| FEATURE | `home-desktop-nav` | Desktop menu: Work, Services, About, Contact. Hidden below 1024px wide (lg:flex) |
| FEATURE | `home-work-dropdown` | Desktop Work menu that opens on hover or click: case studies and photography galleries |
| FEATURE | `home-services-dropdown` | Desktop Services menu: Website Refresh, Bespoke Websites, Aftercare and more |
| FEATURE | `home-language-toggle-desktop` | EN / FR pill on desktop. The lime one (bg-brand-sulu) is the current language |
| FEATURE | `home-language-toggle-mobile` | EN / FR pill on phones and tablets |
| FEATURE | `home-menu-button` | The word Menu, opens the mobile menu (phones and tablets). Script: menu JS at the bottom of this page |
| SECTION | `home-mobile-menu` | Panel that slides in from the right on phones and tablets |
| FEATURE | `home-menu-close` | The word Close inside the mobile menu |
| FEATURE | `home-mobile-work-list` | Work list in the mobile menu, opens and closes when tapped (#disclosureBtn / #disclosurePanel) |
| FEATURE | `home-mobile-services-list` | Services list in the mobile menu, opens and closes when tapped |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `home-hero` | Big slideshow at the top with one link to the case studies |
| FEATURE | `hero-dot-grid` | Faint dotted background behind the hero while the image loads (.dot-grid in the page style block) |
| FEATURE | `hero-opening` | Opening slide: logo, lime line, Lian drawing and one sentence. The slideshow script shows a copy of it. Words: change them here. Style: .hero-opening in css/site.css |
| FEATURE | `hero-slideshow` | Empty box the hero slideshow script fills with slides. Script: Hero slideshow, near the bottom of this page |
| FEATURE | `hero-projects-link` | Underlined text link on the hero slideshow, bottom right: goes to the Case Studies page. Style: .hl-btn in css/site.css |
| FEATURE | `hero-message` | Stays while the photos change: what Lian offers, then whose website is on screen. On the logo slide only the link stays (plus the offer on phones). Names: hero-slide-list in the Hero slideshow script. Style: .hero-message in css/site.css |
| SECTION | `home-headline` | Big headline band: Show the quality of your work, subline, where I work |
| FEATURE | `home-h1` | Main headline. The hidden sr-only words are for Google and screen readers only. Font: .font-headline and .poster |
| FEATURE | `home-subline` | Attract the clients who appreciate it plus the short intro. Fades in on scroll (Subline fade-in script at the bottom) |
| SECTION | `sound-familiar` | Sound familiar? Three real client problems. Bullets styled by .dot-list |
| SECTION | `selected-clients` | Catriona and Will: a picture of each website and one line on what was done |
| FEATURE | `selected-clients-cards` | Two clickable cards: Catriona and Creative Cultivation, link to their case studies |
| FEATURE | `catriona-card-line` | One line under Catriona's picture saying what was done for her site |
| FEATURE | `will-card-line` | One line under Will's picture saying what was made for him |
| FEATURE | `website-check-box` | Free website check: type a web address, button sends visitors to website-check.html. Script: js/check-box.js. Style: .check-box in css/site.css |
| FEATURE | `website-check-button` | Underlined text link inside the check box (.check-box-button .hl-btn) |
| SECTION | `before-after` | Will Tomson old and new Home page side by side, same layout as step 3 of his case study |
| FEATURE | `before-after-label` | Small label above the two pages: whose website it is |
| FEATURE | `before-after-old-home` | Whole old Home page in a frame that scrolls |
| FEATURE | `before-after-new-home` | Whole new Home page in a frame that scrolls |
| FEATURE | `before-after-what-i-did` | Taster: three things Lian did for Will, the rest is on his case study |
| FEATURE | `before-after-case-study` | Link to the full case study |
| FEATURE | `before-after-will-website` | Link to Will's own website, opens in a new tab |
| FEATURE | `before-after-button` | Underlined text link under the before/after pages, goes to contact.html |
| SECTION | `testimonials` | Client quotes carousel with arrows. Quotes are written in the TESTIMONIALS script near the bottom of this page, not here |
| FEATURE | `testimonials-heading` | Heading above the client quotes |
| FEATURE | `testimonial-text` | Box the quote text is put into by JS. Edit the quotes in the TESTIMONIALS script |
| FEATURE | `testimonial-arrows` | The words Previous and Next (.arrow-btn, .word-btn, .quote-arrows in css/site.css) |
| SECTION | `pricing` | Four ways to work together: four hanging price tags. One row on laptops, two by two on tablets and phones (phones hide the grey line and the quote to keep text at 16px). Styles: .price-tag, .price-tag-wrap in css/site.css |
| FEATURE | `price-tag-refresh` | Website Refresh price tag. Price in .price-tag__price |
| FEATURE | `offer-quote-refresh` | Short client quote on the Refresh tag (.offer-quote in css/site.css) |
| FEATURE | `price-button-refresh` | Underlined text link to website-refresh.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `price-tag-bespoke` | Bespoke Website price tag |
| FEATURE | `bespoke-promises` | Three short promises on the Bespoke tag only. One per line. Style: .offer-promises in css/site.css |
| FEATURE | `offer-quote-bespoke` | Short client quote on the Bespoke tag |
| FEATURE | `price-button-bespoke` | Underlined text link to bespoke-websites.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `price-tag-brand-bespoke` | Brand plus Bespoke price tag |
| FEATURE | `offer-quote-brand-bespoke` | Short client quote on the Brand plus Bespoke tag |
| FEATURE | `price-button-brand-bespoke` | Underlined text link to bespoke-websites.html#brand-bespoke. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `price-tag-garden-case-study` | Garden Case Study price tag: one new project page on the site they already have |
| FEATURE | `offer-quote-garden-case-study` | Short client quote on the Garden Case Study tag |
| FEATURE | `price-button-garden-case-study` | Underlined text link to garden-case-study.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `aftercare-link` | Underlined link to aftercare.html under the price tags |
| SECTION | `how-i-work` | How I work: video of Lian plus three numbered steps |
| FEATURE | `lian-working-video` | Looping video of Lian at her desk. File assets/lian-working-reel.mp4. Loads only when scrolled into view (Reel loop script at the bottom) |
| FEATURE | `how-i-work-steps` | Three steps 01, 02, 03. Edit the words inside each article |
| SECTION | `mini-contact` | Ready to make the site work harder? box with the main link and the email address |
| FEATURE | `main-link-closing` | The main action on Home, the biggest link on the page: goes to the Contact form. Different words from the link in the before and after section. Size: .main-link-closing in css/site.css |
| FEATURE | `mini-contact-email-address` | Email address under the main link, for people who prefer email |
| SECTION | `clients-belt` | Who I have worked with: moving strip of client names (.clients-band, .clients-belt, .client-pill in css/site.css). |
| FEATURE | `client-pills` | One pill per client name. The list is written TWICE so the loop has no gap: change both lists |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: Back to top, at the bottom of this page |
| SCRIPT | `menu-and-helpers` | Opens and closes the mobile menu and dropdowns, sets the footer year, image fallbacks |
| SCRIPT | `back-to-top` | Shows the back-to-top arrow after 400px of scrolling |
| SCRIPT | `testimonials` | EDIT CLIENT QUOTES HERE. Runs the quote carousel and its arrows |
| FEATURE | `testimonial-list` | EDIT CLIENT QUOTES HERE. One entry per quote in the homepage carousel |
| SCRIPT | `subline-fade` | Fades the subline in when it scrolls into view |
| SCRIPT | `hero-slideshow` | EDIT HERO SLIDES HERE. Builds the hero slideshow inside #heroStage |
| FEATURE | `hero-shutter` | How each new photo opens over the last one. The slideshow takes turns through this list. Words you can use: "middle", "down", "across" |
| FEATURE | `hero-slide-list` | EDIT HERO SLIDES HERE. One entry per slide in the homepage hero slideshow |
| FEATURE | `hero-less-motion` | Visitors who ask their device for less motion see the logo slide only. For everyone else the slideshow runs by itself |
| SCRIPT | `shared-js-files` | js/website-check-core.js and js/check-box.js run the website check box. |
| SCRIPT | `reel-loop` | Plays the How I work video only when on screen |

### london-garden-photography.html

Page title: London Garden Photography · L by Lian

| Label | Name | What it is |
|---|---|---|
| SECTION | `page-shell` | Wrapper around the whole page inside the thin frame |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `gallery-intro` | Title and intro text of the London garden photography gallery |
| FEATURE | `gallery-h1` | Main headline of the London garden photography gallery |
| FEATURE | `gallery-hero-image` | Big featured photo above the grid (.hero-card in css/site.css, .hero-media in this page style block) |
| SECTION | `gallery` | Photo grid |
| FEATURE | `gallery-grid` | Empty grid that the script fills with photos. EDIT THE PHOTO LIST in the script at the bottom: search for const GALLERY |
| FEATURE | `gallery-lightbox` | Full-screen photo viewer, opens when a photo is clicked. Styles .lightbox, .lb-* in the page style block |
| FEATURE | `lightbox-close` | The word Close in the photo viewer |
| FEATURE | `lightbox-photo` | Where the big photo appears |
| FEATURE | `lightbox-caption` | Caption under the big photo, taken from the GALLERY list |
| FEATURE | `lightbox-prev-arrow` | The word Previous in the photo viewer |
| FEATURE | `lightbox-next-arrow` | The word Next in the photo viewer |
| SECTION | `photography-offer` | Do your photos tell your gardens story? box with a button to the collections page |
| FEATURE | `photography-offer-button` | Underlined text link to collections-gardens.html |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-gallery-lightbox` | Mobile menu, footer year, back to top, the GALLERY photo list and the lightbox. To add a photo: copy one line in const GALLERY |
| FEATURE | `gallery-photo-list` | EDIT GALLERY PHOTOS HERE. One entry per photo, in the order shown. Files live in assets/ or assets/portfolio-images/ |

### privacy-policy.html

Page title: Privacy Policy · L by Lian

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| FEATURE | `privacy-h1` | Page headline and last updated date |
| FEATURE | `privacy-contents-box` | Table of contents box. Each link jumps to a section id below |
| SECTION | `privacy-intro` | Privacy policy section: 1. Introduction. Link to it with #intro |
| SECTION | `privacy-controller` | Privacy policy section: 2. Data Controller. Link to it with #controller |
| SECTION | `privacy-data-we-collect` | Privacy policy section: 3. Data We Collect. Link to it with #data-we-collect |
| SECTION | `privacy-how-we-use` | Privacy policy section: 4. How We Use Your Data. Link to it with #how-we-use |
| SECTION | `privacy-lawful-basis` | Privacy policy section: 5. Lawful Bases (UK GDPR). Link to it with #lawful-basis |
| SECTION | `privacy-cookies` | Privacy policy section: 6. Cookies. Link to it with #cookies |
| SECTION | `privacy-website-check` | Privacy policy section: 7. Website Check. Link to it with #website-check |
| SECTION | `privacy-analytics` | Privacy policy section: 8. Analytics and Marketing. Link to it with #analytics |
| SECTION | `privacy-payments` | Privacy policy section: 9. Payments. Link to it with #payments |
| SECTION | `privacy-retention` | Privacy policy section: 10. Data Retention. Link to it with #retention |
| SECTION | `privacy-sharing` | Privacy policy section: 11. Sharing and International Transfers. Link to it with #sharing |
| SECTION | `privacy-your-rights` | Privacy policy section: 12. Your Rights. Link to it with #your-rights |
| SECTION | `privacy-children` | Privacy policy section: 13. Children’s Data. Link to it with #children |
| SECTION | `privacy-security` | Privacy policy section: 14. Security. Link to it with #security |
| SECTION | `privacy-links` | Privacy policy section: 15. Third-Party Links. Link to it with #links |
| SECTION | `privacy-changes` | Privacy policy section: 16. Changes to This Policy. Link to it with #changes |
| SECTION | `privacy-contact-us` | Privacy policy section: 17. Contact. Link to it with #contact-us |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |

### squarespace-or-bespoke-website.html

Page title: Squarespace or Bespoke? Garden &amp; Landscape Designers

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| FEATURE | `article-h1` | Headline: Squarespace or a bespoke website? plus the intro |
| FEATURE | `garden-metaphor-line` | Think of it like planting a garden. |
| SECTION | `option-refresh` | Refreshing the beds: Website Refresh, with a button to website-refresh.html |
| SECTION | `option-bespoke` | A new plot: Bespoke Website, with a button to bespoke-websites.html |
| SECTION | `option-brand-bespoke` | The whole garden: Brand plus Bespoke, with a button to bespoke-websites.html#brand-bespoke |
| SECTION | `side-by-side` | Comparison table of the three options, plus the Catriona iMac picture and case study link |
| FEATURE | `comparison-table` | Side by side table. Each tr is one row, each td one cell |
| FEATURE | `article-catriona-image` | Catriona site on an iMac |
| SECTION | `still-not-sure` | Still not sure? with an underlined text link to contact.html |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |

### t-and-c.html

Page title: Terms &amp; Conditions · L by Lian

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| FEATURE | `terms-h1` | Page headline and last updated date |
| FEATURE | `terms-contents-box` | Table of contents box. Each link jumps to a section id below |
| SECTION | `terms-text` | The full Terms text, one section per heading |
| SECTION | `terms-notice` | Terms section: NOTICE. Link to it with #notice |
| SECTION | `terms-general-provisions` | Terms section: GENERAL PROVISIONS. Link to it with #general-provisions |
| SECTION | `terms-intellectual-property` | Terms section: INTELLECTUAL PROPERTY NOTICE. Link to it with #intellectual-property |
| SECTION | `terms-security-risk` | Terms section: SECURITY and ASSUMPTION OF RISK. Link to it with #security-risk |
| SECTION | `terms-communications` | Terms section: YOUR COMMUNICATIONS. Link to it with #communications |
| SECTION | `terms-disclaimers` | Terms section: DISCLAIMERS. Link to it with #disclaimers |
| SECTION | `terms-third-party` | Terms section: THIRD PARTY DISCLAIMER. Link to it with #third-party |
| SECTION | `terms-warranties` | Terms section: WARRANTIES DISCLAIMER. Link to it with #warranties |
| SECTION | `terms-affiliates` | Terms section: AFFILIATES. Link to it with #affiliates |
| SECTION | `terms-termination` | Terms section: TERMINATION. Link to it with #termination |
| SECTION | `terms-entire-agreement` | Terms section: ENTIRE AGREEMENT. Link to it with #entire-agreement |
| SECTION | `terms-law` | Terms section: LAW and JURISDICTION. Link to it with #law |
| SECTION | `terms-consent` | Terms section: CONSENT. Link to it with #consent |
| SECTION | `terms-rights` | Terms section: ALL RIGHTS RESERVED. Link to it with #rights |
| SECTION | `terms-severability` | Terms section: SEVERABILITY. Link to it with #severability |
| SECTION | `terms-contact-info` | Terms section: CONTACT INFORMATION. Link to it with #contact-info |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |

### the_french_riviera.html

Page title: Gardens of the French Riviera · Photography · L by Lian

| Label | Name | What it is |
|---|---|---|
| SECTION | `page-shell` | Wrapper around the whole page inside the thin frame |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `gallery-intro` | Title and intro text of the French Riviera gallery |
| FEATURE | `gallery-h1` | Main headline of the French Riviera gallery |
| FEATURE | `gallery-hero-image` | Big featured photo above the grid (.hero-card in css/site.css, .hero-media in this page style block) |
| SECTION | `gallery` | Photo grid |
| FEATURE | `gallery-grid` | Empty grid that the script fills with photos. EDIT THE PHOTO LIST in the script at the bottom: search for const GALLERY |
| FEATURE | `gallery-lightbox` | Full-screen photo viewer, opens when a photo is clicked. Styles .lightbox, .lb-* in the page style block |
| FEATURE | `lightbox-close` | The word Close in the photo viewer |
| FEATURE | `lightbox-photo` | Where the big photo appears |
| FEATURE | `lightbox-caption` | Caption under the big photo, taken from the GALLERY list |
| FEATURE | `lightbox-prev-arrow` | The word Previous in the photo viewer |
| FEATURE | `lightbox-next-arrow` | The word Next in the photo viewer |
| SECTION | `photography-offer` | Do your photos tell your gardens story? box with a button to the collections page |
| FEATURE | `photography-offer-button` | Underlined text link to collections-gardens.html |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-gallery-lightbox` | Mobile menu, footer year, back to top, the GALLERY photo list and the lightbox. To add a photo: copy one line in const GALLERY |
| FEATURE | `gallery-photo-list` | EDIT GALLERY PHOTOS HERE. One entry per photo, in the order shown. Files live in assets/ or assets/portfolio-images/ |

### web-design-case-studies.html

Page title: Case Studies: Websites for Garden &amp; Landscape Designers

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `case-studies-intro` | Headline Web design for garden and landscape designers, subheading and intro |
| FEATURE | `case-studies-h1` | Main headline |
| SECTION | `case-study-cards` | Grid of four project cards (3px corners: .img-corner-sm in css/site.css) |
| FEATURE | `card-creative-cultivation` | Creative Cultivation card: links to his case study |
| FEATURE | `card-photo-credit` | Who took the photo on the card |
| FEATURE | `card-catriona` | Catriona Rowbotham Garden Design card, links to her case study |
| FEATURE | `card-photo-credit` | Who took the photo on the card |
| FEATURE | `card-tag-button` | Small underlined label on the card (.hl-btn on a span) |
| FEATURE | `card-l-by-lian` | L by Lian studio redesign card, links to case-study-l-by-lian.html |
| FEATURE | `card-photo-credit` | Who took the photo on the card |
| FEATURE | `card-parisian-illustrator` | Parisian Illustrator concept card (Nelly) |
| FEATURE | `card-coming-soon` | Plain words, not a link: there is no page for this project yet |
| SECTION | `also-photography` | Garden and landscape photography card, links to the galleries |
| FEATURE | `card-gardens-photography` | Gardens collections and projects card (Giverny water lily image) |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |

### will-tomson-garden-design-case-study.html

Page title: Will Tomson · Garden &amp; Landscape Designer Website

| Label | Name | What it is |
|---|---|---|
| SECTION | `case-header` | Top bar. This page has its OWN header (not the shared partial). It swaps to a step bar when you scroll past the steps (Stepper script at the bottom) |
| FEATURE | `case-logo` | L by Lian logo, top left, links home |
| FEATURE | `case-desktop-nav` | Desktop menu: Work, Services, About, Contact (hidden under 1024px) |
| FEATURE | `case-work-dropdown` | Desktop Work dropdown |
| FEATURE | `case-services-dropdown` | Desktop Services dropdown |
| FEATURE | `case-menu-button` | The word Menu, opens the mobile menu |
| FEATURE | `sticky-step-bar` | Second header that appears on scroll with numbered steps 1 to 5. Each link jumps to a section id (#problem, #brand, #projects, #trust, #result) |
| SECTION | `case-mobile-menu` | Mobile menu panel (own copy on this page) |
| FEATURE | `case-mobile-work-list` | Work list in the mobile menu |
| FEATURE | `case-mobile-services-list` | Services list in the mobile menu |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `case-hero` | Will's real website, full width, same pictures and size as his slide on the homepage (.home-hero-photo in css/site.css) |
| FEATURE | `case-hero-image` | Hero picture: wide desktop, phone, then all other screens. Swap with NEW file names in assets/ |
| FEATURE | `case-hero-credit` | Photo credit under the hero |
| SECTION | `case-title` | Headline and intro |
| FEATURE | `case-h1` | Main headline: How did Will Tomson's website grow to match his gardens? |
| SECTION | `project-summary` | Project Summary box, same style as the L by Lian case study |
| SECTION | `page-stepper` | Numbered steps 1 to 5 under the summary. When it scrolls off screen the sticky step bar appears in the header |
| SECTION | `step-1-problem` | 1. The Problem, with three old pages in frames that scroll |
| FEATURE | `problem-old-home-page` | Whole old Home page in a frame that scrolls |
| FEATURE | `problem-old-services-page` | Whole old Services page in a frame that scrolls |
| FEATURE | `problem-old-about-page` | Whole old About page in a frame that scrolls |
| SECTION | `step-2-brand` | 2. The Brand: leaf print video, the pond from above, logo versions and quote |
| FEATURE | `leaf-print-video` | Video of Lian's sketchbook of leaf prints. No sound. The logo leaf is near the end |
| FEATURE | `leaf-and-pond-image` | Will's homepage: the white leaf logo above the pond seen from the air |
| FEATURE | `logo-versions` | The leaf logo in black, in white and as the small browser icon |
| FEATURE | `brand-fonts-colours` | Will's two fonts and five brand colours |
| FEATURE | `brand-colours-note` | Where the colours came from |
| FEATURE | `brand-quote` | What Will says about his logo |
| SECTION | `step-3-projects` | 3. The Projects: whole old gallery page beside a whole new garden page |
| FEATURE | `old-gallery-full-page` | Whole old gallery page in a frame that scrolls |
| FEATURE | `berrywell-full-page` | Whole new BerryWell page in a frame that scrolls |
| SECTION | `step-4-trust` | 4. The Trust: his own words, a clear process and his press |
| FEATURE | `press-list` | Where Will has been featured, taken from his Press page |
| FEATURE | `about-phone-image` | Will's About page on a phone, over the leaf print |
| SECTION | `step-5-result` | 5. The Result, with a link to the live website and Will's quote |
| FEATURE | `result-website-link` | Picture of Will's website with a text link under it. One link: opens his live website in a new tab |
| FEATURE | `result-quote` | What Will says about his website |
| SECTION | `brand-bespoke-offer` | Closing box, links to the Brand + Bespoke price |
| FEATURE | `brand-bespoke-link` | Underlined text link to the Brand + Bespoke section of bespoke-websites.html |
| SECTION | `case-study-nav` | Previous and next case study links. Style .case-nav in css/site.css |
| SECTION | `footer-wrapper` | Holds the shared footer below. Edit the footer in partials/footer-en.html, not here |
| FEATURE | `footer-logo` | Big L by Lian logo with lime line and Lian drawing |
| SECTION | `footer-info-row` | Full-width row: email, location, social icons |
| FEATURE | `footer-email` | Email link hello@lbylian.com |
| FEATURE | `footer-location` | Sheffield location tag |
| FEATURE | `footer-social` | Instagram and LinkedIn links |
| FEATURE | `footer-instagram-icon` | Instagram link, in words |
| FEATURE | `footer-linkedin-icon` | LinkedIn link, in words |
| FEATURE | `footer-legal` | Copyright line (the year is filled in by script), Privacy Policy and Terms links, credit line |
| FEATURE | `say-hello-tab` | "Say hello" side tab with Lian drawing: fades out while words or pictures are under it, then comes back (js/say-hello.js), hidden on the Contact page (css/site.css .say-hello-tab) |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns, back to top |
| SCRIPT | `stepper` | Shows the sticky step bar when the page steps scroll away and highlights the current step |

### website-check.html

Page title: Free Website Check for Garden &amp; Landscape Designers

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| FEATURE | `check-h1` | Headline of the free website check page |
| FEATURE | `check-form` | Address box and Check button. A link like website-check.html?url=SITE fills it in and runs it (js/website-check-page.js) |
| FEATURE | `check-button` | Underlined text link that starts the check |
| FEATURE | `check-progress-squares` | Little squares that light up while the check runs (.check-squares in this page style block) |
| FEATURE | `check-status` | Status text while checking, and errors |
| FEATURE | `check-retry-button` | Try again button, shown only if the check fails |
| FEATURE | `check-personal-look-failed` | Shown only when Google can't finish the check. The underlined words open the notes bar |
| SECTION | `check-results` | Results area, hidden until the check finishes. The four scores are filled in by js/website-check-page.js |
| FEATURE | `check-score-cards` | Four score boxes: Speed, Photos, Accessibility, Google basics (scores out of 100) |
| FEATURE | `check-personal-look` | Offer of Lian's own notes, right under the scores. The underlined words open the notes bar |
| FEATURE | `check-speed-offer` | Sentence under the scores with a link to contact.html |
| FEATURE | `check-case-studies-link` | Link to the case studies page |
| SECTION | `notes-bar` | Dark bar that slides up offering notes by email. Sent to Web3Forms by js/website-check-page.js (.notes-bar in this page style block) |
| FEATURE | `notes-bar-close` | The word Close, hides the notes bar |
| FEATURE | `notes-bar-form` | Email box and send button for the notes |
| FEATURE | `notes-bar-spam-trap` | Hidden tick box that only spam robots fill in. Do not remove |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-and-helpers` | Footer year, mobile menu, dropdowns |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |
| SCRIPT | `website-check-core-file` | js/website-check-core.js: the checks themselves, shared by the box and the check page |
| SCRIPT | `website-check-page-file` | js/website-check-page.js runs the full website check on this page |

### website-refresh.html

Page title: Garden & Landscape Designer Website Redesign | L by Lian

| Label | Name | What it is |
|---|---|---|
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `refresh-hero` | Full-width garden photo with the white headline on top |
| FEATURE | `refresh-hero-image` | Hero photo. Swap the file in assets/portfolio-images/ with a NEW file name |
| FEATURE | `refresh-h1` | White headline: Squarespace website refresh, plus the short intro |
| FEATURE | `refresh-hero-credit` | Photo credit under the hero photo, same style as the homepage |
| SECTION | `refresh-offers` | Not a rebuild. A Squarespace reset. and the two wide price tags (wide price tags, .price-tag-wrap plus the wide modifier class, in css/site.css) |
| FEATURE | `price-tag-refresh` | Website Refresh price tag: garden metaphor line, what is included, price, quote, button |
| FEATURE | `offer-quote-refresh` | Short client quote on the Refresh tag (.offer-quote) |
| FEATURE | `price-button-refresh` | Underlined text link to contact.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `price-tag-refresh-restructure` | Refresh plus Restructure price tag |
| FEATURE | `offer-quote-refresh-restructure` | Short client quote on the Refresh plus Restructure tag |
| FEATURE | `price-button-refresh-restructure` | Underlined text link to contact.html. Big card button: 64px, 20px text on desktop; 52px, 17px on phone (.hl-btn-card in css/site.css) |
| FEATURE | `refresh-fixed-price-note` | A fixed price, in writing. Note on organised files, plus links to Bespoke and the Squarespace or bespoke article |
| FEATURE | `refresh-to-bespoke-button` | Underlined text link to bespoke-websites.html |
| SECTION | `refresh-how-i-work` | How I work: six service cards (.services-grid, .service-card in the page style block) |
| FEATURE | `service-card-review` | Review card |
| FEATURE | `service-card-restructuring` | Restructuring card |
| FEATURE | `service-card-visual-clean-up` | Visual clean-up card |
| FEATURE | `service-card-platform-updates` | Updates on the existing platform card |
| FEATURE | `service-card-image-handling` | Image handling card |
| FEATURE | `service-card-targeted-improvements` | Targeted improvements card |
| SECTION | `refresh-proof` | Recent Squarespace web refresh: link to the Catriona case study and three photos |
| FEATURE | `refresh-case-study-link` | Read the case study link |
| SECTION | `refresh-faq` | Frequently asked questions. Opens and closes on click (script at the bottom). Keep the FAQ schema in the head in step if you change answers |
| FEATURE | `faq-item` | One question and answer. Copy a whole article to add one. .faq-trigger = question, .faq-panel = answer |
| SECTION | `refresh-closing-cta` | Closing box with only the free website check (Is your website losing leads?) |
| FEATURE | `website-check-box` | Free website check box, the only thing in this closing box. Heading "Is your website losing leads?" is the section heading (h2, text-xl md:text-3xl). Script js/check-box.js, style .check-box in css/site.css |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-faq-and-helpers` | Footer year, mobile menu, dropdowns and the FAQ open and close |
| SCRIPT | `back-to-top-file` | js/back-to-top.js shows and hides the back-to-top arrow |
| SCRIPT | `website-check-core-file` | js/website-check-core.js: the checks themselves, shared by the box and the check page |
| SCRIPT | `check-box-file` | js/check-box.js sends the website check box to website-check.html |

### wentworth_house.html

Page title: Gardens of Wentworth · L by Lian

| Label | Name | What it is |
|---|---|---|
| SECTION | `page-shell` | Wrapper around the whole page inside the thin frame |
| FEATURE | `menu-overlay` | Dark see-through layer behind the open mobile menu. Tap it to close the menu |
| SECTION | `main-content` | Everything between the header and the footer |
| SECTION | `gallery-intro` | Title and intro text of the Wentworth House gallery |
| FEATURE | `gallery-h1` | Main headline of the Wentworth House gallery |
| FEATURE | `gallery-hero-image` | Big featured photo above the grid (.hero-card in css/site.css, .hero-media in this page style block) |
| SECTION | `gallery` | Photo grid |
| FEATURE | `gallery-grid` | Empty grid that the script fills with photos. EDIT THE PHOTO LIST in the script at the bottom: search for const GALLERY |
| FEATURE | `gallery-lightbox` | Full-screen photo viewer, opens when a photo is clicked. Styles .lightbox, .lb-* in the page style block |
| FEATURE | `lightbox-close` | The word Close in the photo viewer |
| FEATURE | `lightbox-photo` | Where the big photo appears |
| FEATURE | `lightbox-caption` | Caption under the big photo, taken from the GALLERY list |
| FEATURE | `lightbox-prev-arrow` | The word Previous in the photo viewer |
| FEATURE | `lightbox-next-arrow` | The word Next in the photo viewer |
| SECTION | `photography-offer` | Do your photos tell your gardens story? box with a button to the collections page |
| FEATURE | `photography-offer-button` | Underlined text link to collections-gardens.html |
| FEATURE | `back-to-top` | The word Top in a lime circle bottom right, appears after scrolling. Script: js/back-to-top.js or the Back to top script below |
| SCRIPT | `menu-gallery-lightbox` | Mobile menu, footer year, back to top, the GALLERY photo list and the lightbox. To add a photo: copy one line in const GALLERY |
| FEATURE | `gallery-photo-list` | EDIT GALLERY PHOTOS HERE. One entry per photo, in the order shown. Files live in assets/ or assets/portfolio-images/ |

