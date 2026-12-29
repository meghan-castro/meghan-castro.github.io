// Several pictures in one frame: arrows, swipe and a counter.
// On project pages the arrows sit on either side of the caption, which changes with the picture.
// On project cards they sit at the end of the title line.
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
    var words = caption && document.createElement('span');
    (words || count).setAttribute('role', 'status');
    var line = caption || document.createElement('div');
    if (caption) {
      caption.textContent = '';
      caption.classList.add('turn');
    } else {
      line.className = 'title-line';
      title.parentNode.insertBefore(line, title);
      line.appendChild(title);
    }

    function show(i) {
      now = i;
      var text = (i + 1) + ' / ' + total;
      if (count.textContent !== text) { count.textContent = text; }
      if (words) { words.textContent = strip.children[i].getAttribute('data-caption'); }
    }
    function arrow(name, label, step) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'arrow ' + name;
      b.setAttribute('aria-label', label + ' picture, ' + name);
      b.addEventListener('click', function () {
        var next = (now + step + total) % total;
        // Going from the last picture back to the first is a jump, not a long slide.
        var jump = calm.matches || Math.abs(next - now) > 1;
        show(next);
        strip.scrollTo({ left: next * strip.clientWidth, behavior: jump ? 'instant' : 'smooth' });
      });
      home.appendChild(b);
    }
    var home = line;
    if (!caption) {
      home = document.createElement('div');
      home.className = 'arrows';
      line.appendChild(home);
    }
    arrow('prev', 'Previous', -1);
    if (words) { line.appendChild(words); }
    arrow('next', 'Next', 1);
    // Nothing covers the axes of a graph, so its counter sits below the caption.
    (/graphs|plots/.test(box.parentNode.className) ? box.parentNode : box).appendChild(count);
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
