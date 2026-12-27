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
})();
