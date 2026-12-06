# Project memory

## Product intent & audience

- Static personal portfolio website for a Software Engineering student at KBTU; deliverable for a university SE assignment.
- Must demonstrate good software design, maintainability, usability, accessibility, privacy awareness, and multilingual support (EN default, KK, RU).
- Deployed as a static site on InfinityFree — no backend, database, auth, or API keys; likely subfolder deployment, so relative paths are required.
- Audience: the student (owner/content filler) plus evaluators reviewing design quality; recruiter-style presentation is a soft goal.

## Brand personality & voice

- Professional, minimal, slightly futuristic developer-portfolio tone.
- Content must be honest: no invented personal info. Placeholders in `[BRACKETED ALL-CAPS]` format.

## Visual design & UX direction

- Dark charcoal background `#171918`, off-white text, muted lime-green accent; clean typography, generous spacing; custom favicon matching the dark-and-green look.
- Modern cards, borders, hover effects; subtle entrance animations, smooth scrolling; single-page, 8 sections (Home, About, Education, Projects, Skills, Achievements, Goals, Contact); nav buttons lead to About/Projects.
- Fully responsive with mobile hamburger nav; keyboard access (skip link, focus-visible, Escape closes menu); animations respect `prefers-reduced-motion`; scroll-spy active nav highlighting.
- Hamburger takeover at ≤1024px; dropdown is part of the header with solid background when open; language pills/spacing tighten below 480px; menu auto-closes on resize to desktop width.
- Robustness pattern: content must remain visible without JS (no CSS-only opacity:0 hiding that depends on JS-added classes).

## Decisions, constraints & rationale

- Stack: semantic HTML5 + CSS3 + vanilla JS only; no frameworks/dependencies (assignment requirement; eases static deploy).
- Files: `index.html`, `css/style.css`, `js/main.js`, `js/translations.js`; Vite logo file deleted.
- i18n: `data-i18n` attributes (including attribute translations for aria-labels) keyed into a single `translations.js`; EN/ҚАЗ/РУС switcher persisted in browser storage (with guards — see below); per-language page titles and `<html lang>` switching; per-language `<meta name="description">` not translated (deferred).
- **Multilingual review completed:** all 65 keys verified in EN/KK/RU; every visible text node switches; Kazakh phrasing polish applied; Cyrillic rendering verified at code level (UTF-8, correct letters ә ғ қ ң ө ұ ү һ і); visual check still pending.
- **Full QA test pass completed (T01–T12, code-level); all found defects fixed:**
  - Placeholder links no longer jump to page top (inert instead of `href="#"`).
  - All asset paths made relative (subfolder-deploy safe); custom favicon added; Vite favicon removed.
  - Bolt.new-default Open Graph/Twitter tags removed.
  - No-JS fallback: content visible when JS is disabled/failed.
  - Storage access guarded — blocked browser storage no longer crashes nav/scroll-spy/animations.
  - Removed redundant `tabindex="0"` on non-interactive project cards.
  - Footer year now auto-updates (was hardcoded 2026).
  - Remaining passes (T01, T03, T09, T11, T12) passed without changes.
  - Verification method: code tracing only, not a live browser click-through.

## Open questions & assumptions

- Real personal content not yet provided (name, intro, projects, skills, contacts) — all placeholders; do not fabricate.
- Number of project cards (currently 3) may change with real content.
- Whether placeholder strings should be translated in KK/RU once real content arrives.
- Visual/browser confirmation still pending from user: Cyrillic rendering (EN/ҚАЗ/РУС click-through), language switcher on mobile, responsive layouts at ~768px and ~375px — all fixes verified only at code level.
- `<meta name="description">` remains untranslated (minor, deferred).
- `assets/` folder not yet created (suggested for real images when content arrives).