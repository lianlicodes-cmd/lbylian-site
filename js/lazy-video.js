/* Videos that load late: <video data-lazy-video preload="none"> stays as its
   cover image, and downloads nothing, until the visitor scrolls near it.
   Then it loads and plays like a normal autoplay video.
   Leave "autoplay" OFF the tag, or the browser downloads it straight away. */
(function () {
  const START_BEFORE = "400px"; // how far ahead of the screen to start loading
  const videos = document.querySelectorAll("video[data-lazy-video]");
  const start = (video) => {
    video.autoplay = true;
    const playing = video.play();
    if (playing) playing.catch(() => {});
  };
  if (!("IntersectionObserver" in window)) {
    videos.forEach(start);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        start(entry.target);
      });
    },
    { rootMargin: START_BEFORE + " 0px" }
  );
  videos.forEach((video) => observer.observe(video));
})();
