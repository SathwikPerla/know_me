# know_me

My personal portfolio: projects, achievements and hobbies. Built by Perla Krishna Sathwik, aspiring Forward Deployed Engineer and AI/Backend Systems Engineer.

## Highlights

- **Case-file projects:** each flagship project pins its key numbers on the left. On the right, its system pipeline (e.g. Extractor → Risk Analyzer → Reasoner → Negotiator) lights up step by step as you scroll.
- **Waveboard scroll indicator:**
  - A pixel-art me rides a curved path with obstacles along the bottom of the screen, in place of the scrollbar.
  - A gold trail shows how far you've scrolled.
  - Flags mark each section and can be clicked.
  - You can drag the skater to move through the page.
- **Spotify mini-player** that keeps playing across pages.

## Stack

- **Next.js (App Router):** static export, so every page is pre-rendered HTML.
- **TypeScript, Tailwind CSS v4, shadcn/ui.**
- **framer-motion:** scroll-linked animation.
- **Content as code:** all text lives in typed files in `site/src/content/`.

## Run locally

```bash
cd site
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in site/out
```

To edit the content, see [site/README.md](site/README.md).
