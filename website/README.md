# Manish Kumar — Personal Website

Personal portfolio and web home of Manish Kumar.

**Live website:** https://explorermkr.github.io/

## What's here

This is a lightweight static website built with HTML, CSS, and vanilla JavaScript.

- `index.html` — homepage
- `history.html` — personal history
- `lists.html` — curated lists
- `writing.html` — writing
- `35mm.html` — photography
- `ownership.html` — ownership
- `style.css` and `motion.js` — shared styling and interactions
- `Manish-Kumar-Resume.pdf` — resume
- `mk-images/` and root-level image files — visual assets
- `.nojekyll` — GitHub Pages configuration

## Local preview

From the repository root, run:

```bash
python3 -m http.server 8000
```

Then open http://127.0.0.1:8000/ in a browser. Stop the server with Ctrl+C.

## Deployment

The site is published with GitHub Pages from the `main` branch. Commit and push website changes to `main`; GitHub Pages will publish the updated static files.

## Repository hygiene

The `.gitignore` excludes operating-system metadata, editor swap files, local environment files, and Python cache/virtual-environment artifacts. Keep credentials, private keys, and local-only configuration out of the repository.
