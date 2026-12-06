import { translations } from './translations.js';

const STORAGE_KEY = 'portfolio-lang';
const DEFAULT_LANG = 'en';

const langButtons = document.querySelectorAll('.lang-switch__btn');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
const navAnchors = document.querySelectorAll('.nav__links a');
const sections = document.querySelectorAll('main section[id]');
const animated = document.querySelectorAll('.card, .section__title, .hero__actions');

/* ---------- Language switching ---------- */

function applyLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const value = dict[el.dataset.i18nAria];
    if (value !== undefined) el.setAttribute('aria-label', value);
  });

  document.documentElement.lang = lang;
  document.title = dict.pageTitle || document.title;

  langButtons.forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.setAttribute('aria-pressed', String(active));
  });

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage unavailable (private mode / blocked); language just won't persist */
  }
}

function getSavedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

applyLanguage(getSavedLanguage() || DEFAULT_LANG);

/* ---------- Mobile navigation ---------- */

const siteHeader = navToggle.closest('.site-header');

function setMenuOpen(open) {
  navToggle.setAttribute('aria-expanded', String(open));
  navLinks.classList.toggle('is-open', open);
  siteHeader.classList.toggle('is-open', open);
}

navToggle.addEventListener('click', () => {
  setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});

navAnchors.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
    setMenuOpen(false);
    navToggle.focus();
  }
});

/* ---------- Active section indicator ---------- */

function highlightActiveLink() {
  const scrollPosition = window.scrollY + 120;
  let currentId = 'home';
  sections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) currentId = section.id;
  });
  navAnchors.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

window.addEventListener('scroll', highlightActiveLink, { passive: true });

// Must match the hamburger breakpoint in style.css
const desktopNavQuery = window.matchMedia('(min-width: 1025px)');
desktopNavQuery.addEventListener('change', (event) => {
  if (event.matches) setMenuOpen(false);
});

highlightActiveLink();

document.getElementById('footer-year').textContent = String(new Date().getFullYear());

/* ---------- Entrance animations ---------- */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
  animated.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  animated.forEach((el) => {
    el.classList.add('will-animate');
    observer.observe(el);
  });
}
