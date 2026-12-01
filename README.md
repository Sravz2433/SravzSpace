# SravzSpace — Research Portfolio of Sravya Sri Mallampalli

The site brand is set in `data/site.ts` (`brand`).

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Deploy on Vercel: import the repo, then set `NEXT_PUBLIC_SITE_URL` (your real domain) and optionally `NEXT_PUBLIC_CONTACT_ENDPOINT`.

## Where to edit content

All content lives in `data/`. Components never need to change.

| File | Controls |
|---|---|
| `site.ts` | Email, LinkedIn, GitHub, CV path, contact endpoint, **placeholder markers switch** |
| `publications.ts` | The three publication cards (abstract + "Spark" views) |
| `collaborations.ts` | Research board items, status labels, collaborators |
| `projects.ts` | Project gallery, detail pages, pipeline diagrams |
| `experience.ts` | Timeline |
| `skills.ts` | Skill categories |
| `education.ts` | Education, certifications, achievements |
| `articles.ts` | Writing section (drafts are `noindex` and not in the sitemap) |

## Placeholders

Anything written as `[like this]` is unverified and renders with a dashed amber style. Once everything is confirmed, set `showPlaceholderMarkers: false` in `data/site.ts`.

Things to fill in first:
1. Publication 3 (title, venue, DOI, authors, status) plus DOIs/years/author positions for 1 and 2, and the published abstracts.
2. Email, LinkedIn, and the real CV PDF (`public/cv/Sravya_Sri_Mallampalli_CV.pdf`).
3. Experience dates, supervisors, projects and responsibilities.
4. Collaborators (the two "Active" entries are placeholders; the hero count is computed from them).
5. Phase/status labels on the research board and projects, GitHub repo links, results and metrics.
6. The two article drafts: rewrite or delete.

## Contact form

With no `NEXT_PUBLIC_CONTACT_ENDPOINT`, the drawer opens a `mailto:` draft and says so — it never claims a message was sent. If you set a JSON-accepting endpoint (e.g. Formspree), it posts and only reports success on an OK response.

## Mascot

"Pip" is an original character (`components/Mascot.tsx`): eyes follow the cursor, hover makes Pip gasp, and he appears in the loader, hero, research board, timeline (walks with your scroll), contact, footer and 404 page.
