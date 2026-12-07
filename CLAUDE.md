# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Always follow @PLAN.md. I'm an iOS engineer learning web dev — follow the Learning mode instructions in PLAN.md and refer to @LEARNING.md.

## Project status

A personal portfolio site for Maria Sultana. PLAN.md is the spec. It has every section's content, the links, colours, skill data, folder layout and build order. All 7 Build Order steps are done; the site is live at https://mariasultana20.github.io. Lighthouse scores: mobile 98 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100 (Performance / Accessibility / Best Practices / SEO).

- Fonts are self-hosted from `public/fonts/` and declared in `src/styles/fonts.css`. Don't add Google Fonts back: the extra request blocks rendering.
- The hero animates only position, not opacity, so its text counts as painted right away for Largest Contentful Paint (LCP).
- SEO and Open Graph tags plus JSON-LD live in `index.html`.
  - The Open Graph image is `public/og-image.jpg`, generated from `scripts/og-image.html` with `npm run og-image` (macOS + Chrome).
  - `public/robots.txt` and `public/sitemap.xml` use the production URL.
- The About photo is `public/images/profile-480.jpg`, a 4:5 crop of `profile.jpg`.
- Accessibility:
  - The skip link (`.skip-link`) targets `<main id="main">`.
  - Escape closes the phone menu.
  - Dimmed text must stay at 4.5:1 contrast or better, which is why the skill list dims to 0.6 while the sphere dims to 0.25.

- Theme tokens live in `src/styles/theme.css` and global rules in `src/styles/global.css`. Each component keeps its own CSS file next to it (for example `Navbar/Navbar.css`).
- Every section renders through the shared `src/components/Section/Section.jsx` wrapper.
  - The `<section>` is full width and the inner div is centred.
  - An optional `background` prop draws behind the content; the Hero uses it for its starfield.
- Shared pieces:
  - `.button` / `.button--primary`, `.tag` / `.tag-list` and `.sr-only` live in `global.css`
  - Scroll-reveal presets live in `src/lib/motion.js`. Spread `{...reveal}` or `{...revealWithDelay(n)}` onto a `motion.*` element.
  - Toggle buttons (skill chips, project filters) use `aria-pressed`, and their CSS selects on `[aria-pressed='true']`.
  - `SocialLinks` is reusable; pick icons with its `only` prop
  - `App.jsx` wraps everything in `<MotionConfig reducedMotion="user">`
- The Hero starfield is a plain 2D `<canvas>`, not three.js, so three.js stays out of the first page load.
- The profile photo is `public/images/profile.jpg`.
- Projects:
  - `ProjectImage` renders `project.image`, or the category-icon placeholder when there is no image.
  - The project marked `featured: true` is shown above the filters and left out of the grid.
- Competitive Programming: the Codeforces and CodeChef cards are static data in `data/contests.js` (no API calls). Each card's link text is the handle, e.g. `@Maria_Sultana`.
- Contact form:
  - It POSTs `FormData` to `https://formspree.io/f/<formspreeId>`. The honeypot is Formspree's `_gotcha` field.
  - While `formspreeId` in `links.js` is `null`, submitting shows a "not connected yet, email me" message instead of sending.
- Skills sphere:
  - `Skills.jsx` owns the state (highlighted category, phone vs desktop, Reduce Motion) and the lazy loading.
  - `SkillSphere.jsx` is the separately downloaded file, with three.js, r3f and drei inside. Keep three.js imports out of every other file, or three.js ends up in the first page load.
  - Labels use the self-hosted font `public/fonts/inter-latin-600.woff`, because drei `<Text>` needs a woff or ttf file.
  - The radius is 18 on desktop and 16 on phones. At 18, the widest label ("Live Activities") can be clipped at the canvas edge when it swings to the front; 16 is the largest desktop radius that fits every label.
  - The labels sit inside a rotating group, so billboarding uses `inverse(parent rotation) × camera rotation`, not a plain copy of the camera's rotation.
