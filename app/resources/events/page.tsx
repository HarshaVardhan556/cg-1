'use client'

import { motion } from 'framer-motion'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const pastEvents = [
  'Product Launch: Cognera SDK 1.0 - March 2026 - 47 min - Recorded',
  'Privacy-First Analytics in the DPDP Era - February 2026 - 32 min - Recorded',
  'Building Category Intelligence at Scale - January 2026 - 58 min - Recorded',
]

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="EVENTS & WEBINARS"
        title="Learn from the"
        titleGradient="Cognera Team"
        subtitle="Live and recorded sessions on SDK integration, analytics best practices, and the future of behavioural data."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto space-y-8">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl p-8 md:p-10 border"
            style={{ background: 'linear-gradient(135deg, rgba(39,15,89,0.85), rgba(123,108,217,0.4))', borderColor: 'rgba(123,108,217,0.35)' }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-[#55EFC4] mb-3">UPCOMING - LIVE WEBINAR</p>
            <h2 className="font-display font-bold text-3xl mb-4">Cognera SDK: Zero to Dashboard in 30 Minutes</h2>
            <p className="text-base text-white/75 leading-relaxed mb-5">
              Join our engineering team for a live walkthrough of integrating Cognera SDK into an Android app from scratch.
            </p>
            <p className="text-sm text-white/70 mb-5">Coming Soon - Register to be notified</p>
            <a href="#" className="text-sm font-semibold text-white">Register Interest {'->'}</a>
          </motion.article>

          <div className="grid md:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <motion.div
                key={event}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl p-6 md:p-7 border"
                style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}
              >
                <h3 className="font-display font-semibold text-lg mb-3">{event.split(' - ')[0]}</h3>
                <p className="text-sm text-slate-600">{event.split(' - ').slice(1).join(' - ')}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}

