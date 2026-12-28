/* Small "Is your website losing leads?" boxes on Home, Bespoke and Refresh.
   Sends the visitor to website-check.html, where the check starts.
   Needs js/website-check-core.js loaded first. */
(function () {
  var W = window.WebsiteCheck;
  if (!W) return;
  document.querySelectorAll("form.check-box").forEach(function (form) {
    var input = form.querySelector('input[name="url"]');
    var error = form.querySelector(".check-box-error");
    input.addEventListener("input", function () {
      error.textContent = "";
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var url = W.normaliseUrl(input.value);
      if (!url) {
        // French page: its own words come from data-error on the form
        error.textContent =
          form.dataset.error ||
          "Please enter your website address, for example yourgardens.co.uk";
        input.focus();
        return;
      }
      location.href = "website-check.html?url=" + encodeURIComponent(url);
    });
  });
})();
