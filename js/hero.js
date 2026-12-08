(function () {
  var slides = document.querySelectorAll('.hero-slideshow img');
  if (slides.length < 2) return;
  slides[0].classList.add('active');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var i = 0;
  window.setInterval(function () {
    slides[i].classList.remove('active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('active');
  }, 5000);
})();