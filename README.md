# Oriel Imaging

A single-page website for **Oriel Imaging** — Private &amp; International Radiology
Reporting Services, led by Consultant Radiologist Dr Aidan Quinn.

Built as a static site (HTML / CSS / vanilla JS) so it deploys for free on
**GitHub Pages** with zero build step.

## Preview

| Section | Content |
|---------|---------|
| Hero | Tagline + animated scan visual |
| About | Profile of Dr Aidan Quinn |
| Services | CT/MRI/X-ray, overflow reporting, specialty, GDPR |
| Contact | Email + enquiry form (mailto) |

## Project structure

```
oriel-imaging/
├── index.html        # markup
├── styles.css        # all styling + animations
├── script.js         # scroll reveals, year, form handling
├── .github/workflows/
│   └── deploy.yml     # auto-deploy to GitHub Pages
├── .nojekyll          # tells Pages to serve files as-is
├── LICENSE
└── README.md
```

## Run locally

No tooling required — just open the file:

```bash
# option 1: open directly
open index.html

# option 2: tiny local server (better for testing)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. **Create a repo** on GitHub (e.g. `oriel-imaging`) and push this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Oriel Imaging site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/oriel-imaging.git
   git push -u origin main
   ```

2. In the repo, go to **Settings → Pages → Build and deployment**
   and set **Source = GitHub Actions**. The included `deploy.yml`
   workflow publishes the site on every push to `main`.

3. Your site goes live at:
   `https://<your-username>.github.io/oriel-imaging/`

> Alternatively, under **Settings → Pages** you can simply choose
> *Deploy from a branch → main → / (root)* and skip the Action.

## Customise

- **Text / names**: edit `index.html`.
- **Colours / fonts**: change the CSS variables at the top of `styles.css`
  (`--teal`, `--bg`, `--ink`, etc.).
- **Email address**: replace `info@orielimaging.ie` in `index.html` and `script.js`.
- **Doctor's photo**: drop a real image into the `.portrait-frame` in `index.html`,
  replacing the `.portrait-placeholder` SVG with `<img src="dr-quinn.jpg" alt="Dr Aidan Quinn" />`.

## Note

The contact form has no backend (GitHub Pages serves static files only). It opens
the visitor's email client via `mailto:`. For a stored/sent form, connect a service
like [Formspree](https://formspree.io) or [Netlify Forms](https://docs.netlify.com/forms/setup/).

## License

MIT — see [LICENSE](LICENSE).
