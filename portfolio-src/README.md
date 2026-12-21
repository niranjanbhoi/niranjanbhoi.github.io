# Niranjan Bhoi – Portfolio (Classic)

A React + Vite portfolio site with light and dark themes.

## Run it

```bash
npm install
npm run dev      # development at http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the production build
```

## Edit your content

Open `src/Portfolio.jsx`. Your details are in the arrays at the top:
`PROFILE`, `EXPERIENCE`, `PROJECTS`, `SKILLS`, `ACHIEVEMENTS` and `INTERESTS`.
The footer domain is set in `PROFILE.domain` – change it to your real domain.

To highlight more words in the bullet points, add them to the `TERMS` list.

## Put it online (GitHub Pages)

1. Push this folder to a GitHub repository.
2. Run `npm run build`.
3. Publish the contents of `dist/` (for example with the `gh-pages` package, or a GitHub Actions Pages workflow).

Vercel and Netlify also work: import the repository and use the defaults (build command `npm run build`, output folder `dist`).

## No setup option

`standalone.html` is the same site as one file. Open it in a browser or upload it to any static host.