- `src/hooks/useActiveSection.js` drives the navbar highlight. The nav items are listed in `Navbar.jsx`.
- Extra pages (Vite multi-page build, see `vite.config.js`). Each has its own HTML entry and bundle, so neither loads framer-motion or three.js:
  - **CV page** `/cv/`: `cv/index.html` → `src/pages/cv/`, set in self-hosted CMU Serif (`public/fonts/cmu-serif-*.woff2`, Latin subset) to look like LaTeX. The navbar's Resume link opens it; its header has the Download PDF button.
  - `src/data/cv.js` **builds** most CV sections from the home page's data files (`profile.js`, `experience.js`, `projects.js` incl. `cvBullets`, `contests.js`, `achievements.js`, `publications.js`, `certifications.js`), so the CV and the portfolio stay in sync. Only the headline, contact rows and the CV's skills wording are written in `cv.js`. Edit the shared files, not the CV, to change content.
  - **The CV PDF is generated, not committed.** `npm run build` runs `scripts/build-cv-pdf.js` after `vite build`: it serves `dist/` with Vite's preview server and prints `/cv/` with headless Chrome (`--print-to-pdf`) to `dist/Maria-Sultana-CV.pdf`. The `@media print` rules in `CvPage.css` shape the PDF. It needs Chrome (macOS app path, or `google-chrome` on the GitHub Actions runner; override with `CHROME_PATH`). The PDF doesn't exist under `npm run dev`; use `npm run build && npm run preview` to try the download.
  - **Project detail pages** `/projects/<id>/`: `projects/index.html` is a template. The `project-pages` plugin in `vite.config.js` writes one `dist/projects/<id>/index.html` per project in `projects.js` (with that project's title, description and image), and serves the template for those URLs in dev. Extra content is in `src/data/projectDetails.js`, taken from each repo's README and code. Static data only; no GitHub API calls at runtime.
  - Both pages use `src/components/PageHeader/` (logo, back link, actions slot).
  - Add new pages to `public/sitemap.xml` by hand.

## Git workflow

- Commit in each smallest step with a meaningful commit message: one logical piece per commit (a data file, a hook, a component, its styles). Don't wait until a whole Build Order step is finished.
- Run `npm run lint` before each commit.
- The remote is `origin` → `https://github.com/MariaSultana20/MariaSultana20.github.io` (branch `main`). Push after each completed piece of work.

## Commands

```bash
npm run dev      # Vite dev server with HMR
npm run build    # production build to dist/
npm run preview  # serve the built dist/
npm run lint     # ESLint (flat config, eslint.config.js)
```

There is no test framework or TypeScript. The project is plain JS/JSX (ES modules).

## Stack

- React 19, Vite 8, `@vitejs/plugin-react`
- `three`, `@react-three/fiber` v9, `@react-three/drei` v10 for the 3D skill sphere and the hero background
- `framer-motion` for scroll-reveal animations
- `react-icons` for icons
- Contact form: Formspree. There is no backend. The endpoint ID goes in `src/data/links.js`.
- Deploy: every push to `main` runs `.github/workflows/deploy.yml` (npm ci → lint → build → GitHub Pages). The Pages source is set to "GitHub Actions" in the repo settings. Vite `base` is `/`.

## Intended architecture (from Plan.md)

- **Content lives in data files, not in components.** Put it in `src/data/` (`links.js`, `skills.js`, `projects.js`, `experience.js`, `contests.js`). Every URL goes in `links.js`, and components import from there.
- **One folder per section** under `src/components/` (Navbar, Hero, About, Experience, Skills, Projects, CompetitiveProgramming, Achievements, Contact). `App.jsx` puts them together in order on a single scrolling page. The navbar smooth-scrolls to each section and highlights the active one.
- **Skill sphere** (`src/components/Skills/SkillSphere.jsx`) is the centrepiece:
  - drei `<Text>` labels placed on a Fibonacci sphere, each turned to face the camera every frame
  - auto-rotate, drag with inertia, hover to scale and brighten a label
  - legend chips filter by category and dim the others to 25% opacity
  - a visually hidden `<ul>` lists every skill for screen readers
  - lazy-loaded with `React.lazy`, and mounted only when the Skills section scrolls into view, to keep three.js out of the first page load
  - below 768px, shows only the skills marked `core: true`
  - PLAN.md §3.5 has the exact camera, fog and colour values
- **Project screenshots are optional.** Each project in `projects.js` can have an `image` field such as `/images/projects/<file>`. When it is missing, the card shows a gradient placeholder with a category icon.
- **Theme:** dark (`#050c14` background, `#64ffda` teal accent), Inter and JetBrains Mono fonts. Define the colours as CSS variables, which will replace the template's `index.css` tokens.
- **Motion:** every animation must respect `prefers-reduced-motion`, including the sphere's auto-rotate. Below 768px the navbar becomes a hamburger menu.

## Content rules

- The phone number (the `phone` constant in `src/data/cv.js`, deliberately not in `links.js`, so it stays out of the home page's bundle) appears **only** in the CV page's header, and therefore in the generated CV PDF. Never show it anywhere else on the site (home page, project pages, meta tags, JSON-LD).
- The CV PDF (`/Maria-Sultana-CV.pdf`, linked by the hero's Download CV and the CV page's Download PDF) is generated at build time from `/cv/`. Don't commit a PDF to `public/`.
