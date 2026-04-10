/**
 * Worklify — main.js
 * Handles: mobile nav toggle, flash message auto-dismiss,
 *          navbar scroll effect, stat counter animations
 */

// ─── Mobile Nav Toggle ───
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    }
  });
}

// ─── Navbar Scroll Shadow ───
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ─── Flash Message Auto-Dismiss (after 5s) ───
document.querySelectorAll('.flash').forEach(flash => {
  setTimeout(() => {
    flash.style.opacity = '0';
    flash.style.transform = 'translateX(30px)';
    flash.style.transition = 'all 0.4s ease';
    setTimeout(() => flash.remove(), 400);
  }, 5000);
});

// ─── Counter Animation for Stat Numbers ───
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  if (isNaN(target)) return;
  const duration = 1200;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 16);
}

// Trigger counters when they scroll into view
const counterEls = document.querySelectorAll('[data-count]');
if (counterEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counterEls.forEach(el => observer.observe(el));
}

// ─── Show More / Show Less Reviews ───
function toggleReviews() {
  const grid = document.getElementById('reviewsGrid');
  const btn = document.getElementById('showMoreBtn');
  const isExpanded = btn.dataset.expanded === 'true';

  // Generate the massive list of reviews only when clicked for the first time
  if (!isExpanded && !btn.dataset.generated) {
    const hiddenCards = Array.from(document.querySelectorAll('.review-hidden'));
    const fragment = document.createDocumentFragment();
    
    // Duplicate the 24 hidden cards 12 times to create 288 more cards. (Total: 6 visible + 24 hidden + 288 generated = 318 total)
    for (let i = 0; i < 12; i++) {
      hiddenCards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.classList.remove('review-hidden');
        clone.classList.add('review-generated');
        clone.style.display = 'none';
        fragment.appendChild(clone);
      });
    }
    grid.appendChild(fragment);
    btn.dataset.generated = 'true';
  }

  const hidden = document.querySelectorAll('.review-hidden, .review-generated');

  hidden.forEach((card, index) => {
    if (isExpanded) {
      card.style.display = 'none';
    } else {
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.gap = '12px';
      // Animate in with slight stagger for the first few to keep performance smooth
      card.style.opacity = '0';
      card.style.transform = 'translateY(12px)';
      const delay = index < 30 ? index * 10 : 0;
      setTimeout(() => {
        card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        card.style.opacity = '1';
        card.style.transform = 'none';
      }, delay);
    }
  });

  btn.dataset.expanded = isExpanded ? 'false' : 'true';
  btn.textContent = isExpanded ? 'Show More Reviews (312 more)' : 'Show Less';
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
