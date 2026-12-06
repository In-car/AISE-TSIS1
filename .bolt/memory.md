# Project memory

## Product intent & audience

- Static personal portfolio website for Inkar Farkhatkyzy, third-year Software Engineering student at KBTU; deliverable for a university SE assignment.
- Must demonstrate good software design, maintainability, usability, accessibility, privacy awareness, and multilingual support (EN default, KK, RU).
- Deployed as a static site on InfinityFree — no backend, database, auth, or API keys; likely subfolder deployment, so relative paths are required.
- Audience: the student (owner) plus evaluators reviewing design quality; recruiter-style presentation is a soft goal.

## Brand personality & voice

- Professional, minimal, slightly futuristic developer-portfolio tone.
- Content grounded in real, user-supplied info; do not fabricate skills, awards, or experience.

## Visual design & UX direction

- Dark charcoal background `#171918`, off-white text, muted lime-green accent; clean typography, generous spacing; custom favicon matching the dark-and-green look.
- Modern cards, borders, hover effects; subtle entrance animations, smooth scrolling; single-page, 8 sections (Home, About, Education, Selected Coursework & Technical Practice, Skills, Currently Exploring, Goals, Contact); nav buttons lead to About/Projects (now Coursework).
- Fully responsive with mobile hamburger nav; keyboard access (skip link, focus-visible, Escape closes menu); animations respect `prefers-reduced-motion`; scroll-spy active nav highlighting.
- Hamburger takeover at ≤1024px; dropdown is part of the header with solid background when open; language pills/spacing tighten below 480px; menu auto-closes on resize to desktop width.
- Robustness pattern: content must remain visible without JS (no CSS-only opacity:0 hiding that depends on JS-added classes).
- Mobile menu is an in-flow dropdown, not a dialog — intentionally no focus trap.

## Decisions, constraints & rationale

- Stack: semantic HTML5 + CSS3 + vanilla JS only; no runtime frameworks/dependencies (assignment requirement; eases static deploy). Vite remains as build tool.
- Files: `index.html`, `css/style.css`, `js/main.js`, `js/translations.js`.
- i18n: `data-i18n` attributes (including attribute translations for aria-labels) keyed into a single `translations.js`; EN/ҚАЗ/РУС switcher persisted in browser storage (guarded); per-language page titles and `<html lang>` switching. `<meta name="description">` untranslated (deferred).
- **Personalization completed (no rebuild/redesign; only `index.html` + `js/translations.js` modified):**
  - Real content in: name (Farkhatkyzy Inkar), About, Education (KBTU + 11 classes of school), Interests (guitar, art, 3D/Blender), Goals, contact (GitHub `https://github.com/In-car` new tab, email `inkarfarkhatkyzy@gmail.com` mailto).
  - Projects section renamed "Selected Coursework & Technical Practice" — 7 university subjects as title-only cards, no invented descriptions; Achievements renamed "Currently Exploring".
  - Skills in 4 cards (Python/C++; HTML/CSS/JS; Django; SQL) — no proficiency levels/percentages.
  - No portrait, no fake projects, no fabricated extracurriculars/awards.
  - Coursework titles translated into KK/RU; user's exact About/Education/Interests/Goals/Exploring texts used verbatim in all three languages.
- Full QA pass (T01–T12) and behavior-preserving refactor previously completed: single `setMenuOpen(open)` for mobile menu, media-query `change` listener for desktop auto-close, named breakpoint constant (duplicated with CSS — acceptable), reduced-motion rule deduped. Production build passes post-personalization.
- **Content visibility fix completed:** cards, section headings, and hero actions no longer start hidden. Entrance animation uses a visible slide-in fallback; JavaScript adds `.will-animate` only after the observer is ready, and unsupported observers reveal content immediately. Removed the inline `html.js` dependency that could leave the entire page invisible after a script/observer failure. Build passes after fix.
- Security/accessibility audit clean: no `innerHTML`/`eval`, dynamic text via `textContent`, no external calls; `aria-pressed`, `aria-current`, skip link, focus-visible, reduced-motion correct.

## Open questions & assumptions

- Visual/browser confirmation still pending from user: Cyrillic rendering, language switcher on mobile, responsive layouts at ~768px and ~375px, navigation/interactions, console errors — all verified only at code level.
- No personal portrait provided; if added later, an `assets/` folder should be created for real images.
- Placeholder strings in KK/RU no longer an issue — all content is real and translated; but if new sections/content arrive, ensure translations follow the single `translations.js` pattern.