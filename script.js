/* ═══════════════════════════════════════════════
   CLEANPOS LANDING PAGE — script.js
   ═══════════════════════════════════════════════ */

// ── DARK MODE TOGGLE ──────────────────────────────────────
const html         = document.documentElement;
const themeToggle  = document.getElementById('themeToggle');
const STORAGE_KEY  = 'cleanpos-theme';

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEY, theme);
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  applyTheme(saved || 'light');
}

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

initTheme();

// ── NAVBAR SCROLL SHADOW ──────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 16);
}, { passive: true });

// ── MOBILE HAMBURGER ──────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ── SCREENSHOT PLACEHOLDER HIDE ──────────────────────────
// Hide placeholder div when real image loads successfully
document.querySelectorAll('.feature-screenshot, .hero__screenshot').forEach(img => {
  function tryHide() {
    if (img.complete && img.naturalWidth > 0) {
      const placeholder = img.nextElementSibling;
      if (placeholder) placeholder.style.display = 'none';
    }
  }
  img.addEventListener('load', tryHide);
  img.addEventListener('error', () => { /* keep placeholder visible */ });
  tryHide();
});

// ── SMOOTH ANCHOR SCROLL OFFSET (for sticky navbar) ──────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── FADE-IN ON SCROLL ─────────────────────────────────────
const fadeEls = document.querySelectorAll(
  '.problem-card, .feature-item, .step, .pricing-card, .faq-item'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}
