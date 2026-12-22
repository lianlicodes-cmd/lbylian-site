/* Archive book: turns the pages on editorial-archive.html.
   Each li.book-sheet is one sheet of paper: its front is a right-hand page, its back a left-hand page.
   "page" counts what is showing: 0 = cover, 1 to 8 = the photos.
   Laptop and tablet show two pages (1+2, 3+4 ...). Phones show one page at a time. */
(function () {
  const book = document.getElementById("archiveBook");
  if (!book) return;

  const stage = book.querySelector(".book-stage");
  const sheets = Array.from(book.querySelectorAll(".book-sheet"));
  const bar = document.getElementById("archiveBookBar");
  const prevBtn = document.getElementById("bookPrev");
  const nextBtn = document.getElementById("bookNext");
  const count = document.getElementById("bookCount");
  const phone = window.matchMedia("(max-width: 767px)");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  const PHOTOS = book.querySelectorAll(".book-photo").length;
  const TURN_MS = 800; // same as --turn in the page styles
  const AUTO_OPEN_MS = 900; // pause on the cover before the book opens by itself

  let page = 0;
  let busy = false;
  let touched = false;

  // How many sheets lie on the left when this page is showing
  const turnedFor = (p) => Math.ceil(p / 2);

  function stack() {
    const turned = turnedFor(page);
    sheets.forEach((sheet, i) => {
      sheet.style.zIndex = i < turned ? i + 1 : sheets.length - i;
    });
  }

  function show() {
    const turned = turnedFor(page);
    sheets.forEach((sheet, i) => sheet.classList.toggle("is-turned", i < turned));

    let shift = "0px";
    if (phone.matches) {
      // left-hand pages are odd, the cover and right-hand pages are even
      if (page % 2 === 0) shift = "calc(var(--page) * -1)";
    } else if (page === 0) {
      shift = "calc(var(--page) * -0.5)"; // closed book sits in the middle
    }
    stage.style.setProperty("--shift", shift);

    const last = phone.matches ? page : Math.min(turned * 2, PHOTOS);
    count.textContent =
      page === 0
        ? "Cover"
        : phone.matches
          ? `Photo ${page} of ${PHOTOS}`
          : `Photos ${last - 1} and ${last} of ${PHOTOS}`;
    // aria-disabled keeps keyboard focus on the arrow at the first and last page
    prevBtn.setAttribute("aria-disabled", String(page === 0));
    nextBtn.setAttribute("aria-disabled", String(last >= PHOTOS));
  }

  function go(direction) {
    if (busy) return;
    let to;
    if (phone.matches) to = page + direction;
    else to = Math.max(0, (turnedFor(page) + direction) * 2 - 1);
    if (!phone.matches && turnedFor(page) + direction < 0) return;
    if (to < 0 || to > PHOTOS) return;

    const before = turnedFor(page);
    page = to;
    const after = turnedFor(page);
    if (before !== after) {
      sheets[Math.min(before, after)].style.zIndex = sheets.length + 1; // moving sheet on top
    }
    show();

    if (calm.matches) return stack();
    busy = true;
    setTimeout(() => {
      stack();
      busy = false;
    }, TURN_MS);
  }

  function byHand(direction) {
    touched = true;
    go(direction);
  }

  prevBtn.addEventListener("click", () => byHand(-1));
  nextBtn.addEventListener("click", () => byHand(1));
  bar.parentElement.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") byHand(1);
    if (e.key === "ArrowLeft") byHand(-1);
  });

  // Click or tap the left or right side, or swipe
  let startX = null;
  let startY = 0;
  book.addEventListener("pointerdown", (e) => {
    startX = e.isPrimary && e.button === 0 ? e.clientX : null;
    startY = e.clientY;
  });
  book.addEventListener("pointercancel", () => (startX = null));
  book.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = null;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) return byHand(dx < 0 ? 1 : -1);
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) return;
    const box = book.getBoundingClientRect();
    const leftSide = e.clientX < box.left + box.width / 2;
    byHand(page > 0 && leftSide ? -1 : 1);
  });

  // Turning a phone sideways, or resizing: keep the same photos open
  phone.addEventListener("change", () => {
    if (!phone.matches && page > 0) page = turnedFor(page) * 2 - 1;
    show();
    stack();
  });

  book.classList.add("is-ready");
  bar.hidden = false;
  stack();
  show();

  // The book opens by itself once, when it comes into view
  if (calm.matches || !("IntersectionObserver" in window)) {
    go(1);
  } else {
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        setTimeout(() => {
          if (!touched && page === 0) go(1);
        }, AUTO_OPEN_MS);
      },
      { threshold: 0.4 }
    );
    seen.observe(book);
  }
})();
