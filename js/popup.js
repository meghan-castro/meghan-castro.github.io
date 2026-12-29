// Pictures open large when clicked. In a click-through frame, the arrows also work in the popup.
// Buttons and links with data-opens="id" open the dialog with that id.
(function () {
  function closeOnBackdrop(d) {
    d.addEventListener('click', function (e) { if (e.target === d) { d.close(); } });
    // The page keeps its scroll bar so that nothing shifts, but it does not scroll behind an open dialog.
    d.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && d.scrollHeight <= d.clientHeight) { e.preventDefault(); }
    }, { passive: false });
    d.addEventListener('keydown', function (e) {
      var scrolls = ['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].indexOf(e.key) > -1;
      if (scrolls && d.scrollHeight <= d.clientHeight) { e.preventDefault(); }
    });
  }
  document.querySelectorAll('[data-opens]').forEach(function (b) {
    var d = document.getElementById(b.getAttribute('data-opens'));
    closeOnBackdrop(d);
    b.addEventListener('click', function (e) {
      // A link keeps its normal behavior when it is opened with a modifier key.
      if (b.href && (e.ctrlKey || e.metaKey || e.shiftKey)) { return; }
      e.preventDefault();
      d.showModal();
      d.scrollTop = 0;
    });
    d.querySelector('.shut').addEventListener('click', function () { d.close(); });
  });

  var pics = [].filter.call(document.querySelectorAll('main img'), function (i) {
    return !i.closest('a, .linked, .carback, .compare, dialog');
  });
  if (!pics.length) { return; }

  var box = document.createElement('dialog');
  box.className = 'zoom';
  box.setAttribute('aria-label', 'Larger picture');
  box.innerHTML = '<figure><img alt=""><figcaption class="turn"><span></span><div class="turner"><button type="button" class="arrow prev" aria-label="Previous picture"></button>' +
    '<span class="count"></span><button type="button" class="arrow next" aria-label="Next picture"></button></div></figcaption></figure>' +
    '<button type="button" class="shut" aria-label="Close"></button>';
  var img = box.querySelector('img'), cap = box.querySelector('figcaption span');
  var prev = box.querySelector('.prev'), next = box.querySelector('.next');
  var turner = box.querySelector('.turner'), count = box.querySelector('.count');
  var group = [], at = 0;

  function text(i) {
    var item = i.closest('[data-caption]');
    if (item) { return item.getAttribute('data-caption'); }
    var f = i.closest('figure'), c = f && f.querySelector('figcaption');
    return c ? c.textContent : '';
  }
  // As large as the window allows, but never more than twice the size of the file.
  function fit() {
    var r = img.naturalWidth / img.naturalHeight;
    if (!r) { return; }
    var h = window.innerHeight - (cap.textContent ? 110 : 60);
    var w = Math.min(window.innerWidth - (window.innerWidth > 720 ? 160 : 24), h * r, img.naturalWidth * 2);
    img.style.width = Math.round(w) + 'px';
  }
  function show(n) {
    at = (n + group.length) % group.length;
    cap.textContent = text(group[at]);
    count.textContent = (at + 1) + ' / ' + group.length;
    img.alt = group[at].alt;
    img.src = group[at].currentSrc || group[at].getAttribute('src');
    fit();
  }
  img.addEventListener('load', fit);
  window.addEventListener('resize', function () { if (box.open) { fit(); } });
  prev.addEventListener('click', function () { show(at - 1); });
  next.addEventListener('click', function () { show(at + 1); });
  box.querySelector('.shut').addEventListener('click', function () { box.close(); });
  box.querySelector('figure').addEventListener('click', function (e) { if (e.target !== img && !e.target.closest('button')) { box.close(); } });
  closeOnBackdrop(box);
  box.addEventListener('keydown', function (e) {
    if (group.length < 2) { return; }
    if (e.key === 'ArrowLeft') { show(at - 1); }
    if (e.key === 'ArrowRight') { show(at + 1); }
  });

  function open(i) {
    var strip = i.closest('.strip');
    group = strip ? [].slice.call(strip.querySelectorAll('img')) : [i];
    if (!box.isConnected) { document.body.appendChild(box); }
    turner.hidden = group.length < 2;
    show(group.indexOf(i));
    box.showModal();
  }
  pics.forEach(function (i) {
    i.classList.add('zooms');
    i.tabIndex = 0;
    i.setAttribute('role', 'button');
    i.setAttribute('aria-label', 'Enlarge picture: ' + i.alt);
    i.addEventListener('click', function () { open(i); });
    i.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });
})();
