# "How's your website doing?" website check: design

Date: 10 December 2026. Agreed with Lian in chat. Approved 10 Dec 2026.

## Intent and why
- Garden and landscape designers are curious about their own websites. A quick, free check invites them to try something on lbylian.com and, if they want, ask Lian for her notes.
- Goal: warm leads for outreach from 6 January 2027. Each email comes from someone who has seen their results and asked for Lian's view.
- Inspired by Genius Division's "roast my website", but in L by Lian's calm, editorial voice.

## Goals
- Visitor enters their web address and sees a few clear results in under a minute.
- Visitor can then ask "Want my notes on your website?" by leaving an email (optional).
- Lian receives one email per request with: their email, their web address and their scores.

## Non-goals
- No email gate before results.
- No recording of checks unless the visitor sends their email.
- No judgement of photos or story by machine. That is Lian's job, in her notes.
- No French version for now.

## Anti-goals (failure even if it works)
- Feels salesy, jokey or harsh ("roast", red alarms, countdowns).
- Pushes the homepage photos around or makes the homepage feel like a tool.
- Collects emails without clear consent.

## Constraints
- Static site on GitHub Pages: no server. Everything runs in the visitor's browser.
- Repo rules in `CLAUDE.md`: work on branch `homepage-garden-proof`, merge only when Lian says "merge"; built Tailwind (rebuild `css/styles.css` after new classes); shared CSS in `css/site.css`; new pages from `templates/starter-page.html`; run `python3 tools/sync-chrome.py`.
- Brand: cream #f1f2ec, navy #00063d, cyan #05e0e9, lime #bff47b; Syne headings; calm, plain British English; no em dashes.
- UK data rules: consent tickbox for the email; one line added to the Privacy page.

## Approaches considered
1. Manual "free website look" only (form, Lian replies). On-brand but no instant result. Not chosen.
2. Instant automatic check only (Google speed score, email gate). Generic, judges speed only. Not chosen.
3. **Chosen:** instant check, then "Want my notes on your website?" for an optional email. Keeps the instant curiosity hook and Lian's eye.

Placement options: A) button on pages, tool on its own page; B) full tool on every page; **chosen: middle**, address box on pages, results on their own page. Keeps the homepage calm while letting people type straight away.

Email timing: before results (more emails, feels like a trap) or **chosen: after results, optional**.

Recording: record every checked address (with a notice) or **chosen: only when they send their email**.

## Decided with Lian
- Name: **"How's your website doing?"** (page title and section heading).
- Homepage: the address box replaces the "Book a chat" button in the hero, under "Your work is already good. I make it easier to see." No "Book a chat" link in the hero (Lian: too soon). Contact stays in the menu and in the lower section.
- Homepage lower section "Ready to make the site work harder?" stays exactly as it is now (Share your work and Contact). No second box.
- Address box also in the closing sections of Bespoke ("Reveal your work.") and Refresh ("Start with the site you already have."), after the FAQ.
- Generous breathing space between "Designed to reflect your work beautifully…" and "How's your website doing?" in the hero (Lian, on approval). The check must read as its own calm moment, not crammed under the intro.
- Button text: "Take a look". Subline: "Free. Takes about 30 seconds. No email needed."
- Results on a new page, e.g. `website-check.html`.
- Offer wording: "Want my notes on your website?"
- Email only, with consent tickbox ("I'm happy to hear from L by Lian").
- Reply promise under the email box: "I'll reply within 3 working days."

## Calls made by Claude (Lian can override)
- Results come from Google's PageSpeed Insights API v5 (mobile): performance score, accessibility score, SEO score, and possible image savings (sum of image-related audit savings, shown in MB).
- Scores shown calmly: number plus a plain one-line meaning; no red alarms. Note that scores vary a little between runs.
- A free Google API key, restricted to lbylian.com, kept in the page script. Lian creates it; Claude guides her.
- Email sent through a free form service that forwards to hello@lbylian.com, with a spam honeypot. Service chosen at build time after checking it is free, UK-friendly and reliable.
- Loading message while Google runs (about 20 to 30 seconds): "Having a look…"
- Clear errors: invalid address, site not reachable, Google busy (try again).
- The address boxes on the three pages send people to the check page with their address filled in and the check started.
- Short subline under boxes: "Free. Takes about 30 seconds. No email needed."
- Accessible form labels, keyboard use, and results announced to screen readers.
- Privacy page: one paragraph on what is sent to Google and what is emailed to Lian.

## Left to the builder
- Exact layout within the brand, reusing existing card and button styles.
- Which image audits to sum, and rounding.
- Testing with a few real garden designer sites, including Squarespace ones.
