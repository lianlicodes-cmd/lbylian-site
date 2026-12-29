// Questions that open and close (Home, EN + FR). One open at a time, same as the Bespoke page.
document.querySelectorAll(".faq-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".faq-item");
    const wasOpen = item.classList.contains("is-open");
    document.querySelectorAll(".faq-item.is-open").forEach((open) => {
      open.classList.remove("is-open");
      open.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});
