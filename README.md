# CKB Kattans website

React + Vite site for CKB Kattans (Ceekeybee's Kattans), outlets in Kondotty (Malappuram) and Feroke (Kozhikode), and their own C&K Cafe.
Hash routes: `#home`, `#about`, `#outlets`, `#cafe`, `#contact`.

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

## Deploy to GitHub Pages

Push to `main`. `.github/workflows/deploy.yml` builds and publishes `dist/`.
In the repository go to Settings → Pages → Source and pick **GitHub Actions** once.
`vite.config.js` uses `base: './'`, so it works at any Pages URL.

## Where to change things

All text and photos live in `src/data/`:

| File | What it holds |
| --- | --- |
| `media.js` | Logos, the landing video and photos (stills taken from the video), with true sizes. Files live in `public/media/`. |
| `site.js` | Navigation, landing text, About story, outlets, C&K Cafe page (poster, menu, address, phone), contact details (Instagram is empty: fill it in and its card appears). |

Brand colours and fonts are the CSS variables at the top of `src/index.css`.

## Contact form

The form validates on blur and shows a thank-you screen, but has no backend yet.
Hook the `submit` function in `src/pages/Contact.jsx` up to a form service (Formspree, Web3Forms, Netlify Forms) to receive messages.
