import { MetadataRoute } from 'next'

const BASE = 'https://cogneradatalabs.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    // Core
    { url: BASE,                                   priority: 1.0, changeFrequency: 'weekly',  lastModified: now },
    // Products
    { url: `${BASE}/products`,                     priority: 0.9, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/products/analytics`,           priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/products/session-replay`,      priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/products/features`,            priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/products/cdp`,                 priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/products/warehouse`,           priority: 0.8, changeFrequency: 'monthly', lastModified: now },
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
    { url: `${BASE}/resources/docs`,               priority: 0.8, changeFrequency: 'weekly',  lastModified: now },
    { url: `${BASE}/resources/api`,                priority: 0.8, changeFrequency: 'weekly',  lastModified: now },
    { url: `${BASE}/resources/integrations`,       priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/resources/whats-new`,          priority: 0.7, changeFrequency: 'weekly',  lastModified: now },
    { url: `${BASE}/resources/blog`,               priority: 0.7, changeFrequency: 'weekly',  lastModified: now },
    { url: `${BASE}/resources/community`,          priority: 0.6, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/resources/events`,             priority: 0.6, changeFrequency: 'weekly',  lastModified: now },
    { url: `${BASE}/resources/support`,            priority: 0.7, changeFrequency: 'monthly', lastModified: now },
    // Company
    { url: `${BASE}/company/about`,                priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/company/manifesto`,            priority: 0.7, changeFrequency: 'yearly',  lastModified: now },
    { url: `${BASE}/company/contact`,              priority: 0.8, changeFrequency: 'monthly', lastModified: now },
    { url: `${BASE}/company/careers`,              priority: 0.7, changeFrequency: 'weekly',  lastModified: now },
    { url: `${BASE}/company/partners`,             priority: 0.6, changeFrequency: 'monthly', lastModified: now },
    // Legal
    { url: `${BASE}/privacy-policy`,               priority: 0.3, changeFrequency: 'yearly',  lastModified: now },
    { url: `${BASE}/terms`,                        priority: 0.3, changeFrequency: 'yearly',  lastModified: now },
  ]

  return staticRoutes
}

