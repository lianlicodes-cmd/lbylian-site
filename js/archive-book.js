/* Archive book: turns the pages on editorial-archive.html.
   The pages are the .book-face elements, in order: 0 = cover, 1 to 8 = the photos.
   Laptop and tablet show two pages (1+2, 3+4 ...). Phones show one page at a time.

   How the page bends: while it turns, the page is cut into STRIPS upright strips. The outer
   strips start to turn first and the ones at the spine follow, so the paper curves.
   The cover is stiff, so it turns in one flat piece. */
(function () {
  const book = document.getElementById("archiveBook");
  if (!book) return;

  // FEATURE: archive-book-settings | Change the feel of the page turn here
  const TURN_MS = 1150; // time for one page turn. Bigger = slower
  const BEND = 0.75; // how much the paper curves. 0 = stiff card
  const SHADE = 0.13; // darkness of the moving shade. 0 = none
  const AUTO_OPEN_MS = 900; // pause on the cover before the book opens by itself
  const STRIPS = 24; // more = smoother curve, but more work for the phone

  const stage = book.querySelector(".book-stage");
  const pages = Array.from(book.querySelectorAll(".book-face"));
  const bar = document.getElementById("archiveBookBar");
  const prevBtn = document.getElementById("bookPrev");
  const nextBtn = document.getElementById("bookNext");
  const count = document.getElementById("bookCount");
  const phone = window.matchMedia("(max-width: 767px)");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const PHOTOS = pages.length - 1;

  let view = 0; // phone: the page number. Laptop: 0 = cover, 1 = photos 1+2, 2 = photos 3+4 ...
  let turn = null; // the page turn in progress
  let queued = 0; // one extra click made while a page is turning
  let touched = false;

  const lastView = () => (phone.matches ? PHOTOS : Math.ceil(PHOTOS / 2));
  const pagesIn = (v) =>
    phone.matches
      ? { left: null, right: pages[v] }
      : { left: pages[2 * v - 1] || null, right: pages[2 * v] || null };

  function showPages(left, right) {
    pages.forEach((page) => page.classList.toggle("is-shown", page === left || page === right));
  }

  // The closed book sits in the middle; open, it uses the full width
  function slide(openness) {
    if (!phone.matches) {
      stage.style.transform = `translateX(${-25 * (1 - openness)}%)`;
    } else {
      stage.style.transform = "";
    }
  }

  function settle() {
    const now = pagesIn(view);
    showPages(now.left, now.right);
    slide(view === 0 ? 0 : 1);
  }

  function label() {
    if (view === 0) count.textContent = "Cover";
    else if (phone.matches) count.textContent = `Photo ${view} of ${PHOTOS}`;
    else count.textContent = `Photos ${2 * view - 1} and ${2 * view} of ${PHOTOS}`;
    // aria-disabled keeps keyboard focus on the arrow at the first and last page
    prevBtn.setAttribute("aria-disabled", String(view === 0));
    nextBtn.setAttribute("aria-disabled", String(view === lastView()));
  }

  /* ---- The bending page ---- */

  function strip(page, className, offset, pageWidth) {
    const side = document.createElement("div");
    side.className = "book-strip-side " + className;
    const copy = page ? page.cloneNode(true) : document.createElement("div");
    if (!page) copy.className = "book-face";
    copy.classList.add("is-shown");
    copy.style.cssText = `left:${-offset}px;width:${pageWidth}px;transform:none`;
    copy.querySelectorAll("img").forEach((img) => {
      img.loading = "eager";
      img.decoding = "sync";
    });
    const shade = document.createElement("div");
    shade.className = "book-shade";
    side.append(copy, shade);
    return { side, shade };
  }

  function startTurn(direction) {
    const lower = direction > 0 ? view : view - 1;
    const before = pagesIn(lower);
    const after = pagesIn(lower + 1);
    const width = stage.clientWidth / 2;
    const stiff = lower === 0;
    const pieces = stiff ? 1 : STRIPS;
    const size = width / pieces;

    const leaf = document.createElement("div");
    leaf.className = "book-leaf";
    leaf.setAttribute("aria-hidden", "true");
    // Each strip is a front and a back, stacked in order from the spine outwards. The outer
    // strips are always the higher ones, so this order is right and leaves no hairlines.
    const strips = [];
    for (let i = 0; i < pieces; i++) {
      // a hair wider than needed, so no gaps show between strips
      const wide = size + (i < pieces - 1 ? 1.2 : 0);
      const front = strip(before.right, "is-front", i * size, width);
      const back = strip(after.left, "is-back", width - i * size - wide, width);
      front.side.style.width = back.side.style.width = wide + "px";
      leaf.append(front.side, back.side);
      strips.push({ front, back, wide });
    }
    const cast = document.createElement("div");
    cast.className = "book-cast";
    stage.append(cast, leaf);
    showPages(before.left, after.right);

    turn = { direction, lower, width, size, stiff, leaf, cast, strips, at: direction > 0 ? 0 : 1 };
    draw(turn.at);
  }

  // at: 0 = page lies on the right, 1 = page lies on the left
  function draw(at) {
    const { strips, size, width, stiff, cast, lower } = turn;
    const bend = stiff ? 0 : BEND;
    let x = 0;
    let z = 0;
    // how far the paper has turned at a point: fromSpine 0 = at the spine, 1 = outer edge
    const angleAt = (fromSpine) => {
      const own = Math.min(1, Math.max(0, at * (1 + bend) - bend * (1 - fromSpine)));
      return (Math.PI * (1 - Math.cos(Math.PI * own))) / 2;
    };
    const shadeAt = (fromSpine) => `rgba(1,1,1,${(SHADE * Math.sin(angleAt(fromSpine))).toFixed(4)})`;
    strips.forEach((s, i) => {
      const angle = angleAt((i + 0.5) / strips.length);
      const place = `translate3d(${x}px,0,${z}px) rotateY(${-angle}rad)`;
      s.front.side.style.transform = place;
      s.back.side.style.transform = `${place} translateX(${s.wide}px) rotateY(180deg)`;
      x += size * Math.cos(angle);
      z += size * Math.sin(angle);
      // shade runs smoothly from one strip into the next
      const inner = shadeAt(i / strips.length);
      const outer = shadeAt((i + 1) / strips.length);
      s.front.shade.style.background = `linear-gradient(to right, ${inner}, ${outer})`;
      s.back.shade.style.background = `linear-gradient(to left, ${inner}, ${outer})`;
    });
    // soft shade the lifted page throws on the page under it
    const over = Math.max(-1, Math.min(1, x / width));
    cast.style.transform = `scaleX(${over || 0.001})`;
    cast.style.opacity = SHADE * 1.2 * Math.sin(Math.PI * at);
    if (lower === 0) slide(at);
    turn.at = at;
  }

  function finish(to, ms) {
    const from = turn.at;
    const start = performance.now();
    turn.landing = true;
    const target = turn.lower + to;
    if (target !== view) {
      view = target;
      label();
    }
    const time = Math.max(220, ms * Math.abs(to - from));
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / time));
      // a page let go by hand is already moving, so it only slows down
      const eased = turn.dragged ? 1 - Math.pow(1 - p, 2) : p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p);
      draw(from + (to - from) * (0.35 * p + 0.65 * eased));
      if (p < 1) return requestAnimationFrame(step);
      settle();
      turn.leaf.remove();
      turn.cast.remove();
      turn = null;
      const next = queued;
      queued = 0;
      if (next) go(next);
    };
    requestAnimationFrame(step);
  }

  const canGo = (direction) => view + direction >= 0 && view + direction <= lastView();

  function go(direction) {
    if (turn) {
      queued = direction;
      return;
    }
    if (!canGo(direction)) return;
    if (calm.matches) {
      view += direction;
      settle();
      label();
      return;
    }
    startTurn(direction);
    finish(direction > 0 ? 1 : 0, TURN_MS);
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

  /* ---- Tap a side, or drag the page with a finger or the mouse ---- */
  let hold = null;

  book.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    hold = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastT: e.timeStamp, speed: 0 };
  });

  book.addEventListener("pointermove", (e) => {
    if (!hold) return;
    const dx = e.clientX - hold.x;
    if (!hold.dragging) {
      if (calm.matches || turn) return;
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - hold.y)) return;
      const direction = dx < 0 ? 1 : -1;
      if (!canGo(direction)) return;
      touched = true;
      hold.dragging = true;
      book.setPointerCapture(e.pointerId);
      startTurn(direction);
      turn.dragged = true;
    }
    const reach = turn.width * (phone.matches ? 1.15 : 1.7);
    const moved = Math.min(1, Math.max(0, (-dx * turn.direction) / reach));
    draw(turn.direction > 0 ? moved : 1 - moved);
    const gap = e.timeStamp - hold.lastT;
    if (gap > 0) hold.speed = (e.clientX - hold.lastX) / gap;
    hold.lastX = e.clientX;
    hold.lastT = e.timeStamp;
  });

  function letGo(e, cancelled) {
    if (!hold) return;
    const h = hold;
    hold = null;
    if (h.dragging) {
      const forward = turn.direction > 0;
      const moved = forward ? turn.at : 1 - turn.at;
      const flick = -h.speed * turn.direction > 0.35;
      const turnIt = !cancelled && (moved > 0.35 || flick);
      finish(turnIt === forward ? 1 : 0, TURN_MS * 0.8);
      return;
    }
    if (cancelled) return;
    const dx = e.clientX - h.x;
    if (Math.abs(e.clientY - h.y) > 10) return;
    if (Math.abs(dx) > 35) return byHand(dx < 0 ? 1 : -1);
    if (Math.abs(dx) > 10) return;
    const box = book.getBoundingClientRect();
    byHand(view > 0 && e.clientX < box.left + box.width / 2 ? -1 : 1);
  }
  book.addEventListener("pointerup", (e) => letGo(e, false));
  book.addEventListener("pointercancel", (e) => letGo(e, true));

  // Turning a phone sideways, or resizing: keep the same photos open
  phone.addEventListener("change", () => {
    view = phone.matches ? Math.max(0, 2 * view - 1) : Math.ceil(view / 2);
    if (!turn) settle();
    label();
  });

  book.classList.add("is-ready");
  bar.hidden = false;
  settle();
  label();

  // The book opens by itself once, when it comes into view
  if (calm.matches || !("IntersectionObserver" in window)) {
    go(1);
  } else {
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        setTimeout(() => {
          if (!touched && view === 0) go(1);
        }, AUTO_OPEN_MS);
      },
      { threshold: 0.4 }
    );
    seen.observe(book);
  }
})();
