# Run & Deploy

## Run locally
```
npm install
npm run dev        # http://localhost:4321
```

## Build
```
npm run build      # outputs to dist/
npm run preview    # serve dist/ locally
```

## Deploy to GitHub Pages
1. Push this branch to GitHub.
2. Repo **Settings → Pages → Source: GitHub Actions** (one-time).
3. The workflow `.github/workflows/deploy.yml` builds and publishes on every push to the `2026` branch.
4. Site goes live at https://alexanderfache6.github.io

## Edit content
- Name, title, bio, social links, button text, stats: src/data.ts
- Sections: `src/components/`
- Photo: replace src/assets/profile.svg (update the import in src/components/About.astro if you change the file type)
- Resume PDF: add it to public/ and link it from CONNECT_BUTTON_LINK in src/data.ts
