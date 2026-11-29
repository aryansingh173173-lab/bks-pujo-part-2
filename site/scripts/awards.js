/* Award section: the confetti, spotlights and rise-in start when the section comes
   into view; only one ceremony clip plays at a time. Photos open in the site's photo
   viewer (journey.js) through data-media="awards". */
(function () {
  "use strict";
  var sec = document.getElementById("awards-2026");
  if (!sec) return;

  if (!("IntersectionObserver" in window)) { sec.classList.add("is-on"); }
  else {
    new IntersectionObserver(function (entries, io) {
      if (entries[0].isIntersecting) { sec.classList.add("is-on"); io.disconnect(); }
    }, { threshold: 0.2 }).observe(sec);
  }

  var clips = [].slice.call(sec.querySelectorAll("video"));
  clips.forEach(function (v) {
    v.addEventListener("play", function () {
      clips.forEach(function (o) { if (o !== v) o.pause(); });
      var hero = document.querySelector(".hero-video");
      if (hero) hero.pause();
    });
  });
})();
