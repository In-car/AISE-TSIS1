# Project memory

## Product intent & audience

- Static personal portfolio website for a Software Engineering student at KBTU; deliverable for a university SE assignment.
- Must demonstrate good software design, maintainability, usability, accessibility, privacy awareness, and multilingual support (EN default, KK, RU).
- Deployed as a static site on InfinityFree — no backend, database, auth, or API keys.
- Audience: the student (owner/content filler) plus evaluators reviewing design quality; recruiter-style presentation is a soft goal.
- Requirements verified via F1–F9 / N1–N8 checklist; all core requirements met, minor gaps noted below.

## Brand personality & voice

- Professional, minimal, slightly futuristic developer-portfolio tone.
- Content must be honest: no invented personal info. Placeholders in `[BRACKETED ALL-CAPS]` format.

## Visual design & UX direction

- Dark charcoal background `#171918`, off-white text, muted lime-green accent; clean typography, generous spacing.
- Modern cards, borders, hover effects; subtle entrance animations, smooth scrolling; single-page, 8 sections (Home, About, Education, Projects, Skills, Achievements, Goals, Contact); nav buttons lead to About/Projects.
- Fully responsive with mobile hamburger nav; keyboard access (skip link, focus-visible, Escape closes menu); animations respect `prefers-reduced-motion`; scroll-spy active nav highlighting.
- Responsive behavior: hamburger menu takes over at ≤1024px so desktop nav never overflows on tablets; dropdown is part of the header with solid background when open; header uses min-height; brand truncates gracefully; language pills/spacing tighten below 480px; menu auto-closes on resize to desktop width.

## Decisions, constraints & rationale

- Stack: semantic HTML5 + CSS3 + vanilla JS only; no frameworks/dependencies (assignment requirement; eases static deploy).
- Files: `index.html`, `css/style.css`, `js/main.js`, `js/translations.js`; suggested `assets/` folder not yet created.
- i18n: `data-i18n` attributes keyed into a single `translations.js` object; EN/ҚАЗ/РУС switcher in navbar; selection persisted in browser storage.
- **Multilingual review completed** (user-requested full EN/KK/RU audit):
  - All 65 translation keys verified present in all three languages; every visible text node (nav, sections, buttons, privacy note, footer, tab title, `<html lang>`) switches with language.
  - Fixed: project-card accessibility labels now i18n-aware (attribute translation added to the system); per-language page titles moved from `main.js` into `translations.js`; two Kazakh phrasing polish fixes.
  - Cyrillic/Kazakh rendering verified at code level (UTF-8 declaration, correct Kazakh letters ә ғ қ ң ө ұ ү һ і); visual check still pending.
- **Still-pending surgical fixes from earlier review (user has not yet approved):**
  1. Placeholder links use `href="#"` (page-jump on click) — should become inert placeholders.
  2. Absolute asset paths (`/css/...`, `/vite.svg`) break on subfolder deploys; Vite favicon 404s; switch to relative paths and own favicon.
  3. `<meta name="description">` not translated; Open Graph tags point at `bolt.new` defaults — remove or replace.
  4. Minor: footer year hardcoded 2026; `assets/` folder missing.
  - Note: mobile-menu focus trap and untranslated aria-labels from the original list have been addressed or partially covered (aria-labels fixed in multilingual pass; focus handling partly by responsive pass) — verify before re-fixing.

## Open questions & assumptions

- Real personal content not yet provided (name, intro, projects, skills, contacts) — all placeholders; do not fabricate.
- Number of project cards (currently 3) may change with real content.
- Whether placeholder strings should be translated in KK/RU once real content arrives.
- Visual rendering not yet confirmed by user — verify Cyrillic display (EN/ҚАЗ/РУС click-through) and responsive fixes at tablet/mobile widths (~768px, ~375px).
- Pending user decision: approval to apply the remaining review fixes (placeholder links, paths, meta/OG, footer year, assets folder).