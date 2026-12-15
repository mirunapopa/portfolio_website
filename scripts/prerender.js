// This is a client-only React app (see src/main.jsx), so a plain `vite
// build` produces an empty <div id="root"></div> shell — all content and
// per-page <title>/meta tags (src/hooks/usePageMeta.js) only exist after
// React mounts and runs its effects. Crawlers that don't execute
// JavaScript (most AI answer-engine bots included) never see any of it.
//
// This script boots the built site, visits every route in a headless
// browser, waits for React to render and set that route's meta tags, then
// writes the resulting DOM to dist/<route>/index.html. That also gives
// GitHub Pages a real file per route (200 instead of a 404), so it
// replaces the old generate-static-routes.js copy step.
import { mkdirSync, readFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { preview } from 'vite'
import puppeteer from 'puppeteer'

const rootDir = join(import.meta.dirname, '..')
const distDir = join(rootDir, 'dist')
const posts = JSON.parse(readFileSync(join(rootDir, 'src', 'data', 'substack-posts.json'), 'utf-8'))

const routes = [
  '/',
  '/about',
  '/product-revenue-map',
  '/revenue-map-call',
  '/newsletter',
  '/impressum',
  '/datenschutzerklarung',
  ...posts.map((post) => `/newsletter/${post.slug}`),
]

// Services was merged into the About page (/about), and the newsletter
// section used to live at /writing — anything that already crawled or
// bookmarked those URLs should land on the new ones instead of
// hitting a 404, so each old path gets a plain static redirect stub
// (rather than being visited in the browser, which would just re-capture
// the *new* page's content under the *old* URL).
const legacyRedirects = [['/writing', '/newsletter'], ['/services', '/about'], ...posts.map((post) => [`/writing/${post.slug}`, `/newsletter/${post.slug}`])]

const server = await preview({ preview: { port: 4174, strictPort: true } })
const baseUrl = server.resolvedUrls.local[0].replace(/\/$/, '')

const browser = await puppeteer.launch()

try {
  for (const route of routes) {
    const page = await browser.newPage()
    // Fresh Chrome profile has no cookie_consent, so PostHog defaults to
    // opted-out already — this just also keeps the cookie banner out of
    // the prerendered markup, since it has nothing useful for crawlers.
    await page.evaluateOnNewDocument(() => {
      window.localStorage.setItem('cookie_consent', 'rejected')
    })
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle0' })
    await page.waitForSelector('#root > *')

    // posthog.init() (src/lib/posthog.js) injects its extension scripts
    // into <head> at runtime. Baking those into the static snapshot would
    // make the client bundle load them a second time on every real visit,
    // so strip anything the build's own index.html didn't already have.
    await page.evaluate(() => {
      document.querySelectorAll('script[src^="https://"]').forEach((el) => el.remove())
    })

    const html = await page.content()
    const outFile = route === '/' ? join(distDir, 'index.html') : join(distDir, route, 'index.html')
    mkdirSync(dirname(outFile), { recursive: true })
    await writeFile(outFile, html)
    console.log(`Prerendered ${route} -> ${outFile.replace(distDir, 'dist')}`)

    await page.close()
  }
} finally {
  await browser.close()
  await new Promise((resolve) => server.httpServer.close(resolve))
}

const SITE_URL = 'https://mirunapopa.com'

for (const [from, to] of legacyRedirects) {
  const target = `${SITE_URL}${to}/`
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Redirecting…</title>
    <link rel="canonical" href="${target}" />
    <meta http-equiv="refresh" content="0; url=${target}" />
  </head>
  <body>
    <p>This page has moved to <a href="${target}">${target}</a>.</p>
  </body>
</html>
`
  const outFile = join(distDir, from, 'index.html')
  mkdirSync(dirname(outFile), { recursive: true })
  await writeFile(outFile, html)
  console.log(`Redirect stub ${from} -> ${to}`)
}

// public/sitemap.xml is static and can't know about posts that rotate in
// and out of the feed, so regenerate it here from the same route list
// that just got prerendered — keeps it accurate on every build.
// Prerendered (so a shared link gets a real page), but kept out of the
// sitemap while unlisted: true in content/product-revenue-map.md.
const UNLISTED = ['/product-revenue-map', '/revenue-map-call']

const PRIORITY = {
  '/': '1.0',
  '/about': '0.8',
  '/product-revenue-map': '0.9',
  '/revenue-map-call': '0.9',
  '/newsletter': '0.7',
  '/impressum': '0.1',
  '/datenschutzerklarung': '0.1',
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((route) => !UNLISTED.includes(route))
  .map((route) => {
    const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}/`
    const priority = PRIORITY[route] ?? '0.6'
    return `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`
  })
  .join('\n')}
</urlset>
`

await writeFile(join(distDir, 'sitemap.xml'), sitemap)
console.log('Regenerated dist/sitemap.xml')
