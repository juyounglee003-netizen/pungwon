// 제품 갤러리: 스와이프 / 썸네일 / 화살표
(function () {
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var track = g.querySelector('.gallery__track');
    var slides = g.querySelectorAll('.gallery__slide');
    var thumbs = g.querySelectorAll('.gallery__thumb');
    var prev = g.querySelector('.gallery__nav--prev');
    var next = g.querySelector('.gallery__nav--next');
    var current = 0;

    function go(i) {
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    }

    function mark(i) {
      current = i;
      thumbs.forEach(function (t, n) {
        if (n === i) t.setAttribute('aria-current', 'true');
        else t.removeAttribute('aria-current');
      });
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    }

    var timer;
    track.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        mark(Math.round(track.scrollLeft / track.clientWidth));
      }, 60);
    });

    thumbs.forEach(function (t, i) {
      t.addEventListener('click', function () { go(i); });
    });
    prev.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { go(current + 1); });

    mark(0);
  });
})();

// CONTACT: PC는 메일(링크 그대로), 터치 기기는 전화/메일 선택창
(function () {
  var sheet = document.getElementById('contact-sheet');
  var touch = window.matchMedia('(hover: none) and (pointer: coarse)');

  function close() {
    sheet.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-contact]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!touch.matches) return;
      e.preventDefault();
      sheet.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  sheet.addEventListener('click', function (e) {
    if (e.target === sheet || e.target.closest('.sheet__close') || e.target.closest('.sheet__item')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !sheet.hidden) close();
  });
})();

// 이미지 확대
(function () {
  var box = document.getElementById('zoom');
  var big = box.querySelector('img');

  function close() {
    box.hidden = true;
    big.removeAttribute('src');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery__slide').forEach(function (slide) {
    slide.addEventListener('click', function () {
      var img = slide.querySelector('img');
      big.src = img.src;
      big.alt = img.alt;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  box.addEventListener('click', function (e) {
    if (e.target !== big) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !box.hidden) close();
  });
})();
