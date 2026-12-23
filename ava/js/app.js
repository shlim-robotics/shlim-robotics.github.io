// Inline clips behave like figures that animate: they play (muted, looping) while they are on screen and pause when they
// scroll away, so at most a couple of them decode at once. With reduced motion requested, they stay on their poster frame
// and play only from their own controls, which then stay visible.
(function () {
  var clips = Array.prototype.slice.call(document.querySelectorAll('video.clip'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!clips.length || reduceMotion || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        var started = video.play();
        if (started && started.catch) started.catch(function () {});  // autoplay refused: the controls still work
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, { threshold: [0, 0.5] });

  clips.forEach(function (video) {
    video.muted = true;
    // The native controls cover the bottom line of a slide, so they appear only while the clip is hovered, focused or touched.
    video.controls = false;
    video.tabIndex = 0;
    var show = function () { video.controls = true; };
    var hide = function () { video.controls = false; };
    video.addEventListener('mouseenter', show);
    video.addEventListener('mouseleave', hide);
    video.addEventListener('focus', show);
    video.addEventListener('blur', hide);
    video.addEventListener('touchstart', show, { passive: true });
    observer.observe(video);
  });
})();

// Copy button of the BibTeX block.
(function () {
  var button = document.getElementById('copy-bibtex');
  var source = document.getElementById('bibtex-text');
  if (!button || !source || !navigator.clipboard) {
    if (button) button.hidden = true;
    return;
  }
  button.addEventListener('click', function () {
    navigator.clipboard.writeText(source.textContent.trim()).then(function () {
      button.textContent = 'Copied';
      setTimeout(function () { button.textContent = 'Copy'; }, 1600);
    });
  });
})();
