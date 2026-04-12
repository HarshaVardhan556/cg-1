'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Gamepad2, GraduationCap, HeartPulse, Share2, ShoppingCart, TrendingUp } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const solutions = [
  {
    title: 'EdTech',
    tagline: 'Keep learners engaged from first lesson to last',
    description: 'Track lesson completion, time on content, and session patterns. Find drop-off points and improve course retention.',
    stat: '2.8x retention improvement',
    href: '/solutions/edtech',
    icon: GraduationCap,
    accent: '#55EFC4',
  },
  {
    title: 'E-commerce',
    tagline: 'See where shoppers focus - and where they leave',
    description: 'Measure screentime on product pages, cart, and checkout. Cut cart abandonment using real behavioral data.',
    stat: '40% reduction in cart abandonment',
    href: '/solutions/ecommerce',
    icon: ShoppingCart,
    accent: '#FFEAA7',
  },
  {
    title: 'Gaming',
    tagline: 'Find the levels that make players stay or quit',
    description: 'Per-level screentime and session drop-offs show where players churn. Use behavioral data to fix friction.',
    stat: '3x session length improvement',
    href: '/solutions/gaming',
    icon: Gamepad2,
    accent: '#FF6B6B',
  },
  {
    title: 'Social Platforms',
    tagline: 'Compare feed vs. messaging for real attention',
    description: 'See how users split time between feed and DMs. Tune algorithms and keep users engaged with real attention data.',
    stat: '65% increase in engagement depth',
    href: '/solutions/social',
    icon: Share2,
    accent: '#D288F2',
  },
  {
    title: 'FinTech',
    tagline: 'Understand financial behaviour patterns',
    description: 'Track how users navigate between your app and competitor finance apps. Identify switching triggers and improve retention.',
    stat: '50% churn reduction',
    href: '/solutions/fintech',
    icon: TrendingUp,
    accent: '#7B6CD9',
  },
  {
    title: 'Healthcare',
    tagline: 'Improve patient engagement outcomes',
    description: 'Understand how patients engage with health apps, track adherence patterns, and identify drop-off points in care journeys.',
    stat: '60% improvement in app adherence',
    href: '/solutions/healthcare',
    icon: HeartPulse,
    accent: '#96CEB4',
  },
]

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="SOLUTIONS"
        title="Built for every"
        titleGradient="digital product team"
        subtitle="Cognera adapts to your industry - delivering behavioural insights that matter for your specific use case."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((card, index) => {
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
                <p className="text-sm text-slate-600 mb-3">{card.tagline}</p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{card.description}</p>
                <p className="text-xs text-slate-500 mb-5">{card.stat}</p>
                <Link href={card.href} className="inline-flex items-center gap-2 text-sm hover:gap-3 transition-all" style={{ color: card.accent }}>
                  Explore solution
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

