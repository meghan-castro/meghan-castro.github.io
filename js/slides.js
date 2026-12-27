// Several pictures in one frame: arrows, swipe and a counter.
// On project pages the caption changes with the picture.
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.slides:not(.one)').forEach(function (box) {
    var strip = box.querySelector('.strip');
    var total = strip.children.length;
    var title = box.parentNode.querySelector('h3');
    var link = title && title.querySelector('a');
    var name = title ? title.textContent.trim() : box.getAttribute('aria-label');
    var caption = box.parentNode.querySelector('figcaption');
    var now = 0;

    var count = document.createElement('p');
    count.className = 'count';
    (caption || count).setAttribute('role', 'status');

    function show(i) {
      now = i;
      var text = (i + 1) + ' / ' + total;
      if (count.textContent !== text) { count.textContent = text; }
      if (caption) { caption.textContent = strip.children[i].getAttribute('data-caption'); }
    }
    function arrow(name, label, step) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = name;
      b.setAttribute('aria-label', label + ' picture, ' + name);
      b.addEventListener('click', function () {
        var next = (now + step + total) % total;
        // Going from the last picture back to the first is a jump, not a long slide.
        var jump = calm.matches || Math.abs(next - now) > 1;
        show(next);
        strip.scrollTo({ left: next * strip.clientWidth, behavior: jump ? 'instant' : 'smooth' });
      });
      box.appendChild(b);
    }
    arrow('prev', 'Previous', -1);
    arrow('next', 'Next', 1);
    box.appendChild(count);
    show(0);

    // Swiping updates the counter once the picture has settled.
    var timer;
    strip.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { show(Math.round(strip.scrollLeft / strip.clientWidth)); }, 120);
    });
    window.addEventListener('resize', function () { strip.scrollTo({ left: now * strip.clientWidth, behavior: 'instant' }); });
    strip.tabIndex = -1;
    if (link) {
      strip.classList.add('linked');
      strip.addEventListener('click', function () { link.click(); });
    }
  });
})();
