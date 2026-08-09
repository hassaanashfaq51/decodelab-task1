# TaskFlow — Responsive SaaS Landing Page

A modern, responsive, accessible, and production-quality SaaS task management
landing page built with **Vanilla HTML5, CSS3, and JavaScript only**.

Submitted as the DecodeLabs Frontend Engineering Internship Assignment.

---

## Project Overview

TaskFlow is a fictional SaaS product landing page designed to demonstrate
professional frontend engineering skills. It simulates a real startup product
with a clean, minimal, and premium UI — built entirely from scratch without any
CSS frameworks, JavaScript libraries, or build tools.

---

## Features

| Category | Features |
|---|---|
| **Sections** | Sticky Header, Hero, Features, How It Works, Stats, Testimonials, FAQ, Contact, Footer |
| **Navigation** | Responsive mobile hamburger menu, active link highlighting, smooth scroll |
| **Theme** | Dark / Light mode toggle with OS preference detection and localStorage persistence |
| **Animations** | Reveal-on-scroll, animated stat counters, floating badges, hover micro-interactions |
| **Interactivity** | FAQ accordion, contact form with live validation, scroll-to-top button |
| **Accessibility** | Skip link, ARIA attributes, visible focus rings, semantic HTML, screen-reader labels |
| **Performance** | IntersectionObserver (no scroll jank), passive listeners, `requestAnimationFrame` counters, no unused code |

---

## Folder Structure

```
project/
├── index.html          # Semantic HTML5 structure
├── style.css           # All styles — mobile-first, CSS custom properties
├── script.js           # Vanilla JS — modular, commented
├── README.md           # This file
└── assets/
    ├── images/         # (Ready for real images/illustrations)
    ├── icons/          # (Ready for custom icons)
    └── fonts/          # (Ready for self-hosted fonts)
```

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic document structure |
| CSS3 | Styling, layout, animations, responsive design |
| Vanilla JavaScript (ES6+) | All interactivity — no libraries |
| Google Fonts | Montserrat (headings) + Roboto (body) |

**Strictly NOT used:** React, Vue, Angular, Bootstrap, Tailwind, jQuery, SASS,
TypeScript, or any CSS / UI framework.

---

## Color Palette

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#A5856F` | Brand color, CTAs, icons |
| `--color-secondary` | `#A0D4E0` | Accents, badges |
| `--color-bg` | `#F2F0EA` | Page background |
| `--color-text` | `#2D2D2D` | Body text |
| `--color-accent` | `#3B82F6` | Highlights, focus rings |

All colors are defined as **CSS custom properties** in `:root` for easy theming.

---

## Typography

| Font | Weights Used | Role |
|---|---|---|
| Montserrat | 600, 700 | All headings |
| Roboto | 400, 600 | Body text, labels, buttons |

Responsive typography is implemented with `clamp()`:

```css
h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
h2 { font-size: clamp(1.6rem, 3.5vw, 2.5rem); }
```

---

## Responsive Strategy

**Mobile-first development.** Base styles target mobile, then progressively
enhanced with `min-width` breakpoints:

| Breakpoint | Width |
|---|---|
| Mobile (default) | 0px+ |
| Tablet | 768px+ |
| Desktop | 1024px+ |
| Large Desktop | 1440px+ |

**Layout techniques used:**
- CSS Grid with `repeat()`, `auto-fit`, `minmax()`
- Flexbox for component-level layouts
- `clamp()` for fluid typography and spacing
- `gap` property throughout
- No fixed widths — fluid containers everywhere
- Responsive images with `max-width: 100%`

---

## Accessibility Features

Follows **WCAG 2.1 AA** best practices:

- **Skip link** — Allows keyboard users to bypass navigation
- **Semantic HTML** — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`,
  `<footer>`, correct heading hierarchy (h1 → h2 → h3)
- **ARIA attributes** — `aria-label`, `aria-expanded`, `aria-controls`,
  `aria-current`, `aria-required`, `aria-invalid`, `aria-live`, `aria-describedby`,
  `role` attributes throughout
- **Focus management** — Custom visible focus rings (3px solid `#3B82F6`),
  focus moved to first invalid field on form error, focus moved to success
  message after form submit
- **Keyboard navigation** — All interactive elements reachable and operable
  via keyboard; Escape closes mobile menu
- **Color contrast** — Text colors selected to meet AA contrast ratios
- **Reduced motion** — All animations disabled for `prefers-reduced-motion: reduce`
- **Form labels** — Every form input has an associated `<label>` with `for`/`id`
- **Alt text** — All meaningful images have descriptive `alt` attributes;
  decorative elements use `aria-hidden="true"`
