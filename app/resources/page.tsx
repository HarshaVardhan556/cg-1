'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Calendar, FileText, HeadphonesIcon, Search, Sparkles, Users } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const resources = [
  {
    title: 'Docs & Guides',
    description:
      'Complete documentation for integrating and using Cognera SDK. Step-by-step tutorials for Android, React Native, and Flutter.',
    href: '/resources/docs',
    cta: 'Browse documentation ->',
    icon: BookOpen,
    accent: '#7B6CD9',
  },
  {
    title: 'Blog',
    description:
      'Insights, best practices, and thought leadership on behavioural analytics, privacy-first data, and mobile engagement.',
    href: '/resources/blog',
    cta: 'Read articles ->',
    icon: FileText,
    accent: '#D288F2',
  },
  {
    title: 'Community',
    description:
      'Connect with other Cognera users, share integrations, ask questions, and help shape the product roadmap.',
    href: '/resources/community',
    cta: 'Join community ->',
    icon: Users,
    accent: '#55EFC4',
  },
  {
    title: 'Events & Webinars',
    description:
      'Live and recorded sessions on behavioural analytics, SDK best practices, and product deep dives.',
    href: '/resources/events',
    cta: 'View events ->',
    icon: Calendar,
    accent: '#45B7D1',
  },
  {
    title: "What's New",
    description:
      'Latest product updates, SDK releases, new categories, dashboard features, and API improvements.',
    href: '/resources/whats-new',
    cta: 'See updates ->',
    icon: Sparkles,
    accent: '#FFEAA7',
  },
  {
    title: 'Contact Support',
    description:
      'Get help with integration, dashboard access, billing, or any technical questions from our engineering team.',
    href: '/resources/support',
    cta: 'Get support ->',
    icon: HeadphonesIcon,
    accent: '#96CEB4',
  },
]

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="RESOURCES"
        title="Everything you need to"
        titleGradient="succeed with Cognera"
        subtitle="Documentation, guides, community and support - everything to help you get the most out of behavioural analytics."
      >
        <div className="w-full max-w-lg rounded-xl border px-4 py-3 flex items-center gap-3" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(123,108,217,0.3)' }}>
          <Search className="w-4 h-4 text-slate-600" />
          <input
            placeholder="Search resources..."
            className="bg-transparent outline-none w-full text-sm text-[#0F172A] placeholder:text-slate-500"
          />
        </div>
      </PageHero>

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl p-7 border hover:-translate-y-1 transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.15)' }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${card.accent}26` }}>
                  <Icon className="w-5 h-5" style={{ color: card.accent }} />
                </div>
                <h2 className="text-lg font-semibold text-[#0F172A] mb-3">{card.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{card.description}</p>
                <Link href={card.href} className="text-sm font-medium inline-flex items-center gap-2 hover:gap-3 transition-all" style={{ color: card.accent }}>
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

