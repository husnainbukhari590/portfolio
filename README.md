# Syed Husnain Bukhari — Portfolio

React + TypeScript + Vite + Tailwind CSS v4 + Motion. Static site, no backend needed.

## Edit content
All copy, links, skills, experience, projects and images live in **`src/data/portfolio.ts`**.
- Resume file: replace `public/Syed-Husnain-Bukhari-Resume.pdf` (keep the filename or update `person.resume`).
- Photos: `src/assets/images/` (referenced at the top of `portfolio.ts`).
- Real project links: add `links: { live: '…', github: '…' }` to a project — buttons appear automatically.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build -> dist/
npm run preview  # serve dist/ locally
```

## Deploy to Netlify
Build command `npm run build`, publish directory `dist` (also set in `netlify.toml`).
SPA fallback is in `public/_redirects`. The contact form uses Netlify Forms (only works on the deployed site).
Optional: set `VITE_SITE_URL` (e.g. `https://yourdomain.com`) so canonical / Open Graph URLs are absolute; on Netlify the default site URL is used automatically.
