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
    "category=performance",
    "category=accessibility",
    "category=seo",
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

test("errorMessage is calm and specific", () => {
  assert.match(W.errorMessage(400), /address/i);
  assert.match(W.errorMessage(429), /busy/i);
  assert.match(W.errorMessage(500), /busy/i);
  assert.match(W.errorMessage("timeout"), /try again/i);
});

test("validateEmailForm", () => {
  assert.equal(
    W.validateEmailForm({ email: "a@b.co", consent: false }),
    "Please tick the box so I can reply."
  );
  assert.equal(
    W.validateEmailForm({ email: "nope", consent: true }),
    "That email doesn't look right."
  );
  assert.equal(W.validateEmailForm({ email: "a@b.co", consent: true }), null);
});
