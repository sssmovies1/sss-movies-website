import type { APIRoute } from 'astro'
import { pages } from '../site'

const priorities: Record<string, string> = {
  '/': '1.0',
  '/productions': '0.9',
  '/distribution': '0.9',
  '/about': '0.8',
  '/contact': '0.8',
}

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://sssmovies.in')
  const lastmod = new Date().toISOString().split('T')[0]
  const urls = pages
    .map(([path]) => {
      const loc = new URL(path, base).toString()
      const priority = priorities[path] ?? '0.7'
      const changefreq = path === '/' || path === '/productions' ? 'weekly' : 'monthly'
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
