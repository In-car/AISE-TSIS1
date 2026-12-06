# AGENTS.md — Instructions for AI-assisted changes

## Project scope
Static, single-page personal portfolio (HTML/CSS/vanilla JS). Sections: Home, About, Education, Coursework, Skills, Exploring, Future Goals, Contact. No backend, database, login, payments or tracking.

## Hard requirements
1. Three complete languages: English (default), Kazakh, Russian. Every user-visible string must exist in all three dictionaries in `js/translations.js`.
2. Never invent personal facts, achievements, projects or contacts. Use only information supplied by the student.
3. Never publish a home address, phone number, grades, personal documents, passwords, tokens or API keys.
4. Must work on desktop and mobile without horizontal scrolling; keep the mobile navigation working.
5. Keep the dark theme with green accent; keep text contrast readable.
6. Respect `prefers-reduced-motion`; keep semantic HTML, alt text, keyboard navigation, visible focus.

## Coding conventions
- Content in `index.html` via `data-i18n` keys; translations only in `js/translations.js`; behaviour only in `js/main.js`; styling only in `css/`.
- No new dependencies or frameworks unless the student approves.
- Use clear names, small functions, comments only where they explain intent.

## Before finishing a change
Check navigation links, all three languages, mobile layout, console errors, and that the site still serves as plain static files (InfinityFree).
