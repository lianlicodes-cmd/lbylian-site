/* "Is your website losing leads?" check: the logic, with no page code.
   Used by js/website-check-page.js and js/check-box.js in the browser,
   and by tests/website-check-core.test.mjs in Node. */
(function () {
  var API = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
  var LEGACY_IMAGE_AUDITS = [
    "uses-optimized-images",
    "modern-image-formats",
    "uses-responsive-images",
    "offscreen-images",
  ];

  /* Turns whatever the visitor typed into a full web address,
     or null when it can't be a website. */
  function normaliseUrl(input) {
    var text = String(input || "").trim();
    if (!text) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(text)) text = "https://" + text;
    var url;
    try {
      url = new URL(text);
    } catch (e) {
      return null;
    }
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.hostname.indexOf(".") === -1) return null;
    return url.href;
  }

  function buildPsiUrl(siteUrl, apiKey) {
    var params = new URLSearchParams();
    params.append("url", siteUrl);
    params.append("strategy", "mobile");
    params.append("category", "PERFORMANCE");
    params.append("category", "ACCESSIBILITY");
    params.append("category", "SEO");
    if (apiKey) params.append("key", apiKey);
    return API + "?" + params.toString();
  }

  /* Bytes an audit says could be saved: its total if given, otherwise
     the sum of its items (newer Lighthouse insights may only list items). */
  function savingsBytes(audit) {
    var d = audit && audit.details;
    if (!d) return 0;
    if (typeof d.overallSavingsBytes === "number") return d.overallSavingsBytes;
    return (d.items || []).reduce(function (sum, item) {
      return sum + (item && typeof item.wastedBytes === "number" ? item.wastedBytes : 0);
    }, 0);
  }

  var UNREACHABLE = /FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT_REQUEST|DNS_FAILURE|NO_FCP|NOT_HTML|PROTOCOL_TIMEOUT/;

  /* True when Google's error reply means it couldn't open the website. */
  function isUnreachableError(body) {
    var msg = body && body.error && body.error.message;
    return typeof msg === "string" && UNREACHABLE.test(msg);
  }

  /* Picks the four numbers shown on the page out of Google's reply.
     A score Google couldn't measure is null, never 0. */
  function summarise(psi) {
    var lh = (psi && psi.lighthouseResult) || null;
    if (!lh) lh = { missing: true };
    var cats = lh.categories || {};
    var audits = lh.audits || {};
    function score(name) {
      var c = cats[name];
      return c && typeof c.score === "number" ? Math.round(c.score * 100) : null;
    }
    var bytes = audits["image-delivery-insight"]
      ? savingsBytes(audits["image-delivery-insight"])
      : LEGACY_IMAGE_AUDITS.reduce(function (sum, id) {
          return sum + savingsBytes(audits[id]);
        }, 0);
    var result = {
      speed: score("performance"),
      accessibility: score("accessibility"),
      seo: score("seo"),
      imageSavingsMB: Math.round((bytes / 1048576) * 10) / 10,
    };
    result.unreachable = Boolean(
      lh.missing ||
        lh.runtimeError ||
        (result.speed === null && result.accessibility === null && result.seo === null)
    );
    return result;
  }

  var MESSAGES = {
    speed: [
      "Quick on phones.",
      "Fine on phones, with room to be quicker.",
      "Slow on phones. Visitors may leave before your gardens appear.",
    ],
    accessibility: [
      "Easy to use for everyone.",
      "Mostly easy to use for everyone. A few small fixes.",
      "Some visitors may struggle to use it.",
    ],
    seo: [
      "The basics for search are in place.",
      "Most search basics are in place.",
      "Some search basics are missing.",
    ],
  };

  /* Savings under this many MB are too small to be worth a client's time. */
  var PHOTO_SAVINGS_LIMIT_MB = 0.3;

  /* The big text on the photos card: a saving, not a total size. */
  function photosValue(mb) {
    if (mb === null || mb === undefined) return "Not available";
    return mb < PHOTO_SAVINGS_LIMIT_MB ? "Well sized" : mb + " MB to save";
  }

  /* Offer line under the results, only when speed is below "good" (90). */
  function speedOffer(speed) {
    if (speed === null || speed === undefined || speed >= 90) return null;
    return "Slow sites hide good gardens.";
  }

  /* One plain line under each result. Bands follow Lighthouse:
     90 and over good, 50 to 89 middling, under 50 low. */
  function scoreMessage(kind, value) {
    if (value === null || value === undefined) {
      return "Google couldn't measure this one.";
    }
    if (kind === "photos") {
      return value >= PHOTO_SAVINGS_LIMIT_MB
        ? "Lighter photos load faster and look just as good."
        : "Your photos are already well sized.";
    }
    var band = value >= 90 ? 0 : value >= 50 ? 1 : 2;
    return MESSAGES[kind][band];
  }

  /* FEATURE: check-error-messages | What visitors read when a check can't finish.
     Each one says what to do next. SEND_LINK is the shared ending with the email. */
  var SEND_LINK = "send me your link at hello@lbylian.com and I'll check it for you.";

  function errorMessage(status) {
    if (status === 400) {
      return "I couldn't check that address. Please check it's your full website address, for example yourgardens.co.uk.";
    }
    if (status === "unreachable") {
      return "I couldn't open that website. Please check the address. If it's right, " + SEND_LINK;
    }
    if (status === "timeout") {
      return "Google took too long to check that website. Try again, or " + SEND_LINK;
    }
    if (status === "network") {
      return "I couldn't reach Google just now. Please check your connection and try again.";
    }
    return "Google's checker is busy at the moment. Try again in a minute, or " + SEND_LINK;
  }

  function validateEmailForm(form) {
    var email = String((form && form.email) || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "That email doesn't look right.";
    }
    return null;
  }

  var api = {
    normaliseUrl: normaliseUrl,
    buildPsiUrl: buildPsiUrl,
    summarise: summarise,
    scoreMessage: scoreMessage,
    photosValue: photosValue,
    speedOffer: speedOffer,
    errorMessage: errorMessage,
    isUnreachableError: isUnreachableError,
    validateEmailForm: validateEmailForm,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.WebsiteCheck = api;
})();
