# CodeOrbit_PersonalPortfolio

A modern, responsive **Personal Portfolio Website** built with **semantic HTML5**, **modern CSS3** (CSS Grid, Flexbox, CSS Variables), and **vanilla JavaScript**—with zero external CSS or JS frameworks. Created as **Task 1** for the **CodeOrbit Tech 1-Month Full Stack Development Internship**.

## Features

- **Dark / Light Mode Toggle:** Sleek dark navy (`#0f172a`) and cyan (`#38bdf8`) default palette with a persistent Light/Dark mode switch saved in `localStorage`.
- **Responsive Navigation:** Sticky header with smooth anchor scrolling, active section highlighting, and a mobile hamburger drawer menu.
- **Scroll-Reveal Animations:** Subtle entrance animations powered by the `IntersectionObserver` API (with `prefers-reduced-motion` accessibility support).
- **Complete Portfolio Sections:**
  1. **Navbar** — Brand logo, section links, theme toggle, and mobile hamburger button.
  2. **Hero Section** — Headline, Full Stack Web Developer tagline, CTA buttons (`View Projects`, `Contact Me`), and custom inline SVG developer illustration.
  3. **About Me** — Two-column layout featuring bio, CodeOrbit Tech internship highlight, and core engineering traits.
  4. **Skills** — Categorized skill cards (Frontend, Backend, Tools & Workflow) with hover animations.
  5. **Projects** — Responsive 3-card project showcase linking to the To-Do App (`CodeOrbit_TodoApp`), SQLite REST API (`CodeOrbit_SimpleRestAPI`), and Portfolio.
  6. **Contact** — Social links (GitHub, LinkedIn, Email) and a validated frontend contact form with custom toast notifications.

## Project Structure

```text
CodeOrbit_PersonalPortfolio/
├── index.html   # Semantic HTML5 markup for all sections
├── style.css    # Responsive CSS3 Grid/Flexbox styles & light/dark theme tokens
├── script.js    # Theme toggle, mobile menu, IntersectionObserver, form validation & toast
└── README.md    # Project documentation
```

## How to Run

No build tools or dependencies are required:

1. Open the folder `CodeOrbit_PersonalPortfolio`.
2. Double-click `index.html` to open it directly in any modern browser, **or** serve it locally:
   ```bash
   npx serve .
   ```
   *(or use the VS Code Live Server extension)*

## Customization Tip

Before publishing to GitHub Pages, update the placeholder name (`Alex Rivera`), email (`alex.rivera@example.com`), and GitHub/LinkedIn URLs in `index.html` with your personal details.
