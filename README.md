# Jing Mi — Academic Homepage

Personal academic website and research blog built with [Astro](https://astro.build) and deployed to GitHub Pages (`https://jingmi-maker.github.io`).

## Local Development

```bash
npm install
npm run dev      # Start local dev server (http://localhost:4321)
npm run build    # Build production static site into ./dist
npm run preview  # Preview the production build locally
```

## Updating Content

- **Profile & Social Links (ORCID, LinkedIn, X, CV)**: edit `src/data/site.ts`. Any non-empty URL under `SITE.profiles` appears automatically on the Home page. To add a CV later, place `cv.pdf` inside `public/` and set `cv: '/cv.pdf'`.
- **News**: add items to the top of `src/data/news.ts`.
- **Projects**: edit `src/data/projects.ts`.
- **Publications & BibTeX**: edit `src/data/publications.ts`.
- **Blog Posts**: add a `.md` file inside `src/content/blog/` (use `starting-a-research-blog.md` as a template). Supports standard Markdown, LaTeX math (`$...$` and `$$...$$` via KaTeX), syntax-highlighted code blocks, categories, tags, and automatic RSS generation (`/rss.xml`).

## GitHub Pages Deployment

1. Push this project to the `main` branch of `jingmi-maker/jingmi-maker.github.io`.
2. In the GitHub repository, open **Settings → Pages → Build and deployment**, and change **Source** to **GitHub Actions**.
3. Every push to `main` automatically builds and deploys the site via `.github/workflows/deploy.yml`.
