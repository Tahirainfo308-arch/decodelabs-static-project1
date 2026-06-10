/* ===================================================
   DecodeLabs — Project 1: main.js
   Handles: Mobile menu toggle, Scroll reveal
   =================================================== */

// ===== MOBILE HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    hamburger.setAttribute('aria-expanded', String(!isOpen));
  });

  // Close menu when a link is clicked
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== SCROLL REVEAL =====
const revealTargets = document.querySelectorAll(
  '.qualify-card, .project-card, .concept-card, .quality-step, .check-item, .ipo-step, .sitemap-card'
);

revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => observer.observe(el));

// ===== STICKY HEADER SHADOW =====
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
  } else {
    header.style.boxShadow = 'none';
  }
}, { passive: true });
