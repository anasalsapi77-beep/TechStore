# TechStore

A responsive, multi-page technology storefront demo built with HTML, CSS and vanilla JavaScript.

**Live demo:** [Open TechStore](https://anasalsapi77-beep.github.io/TechStore/)

## Design and motion

- **Obsidian / Electric Cyan / Ember** design system shared across every page
- Layered hero with pointer-tracked 3D card tilt, magnetic buttons, scroll-linked orbit depth and a cursor aura
- Scroll-progress ticker and staggered reveal animations
- Original local 3D-style SVG product renders and hero artwork — no hotlinked stock photos
- Motion is opt-in through `assets/js/motion.js` and is fully disabled with `prefers-reduced-motion`
- Keyboard-friendly navigation, visible focus styles, descriptive image `alt` text and lazy-loaded product art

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
