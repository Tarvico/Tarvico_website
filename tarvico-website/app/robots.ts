import { MetadataRoute } from 'next'

// Next.js 15: metadata routes are generated at build time only with an explicit static setting (output: 'export').
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api$', '/api/'],
      },
    ],
    sitemap: 'https://www.tarvico.com/sitemap.xml',
    host: 'https://www.tarvico.com',
  }
}
