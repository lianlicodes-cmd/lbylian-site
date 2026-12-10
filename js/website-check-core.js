/* "How's your website doing?" check: the logic, with no page code.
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
    params.append("category", "performance");
    params.append("category", "accessibility");
    params.append("category", "seo");
    if (apiKey) params.append("key", apiKey);
    return API + "?" + params.toString();
  }

  function savingsBytes(audit) {
    var d = audit && audit.details;
    return d && typeof d.overallSavingsBytes === "number"
      ? d.overallSavingsBytes
      : 0;
  }

  /* Picks the four numbers shown on the page out of Google's reply. */
  function summarise(psi) {
    var lh = (psi && psi.lighthouseResult) || {};
    var cats = lh.categories || {};
    var audits = lh.audits || {};
    function score(name) {
      var c = cats[name];
      return c && typeof c.score === "number" ? Math.round(c.score * 100) : 0;
    }
    var bytes = audits["image-delivery-insight"]
      ? savingsBytes(audits["image-delivery-insight"])
      : LEGACY_IMAGE_AUDITS.reduce(function (sum, id) {
          return sum + savingsBytes(audits[id]);
        }, 0);
    return {
      speed: score("performance"),
      accessibility: score("accessibility"),
      seo: score("seo"),
      imageSavingsMB: Math.round((bytes / 1048576) * 10) / 10,
    };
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

  /* One plain line under each result. Bands follow Lighthouse:
     90 and over good, 50 to 89 middling, under 50 low. */
  function scoreMessage(kind, value) {
    if (kind === "photos") {
      return value > 0
        ? "Could be saved. Lighter photos load faster and look just as good."
        : "Your photos are already well sized.";
    }
    var band = value >= 90 ? 0 : value >= 50 ? 1 : 2;
    return MESSAGES[kind][band];
  }

  function errorMessage(status) {
    if (status === 400) {
      return "I couldn't check that address. Please check it's your full website address, for example yourgardens.co.uk.";
    }
    if (status === "timeout") {
      return "That took longer than expected. Please try again in a moment.";
    }
    if (status === "network") {
      return "I couldn't reach Google just now. Please check your connection and try again.";
    }
    return "Google's checker is busy at the moment. Please try again in a minute.";
  }

  function validateEmailForm(form) {
    var email = String((form && form.email) || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "That email doesn't look right.";
    }
    if (!form.consent) return "Please tick the box so I can reply.";
    return null;
  }

  var api = {
    normaliseUrl: normaliseUrl,
    buildPsiUrl: buildPsiUrl,
    summarise: summarise,
    scoreMessage: scoreMessage,
    errorMessage: errorMessage,
    validateEmailForm: validateEmailForm,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.WebsiteCheck = api;
})();
