# Portfolio of Ngô Gia Bảo

Personal site of a full-stack developer: skills and projects on the main page, photography
on a second page. Written for readers who do not code.
Plain HTML, CSS and JavaScript (ES modules), no build step. Vietnamese by default, English with the EN button.

Live site: https://ngogiabao2203.github.io/

## Run locally

ES modules do not load from `file://`, so use any static server:

```bash
python3 -m http.server 5180
# open http://localhost:5180
```

VS Code's Live Server works too.

## Structure

```
index.html              Main page (IT)
photography.html        Photography page
assets/
├── css/
│   ├── base/           Fonts, design tokens, element defaults
│   ├── layout/         Container, header, footer
│   ├── components/     One file per component
│   └── pages/          Rules used by one page only
├── js/
│   ├── data/           Content only: projects, skills, media, i18n
│   ├── services/       Logic without layout: i18n, DOM helper
│   ├── components/     Read data and services, build the interface
│   └── pages/          Entry point of each page, mounts its components
├── fonts/              Self-hosted Be Vietnam Pro and its licence
└── img/                WebP images in several sizes
```

Imports go one way: `pages` → `components` → `services` → `data`.

## Change the content

| What | Where |
| :--- | :--- |
| Main project and other projects | `assets/js/data/projects.js` |
| Skills | `assets/js/data/skills.js` |
| Photos and events | `assets/js/data/media.js` |
| Event pictures | `assets/img/events/` (keep the file names) |
| Headings and buttons | `assets/js/data/i18n/en.js` and `vi.js` (same keys in both) |
| Colours, type, spacing | `assets/css/base/tokens.css` (`--brand` and `--accent` recolour the whole site) |

## Branches

| Branch | Purpose |
| :--- | :--- |
| `develop` | Daily work |
| `main` | Published by GitHub Pages |

Commit messages follow Conventional Commits.
