/* "Is your website losing leads?" page (website-check.html).
   Runs Google's PageSpeed check for the address typed in (or passed as
   ?url=), shows four results, then offers Lian's notes by email.
   Needs js/website-check-core.js loaded first. */
(function () {
  /* Free Google key, restricted to lbylian.com. Filled in Task 4. */
  var PSI_KEY = "AIzaSyA85ueUhwUBB-7A4TjRuD0W6HVjMtFLGGE";
  /* Form service key that forwards to hello@lbylian.com. Filled in Task 4. */
  var FORM_KEY = "cbb6855a-21db-44d5-b59e-a0be38dbfcb7";
  var FORM_ENDPOINT = "https://api.web3forms.com/submit";
  var TIMEOUT_MS = 60000;
  /* FEATURE: check-slow-note | Most checks finish inside 30 seconds. Past that,
     this line replaces "Having a look..." so the wait is honest. */
  var SLOW_AFTER_S = 30;
  var SLOW_NOTE = "Still looking. Some websites take up to a minute.";

  var W = window.WebsiteCheck;
  var form = document.getElementById("check-form");
  var input = document.getElementById("check-url");
  var status = document.getElementById("check-status");
  var retry = document.getElementById("check-retry");
  var results = document.getElementById("check-results");
  var progress = document.getElementById("check-progress");
  var button = document.getElementById("check-button");
  var ticker = null;

  /* While Google works, the button reads "Looking… N seconds" and lime
     squares light up under it. Seconds count up, never promising an end. */
  function startTimer() {
    if (!progress || !button) return; /* an older copy of the page */
    var start = Date.now();
    button.textContent = "Looking\u2026 0 seconds";
    show(progress, true);
    ticker = setInterval(function () {
      var n = Math.floor((Date.now() - start) / 1000);
      button.textContent = "Looking\u2026 " + n + (n === 1 ? " second" : " seconds");
      if (n >= SLOW_AFTER_S && status.textContent !== SLOW_NOTE) status.textContent = SLOW_NOTE;
    }, 1000);
  }
  function stopTimer() {
    clearInterval(ticker);
    if (!progress || !button) return;
    button.textContent = "Check it in 30 seconds";
    show(progress, false);
  }
  var notesForm = document.getElementById("notes-form");
  var notesEmail = document.getElementById("notes-email");
  var notesError = document.getElementById("notes-error");
  var notesDone = document.getElementById("notes-done");
  if (!W || !form) return;

  var last = null; /* { url, summary } of the latest check. summary is empty if Google could not finish */
  var lookFailed = document.getElementById("look-failed");
  var lookResults = document.getElementById("look-results");
  var running = false;

  function show(el, on) {
    el.hidden = !on;
  }

  function fill(kind, value, text) {
    results.querySelector('[data-result="' + kind + '"]').textContent =
      value === null ? "Not available" : value;
    results.querySelector('[data-message="' + kind + '"]').textContent = text;
  }

  function render(summary) {
    fill("speed", summary.speed, W.scoreMessage("speed", summary.speed));
    fill(
      "photos",
      W.photosValue(summary.imageSavingsMB),
      W.scoreMessage("photos", summary.imageSavingsMB)
    );
    fill(
      "accessibility",
      summary.accessibility,
      W.scoreMessage("accessibility", summary.accessibility)
    );
    fill("seo", summary.seo, W.scoreMessage("seo", summary.seo));

    /* Speed offer: shown only for scores under 90. */
    var offer = document.getElementById("speed-offer");
    var offerText = W.speedOffer(summary.speed);
    if (offer) {
      if (offerText) offer.querySelector("[data-offer-text]").textContent = offerText;
      offer.hidden = !offerText;
    }
  }

  function fail(reason, url) {
    status.textContent = W.errorMessage(reason);
    show(retry, true);
    /* Offer Lian's own notes, unless the address is wrong or they're offline. */
    if (reason !== 400 && reason !== "network" && !notesSent) {
      last = { url: url, summary: {} };
      show(lookFailed, true);
    }
  }

  function run(raw) {
    if (running) return;
    var url = W.normaliseUrl(raw);
    show(retry, false);
    show(lookFailed, false);
    show(results, false);
    status.classList.remove("is-results");
    if (typeof hideBar === "function") hideBar();
    if (!url) {
      status.textContent = W.errorMessage(400);
      input.focus();
      return;
    }
    input.value = url;
    try {
      history.replaceState(null, "", "?url=" + encodeURIComponent(url));
    } catch (e) {}

    running = true;
    status.textContent = "Having a look\u2026";
    startTimer();
    var controller = new AbortController();
    var timer = setTimeout(function () {
      controller.abort();
    }, TIMEOUT_MS);

    fetch(W.buildPsiUrl(url, PSI_KEY), { signal: controller.signal })
      .then(function (res) {
        if (res.ok) return res.json();
        return res
          .json()
          .catch(function () {
            return null;
          })
          .then(function (body) {
            if (res.status === 403) console.warn("PageSpeed key problem", body);
            throw { status: W.isUnreachableError(body) ? "unreachable" : res.status };
          });
      })
      .then(function (json) {
        var summary = W.summarise(json);
        if (summary.unreachable) throw { status: "unreachable" };
        last = { url: url, summary: summary };
        render(summary);
        status.textContent = "Here\u2019s how " + new URL(url).hostname + " is doing.";
        status.classList.add("is-results");
        show(results, true);
        if (typeof scheduleBar === "function") scheduleBar();
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") fail("timeout", url);
        else if (err && err.status !== undefined) fail(err.status, url);
        else fail("network");
      })
      .finally(function () {
        clearTimeout(timer);
        stopTimer();
        running = false;
      });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    run(input.value);
  });
  retry.addEventListener("click", function () {
    run(input.value);
  });

  /* Arriving from a box on another page: start straight away. */
  var fromBox = new URLSearchParams(location.search).get("url");
  if (fromBox) {
    input.value = fromBox;
    run(fromBox);
  }

  /* Notes request: only sent when the visitor asks. Two ways in: the bar
     that fades in at the bottom, and the form under the results. */
  var bar = document.getElementById("notes-bar");
  var barForm = document.getElementById("notes-bar-form");
  var barEmail = document.getElementById("notes-bar-email");
  var barError = document.getElementById("notes-bar-error");
  var barNote = document.getElementById("notes-bar-note");
  var barClose = document.getElementById("notes-bar-close");
  var BAR_DELAY_MS = 6000;
  var barTimer = null;
  var barDismissed = false;
  var notesSent = false;

  function hideBar() {
    clearTimeout(barTimer);
    if (!bar) return;
    bar.classList.remove("is-shown");
    show(bar, false);
  }
  function scheduleBar() {
    clearTimeout(barTimer);
    if (!bar || barDismissed || notesSent) return;
    barTimer = setTimeout(function () {
      show(bar, true);
      requestAnimationFrame(function () {
        bar.classList.add("is-shown");
      });
    }, BAR_DELAY_MS);
  }

  /* The underlined "Send me your email" words open the same bar straight away. */
  document.querySelectorAll("[data-open-notes]").forEach(function (link) {
    link.addEventListener("click", function () {
      clearTimeout(barTimer);
      show(bar, true);
      bar.classList.add("is-shown");
      barEmail.focus();
    });
  });

  function sendNotes(email, botcheck, errorEl) {
    var problem = W.validateEmailForm({ email: email });
    if (problem) {
      errorEl.textContent = problem;
      return;
    }
    if (!last) return;
    var s = last.summary;
    errorEl.textContent = "Sending\u2026";
    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: FORM_KEY,
        subject: "Website notes request: " + last.url,
        from_name: "L by Lian website check",
        email: email.trim(),
        website: last.url,
        speed: s.speed,
        accessibility: s.accessibility,
        seo: s.seo,
        image_savings_mb: s.imageSavingsMB,
        botcheck: botcheck,
      }),
    })
      .then(function (res) {
        if (!res.ok) throw new Error("form " + res.status);
        notesSent = true;
        show(lookFailed, false);
        show(lookResults, false);
        errorEl.textContent = "";
        if (notesForm) {
          show(notesForm, false);
          show(notesDone, true);
        }
        if (bar && !bar.hidden) {
          show(barForm, false);
          barNote.textContent = "";
          barError.textContent = "Thank you. I\u2019ll reply within 3 working days.";
          setTimeout(hideBar, 5000);
        } else {
          hideBar();
        }
      })
      .catch(function () {
        errorEl.textContent =
          "Something went wrong. You can email me at hello@lbylian.com.";
      });
  }

  if (notesForm) {
    notesEmail.addEventListener("input", function () {
      notesError.textContent = "";
    });
    notesForm.addEventListener("submit", function (e) {
      e.preventDefault();
      sendNotes(notesEmail.value, notesForm.elements.botcheck.checked, notesError);
    });
  }
  if (bar) {
    barEmail.addEventListener("input", function () {
      barError.textContent = "";
    });
    barForm.addEventListener("submit", function (e) {
      e.preventDefault();
      sendNotes(barEmail.value, barForm.elements.botcheck.checked, barError);
    });
    barClose.addEventListener("click", function () {
      barDismissed = true;
      hideBar();
    });
  }
})();
