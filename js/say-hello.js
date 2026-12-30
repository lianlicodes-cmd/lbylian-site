/* "Say hello" tab, every screen size: fades out while words, pictures, videos,
   links or form boxes are underneath it, and comes back over empty space, so
   it never covers anything a visitor is looking at. It also stays away while the
   hero (the big picture at the top) is on screen. Loaded by the shared footer. */
(function () {
  const tab = document.querySelector(".say-hello-tab");
  if (!tab) return;
  const things = "main *, footer *";
  const moving = ".clients-belt, .belt-track"; // the moving strips of client names
  const pictures = /^(IMG|VIDEO|CANVAS|IFRAME|SVG)$/i;
  const boxes = /^(INPUT|TEXTAREA|SELECT)$/;
  const gap = 6;
  /* The hero: Home and case studies, About, service pages, photo galleries. Pages without one skip this */
  const heroPart = document.querySelector("main :is(.home-hero, .hero-bleed, .hero-text-shade, .hero-card)");
  const hero = heroPart && (heroPart.matches(".hero-text-shade") ? heroPart.parentElement : heroPart);
  const header = document.querySelector("header");
  let waiting = false;

  const overlaps = (r, t) =>
    r.width > 1 &&
    r.right > t.left - gap &&
    r.left < t.right &&
    r.bottom > t.top - gap &&
    r.top < t.bottom + gap;

  /* The part of a picture you can really see: carousels and frames cut the rest off */
  function visiblePart(el) {
    const r = el.getBoundingClientRect();
    const seen = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const style = getComputedStyle(p);
      const box = p.getBoundingClientRect();
      if (style.overflowX !== "visible") {
        seen.left = Math.max(seen.left, box.left);
        seen.right = Math.min(seen.right, box.right);
      }
      if (style.overflowY !== "visible") {
        seen.top = Math.max(seen.top, box.top);
        seen.bottom = Math.min(seen.bottom, box.bottom);
      }
    }
    seen.width = seen.right - seen.left;
    return seen;
  }
  const isShown = (el) =>
    !el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true });

  /* Any of the hero still showing below the menu bar? */
  function heroOnScreen() {
    if (!hero) return false;
    const menuBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    return hero.getBoundingClientRect().bottom > menuBottom + 1;
  }

  function covered() {
    const t = tab.getBoundingClientRect();
    const range = document.createRange();
    for (const el of document.querySelectorAll(moving))
      if (overlaps(el.getBoundingClientRect(), t)) return true;
    for (const el of document.querySelectorAll(things)) {
      if (tab.contains(el)) continue; // the tab's own words and drawing
      if (!overlaps(el.getBoundingClientRect(), t)) continue;
      if (boxes.test(el.tagName) || el.matches(".lime-pill")) return true; // the whole lime button, not only its words
      if (pictures.test(el.tagName) && isShown(el) && overlaps(visiblePart(el), t)) return true;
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
    tab.classList.toggle("is-tucked", heroOnScreen() || covered());
    tab.classList.add("is-ready");
  }
  function queue() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  }

  window.addEventListener("scroll", queue, { passive: true, capture: true });
  window.addEventListener("resize", queue);
  window.addEventListener("load", queue);
  document.addEventListener("click", () => setTimeout(queue, 350));
  /* Slideshows, moving quotes and late results change the page without a scroll: look again now and then. */
  setInterval(() => { if (!document.hidden) queue(); }, 500);
  queue();
})();
