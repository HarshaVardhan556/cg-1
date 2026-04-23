'use client'

import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const stats = [
  { num: '500M+', label: 'Sessions Analyzed' },
  { num: '6',     label: 'Platform Sections' },
  { num: '<2ms',  label: 'Signal Latency' },
  { num: 'Zero',  label: 'PII Collected' },
]

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #041220 0%, #061828 35%, #041018 100%)',
      }}
    >
      {/* Top separator line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.3) 40%, rgba(170,255,0,0.2) 60%, transparent 100%)',
        }}
      />

      {/* Glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.18) 0%, rgba(170,255,0,0.06) 50%, transparent 70%)' }}
        />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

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
                background: 'rgba(170,255,0,0.08)',
                border: '1px solid rgba(170,255,0,0.2)',
                color: '#AAFF00',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse inline-block" />
              Ready to get started
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 36 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            className="font-bold leading-none mb-6 text-white"
            style={{
              fontSize: 'clamp(44px, 7.5vw, 100px)',
              letterSpacing: '-0.038em',
              lineHeight: 0.93,
            }}
          >
            Ready to see exactly{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              how users behave?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-white/40 text-[15px] md:text-base max-w-xl mx-auto mb-12 leading-relaxed"
          >
            Start with the Home Screen. Go deep with Business Objectives. Drill into individual users. Cognera gives every team — from product to leadership — a complete, real-time view of what's happening and why.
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
              className="inline-flex items-center gap-2 font-bold text-[12px] tracking-[0.14em] uppercase px-9 py-4 rounded-xl transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: '#AAFF00', color: '#041220' }}
            >
              Start Free Trial
              <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
            <Link
              href="/company/contact"
              className="inline-flex items-center gap-2 font-medium text-sm text-white/50 hover:text-white/80 px-9 py-4 rounded-xl border border-white/10 hover:border-white/18 transition-all duration-200 hover:bg-white/[0.04]"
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
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <span
                  className="font-bold text-white"
                  style={{ fontSize: 'clamp(24px, 3vw, 36px)', letterSpacing: '-0.02em' }}
                >
                  {s.num}
                </span>
                <span className="text-[10px] font-mono text-white/28 uppercase tracking-[0.18em]">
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
