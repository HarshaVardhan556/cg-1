'use client'

import { motion } from 'framer-motion'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const updates = [
  {
    date: 'March 2026 - v1.0',
    badge: 'MAJOR RELEASE',
    badgeClass: 'bg-[#55EFC4] text-black',
    title: 'Cognera SDK 1.0 - General Availability',
    items: [
      'Full Android SDK with 15-category classification',
      'React Native npm package',
      'Flutter pub.dev package',
      'REST API with full CRUD',
      'Dashboard with category trend charts',
      'CSV and PDF export',
      'Webhook support for real-time delivery',
      'DPDP compliance built-in',
    ],
  },
  {
    date: 'February 2026 - Beta',
    badge: 'BETA',
    badgeClass: 'bg-[#7B6CD9] text-white',
    title: 'Private Beta - Closed Testing',
    items: ['Initial SDK testing with 5 partner apps', 'Category classification engine v1', 'Basic dashboard'],
  },
  {
    date: 'December 2025 - Alpha',
    badge: 'ALPHA',
    badgeClass: 'bg-[#344859] text-white',
    title: 'Internal Alpha Testing',
    items: ['Core session tracking engine', '10-category initial classification', 'Internal dashboard prototype'],
  },
]

export default function WhatsNewPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="WHAT'S NEW"
        title="Product"
        titleGradient="Updates & Releases"
        subtitle="Latest improvements to the Cognera SDK, dashboard, and API."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto border-l-2" style={{ borderColor: 'rgba(123,108,217,0.2)' }}>
          {updates.map((entry, index) => (
            <motion.article
              key={entry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="pl-8 pb-12 relative"
            >
              <span className="absolute left-0 w-4 h-4 rounded-full border-2 -translate-x-2" style={{ background: '#7B6CD9', borderColor: '#010D26' }} />
              <div className="grid md:grid-cols-[220px_1fr] gap-5">
                <div>
                  <p className="text-sm text-slate-500 mb-2">{entry.date}</p>
                  <span className={`inline-block text-xs font-mono px-2 py-1 rounded-full ${entry.badgeClass}`}>{entry.badge}</span>
                </div>
                <div className="rounded-2xl border p-6" style={{ borderColor: 'rgba(123,108,217,0.2)', background: 'rgba(255,255,255,0.92)' }}>
                  <h3 className="font-display font-semibold text-xl mb-4">{entry.title}</h3>
                  <ul className="space-y-2">
                    {entry.items.map((item) => (
                      <li key={item} className="text-sm text-slate-700 leading-relaxed">- {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}

