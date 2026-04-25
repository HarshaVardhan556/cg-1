import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/products',
          '/solutions',
          '/resources',
          '/company',
          '/privacy-policy',
          '/terms',
        ],
        disallow: [
          '/api/',
          '/_next/',
          '/login',
          '/get-started',
        ],
      },
    ],
    sitemap: 'https://cogneradatalabs.com/sitemap.xml',
    host: 'https://cogneradatalabs.com',
  }
}
