// Plays the short muted clips by themselves while they are on screen.
(function () {
  document.querySelectorAll('video[data-clip]').forEach(function (video) {
    var seen = false;
    video.muted = true;
    function update() {
      if (!seen) { video.pause(); return; }
      video.play().catch(function () {}); // refused by the browser: tried again below
    }
    // If the first try is refused, try again when the video is ready, when the tab is
    // shown, and when the visitor first clicks or types.
    function retry() { if (seen && video.paused) { update(); } }
    video.addEventListener('canplay', retry);
    ['visibilitychange', 'pointerdown', 'keydown'].forEach(function (name) {
      document.addEventListener(name, retry);
    });
    new IntersectionObserver(function (entries) {
      seen = entries[entries.length - 1].isIntersecting;
      update();
    }, { threshold: 0.2 }).observe(video);
  });
})();
