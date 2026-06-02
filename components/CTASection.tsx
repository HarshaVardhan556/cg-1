'use client'

import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'

const stats = [
  { num: 'Zero PII', label: 'Stored or Ingested' },
  { num: '100%', label: 'DPDP Act Compliant' },
  { num: '<10ms', label: 'Signal Latency' },
  { num: 'Edge', label: 'Native Anonymization' },
]

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: '#08090C',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {/* Organic line decoration — Auxia-style */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute top-0 left-0 w-full h-full opacity-[0.2]" viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none">
          <path d="M0,300 C360,180 720,420 1080,240 C1260,150 1380,300 1440,280" stroke="#0B4FFF" strokeWidth="3" fill="none" />
          <path d="M0,400 C240,280 600,500 960,320 C1200,200 1380,380 1440,360" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
        </svg>
        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none"
             style={{ background: 'radial-gradient(circle, rgba(11,79,255,0.15) 0%, transparent 70%)' }} />
        {/* Tech Grid Blueprint Overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px),
              radial-gradient(rgba(255,255,255,0.08) 1.2px, transparent 1.2px)
            `,
            backgroundSize: '64px 64px, 64px 64px, 16px 16px',
          }}
        />
      </div>

      <div ref={ref} className="relative z-10 max-w-[1320px] mx-auto px-8 md:px-16">

        {/* Main content */}
        <div className="py-32 text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <span
              className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full"
              style={{
                background: 'rgba(11,79,255,0.1)',
                border: '1px solid rgba(11,79,255,0.25)',
                color: '#F0F2FF',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0B4FFF] animate-pulse inline-block" />
              Ready to get started
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 36 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            className="font-display font-bold leading-none mb-6 text-white"
            style={{
              fontSize: 'clamp(40px, 7vw, 92px)',
              letterSpacing: '-0.038em',
              lineHeight: 0.95,
            }}
          >
            Journeys that{' '}
            <span style={{ color: '#0B4FFF' }}>
              drive results.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-white/70 text-[15px] md:text-base max-w-xl mx-auto mb-12 leading-relaxed"
          >
            Start with the Home Screen. Go deep with Business Objectives. Drill into individual users. Cognera gives every team a complete, real-time view of what's happening and why.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/get-started"
              className="font-display inline-flex items-center gap-2 font-semibold text-[14px] px-8 py-3.5 rounded-full transition-all duration-200 active:scale-95"
              style={{ background: '#0B4FFF', color: '#F0EFE3' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#0040D4')}
              onMouseLeave={e => (e.currentTarget.style.background = '#0B4FFF')}
            >
              Request a Demo
            </Link>
            <Link
              href="/company/contact"
              className="font-display inline-flex items-center gap-2 font-medium text-sm text-white/80 hover:text-white px-8 py-3.5 rounded-full border border-white/20 hover:border-white/30 transition-all duration-200 hover:bg-white/5"
            >
              Talk to Sales
            </Link>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="pb-16"
        >
          <div
            className="rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <span
                  className="font-display font-bold text-white"
                  style={{ fontSize: 'clamp(22px, 2.8vw, 34px)', letterSpacing: '-0.02em' }}
                >
                  {s.num}
                </span>
                <span className="text-[10px] font-mono text-white/50 uppercase tracking-[0.18em]">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
