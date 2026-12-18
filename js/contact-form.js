/* Contact page form (contact.html).
   Sends name, email, website and message to hello@lbylian.com through
   Web3Forms, the same service and key as the website check notes. */
(function () {
  var FORM_KEY = "cbb6855a-21db-44d5-b59e-a0be38dbfcb7";
  var FORM_ENDPOINT = "https://api.web3forms.com/submit";

  var form = document.getElementById("contact-form");
  if (!form) return;
  var send = document.getElementById("cf-send");
  var errorEl = document.getElementById("cf-error");
  var done = document.getElementById("cf-done");
  var label = send.textContent;

  function value(name) {
    return (form.elements[name].value || "").trim();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = value("name");
    var email = value("email");
    var website = value("website");
    var message = value("message");

    if (!name) return fail("Please add your name.", "name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return fail("Please check your email address.", "email");
    if (!message) return fail("Please add a line about what\u2019s not working.", "message");

    errorEl.textContent = "Sending\u2026";
    send.disabled = true;
    send.textContent = "\u2026"; send.setAttribute("aria-label", "Sending");

    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: FORM_KEY,
        subject: "New enquiry from " + name + (website ? " (" + website + ")" : ""),
        from_name: "L by Lian contact form",
        name: name,
        email: email,
        website: website || "not given",
        message: message,
        botcheck: form.elements.botcheck.checked,
      }),
    })
      .then(function (res) {
        if (!res.ok) throw new Error("form " + res.status);
        /* Show only the thank-you line: hide the heading, intro, form and notes around it */
        Array.prototype.forEach.call(done.parentNode.children, function (el) {
          if (el !== done) el.hidden = true;
        });
        done.hidden = false;
        done.setAttribute("tabindex", "-1");
        window.scrollTo({ top: 0, behavior: "smooth" });
        done.focus({ preventScroll: true });
      })
      .catch(function () {
        send.disabled = false;
        send.textContent = label; send.removeAttribute("aria-label");
        errorEl.textContent =
          "Something went wrong. You can email me at hello@lbylian.com.";
      });
  });

  function fail(text, field) {
    errorEl.textContent = text;
    form.elements[field].focus();
  }
})();
