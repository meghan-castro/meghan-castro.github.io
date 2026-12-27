// Formula SAE header: the car pictures fade into one another, with a pause button.
(function () {
  document.querySelectorAll('.cycle').forEach(function (box) {
    var pictures = [].slice.call(box.querySelectorAll('img'));
    var now = 0;
    var timer;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'pause';
    function label() {
      button.textContent = timer ? 'Pause' : 'Play';
      button.setAttribute('aria-label', (timer ? 'Pause' : 'Play') + ' pictures');
    }
    function step() {
      var next = (now + 1) % pictures.length;
      // Wait for a picture that is still loading, so the header never fades to nothing.
      if (!pictures[next].complete || !pictures[next].naturalWidth) { return; }
      pictures[now].classList.remove('on');
      pictures[now].setAttribute('aria-hidden', 'true');
      pictures[next].classList.add('on');
      pictures[next].removeAttribute('aria-hidden');
      now = next;
    }
    button.addEventListener('click', function () {
      if (timer) { clearInterval(timer); timer = null; } else { step(); timer = setInterval(step, 5000); }
      label();
    });
    box.appendChild(button);
    timer = setInterval(step, 5000);
    label();
  });
})();
