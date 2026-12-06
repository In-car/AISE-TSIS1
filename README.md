# AISE-TSIS1 — Personal Portfolio Website

Personal portfolio of **Farkhatkyzy Inkar**, 3rd-year Software Engineering student at Kazakh-British Technical University (KBTU). Created for TSIS #01 (Vibe-Coded Personal Website) using Bolt.new.

Live site: https://inkar-portfollio.freedev.app
Repository: https://github.com/In-car/AISE-TSIS1

## Purpose
Present education, coursework, technical skills, interests and future goals to instructors, students and potential employers, in English, Kazakh and Russian.

## Technologies
HTML5, CSS3, vanilla JavaScript (ES modules). No database, no backend, no user accounts, no external API keys.

## Project structure
```
AISE-TSIS1/
├── index.html          page structure and content elements (data-i18n attributes)
├── css/                visual styling, layout, responsive rules
├── js/
│   ├── main.js         navigation, language switching, interactions
│   └── translations.js EN / KK / RU translation dictionaries
├── favicon.svg         site icon
├── .bolt/              Bolt project files
├── package.json        Bolt project metadata (no build step is needed to serve the site)
└── AGENTS.md           instructions for AI-assisted changes
```

## Run locally
Serve the folder with any static server (ES modules do not work from `file://`), e.g.
`python3 -m http.server 8000` and open http://localhost:8000.

## Edit content and translations
- Every visible text element in `index.html` carries `data-i18n="key"` (accessibility labels use `data-i18n-aria`).
- Add or change text in `js/translations.js`, in **all three** dictionaries (`en`, `kk`, `ru`) using the same key.
- The language choice is stored in `localStorage` under `portfolio-lang`; default is `en`.

## Deploy (InfinityFree / any static host)
Upload `index.html`, `css/`, `js/` and `favicon.svg` into `htdocs/` (File Manager or FTP) so that `index.html` is in the document root. No build step is required. Enable HTTPS and test navigation, all three languages and the mobile layout.

## Privacy
The site is a personal portfolio. It publishes only a name, university, major, coursework, skills, interests, goals, an email contact and a GitHub link. Home address, phone number, grades, documents and credentials are intentionally omitted. No analytics or tracking are used; the only browser storage is the language preference.

## License / assets
See `ASSETS_LICENSES.md`.
