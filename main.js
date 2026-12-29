(function () {
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var items = document.querySelectorAll(".reveal");

  function showAll() {
    items.forEach(function (item) { item.classList.add("in"); });
  }

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    showAll();
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (item) { observer.observe(item); });
  }

  if (reduceMotion.matches) return;

  var layers = document.querySelectorAll(".hero-media, .foot-media");
  var ticking = false;

  function paint() {
    var y = window.scrollY || 0;
    layers.forEach(function (layer) {
      var rect = layer.getBoundingClientRect();
      var shift = Math.max(-28, Math.min(28, (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.06));
      layer.style.transform = "translate3d(0," + shift.toFixed(2) + "px,0)";
    });
    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(paint);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  paint();
})();
