/* ============================================================
   script.js — Rris Technologies
   All interactivity: cursor, nav scroll, scroll reveal
   ============================================================ */


// ── 1. CUSTOM CURSOR ──────────────────────────────────────────
// We hide the default OS cursor (cursor: none in CSS) and
// replace it with two elements: a small dot + a larger ring.

const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

// Track the real mouse position
let mouseX = 0, mouseY = 0;

// Track the ring's current position (it lags behind for a smooth effect)
let ringX = 0, ringY = 0;

// Move the dot instantly to the mouse position
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`;
});

// Animate the ring so it smoothly follows the dot (lerp = linear interpolation)
function animateRing() {
  ringX += (mouseX - ringX) * 0.12; // 0.12 = how fast the ring catches up
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
  requestAnimationFrame(animateRing); // runs every frame (60fps)
}
animateRing();

// Make the cursor ring grow when hovering interactive elements
const interactiveElements = document.querySelectorAll(
  'a, button, .service-card, .value-item, .process-step'
);

interactiveElements.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.width  = '50px';
    cursorRing.style.height = '50px';
    cursorRing.style.borderColor = 'rgba(0, 238, 255, 0.7)';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width  = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'rgba(0, 238, 255, 0.4)';
  });
});


// ── 2. STICKY NAV ON SCROLL ───────────────────────────────────
// When the user scrolls down more than 50px, we add the class
// "scrolled" to the nav. That class applies a frosted-glass
// background (defined in style.css nav.scrolled).

const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});


// ── 3. SCROLL REVEAL ─────────────────────────────────────────
// Elements with the class "reveal" start invisible (opacity: 0,
// translateY: 30px in CSS). When they enter the viewport, we
// add the class "visible" which transitions them into view.
//
// IntersectionObserver is the modern, performant way to watch
// for elements entering/leaving the visible area.

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once revealed, stop observing (no need to watch anymore)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1, // trigger when 10% of the element is visible
  }
);

revealElements.forEach((el) => revealObserver.observe(el));


// ── 4. MOBILE NAV (HAMBURGER) ───────────────────────────────
// Toggle the slide-out menu when the hamburger is clicked.
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// close menu when a link is clicked (improves UX on mobile)
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    }
  });
});
