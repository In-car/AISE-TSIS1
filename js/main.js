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

function closeMenu() {
  navToggle.setAttribute('aria-expanded', 'false');
  navLinks.classList.remove('is-open');
  navToggle.closest('.site-header').classList.remove('is-open');
}

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navLinks.classList.toggle('is-open', !isOpen);
  navToggle.closest('.site-header').classList.toggle('is-open', !isOpen);
});

navAnchors.forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
    closeMenu();
    navToggle.focus();
  }
});

/* ---------- Active section indicator ---------- */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) closeMenu();
});
highlightActiveLink();

document.getElementById('footer-year').textContent = String(new Date().getFullYear());

/* ---------- Entrance animations ---------- */

if (prefersReducedMotion) {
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
  animated.forEach((el) => observer.observe(el));
}
