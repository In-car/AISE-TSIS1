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
- Mobile menu is an in-flow dropdown, not a dialog — intentionally no focus trap.

## Decisions, constraints & rationale

- Stack: semantic HTML5 + CSS3 + vanilla JS only; no runtime frameworks/dependencies (assignment requirement; eases static deploy). Vite remains as build tool.
- Files: `index.html`, `css/style.css`, `js/main.js`, `js/translations.js`; Vite logo file deleted.
- i18n: `data-i18n` attributes (including attribute translations for aria-labels) keyed into a single `translations.js`; EN/ҚАЗ/РУС switcher persisted in browser storage (with guards); per-language page titles and `<html lang>` switching; per-language `<meta name="description">` not translated (deferred). Keeping translations as one data file — splitting per language rejected as needless indirection.
- **Multilingual review completed:** all 65 keys verified in EN/KK/RU; every visible text node switches; Kazakh phrasing polish applied; Cyrillic rendering verified at code level (UTF-8, correct letters ә ғ қ ң ө ұ ү һ і); visual check still pending.
- **Full QA test pass completed (T01–T12, code-level); all found defects fixed:**
  - Placeholder links inert instead of `href="#"`; all asset paths relative; custom favicon added; Bolt OG/Twitter tags removed; no-JS content fallback; storage access guarded; redundant `tabindex="0"` on non-interactive cards removed; footer year auto-updates.
- **Code review refactor completed (behavior-preserving):**
  - Mobile menu open/close paths consolidated into single `setMenuOpen(open)` function (one source of truth for toggle/link/Escape).
  - Window `resize` listener replaced with media-query `change` listener for auto-closing menu at desktop breakpoint; breakpoint as named JS constant (still duplicated with CSS — acceptable without build step).
  - Duplicate reduced-motion CSS rule block removed.
  - Considered and rejected: scroll-handler throttling (trivial work), menu focus trap (wrong pattern for in-flow dropdown), translation-helper abstractions.
  - Production build passes post-refactor.
- Security/accessibility audit clean: no `innerHTML`/`eval`, all dynamic text via `textContent`, no external calls; `aria-pressed`, `aria-current`, skip link, focus-visible, reduced-motion all correctly implemented.

## Open questions & assumptions

- Real personal content not yet provided (name, intro, projects, skills, contacts) — all placeholders; do not fabricate.
- Number of project cards (currently 3) may change with real content.
- Whether placeholder strings should be translated in KK/RU once real content arrives.
- Visual/browser confirmation still pending from user: Cyrillic rendering, language switcher on mobile, responsive layouts at ~768px and ~375px — all fixes verified only at code level.
- `<meta name="description">` remains untranslated (minor, deferred).
- `assets/` folder not yet created (suggested for real images when content arrives).