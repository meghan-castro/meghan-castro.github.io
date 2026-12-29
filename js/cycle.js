// Formula SAE header: the car pictures fade into one another.
(function () {
  document.querySelectorAll('.cycle').forEach(function (box) {
    var pictures = [].slice.call(box.querySelectorAll('img'));
    var now = 0;
    setInterval(function () {
      var next = (now + 1) % pictures.length;
      // Wait for a picture that is still loading, so the header never fades to nothing.
      if (!pictures[next].complete || !pictures[next].naturalWidth) { return; }
      pictures[now].classList.remove('on');
      pictures[now].setAttribute('aria-hidden', 'true');
      pictures[next].classList.add('on');
      pictures[next].removeAttribute('aria-hidden');
      now = next;
    }, 5000);
  });
})();
