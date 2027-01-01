# Gal Zisin — Developer Portfolio

Personal portfolio website built with **Vite**, **React 19**, and **strict TypeScript**, upgraded from legacy Create React App (React 17) with a focus on performance, accessibility, clean structure, and maintainability.

## Tech Stack

- **Framework:** React 19 + TypeScript 5
- **Build Tool:** Vite 6
- **Icons:** `react-icons` (no external Font Awesome / jQuery CDNs)
- **Assets:** Optimized WebP imagery + custom SVG favicon
- **Styling:** Responsive CSS with design tokens, high-contrast colors, `:focus-visible`, and `prefers-reduced-motion`

## Getting Started

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run build` | Type-check and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
public/
  images/             # Optimized WebP project/hero/avatar images & OG preview
  static/             # Downloadable CV PDF (CV_Gal_Zisin_EN.pdf)
  favicon.svg         # Branded GZ SVG favicon
  icon-192.png        # App icon (192x192)
  icon-512.png        # App icon (512x512)
  manifest.json       # Web app manifest
src/
  components/         # Navbar, Hero, About, Skills, Portfolio, Contact, Footer, ScrollToTop
  data/               # profile.ts, projects.ts, skills.ts (structured content)
  hooks/              # useScrollThreshold.ts, useTypedText.ts
  App.tsx
  index.css
  main.tsx
```

## Updating Content

- **Profile, bio, CV & social links:** Edit `src/data/profile.ts`
- **Skills:** Edit `src/data/skills.ts`
- **Projects & live demo URLs:** Edit `src/data/projects.ts`  
  Adding a `liveUrl` property to any project automatically enables its **Live** button in both the project card and details modal. (Legacy `herokuapp.com` demo links were removed until migrated to Vercel, Netlify, or Render.)

## Deployment

Deploy directly to **Vercel**, **Netlify**, or **GitHub Pages**:
- **Build command:** `npm run build`
- **Output directory:** `dist`
