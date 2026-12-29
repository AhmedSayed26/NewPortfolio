# Ahmed Sayed — Portfolio

Personal portfolio of Ahmed Sayed, a frontend developer based in Cairo, Egypt. It is a single-page site with scroll-driven animation, built with Next.js, Tailwind CSS and GSAP.

## Features

- **One page, six sections:** Home, About, Work, Experience, Stack and Contact.
- **Scroll-driven motion** with GSAP, and smooth scrolling with Lenis.
- **Inspect mode:** hovering key elements draws a DevTools-style box with their name and live size (mouse only).
- **Dark and light themes:** dark by default, and the visitor's choice is saved. The theme is set before first paint, so it doesn't flash.
- **Accessibility:** a skip link, and support for `prefers-reduced-motion`.
- **SEO:** metadata, JSON-LD, a generated Open Graph image, `robots.txt` and `sitemap.xml`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 with the React Compiler |
| Styling | Tailwind CSS 4 |
| Motion | GSAP, Lenis |
| Icons | Lucide, React Icons |
| Language | JavaScript |

## Getting started

You need Node.js 20.9 or later.

```bash
git clone https://github.com/AhmedSayed26/NewPortfolio.git
cd NewPortfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Public URL of the site, used in metadata, JSON-LD, `robots.txt` and `sitemap.xml` |

For local work you can leave it unset. In production, set it in your host's environment settings. Without it, the site uses the Vercel production domain if there is one, and otherwise `http://localhost:3000`.

## Project structure

```text
public/
  icons/tech/      Technology icons
  images/          Profile photo and project screenshots
src/
  app/             Layout, page, global styles and SEO routes
  components/
    animations/    Reusable motion (cursor, marquee, reveals, smooth scroll)
    layout/        App shell, navbar, menu, footer
    sections/      One folder per page section
    ui/            Small shared components
  data/            Site content
  hooks/           React hooks
  lib/             Site config, theme, GSAP setup and helpers
  styles/          CSS for individual sections and effects
```

## Editing the content

Most of the content lives in `src/data`, separate from the components:

| To change | Edit |
| --- | --- |
| Name, role, intro, availability | `src/data/personal.js` |
| About | `src/data/about.js` |
| Projects | `src/data/projects.js` |
| Work experience | `src/data/experience.js` |
| Skills and their descriptions | `src/data/skills.js` |
| Menu links | `src/data/navigation.js` |
| Social links | `src/data/socialLinks.js` |
| Page title, description, sitemap date | `src/lib/site.js` |

To add a project, put its screenshot in `public/images/projects` and add an entry to the `projects` array in `src/data/projects.js`. When the content changes, update `lastUpdated` in `src/lib/site.js`.

## Contact

- [LinkedIn](https://www.linkedin.com/in/ahmedsayed270)
- [GitHub](https://github.com/AhmedSayed26)
