# Project Notes — Personal Portfolio

## Purpose
A responsive, single-page portfolio for presenting a developer profile, skills, projects, and contact options.

## Current implementation
- Built with semantic HTML, CSS, and vanilla JavaScript; no build step or framework is required.
- Includes About, Skills, Projects, and Contact sections, plus responsive navigation and a mobile menu.
- Supports a dark/light theme saved in `localStorage`.
- Uses `IntersectionObserver` for scroll reveals and active-section highlighting, with reduced-motion support.
- Validates the contact form and displays a toast. The form is frontend-only and does not send messages to an inbox or backend.

## Run locally
Open `index.html` in a browser, or serve this folder with a static web server such as `npx serve .`.

## Before publishing
- Replace the sample name, email address, biography, and social profile URLs in `index.html` with accurate personal details.
- Check that project links point to the intended repositories or live demos.
- Connect the contact form to a real submission service if messages should be delivered.
- Test the mobile menu, theme persistence, form validation, keyboard navigation, and reduced-motion behavior at narrow and wide viewport sizes.

## Possible follow-up work
- Add a clear form submission and error state once a backend or form service is configured.
- Review accessibility labels, focus states, page metadata, and link destinations.
- Run a production accessibility and responsive-layout review before deployment.
