# akshattt.com — static replica

A pixel-faithful static mirror of [akshattt.com](https://akshattt.com) (Akshat Singh — Product Designer portfolio), originally built with Framer.

## What's inside

- All 20 pages as static HTML (`index.html` + one directory per route)
- The complete Framer runtime, fonts, images and page code under `framer/` (self-hosted, no external CDN dependency for site assets)
- Original Framer 404 page as `404.html`

## Pages

`/` `/about` `/work` `/projects` `/contact` `/playgrounddd` `/ui` `/visual-design` `/visual-media` `/photography` `/videography` `/artwork` `/3d-render` `/built-with-ai` `/parkinn` `/ibee` `/ibe` `/cpsignage` `/medikare`

## Deploy

Static site — deploy the repo root to any static host (Vercel, Netlify, GitHub Pages). No build step.

Note: this is an unofficial replica for portfolio/demo purposes. All content, imagery and code belong to the original author.

## Contact form

The Contact page uses Web3Forms with the inbox owner's supplied public form Access Key. Name, sender email, and message are sent to the inbox associated with that key, configured for `srishtiaggarwal170@gmail.com`. The sender email is also supplied as Reply-To.

The browser shows confirmation only after Web3Forms accepts the submission. Failed requests preserve the entered message and provide the direct email address. Client validation and a honeypot field are included.

Form markup is mirrored in `contact/index.html` and the contact page module under `framer/sites/`. Shared form styles and submission behavior are in `framer/assets/contact-form.css` and `framer/assets/contact-form.js`. The public form key is intended for client-side use; it does not grant inbox access.
