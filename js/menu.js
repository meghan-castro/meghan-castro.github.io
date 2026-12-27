// Header menu: opens on hover with a mouse, and on click, tap or Enter everywhere.
(function () {
  var nav = document.querySelector('header nav');
  var button = nav.querySelector('.menu-button');
  var hover = window.matchMedia('(hover: hover)');
  var timer;
  function set(open) {
    clearTimeout(timer);
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
  }
  nav.addEventListener('pointerenter', function (event) {
    if (hover.matches && event.pointerType === 'mouse') { set(true); }
  });
  nav.addEventListener('pointerleave', function (event) {
    if (event.pointerType === 'mouse') { timer = setTimeout(set, 200, false); }
  });
  button.addEventListener('click', function (event) {
    // A mouse has already opened the menu by hovering, so its click keeps it open.
    var mouse = event.detail > 0 && hover.matches && nav.matches(':hover');
    set(mouse || !nav.classList.contains('open'));
  });
  nav.addEventListener('focusout', function (event) {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) { set(false); }
  });
  document.addEventListener('pointerdown', function (event) {
    if (!nav.contains(event.target)) { set(false); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('open')) { set(false); button.focus(); }
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) { set(false); }
  });

  // The top bar slides away while scrolling down and comes back as soon as you scroll up.
  var bar = document.querySelector('header');
  var last = window.scrollY;
  window.addEventListener('scroll', function () {
    var end = document.documentElement.scrollHeight - window.innerHeight;
    var y = Math.max(0, Math.min(window.scrollY, end)); // ignores the bounce at both ends on phones
    bar.classList.toggle('over', y > 0);
    if (y <= bar.offsetHeight) { bar.classList.remove('away'); last = y; return; }
    if (Math.abs(y - last) < 6) { return; }
    var busy = nav.classList.contains('open') || bar.querySelector(':focus-visible');
    bar.classList.toggle('away', y > last && !busy);
    last = y;
  }, { passive: true });
  bar.addEventListener('focusin', function () { bar.classList.remove('away'); });
})();
