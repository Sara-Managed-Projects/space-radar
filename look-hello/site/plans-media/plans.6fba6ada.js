// The plan pages' one script (hello/scripts/build_plan_pages.mjs bundles it under a hashed name). A clip plays only while
// it is on screen, and never for someone who asked for reduced motion: then its first frame (the poster) stays.
(function () {
  var clips = document.querySelectorAll('video[data-pp-clip]');
  if (!clips.length) return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (rows) {
    rows.forEach(function (r) {
      var v = r.target;
      if (r.isIntersecting) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  }, { threshold: 0.35 });
  clips.forEach(function (v) { io.observe(v); });
})();
