// Drag to compare: the slider moves the edge between two pictures.
(function () {
  document.querySelectorAll('.compare').forEach(function (figure) {
    var range = figure.querySelector('input');
    function move() { figure.style.setProperty('--at', range.value + '%'); figure.style.setProperty('--n', range.value / 100); }
    range.addEventListener('input', move);
    move();
  });
})();
