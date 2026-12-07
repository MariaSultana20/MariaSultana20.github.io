// Prints the CV page (/cv/) to dist/Maria-Sultana-CV.pdf, so "Download CV" always matches the page.
// Runs after `vite build` (see the "build" script in package.json), locally and on GitHub Actions.
//
// How: start Vite's preview server on the built dist/, then ask headless Chrome to "print to PDF".
// The page's @media print rules (src/pages/cv/CvPage.css) decide what the PDF looks like.
// It's the build-time version of opening the page and pressing Cmd+P → Save as PDF.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { existsSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { preview } from 'vite'

// The async version matters: the preview server runs in THIS process, so a blocking
// (sync) call would freeze it and Chrome would wait forever for the page. A deadlock,
// like DispatchQueue.main.sync called from the main thread.
const run = promisify(execFile)

const output = resolve(import.meta.dirname, '../dist/Maria-Sultana-CV.pdf')

// Chrome lives in different places on a Mac and on the Linux build machine.
// CHROME_PATH overrides the search.
const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)
const chrome = candidates.find((path) => existsSync(path))
if (!chrome) {
  throw new Error(`Chrome not found (tried ${candidates.join(', ')}). Set CHROME_PATH to build the CV PDF.`)
}

const server = await preview({ preview: { port: 4174, strictPort: false, open: false }, logLevel: 'error' })
try {
  const url = `${server.resolvedUrls.local[0]}cv/`
  await run(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox', // needed on the GitHub Actions Linux runner
      '--no-pdf-header-footer', // no date, URL or page numbers in the margins
      '--virtual-time-budget=10000', // wait for fonts and React to finish before printing
      `--print-to-pdf=${output}`,
      url,
    ],
    { timeout: 60_000 },
  )
} finally {
  await server.close()
}

if (!existsSync(output) || statSync(output).size < 10_000) {
  throw new Error('The CV PDF was not created (or is suspiciously small).')
}
console.log(`CV PDF written to ${output} (${Math.round(statSync(output).size / 1024)} KB)`)
