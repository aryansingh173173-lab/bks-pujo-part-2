/* Award sections (homepage and the Awards page): the confetti, spotlights and
   rise-in start when a section comes into view; only one ceremony clip plays at a
   time. Photos open in the site's photo viewer (journey.js) through data-media="awards". */
(function () {
  "use strict";
  [].forEach.call(document.querySelectorAll(".aw"), setUp);

  function setUp(sec) {
    if (!("IntersectionObserver" in window)) {
      sec.classList.add("is-on");
    } else {
      new IntersectionObserver(function (entries, io) {
        if (entries[0].isIntersecting) { sec.classList.add("is-on"); io.disconnect(); }
      }, { threshold: 0.2 }).observe(sec);
    }

    var clips = [].slice.call(sec.querySelectorAll("video"));
    clips.forEach(function (v) {
      v.addEventListener("play", function () {
        document.querySelectorAll(".aw video").forEach(function (o) { if (o !== v) o.pause(); });
        var hero = document.querySelector(".hero-video");
        if (hero) hero.pause();
      });
    });
  }
})();
