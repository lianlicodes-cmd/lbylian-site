/* "Say hello" tab on phones and tablets: fades out while words, links or form
   boxes are underneath it, and comes back over photos and empty space, so it
   never covers anything a visitor is reading. Loaded by the shared footer. */
(function () {
  const tab = document.querySelector(".say-hello-tab");
  if (!tab) return;
  const small = window.matchMedia("(max-width: 1023px)");
  const things = "main *, footer *";
  const moving = ".clients-belt, .belt-track"; // the moving strips of client names
  const gap = 6;
  let waiting = false;

  const overlaps = (r, t) =>
    r.width > 1 &&
    r.right > t.left - gap &&
    r.left < t.right &&
    r.bottom > t.top - gap &&
    r.top < t.bottom + gap;

  function covered() {
    const t = tab.getBoundingClientRect();
    const range = document.createRange();
    for (const el of document.querySelectorAll(moving))
      if (overlaps(el.getBoundingClientRect(), t)) return true;
    for (const el of document.querySelectorAll(things)) {
      if (!overlaps(el.getBoundingClientRect(), t)) continue;
      if (/^(INPUT|TEXTAREA)$/.test(el.tagName)) return true;
      for (const node of el.childNodes) {
        if (node.nodeType !== 3 || !node.data.trim()) continue;
        range.selectNodeContents(node);
        for (const r of range.getClientRects()) if (overlaps(r, t)) return true;
      }
    }
    return false;
  }

  function update() {
    waiting = false;
    tab.classList.toggle("is-tucked", small.matches && covered());
  }
  function queue() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  }

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  window.addEventListener("load", queue);
  document.addEventListener("click", () => setTimeout(queue, 350));
  /* Website check page: look again when a message or the results appear. */
  const checkStatus = document.getElementById("check-status");
  if (checkStatus) new MutationObserver(queue).observe(checkStatus, { childList: true });
  queue();
})();
