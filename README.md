# TechStore

A responsive, multi-page technology storefront demo built with HTML, CSS and vanilla JavaScript.

**Live demo:** [Open TechStore](https://anasalsapi77-beep.github.io/TechStore/)

## Design and motion

- **Quiet Instruments** editorial art direction: warm paper (`#F4F0E8`), ink (`#171A1C`), cobalt (`#2547D0`), vermilion (`#C33A25`) and pine (`#1D6B55`) accents
- Instrument Serif display typography paired with Archivo for UI and body copy
- Product and hero artwork presented as dark instrument plates inside a light gallery layout, with organized, ruled sections across every page
- Original local SVG product and hero renders — no hotlinked stock images
- Restrained motion in `assets/js/motion.js`: scroll reveals, subtle fine-pointer tilt and magnetic buttons, all disabled under `prefers-reduced-motion`
- Responsive layouts, keyboard-friendly navigation, visible focus styles, descriptive image `alt` text and lazy-loaded imagery

## Features

- Home page, product catalogue and product detail pages
- Product search, category filtering and sorting
- Shopping cart and wishlist with persistent browser storage
- Demo checkout and contact/newsletter forms
- Responsive navigation and mobile layouts
- Safer storage parsing for older or malformed local demo data

## Run locally

Open `index.html` in a browser, or start a local static server from the repository root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

A GitHub Actions workflow is included at `.github/workflows/pages.yml`. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow then publishes the repository root when changes are pushed to `main`.

## Important demo limitations

TechStore is a front-end demonstration. It has no backend, authentication, live stock, order fulfilment, email delivery or payment gateway. Checkout creates a local demo order in the current browser and does not charge anyone. Prices are illustrative USD values.
