/**
 * script.js — TaskFlow SaaS Landing Page
 * Author: TaskFlow Dev Team
 *
 * Modules:
 *  1. DOM Utilities
 *  2. Sticky Navbar & Scroll State
 *  3. Mobile Navigation Toggle
 *  4. Active Navigation Highlighting (IntersectionObserver)
 *  5. Dark / Light Theme Toggle
 *  6. FAQ Accordion
 *  7. Animated Statistics Counter
 *  8. Reveal-on-Scroll Animations (IntersectionObserver)
 *  9. Contact Form Validation
 * 10. Scroll To Top Button
 * 11. Copyright Year
 * 12. Smooth Scroll (enhancement for older browsers)
 * 13. Init
 */

'use strict';

/* ============================================================
   1. DOM UTILITIES
   ============================================================ */

/**
 * Shorthand for document.querySelector
 * @param {string} selector
 * @param {Element} [scope=document]
 * @returns {Element|null}
 */
const $ = (selector, scope = document) => scope.querySelector(selector);

/**
 * Shorthand for document.querySelectorAll (returns Array)
 * @param {string} selector
 * @param {Element} [scope=document]
 * @returns {Element[]}
 */
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/* ============================================================
   2. STICKY NAVBAR & SCROLL STATE
   ============================================================ */
function initStickyNav() {
  const header = $('#site-header');
  if (!header) return;

  const SCROLL_THRESHOLD = 10;

  const updateHeader = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  // Run once on load in case page is refreshed mid-scroll
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}


/* ============================================================
   3. MOBILE NAVIGATION TOGGLE
   ============================================================ */
function initMobileNav() {
  const toggle = $('#nav-toggle');
  const nav    = $('#primary-nav');
  if (!toggle || !nav) return;

  /**
   * Opens the mobile nav menu
   */
  const openMenu = () => {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation menu');
    // Trap focus inside nav on mobile — basic approach
    document.body.style.overflow = 'hidden';
  };

  /**
   * Closes the mobile nav menu
   */
  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close menu when a nav link is clicked
  $$('.nav-link', nav).forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (
      nav.classList.contains('is-open') &&
      !nav.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      closeMenu();
    }
  });
}

/* ============================================================
   4. ACTIVE NAVIGATION HIGHLIGHTING
   ============================================================ */
function initActiveNav() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link[data-section]');
  if (!sections.length || !navLinks.length) return;

  /**
   * Updates the active nav link based on which section is in view
   * @param {string} sectionId
   */
  const setActiveLink = (sectionId) => {
    navLinks.forEach(link => {
      const isActive = link.dataset.section === sectionId;
      link.classList.toggle('is-active', isActive);
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  };

  const observerOptions = {
    root: null,
    // Trigger when section enters the top 30% of viewport
    rootMargin: '-15% 0px -70% 0px',
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}


/* ============================================================
   5. DARK / LIGHT THEME TOGGLE
   ============================================================ */
function initThemeToggle() {
  const toggle    = $('#theme-toggle');
  const html      = document.documentElement;
  const STORAGE_KEY = 'taskflow-theme';

  if (!toggle) return;

  /**
   * Applies the given theme to the document
   * @param {'dark'|'light'} theme
   */
  const applyTheme = (theme) => {
    html.setAttribute('data-theme', theme);
    toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    toggle.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {
      // localStorage may be unavailable in private mode — fail silently
    }
  };

  /**
   * Reads the saved preference, or falls back to OS preference
   * @returns {'dark'|'light'}
   */
  const getPreferredTheme = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) { /* ignore */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  // Apply saved / OS preference on load
  applyTheme(getPreferredTheme());

  toggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  // Respond to OS-level theme changes if user hasn't set a preference
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    } catch (_) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
}

/* ============================================================
   6. FAQ ACCORDION
   ============================================================ */
function initFAQ() {
  const faqList = $('#faq-list');
  if (!faqList) return;

  const items = $$('.faq-item', faqList);

  /**
   * Opens a FAQ item
   * @param {Element} item
   * @param {Element} button
   * @param {Element} answer
   */
  const openItem = (item, button, answer) => {
    item.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    answer.removeAttribute('hidden');
  };

  /**
   * Closes a FAQ item
   * @param {Element} item
   * @param {Element} button
   * @param {Element} answer
   */
  const closeItem = (item, button, answer) => {
    item.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    answer.setAttribute('hidden', '');
  };

  items.forEach(item => {
    const button = $('.faq-question', item);
    const answer = $('.faq-answer', item);
    if (!button || !answer) return;

    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close all other items (accordion behavior)
      items.forEach(otherItem => {
        if (otherItem !== item) {
          closeItem(
            otherItem,
            $('.faq-question', otherItem),
            $('.faq-answer', otherItem)
          );
        }
      });

      // Toggle clicked item
      isOpen ? closeItem(item, button, answer) : openItem(item, button, answer);
    });

    // Keyboard support: Enter and Space are handled natively for buttons
  });
}


/* ============================================================
   7. ANIMATED STATISTICS COUNTER
   ============================================================ */
function initStatsCounter() {
  const statNumbers = $$('.stat-number[data-target]');
  if (!statNumbers.length) return;

  /**
   * Formats a large number with commas or K/M suffix
   * @param {number} value
   * @param {number} target — used to decide formatting style
   * @returns {string}
   */
  const formatNumber = (value, target) => {
    if (target >= 1_000_000) {
      return (value / 1_000_000).toFixed(value < target ? 1 : 1) + 'M';
    }
    if (target >= 1_000) {
      return Math.round(value).toLocaleString();
    }
    return Math.round(value).toString();
  };

  /**
   * Animates a single counter element from 0 to its target value
   * @param {Element} el
   */
  const animateCounter = (el) => {
    const target   = parseFloat(el.dataset.target);
    const duration = 1800; // ms
    let startTime  = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed  = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic for natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      el.textContent = formatNumber(current, target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = formatNumber(target, target);
      }
    };

    requestAnimationFrame(step);
  };

  // Only start counters when the stats section enters the viewport
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target); // Run animation once only
      }
    });
  }, { threshold: 0.3 });

  statNumbers.forEach(el => observer.observe(el));
}

