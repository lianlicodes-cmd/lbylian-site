// Before/after slider: drag the range to reveal the "before" image.
// Used on the homepage and the Catriona case study. Same behaviour as before it moved here.
document.querySelectorAll("[data-retouch]").forEach((wrap) => {
  const range = wrap.querySelector(".retouch-range");
  const overlay = wrap.querySelector(".retouch-overlay");
  const hint = wrap.querySelector(".retouch-hint");
  if (!range || !overlay) return;
  function update() {
    overlay.style.inset = `0 ${100 - range.value}% 0 0`;
    if (hint) hint.classList.add("hidden");
  }
  range.addEventListener("input", update);
  update();
});
