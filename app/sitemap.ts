import { MetadataRoute } from 'next'

const BASE = 'https://cogneradatalabs.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    // Core
    { url: BASE,                                   priority: 1.0, changeFrequency: 'weekly',  lastModified: now },
    // Platform
    { url: `${BASE}/platform/web-analytics`,       priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/platform/mobile-analytics`,    priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/platform/warehouse`,           priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/platform/session-replay`,      priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/platform/security`,            priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/platform/acquire`,             priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/platform/engage`,              priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/platform/grow`,                priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    // Solutions
    { url: `${BASE}/solutions`,                    priority: 0.9, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/solutions/ecommerce`,          priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/solutions/edtech`,             priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/solutions/fintech`,            priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/solutions/gaming`,             priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/solutions/healthcare`,         priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/solutions/enterprise`,         priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/solutions/social`,             priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/solutions/startups`,           priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    // Resources
    { url: `${BASE}/resources`,                    priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/resources/whats-new`,          priority: 0.7, changeFrequency: 'weekly',  lastModified: now },
    { url: `${BASE}/resources/blog`,               priority: 0.7, changeFrequency: 'weekly',  lastModified: now },
    { url: `${BASE}/resources/community`,          priority: 0.6, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/resources/support`,            priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    // Company
    { url: `${BASE}/company/about`,                priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/company/manifesto`,            priority: 0.7, changeFrequency: 'yearly',  lastModified: now },
    { url: `${BASE}/company/contact`,              priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/company/careers`,              priority: 0.7, changeFrequency: 'weekly',  lastModified: now },
    // Legal
    { url: `${BASE}/privacy-policy`,               priority: 0.3, changeFrequency: 'yearly',  lastModified: now },
    { url: `${BASE}/terms`,                        priority: 0.3, changeFrequency: 'yearly',  lastModified: now },
  ]

  return staticRoutes
}

