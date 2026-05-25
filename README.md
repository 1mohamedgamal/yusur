# يُسر للسياحة — YUSR Travel

Premium bilingual (Arabic/English) landing page.
Angular 21 + Tailwind CSS v4 + plain CSS (global stylesheet).

## Run

```bash
cd yusr-travel
npm install    # first time only
npm start      # → http://localhost:4200
```

## Production build

```bash
npm run build  # → dist/yusr-travel/
```

## Files created

| Path | Purpose |
|---|---|
| `src/styles.css` | **ALL** visual styles — one global file, no per-component CSS |
| `src/app/core/services/translation.service.ts` | Signal-based AR/EN service + dir/lang sync |
| `src/app/app.ts / app.html` | Root — `[dir]` binding, one `<app-navbar/>` + 6 sections |
| `src/app/components/navbar/` | Fixed navy bar, space-between flex, gold CTA, hamburger |
| `src/app/components/hero/` | 88vh + bg image + `.hero-overlay` (navy 65%) + text z-index:2 |
| `src/app/components/destinations/` | 3 cards, 3-col responsive grid, hover lift |
| `src/app/components/features/` | 4-cell dark grid, gold circle icons |
| `src/app/components/quote/` | Navy band, serif blockquote, gold line |
| `src/app/components/contact/` | 2-col form, success state |
| `src/app/components/footer/` | Navy footer, social icons, copyright |
| `postcss.config.mjs` | Tailwind v4 PostCSS plugin |

## Navbar: appears exactly ONCE

`<app-navbar />` is only in `src/app/app.html`.
No other component template references it.

## Why the CSS strategy works

All styles live in `src/styles.css` (global, never scoped).
Angular's emulated encapsulation only prevents component CSS from
leaking OUT — global styles always apply everywhere.
This means zero dependency on Tailwind's class-scanning.