- **Live regions** — Form errors and success messages use `aria-live="polite"`

---

## JavaScript Features

All JavaScript is modular, organized into named functions, and loaded at the
end of `<body>`:

| Module | Description |
|---|---|
| `initStickyNav()` | Adds `.is-scrolled` class to header on scroll — triggers backdrop blur & shadow |
| `initMobileNav()` | Toggles mobile menu; closes on link click, Escape key, or outside click |
| `initActiveNav()` | Uses `IntersectionObserver` to highlight the current section's nav link |
| `initThemeToggle()` | Toggles dark/light theme; persists to `localStorage`; respects OS preference |
| `initFAQ()` | Accordion with `aria-expanded`, `hidden` attribute toggle, and CSS `max-height` animation |
| `initStatsCounter()` | `requestAnimationFrame`-based counter with ease-out cubic; triggered by `IntersectionObserver` |
| `initRevealOnScroll()` | Applies `.reveal` → `.is-visible` classes via `IntersectionObserver` for entrance animations |
| `initContactForm()` | Full client-side validation: required, email format, min-length; live `blur` + submit validation |
| `initScrollToTop()` | Shows/hides scroll-to-top button; smooth scroll to top on click |
| `initCopyrightYear()` | Auto-updates the copyright year in the footer |
| `initSmoothScroll()` | Polyfill fallback for browsers that don't support CSS `scroll-behavior: smooth` |

---

## Browser Compatibility

Targets all **modern evergreen browsers**:

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Opera 76+ | ✅ Full |
| Mobile Chrome / Safari | ✅ Full |

APIs used: `IntersectionObserver`, `requestAnimationFrame`, `localStorage`,
`CSS custom properties`, `CSS Grid`, `CSS Flexbox` — all widely supported.

---

## How to Run the Project

No build step, no dependencies, no installation required.

1. **Clone or download** this repository.
2. Open the `project/` folder.
3. **Double-click `index.html`** — it opens directly in any browser.

Or serve it locally with any static server:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve project/

# VS Code
# Use the "Live Server" extension and open index.html
```

Then visit `http://localhost:8000` in your browser.

---

## How This Project Satisfies Every Internship Requirement

| Requirement | Implementation |
|---|---|
| Vanilla HTML5, CSS3, JavaScript only | Zero frameworks, libraries, or build tools used |
| Semantic HTML5 | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, proper heading hierarchy |
| CSS Variables | All design tokens in `:root` — colors, spacing, shadows, radii, transitions |
| Mobile-first responsive design | Base styles for mobile; `min-width` breakpoints at 768px, 1024px, 1440px |
| CSS Grid & Flexbox | Grid for page sections; Flexbox for components; `minmax()`, `auto-fit`, `gap` |
| Sticky header | Fixed positioning with scroll class toggle and backdrop blur |
| Hero section | Heading, description, two CTA buttons, interactive UI illustration |
| Features section | Three feature cards with icons, hover effects, staggered reveal |
| How It Works section | Ordered `<ol>` step cards with connector lines on desktop |
| Statistics section | Animated counters triggered by IntersectionObserver |
| Testimonials section | Three testimonial cards with featured center card |
| FAQ accordion | Vanilla JS accordion with ARIA, keyboard support, CSS animation |
| Contact form + validation | Full live validation, error messages, success state |
| Footer | Social links, quick links (4 columns), copyright |
| Dark/Light theme toggle | Theme toggle with localStorage + OS preference detection |
| Smooth scroll | CSS `scroll-behavior: smooth` + JS polyfill fallback |
| Scroll to top button | Appears after 400px scroll; smooth scroll to top |
| Reveal on scroll | IntersectionObserver-based entrance animations |
| Active nav highlighting | IntersectionObserver marks current section link |
| Mobile navigation | Hamburger menu with transitions, Escape key, outside-click close |
| Responsive typography | `clamp()` on all headings and body text |
| Accessibility (WCAG) | Skip link, ARIA, focus management, reduced motion, semantic HTML |
| Performance | Passive scroll listeners, RAF animations, no unused code |
| Google Fonts (max 2) | Montserrat + Roboto, loaded via `<link>` with `display=swap` |
| Max 3 font weights | 400, 600, 700 only |
| CSS comments & organization | 20 clearly labeled sections in style.css |
| JS comments & organization | 13 documented modules in script.js |
| No console errors | Null-checked all DOM queries; graceful degradation throughout |
| README.md | This document |

---

*Built with care for the DecodeLabs Frontend Engineering Internship.*
