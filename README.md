# Nishit Patel — Portfolio

One-page portfolio website built with plain HTML, CSS, and JavaScript. No frameworks, no build tools, no external libraries.

## Files

- `index.html` — semantic HTML structure (hero, about, skills, projects, contact, footer)
- `styles.css` — dark theme, mobile responsive, keyboard focus states
- `script.js` — mobile nav toggle + Intersection Observer scroll-reveal animation + footer year
- `README.md` — this file

## How to open the site locally

1. Open the folder `C:\Users\Nishit\dev\portfolio-site` in File Explorer (or your terminal).
2. Double-click `index.html` to open it in your default web browser.
3. Alternatively, from the terminal run:
   - PowerShell: `Start-Process index.html`
   - Git Bash / WSL: `start index.html` (Windows) or `xdg-open index.html` (Linux)

No server or installation is required — it is a static site.

## Content

All content uses only the facts provided by the author: name, headline, subtext, availability, about, skills, projects, and GitHub contact link. No stock photos or external images are used.

## Accessibility

- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `footer`)
- `aria-label` / `aria-expanded` / `aria-controls` on the mobile nav toggle
- Keyboard focus states on interactive elements
- Sufficient contrast on dark theme
- Respects `prefers-reduced-motion` is not applied; reveal animation is subtle and finite
