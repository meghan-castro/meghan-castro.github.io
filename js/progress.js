// Progress pictures: every step sits in the same place and fades into the next.
// Starts by itself while it is on screen; the arrows, steps and Pause button take over.
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.stages').forEach(function (fig) {
    var box = fig.querySelector('.slides');
    var pics = [].slice.call(fig.querySelectorAll('.strip img'));
    var bar = fig.querySelector('ol');
    var caption = fig.querySelector('figcaption');
    var now = 0, timer = null, seen = false, playing = !calm;

    function show(i) {
      var last = now;
      now = (i + pics.length) % pics.length;
      pics.forEach(function (p, k) {
        // The last picture stays underneath while the next one fades in over it.
        if (last !== now) { p.classList.toggle('was', k === last); }
        p.classList.toggle('on', k === now);
        if (k === now) { p.removeAttribute('aria-hidden'); } else { p.setAttribute('aria-hidden', 'true'); }
      });
      steps.forEach(function (s, k) {
        s.classList.toggle('done', k <= now);
        if (k === now) { s.setAttribute('aria-current', 'step'); } else { s.removeAttribute('aria-current'); }
      });
      caption.textContent = pics[now].getAttribute('data-caption');
    }
    function run() {
      clearInterval(timer);
      timer = playing && seen ? setInterval(function () {
        var next = pics[(now + 1) % pics.length];
        // Wait for a picture that is still loading, so the frame never fades to nothing.
        if (next.complete && next.naturalWidth) { show(now + 1); }
      }, 3000) : null;
      pause.textContent = playing ? 'Pause' : 'Play';
      pause.setAttribute('aria-label', (playing ? 'Pause' : 'Play') + ' the steps');
    }
    function pick(i) { playing = false; show(i); run(); }
    function button(cls, label, act, home) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      if (label) { b.setAttribute('aria-label', label); }
      b.addEventListener('click', act);
      home.appendChild(b);
      return b;
    }
    button('prev', 'Previous step', function () { pick(now - 1); }, box);
    button('next', 'Next step', function () { pick(now + 1); }, box);
    var pause = button('pause', '', function () { playing = !playing; if (playing) { show(now + 1); } run(); }, box);
    var steps = pics.map(function (p, i) {
      var li = document.createElement('li');
      bar.appendChild(li);
      var b = button('step', 'Step ' + (i + 1) + ': ' + p.getAttribute('data-caption'), function () { pick(i); }, li);
      b.textContent = i + 1;
      return b;
    });

    // Swipe on a phone
    var x = null, y = null;
    box.addEventListener('touchstart', function (e) { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x === null) { return; }
      var dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      x = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) { pick(now + (dx < 0 ? 1 : -1)); }
    }, { passive: true });

    show(0);
    run();
    new IntersectionObserver(function (entries) {
      seen = entries[entries.length - 1].isIntersecting;
      if (seen) { pics.forEach(function (p) { p.loading = 'eager'; }); }
      run();
    }, { threshold: 0.35 }).observe(box);
  });
})();
