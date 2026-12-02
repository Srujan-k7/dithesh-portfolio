# Dithesh — 3D Modeling Artist Portfolio

Personal portfolio built with Next.js (App Router, TypeScript), Tailwind CSS v4, Framer Motion and Lucide icons.
It builds to a fully static site (`out/`) that is hosted on Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site written to ./out
```

## Editing content

All text, projects, skills and education live in **`src/data/profile.ts`**. Edit that file; no component changes needed.

| What | Where |
| --- | --- |
| Project renders | `public/images/work/*.webp` (16:9 works best) |
| Profile photo | `public/images/dithesh.webp` (4:5 portrait) |
| Resume download | `public/Dithesh-Resume.pdf` |
| Social share image | `public/og-image.png` (1200×630) |
| Favicon | `src/app/icon.svg` |

To add a project: drop a render in `public/images/work/` and add an entry to the `projects` array.

## Project structure

```
src/
  app/            layout (fonts, SEO metadata, JSON-LD), page, global styles, icon
  components/
    layout/       Navbar, Footer
    sections/     Hero, Work, About, Skills, Education, Contact
    ui/           Button, Reveal, SectionHeading, ProjectCard, Viewport, CopyEmail, Logo
  data/           profile.ts — single source of truth for content
```

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repo.
3. Build settings:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - The `.node-version` file pins Node 22 for the build.
4. Add an environment variable **`NEXT_PUBLIC_SITE_URL`** set to the final URL
   (e.g. `https://dithesh-portfolio.pages.dev` or your custom domain). It is used for canonical and share-preview URLs.
5. Deploy. Every push to the main branch redeploys automatically.

Custom domain: **your Pages project → Custom domains → Set up a domain**.

### Alternative: deploy from the command line

```bash
npm run build
npx wrangler pages deploy out --project-name dithesh-portfolio
```
