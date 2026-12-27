// Plays the short muted clips while they are on screen and gives each one a pause button.
// The opening video (data-clip="always") starts by itself for everyone. For the other clips,
// visitors who ask for reduced motion see the still image until they press Play.
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video[data-clip]').forEach(function (video) {
    var button = document.createElement('button');
    var paused = still && video.dataset.clip !== 'always';
    var blocked = false; // the browser refused to start the video
    var seen = false;
    video.muted = true;
    button.type = 'button';
    button.className = 'pause';
    function label() {
      var stopped = paused || blocked;
      button.textContent = stopped ? 'Play' : 'Pause';
      button.setAttribute('aria-label', (stopped ? 'Play' : 'Pause') + ' video');
    }
    function update() {
      if (!seen || paused) { video.pause(); return; }
      video.play().then(function () { blocked = false; label(); }, function (error) {
        if (error.name !== 'AbortError') { blocked = true; label(); }
      });
    }
    // If the first try is refused, try again when the video is ready, when the tab is
    // shown, and when the visitor first clicks or types.
    function retry(event) {
      if (event.target !== button && seen && !paused && video.paused) { update(); }
    }
    video.addEventListener('canplay', retry);
    ['visibilitychange', 'pointerdown', 'keydown'].forEach(function (name) {
      document.addEventListener(name, retry);
    });
    button.addEventListener('click', function () {
      if (blocked) { blocked = false; } else { paused = !paused; }
      label();
      update();
    });
    video.parentNode.appendChild(button);
    label();
    new IntersectionObserver(function (entries) {
      seen = entries[entries.length - 1].isIntersecting;
      update();
    }, { threshold: 0.2 }).observe(video);
  });
})();
