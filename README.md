# AS Portfolio

Aakash Srinivasan's portfolio: [aakash-srinivasan.netlify.app](https://aakash-srinivasan.netlify.app/).

A React Native mobile engineer's portfolio built with Create React App (React 18, react-router 7, plain JavaScript). Content lives in data files, pages are code-split, and every route gets its own title, description and canonical URL at build time.

## Run locally

```bash
npm install
npm start          # http://localhost:3000
npm test           # unit and routing tests
npm run lint       # ESLint, zero warnings allowed
npm run build      # production build + per-route metadata and sitemap
```

`npm run build` runs `scripts/postbuild.js` automatically. It writes a metadata-aware `index.html` for each route (so crawlers and link previews see the right title and description) and generates `build/sitemap.xml`. Netlify sets `CI=true`, which turns ESLint warnings into build failures, so keep `npm run lint` clean.

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/experience` | Experience timeline |
| `/projects` | Projects, grouped and filterable |
| `/projects/telemedix` | TeleMedix flagship page |
| `/projects/:slug` | Any other project |
| `/case-studies`, `/case-studies/:slug` | Engineering case studies |
| `/engineering-lab` | Four interactive browser demos |
| `/articles` | Medium articles and planned topics |
| `/resume` | HTML resume and PDF download |
| `/contact`, `/about` | Contact and background |

`/project` redirects to `/projects`. Unknown URLs render a not-found page marked `noindex`.

## Where to edit content

All content is data, not JSX. Counts on the Home page (client projects, personal projects, articles) are computed from these files, so they cannot drift.

| File | Contents |
|---|---|
| `src/data/profile.js` | Name, title, email, social links, location, companies |
| `src/data/experience.js` | Single source for employment history: employers, roles, dates, employment type. Experience totals exclude the internship |
| `src/data/projects.js` | All projects: group, categories, links, media, status |
| `src/data/telemedix.js` | TeleMedix page content |
| `src/data/caseStudies.js` | The five case studies |
| `src/data/articles.js` | Published articles and planned topics |
| `src/data/skills.js` | Categorized expertise |
| `src/data/achievements.js` | Derived stats, achievements, verified metrics |
| `src/data/lab.js` | Engineering Lab entries |
| `src/data/seo.json` | Title and description for every route (single source for SEO) |
| `src/data/person.json` | Person structured data for the Home page |

### Adding a project

1. Add the image to `src/Assets/Projects/` and import it in `src/data/projects.js`.
2. Add an entry to the `projects` array. Only state what is true: leave `status` unset unless you know it, and do not add metrics you cannot back up.
3. Add a matching route entry to `src/data/seo.json`. A test fails if a project has no SEO entry.

### Adding a metric or claim

Put it in `verifiedMetrics` in `src/data/achievements.js` only once you can verify it. The test suite fails if unverified percentages, revenue or user-count claims appear in the data.

## Structure

```
src/
  components/
    layout/   Header, Footer, Layout, ScrollManager, ScrollReveal, ErrorBoundary
    ui/       Small reusable pieces (PageHeader, TagList, FlowDiagram, CodeBlock ...)
    lab/      Engineering Lab demos (each lazy-mounted when scrolled into view)
  data/       Centralized content
  hooks/      useSeo (runtime metadata)
  pages/      One file per route, with co-located CSS
  styles/     tokens.css (design tokens), base.css, components.css
  __tests__/  Data integrity, routing, and metadata tests
scripts/
  postbuild.js    Per-route HTML and sitemap generation
public/
  _redirects      Netlify: /project redirect and SPA fallback
  _headers        Netlify: security and caching headers
  resume/         Resume PDF
```

## Deployment

Hosted on Netlify. Build command `npm run build`, publish directory `build`. `public/_redirects` makes direct visits to any route (for example `/projects/telemedix`) work instead of returning 404.

## Notes

- Page content is rendered in the browser. Only per-route metadata is prerendered at build time.
- The resume PDF in `public/resume/` is the original, unmodified file. The HTML resume on `/resume` is the maintained version.
- Project source code for client work is private. Pages say so rather than linking to it.

## License

Personal project. Not licensed for reuse.
