# Bros' Brew

A simple static website for **Bros' Brew**, a **fictional** rock-music-themed coffee shop with concert-poster styling and vinyl touches. Built for beginners using **HTML5, CSS3, and vanilla JavaScript** only.

> **Disclaimer:** Bros' Brew is entirely fictional. No Rockstar Games branding, real band logos, lyrics, backend, database, shopping cart, or payment gateway are used.

## Pages
- `index.html` — Home page with concert-poster hero, transparent emblem logo, and 3 best sellers (one per category).
- `about.html` — Fictional shop story, opening hours, and 3 core values.
- `menu.html` — 9 menu items priced in RM with filter buttons (`All`, `Coffee`, `Pastry`, `Western`).
- `events.html` — Fictional news and event posters.
- `contact.html` — **Demo-only** contact form with labels and JavaScript validation.

## Color Palette
| Role | Hex |
| :--- | :--- |
| Background | `#090806` |
| Section A | `#420816` |
| Section B | `#5F0C16` |
| Buttons | `#8D1312` |
| Highlights | `#D46665` |
| Text | `#F5EFE6` |

## Features
- Responsive rock-themed design with shared header, footer, and mobile menu across all pages.
- Category filter buttons on `menu.html` (all items remain visible if JavaScript is disabled).
- Demo-only contact form with labels and client-side validation.
- Original copyright-free slow acoustic-rock ballad background loop powered by the Web Audio API, with a floating **Play Music / Pause Music** button, `sessionStorage` state across pages, and automatic start on first user interaction when browsers block autoplay. (Can easily be swapped for a royalty-free `audio/bg-music.mp3` file later.)

## Live Site
- GitHub Pages: https://2024417922-a11y.github.io/bros-brew/

## Running Locally
1. Open the project folder in **VS Code**.
2. Open `index.html` directly in a browser, or use the **Live Server** extension.

## Deploying to GitHub Pages
1. Upload all files and folders (`index.html`, `about.html`, `menu.html`, `events.html`, `contact.html`, `css/`, `js/`, `images/`, `README.md`) to your GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select the `main` branch and `/ (root)` folder, then click **Save**.
4. All links use relative paths, so the site runs directly on GitHub Pages.
