// Writes public/sitemap.xml. Runs before `next build`, which copies public/ into the export.
const fs = require('fs')
const globby = require('globby')

const SITE = 'https://docs.icon.community'

function toRoute(file) {
  const route = file.replace(/^pages/, '').replace(/\.(mdx?|js)$/, '').replace(/\/index$/, '')
  return route || '/'
}

async function generateSitemap() {
  // Ignore Next.js specific files (e.g., _app.js) and API routes.
  const files = await globby(['pages/**/*.{js,md,mdx}', '!pages/**/_*', '!pages/api'])
  const urls = files
    .map(toRoute)
    .sort()
    .map((route) => `  <url>\n    <loc>${encodeURI(SITE + route).replace(/&/g, '&amp;')}</loc>\n  </url>`)

  fs.writeFileSync(
    'public/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  )
}

generateSitemap()
