import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const W = require("../js/website-check-core.js");
const fixture = JSON.parse(
  readFileSync(new URL("./fixtures/psi-sample.json", import.meta.url))
);

const psi = (perf, a11y, seo, audits = {}) => ({
  lighthouseResult: {
    categories: {
      performance: { score: perf },
      accessibility: { score: a11y },
      seo: { score: seo },
    },
    audits,
  },
});

test("normaliseUrl adds https and a trailing slash", () => {
  assert.equal(W.normaliseUrl("gardens.co.uk"), "https://gardens.co.uk/");
});
test("normaliseUrl trims and keeps the path", () => {
  assert.equal(W.normaliseUrl("  https://a.com/x "), "https://a.com/x");
});
test("normaliseUrl rejects junk", () => {
  assert.equal(W.normaliseUrl("hello"), null);
  assert.equal(W.normaliseUrl(""), null);
  assert.equal(W.normaliseUrl("javascript:alert(1)"), null);
});

test("buildPsiUrl asks Google for mobile scores in three categories", () => {
  const u = W.buildPsiUrl("https://a.com/", "K");
  assert.ok(
    u.startsWith("https://www.googleapis.com/pagespeedonline/v5/runPagespeed?")
  );
  for (const part of [
    "strategy=mobile",
    "key=K",
    "url=" + encodeURIComponent("https://a.com/"),
  ]) {
    assert.ok(u.includes(part), part);
  }
});

test("summarise turns the fixture into whole scores and MB", () => {
  const s = W.summarise(fixture);
  for (const k of ["speed", "accessibility", "seo"]) {
    assert.ok(Number.isInteger(s[k]) && s[k] >= 0 && s[k] <= 100, k);
  }
  assert.ok(s.imageSavingsMB >= 0);
});
test("summarise with no image audits gives 0 MB", () => {
  assert.deepEqual(W.summarise(psi(0.48, 0.86, 0.92)), {
    speed: 48,
    accessibility: 86,
    seo: 92,
    imageSavingsMB: 0,
    unreachable: false,
  });
});
test("summarise prefers the newer image insight", () => {
  const s = W.summarise(
    psi(0.5, 0.5, 0.5, {
      "image-delivery-insight": { details: { overallSavingsBytes: 3355443 } },
    })
  );
  assert.equal(s.imageSavingsMB, 3.2);
});
test("summarise sums older image audits", () => {
  const s = W.summarise(
    psi(0.5, 0.5, 0.5, {
      "uses-optimized-images": { details: { overallSavingsBytes: 1000000 } },
      "modern-image-formats": { details: { overallSavingsBytes: 2000000 } },
    })
  );
  assert.equal(s.imageSavingsMB, 2.9);
});

test("scoreMessage wording", () => {
  assert.equal(
    W.scoreMessage("speed", 48),
    "Slow on phones. Visitors may leave before your gardens appear."
  );
  assert.equal(W.scoreMessage("speed", 95), "Quick on phones.");
  assert.equal(
    W.scoreMessage("photos", 0),
    "Your photos are already well sized."
  );
});

test("photos: small savings count as well sized", () => {
  assert.equal(W.scoreMessage("photos", 0.2), "Your photos are already well sized.");
  assert.equal(
    W.scoreMessage("photos", 0.3),
    "Lighter photos load faster and look just as good."
  );
  assert.equal(W.photosValue(0), "Well sized");
  assert.equal(W.photosValue(0.2), "Well sized");
  assert.equal(W.photosValue(0.5), "0.5 MB to save");
  assert.equal(W.photosValue(null), "Not available");
});

test("errorMessage is calm and specific", () => {
  assert.match(W.errorMessage(400), /address/i);
  assert.match(W.errorMessage(429), /busy/i);
  assert.match(W.errorMessage(500), /busy/i);
  assert.match(W.errorMessage("timeout"), /too long/i);
  /* When the check can't finish, say what to do next and give the email. */
  ["timeout", "unreachable", 429, 500].forEach((status) => {
    assert.match(W.errorMessage(status), /send me your link at hello@lbylian\.com/i);
  });
});

test("validateEmailForm", () => {
  assert.equal(W.validateEmailForm({ email: "a@b.co" }), null);
  assert.equal(W.validateEmailForm({ email: "  a@b.co  " }), null);
  assert.equal(W.validateEmailForm({ email: "" }), "That email doesn't look right.");
  assert.equal(
    W.validateEmailForm({ email: "nope", consent: true }),
    "That email doesn't look right."
  );
  assert.equal(W.validateEmailForm({ email: "a@b.co", consent: true }), null);
});

test("buildPsiUrl uses Google's capitalised category names", () => {
  const u = W.buildPsiUrl("https://a.com/", "K");
  for (const c of ["PERFORMANCE", "ACCESSIBILITY", "SEO"]) {
    assert.ok(u.includes("category=" + c), c);
  }
});
test("summarise marks missing scores as null, not 0", () => {
  const s = W.summarise({
    lighthouseResult: { categories: { performance: { score: null } }, audits: {} },
  });
  assert.equal(s.speed, null);
  assert.equal(s.accessibility, null);
  assert.equal(s.seo, null);
});
test("summarise flags a page Google could not open", () => {
  assert.equal(
    W.summarise({
      lighthouseResult: {
        runtimeError: { code: "FAILED_DOCUMENT_REQUEST" },
        categories: {},
        audits: {},
      },
    }).unreachable,
    true
  );
  assert.equal(W.summarise({}).unreachable, true);
  assert.equal(W.summarise(psi(0.5, 0.5, 0.5)).unreachable, false);
});
test("summarise adds up insight items when the total is missing", () => {
  const s = W.summarise(
    psi(0.5, 0.5, 0.5, {
      "image-delivery-insight": {
        details: { items: [{ wastedBytes: 1048576 }, { wastedBytes: 524288 }] },
      },
    })
  );
  assert.equal(s.imageSavingsMB, 1.5);
});
test("scoreMessage for a missing score", () => {
  assert.equal(W.scoreMessage("speed", null), "Google couldn't measure this one.");
});
test("errorMessage for a site Google can't open", () => {
  assert.equal(
    W.errorMessage("unreachable"),
    "I couldn't open that website. Please check the address. If it's right, send me your link at hello@lbylian.com and I'll check it for you."
  );
});
test("isUnreachableError spots Google's page-load failures", () => {
  assert.equal(
    W.isUnreachableError({ error: { message: "Lighthouse returned error: FAILED_DOCUMENT_REQUEST. Lighthouse was unable to reliably load the page" } }),
    true
  );
  assert.equal(W.isUnreachableError({ error: { message: "DNS_FAILURE" } }), true);
  assert.equal(W.isUnreachableError({ error: { message: "Quota exceeded" } }), false);
  assert.equal(W.isUnreachableError(null), false);
});

test("speedOffer shows only when speed is under 90", () => {
  assert.equal(W.speedOffer(89), "Slow sites hide good gardens.");
  assert.equal(W.speedOffer(56), "Slow sites hide good gardens.");
  assert.equal(W.speedOffer(90), null);
  assert.equal(W.speedOffer(null), null);
});
