# Developer Portfolio — Datheon Internship (Task 1)

My personal portfolio: who I am, the platforms I work on, my experience, and how to reach me. Built with React + Vite as Task 1 of the Datheon Full Stack Web Development internship.

🔗 **Live demo:** https://mbogo-datheon-portfolio-two.vercel.app/

## Screenshots

| Desktop (dark) | Desktop (light) |
|---|---|
| ![Desktop dark mode](docs/screenshots/desktop-dark.png) | ![Desktop light mode](docs/screenshots/desktop-light.png) |

| Mobile (dark) | Mobile (light) |
|---|---|
| <img src="docs/screenshots/mobile-dark.png" alt="Mobile dark mode" width="260"> | <img src="docs/screenshots/mobile-light.png" alt="Mobile light mode" width="260"> |

**Projects section with the category filter:**

![Projects section](docs/screenshots/projects-dark.png)

## Features

- **Navbar** with links to every section and a hamburger menu on phones
- **Hero** with my photo, title, short bio and a Download CV button
- **About + skills grid** grouped by Frontend, Backend, Databases, Networking & Security and Tools
- **Projects grid** loaded from a data file, with screenshots, tech tags and live links
- **Project filter** by category (All / Website / E-learning / Web App) with a count on each button — my extra feature
- **Experience timeline** for work, education and certificates
- **Contact section** with email, phone, WhatsApp and social links
- **Smooth scrolling** and the active navbar link highlighted while you scroll
- **Dark / light mode** toggle, saved in localStorage and matching the device setting on first visit
- **Mobile-first layout** with Flexbox and Grid, checked at 360px, 768px and 1280px

## Tech stack

React 19, Vite, plain CSS (CSS variables, Flexbox, Grid), Oxlint

No UI libraries or icon packages — the icons are small inline SVGs.

## Getting started

```bash
git clone https://github.com/SHEVISANTOS/datheon-portfolio.git
cd datheon-portfolio
npm install
npm run dev
```

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # check the code with Oxlint
```

## Project structure

```
src/
├── components/   one component per file, each with its own CSS file
├── data/         my content: projects.js, skills.js, experience.js, contacts.js
├── assets/       profile photo and project screenshots
├── App.jsx       puts the sections together in order
└── index.css     colour variables (dark + light), font and base styles
public/           CV PDF and favicon
docs/screenshots/ images used in this README
```

## How it works

All my content lives in `src/data/`, separate from the components. To add a project, skill or job I only edit a data file and the page updates itself — the components just `map()` over the lists.

The theme works with CSS variables. Every colour on the site is a variable like `--bg` or `--accent`. The toggle sets `data-theme="light"` on the `<html>` element, and a second set of variable values in `index.css` takes over. The choice is saved in localStorage, and a small script in `index.html` applies it before React loads so the page doesn't flash dark first.

The project filter keeps only the selected category in state (`useState`). The visible list is worked out from that on every render with `.filter()`, so it can never get out of sync with the selected button. The category buttons are built from the data too, so a new category gets its own button automatically.

The active navbar link uses `IntersectionObserver`: the navbar watches a thin line across the middle of the screen and highlights whichever section is crossing it.

## Challenges and what I learned

**The sticky navbar was covering section headings.** After clicking a navbar link, the page jumped so the section started at the very top of the screen — right underneath the sticky navbar, which hid the heading. I fixed it with `scroll-margin-top: var(--navbar-height)` on each section, which tells the browser to stop scrolling a little early.

**The linter flagged `new Date()` inside the Footer component.** I was getting the year for the copyright line inside the component, and Oxlint warned that calling an impure function during render can give unstable results, because the component can re-render at any time. Moving the line outside the component means it runs once when the page loads. I learned that a component should give the same output every time it renders with the same props and state.

**My accent green was hard to read in light mode.** `#22c55e` looks great on navy but is too light on a white background, so light mode uses a darker green, `#16a34a`. Because everything uses CSS variables, that was a one-line change.

## Author

**Mbogo Kategile Zabron**

- GitHub: [SHEVISANTOS](https://github.com/SHEVISANTOS)
- LinkedIn: [shevi-santos](https://www.linkedin.com/in/shevi-santos-785895293/)
- Email: shevijeremiah@gmail.com
