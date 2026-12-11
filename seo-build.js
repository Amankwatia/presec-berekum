// Build step for search engines (runs after `vite build`).
//
// The site is one Vue app, so GitHub Pages only has a real file for "/".
// Every other address (/about, /news/<slug>, ...) used to fall through to
// 404.html, which Google treats as "page not found" and leaves out of search.
// This writes a real HTML file for each page, with that page's own title and
// description, plus sitemap.xml and robots.txt.

import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { pages, SITE_URL, SITE_NAME } from './src/seo/pages.js'
import { newsItems } from './src/data/news.js'

const escapeHtml = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const setTag = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`seo-build: tag not found in index.html: ${pattern}`)
  return html.replace(pattern, (_, before, after) => before + escapeHtml(value) + after)
}

function pageHtml(template, { path, title, description }) {
  const url = SITE_URL + path
  let html = template
  html = setTag(html, /(<title>)[^<]*(<\/title>)/, title)
  html = setTag(html, /(<meta name="description" content=")[^"]*(")/, description)
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, url)
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, url)
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, title)
  html = setTag(html, /(<meta property="og:description" content=")[^"]*(")/, description)
  html = setTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, title)
  html = setTag(html, /(<meta name="twitter:description" content=")[^"]*(")/, description)
  return html
}

export default function seoBuild() {
  let outDir = 'dist'
  return {
    name: 'seo-build',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')

      const entries = [
        ...Object.entries(pages).map(([path, meta]) => ({ path: path === '/' ? '/' : path, ...meta })),
        ...newsItems.map((story) => ({
          path: `/news/${story.slug}`,
          title: `${story.title} | ${SITE_NAME}`,
          description: story.summary,
          lastmod: story.date
        }))
      ]

      for (const entry of entries) {
        // /about is served from about.html, so the address works with no redirect.
        const file = entry.path === '/' ? 'index.html' : `${entry.path.slice(1)}.html`
        const target = join(outDir, file)
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, pageHtml(template, entry))
      }

      const today = new Date().toISOString().slice(0, 10)
      const urls = entries
        .map(
          (entry) =>
            `  <url>\n    <loc>${SITE_URL}${entry.path}</loc>\n    <lastmod>${entry.lastmod || today}</lastmod>\n  </url>`
        )
        .join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      )

      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

      console.log(`seo-build: wrote ${entries.length} pages, sitemap.xml and robots.txt`)
    }
  }
}
