import { readFileSync, rmSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { projects } from './src/data/projects.js'
import { site } from './src/data/links.js'

// A multi-page site: each HTML file below is its own page with its own JS bundle,
// like separate app targets sharing one codebase. GitHub Pages serves folders' index.html,
// so cv/index.html is reachable at /cv/.
const pages = {
  main: resolve(import.meta.dirname, 'index.html'),
  cv: resolve(import.meta.dirname, 'cv/index.html'),
  project: resolve(import.meta.dirname, 'projects/index.html'),
}

// projects/index.html is a *template* for every project detail page. These tokens in it are
// replaced with each project's own title, description and URL (for search engines and link previews).
function fillProjectHtml(html, project) {
  const shortName = project.title.split(' — ')[0]
  return html
    .replaceAll('__PROJECT_TITLE__', `${shortName} — Maria Sultana`)
    .replaceAll('__PROJECT_DESCRIPTION__', project.description.replaceAll('"', '&quot;'))
    .replaceAll('__PROJECT_URL__', `${site.url}projects/${project.id}/`)
    .replaceAll('__PROJECT_IMAGE__', `${site.url.replace(/\/$/, '')}${project.image ?? '/og-image.jpg'}`)
}

const projectFromUrl = (url = '') => {
  const id = url.split('?')[0].match(/^\/projects\/([\w-]+)\/?(index\.html)?$/)?.[1]
  return projects.find((project) => project.id === id)
}

const projectPages = [
  {
    // Dev server only: /projects/keepfresh/ has no file of its own yet, so serve the template.
    name: 'project-pages:serve',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (projectFromUrl(req.url)) req.url = '/projects/index.html'
        next()
      })
    },
    transformIndexHtml(html, ctx) {
      const project = projectFromUrl(ctx.originalUrl)
      return project ? fillProjectHtml(html, project) : html
    },
  },
  {
    // Build only: write dist/projects/<id>/index.html for every project, then drop the template.
    name: 'project-pages:build',
    apply: 'build',
    closeBundle() {
      const dir = resolve(import.meta.dirname, 'dist/projects')
      const template = readFileSync(resolve(dir, 'index.html'), 'utf8')
      for (const project of projects) {
        mkdirSync(resolve(dir, project.id), { recursive: true })
        writeFileSync(resolve(dir, project.id, 'index.html'), fillProjectHtml(template, project))
      }
      rmSync(resolve(dir, 'index.html'))
    },
  },
]

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectPages],
  build: {
    // Vite 8 bundles with Rolldown; `input` lists every page to build.
    rolldownOptions: { input: pages },
  },
})
