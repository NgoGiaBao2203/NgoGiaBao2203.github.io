# Portfolio of Ngô Gia Bảo

Personal site: software development on the main page, photography on a second page.
Plain HTML, CSS and JavaScript (ES modules), no build step. English and Vietnamese.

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
│   ├── data/           Content only: projects, skills, experience, media, i18n
│   ├── services/       Logic without layout: i18n, invoice rules, DOM helper
│   ├── components/     Read data and services, build the interface
│   └── pages/          Entry point of each page, mounts its components
├── fonts/              Self-hosted fonts with their licences
└── img/                WebP images in several sizes
```

Imports go one way: `pages` → `components` → `services` → `data`.

## Change the content

| What | Where |
| :--- | :--- |
| Projects | `assets/js/data/projects.js` |
| Work experience | `assets/js/data/experience.js` |
| Skills | `assets/js/data/skills.js` |
| Photos and events | `assets/js/data/media.js` |
| Headings and buttons | `assets/js/data/i18n/en.js` and `vi.js` (same keys in both) |
| Colours, type, spacing | `assets/css/base/tokens.css` |

## The invoice demo

`assets/js/services/invoice.service.js` repeats the rules of `InvoiceValidator`,
`InvoiceStatusChanger` and `PrintInvoiceServiceImpl` in
[coffee-shop-be](https://github.com/NgoGiaBao2203/coffee-shop-be/tree/develop).
It uses sample data and sends no request.

## Branches

| Branch | Purpose |
| :--- | :--- |
| `develop` | Daily work |
| `main` | Published by GitHub Pages |

Commit messages follow Conventional Commits.
