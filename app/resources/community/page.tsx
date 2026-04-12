'use client'

import { motion } from 'framer-motion'
import { Hash, MessageCircle, MessageSquare } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const channels = [
  {
    icon: MessageCircle,
    title: 'GitHub Discussions',
    description: 'Ask questions, share integration tips, and report issues directly with the Cognera engineering team.',
    stat: 'Open source - Active',
    cta: 'Join on GitHub ->',
    accent: '#7B6CD9',
  },
  {
    icon: MessageSquare,
    title: 'Developer Forum',
    description: 'Browse integration guides, SDK release notes, and community-contributed code examples.',
    stat: '100+ threads',
    cta: 'Browse forum ->',
    accent: '#55EFC4',
  },
  {
    icon: Hash,
    title: 'Slack Workspace',
    description: 'Real-time chat with other Cognera developers. Share dashboards, ask questions, get quick answers.',
    stat: 'Live chat',
    cta: 'Join Slack ->',
    accent: '#D288F2',
  },
]

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="COMMUNITY"
        title="Join the Cognera"
        titleGradient="Developer Community"
        subtitle="Connect with engineers and product teams using Cognera to build privacy-first behavioural analytics."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            {channels.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-2xl p-6 md:p-7 border"
                  style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${card.accent}26` }}>
                    <Icon className="w-5 h-5" style={{ color: card.accent }} />
                  </div>
                  <h2 className="text-lg font-semibold mb-3">{card.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{card.description}</p>
                  <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-4">{card.stat}</p>
                  <p className="text-sm font-medium" style={{ color: card.accent }}>{card.cta}</p>
                </motion.article>
              )
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['500M+ Sessions Tracked', '15 App Categories', '3 Platforms'].map((stat) => (
              <div key={stat} className="rounded-xl border p-4 text-center text-sm text-slate-700" style={{ borderColor: 'rgba(123,108,217,0.2)', background: 'rgba(255,255,255,0.92)' }}>
                {stat}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}

