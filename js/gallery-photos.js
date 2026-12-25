/* Gallery pages: load a small copy of each photo in the grid, so the page is
   light on a phone. The full-size photo still opens when a visitor clicks.
   Small copies are made by tools/make-gallery-sizes.py. If one is missing, the
   full-size photo is shown instead. */
function gridName(src) {
  return src
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function useSmallPhotos(img, src) {
  const base = "assets/portfolio-images/grid/" + gridName(src);
  img.addEventListener("error", () => img.removeAttribute("srcset"), {
    once: true,
  });
  img.loading = "lazy";
  img.sizes =
    "(min-width: 1280px) 23vw, (min-width: 1024px) 33vw, (min-width: 640px) 46vw, 91vw";
  img.srcset = [480, 720, 1080].map((w) => `${base}-${w}.webp ${w}w`).join(", ");
}
