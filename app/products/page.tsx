'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Database, Play, Tag, Users } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const products = [
  {
    title: 'Analytics',
    subtitle: 'Understand user behavior',
    description:
      'Session-level screentime data across 15 app categories. See where attention goes and how engagement shifts over time.',
    features: 'Category tracking - Session scoring - Time-of-day analysis',
    href: '/products/analytics',
    cta: 'Explore Analytics ->',
    icon: BarChart3,
    accent: '#7B6CD9',
  },
  {
    title: 'Session Intelligence',
    subtitle: 'Understand session patterns',
    description:
      'Detailed session-level data showing app switching flows, focus durations, and category transitions within each session.',
    features: 'App switching flows - Focus duration - Category transitions',
    href: '/products/session-replay',
    cta: 'Explore Sessions ->',
    icon: Play,
    accent: '#D288F2',
  },
  {
    title: 'Category Insights',
    subtitle: '15 standardised categories',
    description:
      "Every application on a user's device classified into one of 15 standardised categories - consistent across all clients.",
    features: '15 categories - Global classification - Cross-client comparable',
    href: '/products/features',
    cta: 'Explore Categories ->',
    icon: Tag,
    accent: '#55EFC4',
  },
  {
    title: 'Behaviour Cohorts',
    subtitle: 'Zero-PII segmentation',
    description:
      'Group users by behavioural patterns - not personal data. Segment by category engagement without any PII.',
    features: 'Pattern-based grouping - No PII - Cross-segment comparison',
    href: '/products/cdp',
    cta: 'Explore Cohorts ->',
    icon: Users,
    accent: '#45B7D1',
  },
  {
    title: 'API & Exports',
    subtitle: 'Connect to your stack',
    description:
      'REST API with full filtering, webhooks for real-time delivery, CSV and PDF exports - integrate Cognera anywhere.',
    features: 'REST API - Webhooks - CSV/PDF export',
    href: '/products/warehouse',
    cta: 'Explore API ->',
    icon: Database,
    accent: '#96CEB4',
  },
]

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="PLATFORM"
        title="One SDK."
        titleGradient="Complete Behavioral Intelligence."
        subtitle="Cognera gives you everything you need to understand how users engage with mobile apps - by category, by session, at scale."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-2xl p-6 md:p-7 border hover:-translate-y-1 transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}
              >
                <div className="w-11 h-11 rounded-xl mb-4 flex items-center justify-center" style={{ background: `${card.accent}26` }}>
                  <Icon className="w-5 h-5" style={{ color: card.accent }} />
                </div>
                <h2 className="text-lg font-semibold mb-1">{card.title}</h2>
                <p className="text-sm text-slate-500 mb-3">{card.subtitle}</p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{card.description}</p>
                <p className="text-xs text-slate-500 mb-5">{card.features}</p>
                <Link href={card.href} className="inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all" style={{ color: card.accent }}>
                  {card.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.article>
            )
          })}
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}

