/* Back-to-top button: hidden until the visitor scrolls down 400px,
   then scrolls smoothly back to the top when clicked.
   Needs a <button id="backToTop"> on the page. */
(function () {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  const toggle = () => {
    const hide = window.scrollY < 400;
    btn.classList.toggle("invisible", hide);
    btn.classList.toggle("opacity-0", hide);
    btn.classList.toggle("pointer-events-none", hide);
  };
  btn.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
})();
