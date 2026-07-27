# Auto Boss Towing Service — React Site

A recreation of the Auto Boss Towing Service landing page, built with React + Vite (no external UI framework, plain CSS).

## Run locally

```bash
npm install
npm run dev
```

Open the printed localhost URL.

## Build for production

```bash
npm run build
npm run preview
```

## Deploy fresh (new GitHub + Vercel, since old account access is lost)

1. **Create a new GitHub repo**
   - On github.com, click "New repository" (e.g. `auto-boss-towing`).
   - In this project folder:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/<your-username>/auto-boss-towing.git
     git push -u origin main
     ```

2. **Deploy on Vercel**
   - Go to vercel.com → sign in (a *new* account/login if you lost the old one) → "Add New Project".
   - Import the GitHub repo you just pushed.
   - Framework preset: Vite (auto-detected). Build command `npm run build`, output directory `dist` (Vercel usually fills these in automatically).
   - Click Deploy.

3. If you want the same custom domain (`autobosstowing.ca`) pointed at the new deployment, add it under Project → Settings → Domains, then update the domain's DNS records at your registrar to match Vercel's instructions.

## Structure

```
src/
  App.jsx      — all page sections (hero, services, why-us, coverage area, reviews, CTA, footer)
  index.css    — design system (colors, type, layout)
  main.jsx     — React entry point
index.html
```

## Notes

Content (services, service area, phone number) was reconstructed from the publicly visible metadata of the original site, since the rendered page content wasn't directly accessible. Update copy in `src/App.jsx` if anything needs correcting.