/* ============================================================
   8. REVEAL-ON-SCROLL ANIMATIONS
   ============================================================ */
function initRevealOnScroll() {
  // Mark elements that should animate in
  const revealTargets = $$([
    '.feature-card',
    '.step-card',
    '.stat-card',
    '.testimonial-card',
    '.faq-item',
    '.contact-info',
    '.contact-form-wrapper',
    '.hero-content',
    '.hero-illustration',
    '.section-header',
  ].join(', '));

  if (!revealTargets.length) return;

  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  revealTargets.forEach(el => observer.observe(el));
}


/* ============================================================
   9. CONTACT FORM VALIDATION
   ============================================================ */
function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  const successMsg = $('#form-success');

  /**
   * Validates a single field and returns an error message or empty string
   * @param {HTMLInputElement|HTMLTextAreaElement} field
   * @returns {string} error message or ''
   */
  const getFieldError = (field) => {
    const value = field.value.trim();

    if (field.hasAttribute('required') && !value) {
      return 'This field is required.';
    }

    if (field.type === 'email' && value) {
      // RFC-5322 simplified email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        return 'Please enter a valid email address.';
      }
    }

    if (field.name === 'name' && value && value.length < 2) {
      return 'Name must be at least 2 characters.';
    }

    if (field.name === 'subject' && value && value.length < 3) {
      return 'Subject must be at least 3 characters.';
    }

    if (field.name === 'message' && value && value.length < 10) {
      return 'Message must be at least 10 characters.';
    }

    return '';
  };

  /**
   * Shows or clears an error for a given field
   * @param {HTMLInputElement|HTMLTextAreaElement} field
   * @param {string} errorMsg
   */
  const setFieldError = (field, errorMsg) => {
    const errorEl = $(`#${field.getAttribute('aria-describedby')}`);
    if (!errorEl) return;

    if (errorMsg) {
      errorEl.textContent = errorMsg;
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
    } else {
      errorEl.textContent = '';
      field.classList.remove('is-invalid');
      field.setAttribute('aria-invalid', 'false');
    }
  };

  // Live validation: validate on blur (after user leaves a field)
  const fields = $$('input, textarea', form);
  fields.forEach(field => {
    field.addEventListener('blur', () => {
      setFieldError(field, getFieldError(field));
    });

    // Clear error as user starts typing again
    field.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) {
        setFieldError(field, getFieldError(field));
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    let firstInvalidField = null;

    // Validate all fields on submit
    fields.forEach(field => {
      const error = getFieldError(field);
      setFieldError(field, error);
      if (error && !firstInvalidField) {
        firstInvalidField = field;
        isValid = false;
      }
    });

    if (!isValid) {
      // Focus the first invalid field for accessibility
      firstInvalidField.focus();
      return;
    }

    // Simulate successful form submission
    const submitBtn = $('button[type="submit"]', form);
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }

    // Simulate an async network request (500ms delay)
    setTimeout(() => {
      form.reset();

      fields.forEach(field => {
        field.classList.remove('is-invalid');
        field.setAttribute('aria-invalid', 'false');
      });

      if (successMsg) {
        successMsg.removeAttribute('hidden');
        successMsg.focus();
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message <span class="btn-icon" aria-hidden="true">&#8594;</span>';
      }

      // Hide success message after 5 seconds
      setTimeout(() => {
        if (successMsg) successMsg.setAttribute('hidden', '');
      }, 5000);
    }, 500);
  });
}


/* ============================================================
   10. SCROLL TO TOP BUTTON
   ============================================================ */
function initScrollToTop() {
  const btn = $('#scroll-top');
  if (!btn) return;

  const SHOW_THRESHOLD = 400; // px from top

  const toggleVisibility = () => {
    if (window.scrollY > SHOW_THRESHOLD) {
      btn.removeAttribute('hidden');
    } else {
      btn.setAttribute('hidden', '');
    }
  };

  toggleVisibility();
  window.addEventListener('scroll', toggleVisibility, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Move focus to the skip link / top of page for keyboard users
    const skipLink = $('.skip-link');
    if (skipLink) skipLink.focus();
  });
}

/* ============================================================
   11. COPYRIGHT YEAR (auto-update)
   ============================================================ */
function initCopyrightYear() {
  const el = $('#copyright-year');
  if (el) {
    el.textContent = new Date().getFullYear();
  }
}

/* ============================================================
   12. SMOOTH SCROLL (polyfill for older browsers)
      Modern browsers handle this via CSS scroll-behavior: smooth
      This is a fallback for browsers that don't support it.
   ============================================================ */
function initSmoothScroll() {
  // Feature-detect CSS scroll-behavior support
  const supportsSmoothScroll = 'scrollBehavior' in document.documentElement.style;

  if (supportsSmoothScroll) return; // Native CSS handles it

  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h'),
        10
      ) || 72;

      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   13. INIT — Bootstrap all modules after DOM is ready
   ============================================================ */
function init() {
  initStickyNav();
  initMobileNav();
  initActiveNav();
  initThemeToggle();
  initFAQ();
  initStatsCounter();
  initRevealOnScroll();
  initContactForm();
  initScrollToTop();
  initCopyrightYear();
  initSmoothScroll();
}

// Wait for full DOM parse before running
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOM already loaded (script deferred or placed at end of body)
  init();
}
