# sathwik. — personal portfolio

Next.js (App Router, static export) · TypeScript · Tailwind CSS v4 · shadcn/ui · framer-motion.

```bash
npm install      # once
npm run dev      # http://localhost:3000
npm run build    # outputs a static site to ./out
```

## Updating the site (no component code needed)

All text, links and lists live in **`src/content/`**. Edit a file, save, and push to GitHub. Vercel redeploys automatically.

| I want to…                         | Edit this file                         |
| ---------------------------------- | -------------------------------------- |
| Change hero text, socials, email   | `src/content/profile.ts`               |
| Add / remove / reorder a project   | `src/content/projects.ts`              |
| Add a tech achievement             | `src/content/achievements-tech.ts`     |
| Add a non-tech achievement         | `src/content/achievements-beyond.ts`   |
| Add a hobby                        | `src/content/hobbies.ts`               |
| Change the top navigation          | `src/content/navigation.ts`            |
| Replace the resume                 | overwrite `public/resume.pdf`          |
| Replace the hero photo             | overwrite `public/images/hero-portrait.webp` (4:3, black background) |

**Add a project:** copy an existing `{ ... }` block in `projects.ts` and change the fields. `category` is `'flagship' | 'more' | 'fun'`. A lower `order` shows it earlier. The first entry in `links` becomes the highlighted button.

**Delete something:** remove its `{ ... }` block. That's all.

**Images:** put them in `public/images/<section>/` as `.webp`, about 1200px wide, then set `image: '/images/<section>/<file>.webp'`.

TypeScript checks every content file, so `npm run build` fails loudly if you mistype a field.

## Adding a new UI component (React Bits / 21st.dev)

See "Component recipe" in `../PLAN.md`.
