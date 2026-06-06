/**
 * Crazy Animation Entertainment – Custom JavaScript
 * File: js/script.js
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1. STICKY NAVBAR – add shadow class on scroll
  ------------------------------------------------------------------ */
  const navbar = document.querySelector('#mainHeader .navbar');

  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  /* ------------------------------------------------------------------
     2. SMOOTH SCROLL – close mobile menu after nav-link click
  ------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navCollapse = document.getElementById('mainNavbar');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      // Close the Bootstrap collapsed menu on mobile
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }

      // Active state update
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  /* ------------------------------------------------------------------
     3. SCROLL SPY – highlight active nav link based on scroll position
  ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('section[id], footer[id]');

  window.addEventListener('scroll', function () {
    let currentId = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 80;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href === '#' + currentId) {
        link.classList.add('active');
      } else if (currentId === '' && href === '#') {
        link.classList.add('active');
      }
    });
  });

  /* ------------------------------------------------------------------
     4. PORTFOLIO HOVER – handled in CSS; no extra JS needed
     (placeholder for future lightbox / filter features)
  ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------
     5. TESTIMONIALS HOVER – handled in CSS
  ------------------------------------------------------------------ */

})();
