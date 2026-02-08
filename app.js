/**
 * CSS Animation Gallery - App enhancements
 * Smooth scroll, back-to-top, optional interactive demos.
 * Author: Molla Samser | Website: https://rskworld.in | Year: 2026
 */
(function () {
  'use strict';

  function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      var id = anchor.getAttribute('href');
      if (id === '#') return;
      anchor.addEventListener('click', function (e) {
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function backToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;
    function toggle() {
      if (window.pageYOffset > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function navHighlight() {
    var sections = document.querySelectorAll('.gallery-section, .implement-section[id]');
    var navLinks = document.querySelectorAll('.quick-nav a');
    if (!navLinks.length) return;
    function update() {
      var scrollY = window.pageYOffset;
      var current = null;
      sections.forEach(function (section) {
        var top = section.offsetTop - 100;
        var height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          current = section.getAttribute('id') || 'setup';
        }
      });
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === '#' + current) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('load', update);
  }

  /** Click to run animation once - adds .run-once class, removes after animation ends */
  function clickToAnimate() {
    document.querySelectorAll('[data-animate-on-click]').forEach(function (el) {
      el.addEventListener('click', function () {
        var target = this;
        target.classList.remove('run-once');
        target.offsetHeight;
        target.classList.add('run-once');
        var duration = parseInt(target.getAttribute('data-animate-duration') || '600', 10);
        setTimeout(function () {
          target.classList.remove('run-once');
        }, duration);
      });
    });
  }

  function init() {
    smoothScroll();
    backToTop();
    navHighlight();
    clickToAnimate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
