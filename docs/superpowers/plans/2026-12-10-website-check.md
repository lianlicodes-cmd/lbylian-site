# "How's your website doing?" Website Check Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Visitors type their web address, see four calm results from Google PageSpeed Insights, and can optionally ask Lian for notes by email.

**Architecture:** Static site on GitHub Pages, no server. Pure logic lives in `js/website-check-core.js` (tested with Node's built-in test runner). `js/website-check-page.js` wires the results page; `js/check-box.js` sends the small address boxes on other pages to the results page. Emails go through a free form service to hello@lbylian.com.

**Tech Stack:** Plain HTML, prebuilt Tailwind (`css/styles.css`), `css/site.css`, vanilla JS, Node 22 `node:test` (no new dependencies), PageSpeed Insights API v5.

**Spec:** `docs/superpowers/specs/2026-12-10-website-check-design.md`

## Global Constraints

- Work on branch `homepage-garden-proof`. Merge to `main` only when Lian says "merge".
- Never add the Tailwind CDN. After new Tailwind classes: `npx tailwindcss@3 -c tailwind.config.js -i src/tailwind.css -o css/styles.css --minify` and commit `css/styles.css`.
- Shared custom CSS goes in `css/site.css`; paths in `css/` start with `../`.
- New page built from `templates/starter-page.html`; then run `python3 tools/sync-chrome.py`.
- British English, no em dashes, calm tone. Exact copy:
  - Heading: `How's your website doing?`
  - Button: `Take a look`
  - Subline: `Free. Takes about 30 seconds. No email needed.`
  - Loading: `Having a look…`
  - Offer heading: `Want my notes on your website?`
  - Offer body: `Numbers only tell part of the story. I'll look at your photos, structure and words, and send you three honest notes.`
  - Consent: `I'm happy to hear from L by Lian`
  - Reply promise: `I'll reply within 3 working days.`
  - Score footnote: `Scores out of 100. They vary a little each time you check.`
- Nothing is sent to Lian unless the visitor submits the email form with consent ticked.
- Brand colours: cream #f1f2ec, navy #00063d, cyan #05e0e9, lime #bff47b. No red alarms.

## Review Focus

1. Visitor types `gardens.co.uk` (no https) or pastes a URL with spaces: must still work. Tested in Task 1 (`normaliseUrl`).
2. Google returns an error or times out (busy, site unreachable, bad key): calm message and a "Try again" button, never a blank page. Tested in Task 1 (`errorMessage`) and checked by hand in Task 3.
3. Lighthouse response has no image audits, or only the newer `image-delivery-insight`: photo result must still show (0 MB or the right figure), never `NaN`. Tested in Task 1 (`summarise`).
4. Email submitted without consent ticked, or empty/invalid email: blocked with an inline message, nothing sent. Tested in Task 1 (`validateEmailForm`).
5. Visitor arrives at `website-check.html?url=…` from another page: check starts automatically with the address filled in; with no `url`, the page waits. Checked by hand in Task 3.

---

### Task 1: Core logic and tests

**Files:**
- Create: `js/website-check-core.js`
- Create: `tests/website-check-core.test.mjs`
- Create: `tests/fixtures/psi-sample.json` (one real API response, trimmed to `lighthouseResult.categories` and `lighthouseResult.audits`)

**Interfaces:**
- Produces (on `window.WebsiteCheck` in the browser and `module.exports` in Node):
  - `normaliseUrl(input: string) -> string | null` (adds `https://`, trims, rejects non-http(s) and hostnames without a dot)
  - `buildPsiUrl(siteUrl: string, apiKey: string) -> string` (strategy `mobile`, categories `performance`, `accessibility`, `seo`)
  - `summarise(psi: object) -> { speed: number, accessibility: number, seo: number, imageSavingsMB: number }` (scores 0 to 100 integers; MB to 1 decimal)
  - `scoreMessage(kind: "speed"|"accessibility"|"seo"|"photos", value: number) -> string`
  - `errorMessage(status: number | "timeout" | "network") -> string`
  - `validateEmailForm({ email: string, consent: boolean }) -> string | null` (null when valid, else the message)

- [ ] **Step 1: Capture the fixture.** Call the live API once for `https://lbylian.com` (key from Task 4, or keyless for this one call) and save the trimmed response as `tests/fixtures/psi-sample.json`. Note which image audit ids it contains.

- [ ] **Step 2: Write the failing tests** in `tests/website-check-core.test.mjs` using `node:test` and `node:assert/strict`:
  - `normaliseUrl("gardens.co.uk") === "https://gardens.co.uk/"`; `normaliseUrl("  https://a.com/x ")` keeps the path; `normaliseUrl("hello")`, `normaliseUrl("")`, `normaliseUrl("javascript:alert(1)")` return `null`.
  - `buildPsiUrl("https://a.com/", "K")` starts with `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?` and contains `strategy=mobile`, `category=performance`, `category=accessibility`, `category=seo`, `key=K`, and the encoded URL.
  - `summarise(fixture)` returns integers 0 to 100 for the three scores and a number ≥ 0 for `imageSavingsMB`.
  - `summarise({ lighthouseResult: { categories: {performance:{score:0.48},accessibility:{score:0.86},seo:{score:0.92}}, audits: {} } })` deep-equals `{ speed: 48, accessibility: 86, seo: 92, imageSavingsMB: 0 }`.
  - With `audits: { "image-delivery-insight": { details: { overallSavingsBytes: 3355443 } } }`, `imageSavingsMB === 3.2`.
  - With legacy audits `uses-optimized-images` 1000000 and `modern-image-formats` 2000000 bytes (no insight audit), `imageSavingsMB === 2.9`.
  - `scoreMessage("speed", 48)` is `"Slow on phones. Visitors may leave before your gardens appear."`; `scoreMessage("speed", 95)` is `"Quick on phones."`; `scoreMessage("photos", 0)` is `"Your photos are already well sized."`
  - `errorMessage(400)` mentions checking the address; `errorMessage(429)` and `errorMessage(500)` say Google is busy; `errorMessage("timeout")` suggests trying again.
  - `validateEmailForm({email:"a@b.co", consent:false})` returns `"Please tick the box so I can reply."`; `{email:"nope", consent:true}` returns `"That email doesn't look right."`; `{email:"a@b.co", consent:true}` returns `null`.

- [ ] **Step 3: Run the tests to see them fail.** Run: `node --test tests/` Expected: FAIL, module not found.

- [ ] **Step 4: Implement `js/website-check-core.js`.** Wrap in an IIFE that assigns to `window.WebsiteCheck` when `window` exists and to `module.exports` otherwise. Image savings: if `image-delivery-insight` exists, use its `details.overallSavingsBytes`; else sum `details.overallSavingsBytes` over `uses-optimized-images`, `modern-image-formats`, `uses-responsive-images`, `offscreen-images`; missing values count as 0; MB = bytes / 1048576 rounded to 1 decimal. Score bands (Lighthouse): ≥ 90 good, 50 to 89 middling, < 50 low. Messages:

  | kind | ≥ 90 | 50 to 89 | < 50 |
  |---|---|---|---|
  | speed | Quick on phones. | Fine on phones, with room to be quicker. | Slow on phones. Visitors may leave before your gardens appear. |
  | accessibility | Easy to use for everyone. | Mostly easy to use for everyone. A few small fixes. | Some visitors may struggle to use it. |
  | seo | The basics for search are in place. | Most search basics are in place. | Some search basics are missing. |

  Photos: `0` → `Your photos are already well sized.`; `> 0` → `Could be saved. Lighter photos load faster and look just as good.`

- [ ] **Step 5: Run the tests to see them pass.** Run: `node --test tests/` Expected: all pass.

- [ ] **Step 6: Commit.** `git add js/website-check-core.js tests/ && git commit -m "Website check: core logic and tests"`

### Task 2: Results page `website-check.html`

**Files:**
- Create: `website-check.html` (from `templates/starter-page.html`)
- Create: `js/website-check-page.js`
- Modify: `css/site.css` (only if a style is shared with Task 5's box)
- Modify: `sitemap.xml` (add the page)

**Interfaces:**
- Consumes: everything from Task 1 via `window.WebsiteCheck`.
- Produces: page reads `?url=` on load; element ids `check-form`, `check-url`, `check-status`, `check-results`, `notes-form`, `notes-email`, `notes-consent`, `notes-error`, `notes-done`.

- [ ] **Step 1: Build the page** from the starter page following the note at its top. Title `How's your website doing? · L by Lian`; meta description `A quick, free look at how your website is doing on phones, using Google's own checks.`; layout as the approved mockup: heading, intro line, address form, dotted lime rule, four result cards (SPEED, PHOTOS, ACCESSIBILITY, GOOGLE BASICS), footnote, then the notes card with the exact copy from Global Constraints. Results area has `aria-live="polite"`. Load `js/website-check-core.js` then `js/website-check-page.js` with `defer`.
- [ ] **Step 2: Implement `js/website-check-page.js`.** On submit or when `?url=` is present: `normaliseUrl`; if null show the 400 message; else show `Having a look…`, fetch `buildPsiUrl` with a 60-second `AbortController` timeout; on success render `summarise` + `scoreMessage`; on failure show `errorMessage` and a `Try again` button. Put the checked URL into the address bar with `history.replaceState`. API key read from a constant `PSI_KEY` at the top of the file (filled in Task 4).
- [ ] **Step 3: Run** `python3 tools/sync-chrome.py --check` then `python3 tools/sync-chrome.py`, and rebuild Tailwind.
- [ ] **Step 4: Verify by hand** with `npx serve .`: `/website-check.html?url=lbylian.com` starts automatically; `?url=hello` shows the address message; no `url` waits; keyboard can reach every control.
- [ ] **Step 5: Commit.** `git add website-check.html js/website-check-page.js css/ sitemap.xml && git commit -m "Website check: results page"`

### Task 3: Email notes form

**Files:**
- Modify: `js/website-check-page.js`
- Modify: `website-check.html`

**Interfaces:**
- Consumes: `validateEmailForm` (Task 1), last `summarise` result and checked URL (Task 2).
- Produces: one POST per request to the form service with fields `email`, `website`, `speed`, `accessibility`, `seo`, `image_savings_mb`, `subject` = `Website notes request: <website>`, plus a hidden honeypot field.

- [ ] **Step 1: Choose the form service.** Check current free plans of Web3Forms and Formspree (free tier, no server needed, honeypot or spam filter, forwards to an address). Pick one, note why in the commit message. Its key goes in constant `FORM_KEY` (filled in Task 4).
- [ ] **Step 2: Implement** submit handling: `validateEmailForm`; show its message in `notes-error` and stop if not null; else POST with `fetch`; on success hide the form and show `notes-done` (`Thank you. I'll reply within 3 working days.`); on failure show `Something went wrong. You can email me at hello@lbylian.com.`
- [ ] **Step 3: Verify by hand:** consent unticked blocks; bad email blocks; with keys in place a test request reaches hello@lbylian.com with all fields.
- [ ] **Step 4: Commit.** `git commit -am "Website check: email notes form"`

### Task 4: Keys (Lian, guided by Claude, one step at a time)

**Files:**
- Modify: `js/website-check-page.js` (`PSI_KEY`, `FORM_KEY`)

- [ ] **Step 1:** Lian creates a Google Cloud project, enables "PageSpeed Insights API", creates an API key and restricts it to the HTTP referrers `https://lbylian.com/*` and `https://*.lbylian-site.pages.dev/*`.
- [ ] **Step 2:** Lian signs up to the chosen form service with hello@lbylian.com and confirms her email.
- [ ] **Step 3:** Paste both keys into the constants. Verify a full check and a test email from the preview.
- [ ] **Step 4: Commit.** `git commit -am "Website check: add restricted keys"`

### Task 5: Address boxes on Home, Bespoke and Refresh

**Files:**
- Create: `js/check-box.js`
- Modify: `index.html:1119-1124` (replace the "Book a chat" link)
- Modify: `bespoke-websites.html` (closing section "Reveal your work.", about line 2157)
- Modify: `website-refresh.html` (closing section "Start with the site you already have.", about line 1900)
- Modify: `css/site.css` (box styles shared by the three pages)

**Interfaces:**
- Consumes: `normaliseUrl` (Task 1).
- Produces: any `<form class="check-box">` with an input `name="url"` redirects to `website-check.html?url=<encoded>`; invalid input shows `Please enter your website address, for example yourgardens.co.uk` inline.

- [ ] **Step 1: Implement `js/check-box.js`** (loads after `js/website-check-core.js`, both `defer`).
- [ ] **Step 2: Homepage:** remove the "Book a chat" `<a>`; in its place add the box: heading `How's your website doing?`, address input (label visually hidden: `Your website address`), cyan `Take a look` button, subline. Spacing above the heading clearly larger than the current `mt-10 md:mt-12` (at least `mt-16 md:mt-20`) so it reads as its own moment. No "Book a chat" link. The lower "Ready to make the site work harder?" section is not changed.
- [ ] **Step 3: Bespoke and Refresh:** add the same box inside each closing section, after the existing text.
- [ ] **Step 4:** Rebuild Tailwind. Verify by hand on desktop and a phone-width window: box fits without wrapping awkwardly, `Take a look` goes to the results page and starts the check, bad input shows the inline message.
- [ ] **Step 5: Commit.** `git add js/check-box.js index.html bespoke-websites.html website-refresh.html css/ && git commit -m "Website check: address boxes on home and service pages"`

### Task 6: Privacy page

**Files:**
- Modify: `privacy-policy.html` (new numbered section after section 6 "Cookies"; renumber the following sections)

- [ ] **Step 1: Add section** `Website check`: when you use the check, the address you enter is sent to Google PageSpeed Insights to run its tests; nothing is stored by L by Lian unless you ask for notes; if you do, your email, the address and the scores are sent to hello@lbylian.com through [form service name] and used only to reply, unless you ask to hear more.
- [ ] **Step 2: Verify** numbering runs in order and the page still passes the site's structure checks.
- [ ] **Step 3: Commit.** `git commit -am "Privacy: explain the website check"`

### Task 7: Final check before Lian's "merge"

- [ ] **Step 1:** Run `node --test tests/` (all pass) and `python3 tools/sync-chrome.py --check` (no changes).
- [ ] **Step 2:** On the branch preview, run the check for 3 real garden designer sites, including one Squarespace site. Note scores and timings.
- [ ] **Step 3:** Ask Lian to test on her phone, then wait for "merge".
