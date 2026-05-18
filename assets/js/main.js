/**
 * FlightFinder - Main JavaScript
 * Global functionality and initialization
 */

(function() {
  'use strict';

  // Keyboard navigation support
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-nav');
    }
  });

  document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-nav');
  });

  // Navbar scroll effect
  const navbar = document.querySelector('.ff-navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Escape key closes dropdowns/modals
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      // Close passenger dropdown
      document.querySelectorAll('.ff-pax-dropdown.show').forEach(dropdown => {
        dropdown.classList.remove('show');
        const trigger = dropdown.closest('.ff-field__wrap')?.querySelector('.ff-pax-trigger');
        if (trigger) {
          trigger.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  console.log('%cFlightFinder', 'font-size: 20px; font-weight: bold; color: #0066cc;');
  console.log('%cHTML5 · CSS3/SCSS · Bootstrap 5 · Vanilla JavaScript', 'color: #5c6873;');
  console.log('%cAccessible · Responsive · Cross-browser', 'color: #059669;');

})();
