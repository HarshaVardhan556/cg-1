'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import {
  AlertTriangle,
  BarChart,
  Eye,
  ArrowDownRight,
  Shield,
  Split,
  Clock,
} from 'lucide-react'

const problems = [
  {
    id: 'vanity',
    num: '01',
    icon: BarChart,
    title: 'Vanity Metrics Everywhere',
    desc: "Page views, clicks, and sessions tell you that something happened — not why. Without behavioral context, teams celebrate numbers that have no connection to real business outcomes.",
  },
  {
    id: 'attention',
    num: '02',
    icon: Clock,
    title: 'No Attention Visibility',
    desc: "You can't see whether a user is deeply focused on your product or just physically present while mentally elsewhere. Screen time without cognitive load context is meaningless.",
  },
  {
    id: 'focus',
    num: '03',
    icon: Eye,
    title: 'Blind to User Intent',
    desc: 'Is a user browsing casually, evaluating to convert, or actively in a deep-focus session? Traditional analytics cannot distinguish between these three radically different states.',
  },
  {
    id: 'dropoffs',
    num: '04',
    icon: ArrowDownRight,
    title: 'Unexplained Drop-offs',
    desc: "When a user abandons mid-session, was it frustration, distraction, or success? Without micro-abandonment detection, every exit looks identical — and churn stays unsolvable.",
  },
  {
    id: 'privacy',
    num: '05',
    icon: Shield,
    title: 'Compliance Constraints',
    desc: "As third-party cookies die and DPDP regulations tighten, invasive tracking is dead. You need intelligence that delivers behavioral clarity without touching personal data.",
  },
  {
    id: 'half',
    num: '06',
    icon: Split,
    title: 'Missing the Full Picture',
    desc: 'Traditional analytics show WHERE users go. Cognera reveals HOW they behave and WHEN they are truly engaged — exposing the friction and opportunity invisible to event tracking.',
  },
]

// ─── GIANT STATEMENT ───
function StatementSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-15% 0px' })

  return (
    <div
      ref={ref}
      className="pt-10 md:pt-14 pb-20 md:pb-24 px-8 md:px-16 relative overflow-hidden"
      style={{ background: 'radial-gradient(circle at 50% 50%, #FDFDFB 0%, #F5F4EC 100%)', borderBottom: '1px solid #E2E1D3' }}
    >
      {/* Precision dot matrix overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none dot-matrix-cream opacity-55" />

      {/* Organic flowing line decoration — Auxia-style */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute bottom-0 right-0 w-full h-full opacity-[0.12]"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0,280 C360,220 720,340 1080,240 C1260,190 1380,290 1440,260"
            stroke="#0B4FFF"
            strokeWidth="1.5"
          />
          <path
            d="M0,320 C360,260 720,380 1080,280 C1260,230 1380,330 1440,300"
            stroke="#0B4FFF"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle cx="360" cy="220" r="3" fill="#0B4FFF" />
          <circle cx="1080" cy="240" r="3" fill="#0B4FFF" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Auxia-style: strikethrough "didn't get harder" → positive resolve */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-mono font-semibold uppercase tracking-[0.2em] mb-6"
          style={{ color: '#888' }}
        >
          — The Invisible Gap
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="font-bold leading-[1.1] mx-auto max-w-5xl tracking-tight"
          style={{
            fontSize: 'clamp(36px, 6.2vw, 72px)',
            letterSpacing: '-0.035em',
            color: '#0D0D0D',
          }}
        >
          Imagine having a <span style={{ color: '#0B4FFF' }}>crystal-clear view</span> of every decision your users are about to make.
        </motion.h2>
      </div>
    </div>
  )
}

// Individual problem row
function ProblemRow({ problem }: { problem: (typeof problems)[0] }) {
  const ref = useRef<HTMLDivElement>(null)
  const isActive = useInView(ref, { margin: '-35% 0px -35% 0px' })

  return (
    <div
      ref={ref}
      className="py-12 last:border-0"
      style={{ borderBottom: '1px solid #E2E1D3' }}
    >
      {/* Step + icon row */}
      <div className="flex items-start gap-6 mb-5">
        <div className="flex flex-col gap-3 pt-1 flex-shrink-0 w-8">
          <motion.p
            animate={{ color: isActive ? '#0B4FFF' : 'rgba(136,136,136,0.4)' }}
            transition={{ duration: 0.4 }}
            className="text-[11px] font-mono font-bold tracking-[0.22em]"
          >
            {problem.num}
          </motion.p>
          <motion.div
            animate={{ opacity: isActive ? 1 : 0.3, color: isActive ? '#0B4FFF' : '#888' }}
            transition={{ duration: 0.4 }}
          >
            <problem.icon size={20} strokeWidth={1.5} />
          </motion.div>
        </div>

        <div className="flex-1">
          <motion.h3
            animate={{ color: isActive ? '#0D0D0D' : 'rgba(13,13,13,0.3)' }}
            transition={{ duration: 0.4 }}
            className="font-bold leading-tight mb-4"
            style={{
              fontSize: 'clamp(20px, 2.8vw, 34px)',
              letterSpacing: '-0.022em',
            }}
          >
            {problem.title}
          </motion.h3>

          <motion.p
            animate={{ opacity: isActive ? 1 : 0.4 }}
            transition={{ duration: 0.4 }}
            className="text-[15px] leading-[1.7] max-w-lg"
            style={{ color: '#4A4A4A' }}
          >
            {problem.desc}
          </motion.p>
        </div>
      </div>
    </div>
  )
}

export default function ProblemSection({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <StatementSection />

      <section style={{ background: 'radial-gradient(circle at 50% 50%, #F5F4EC 0%, #F0EFE3 100%)' }} className="relative">
        {/* Precision dot matrix overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none dot-matrix-cream opacity-50" />

        {/* Subtle vertical connector line — Auxia-style */}
        <div className="absolute left-[calc(50%-1px)] top-0 bottom-0 w-px pointer-events-none hidden lg:block" style={{ background: '#E2E1D3' }} />

        <div className="max-w-[1320px] mx-auto px-8 md:px-16 flex items-start gap-16 lg:gap-28">

          {/* LEFT sticky sidebar */}
          <div className="hidden lg:block w-[36%] sticky top-24 h-[calc(100vh-6rem)] pt-24">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Badge — Auxia style */}
              <div
                className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.18em] mb-6 px-4 py-2 rounded-full"
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  color: '#DC2626',
                }}
              >
                <AlertTriangle size={11} strokeWidth={2.5} />
                The Invisible Gap
              </div>

              <h2
                className="font-bold leading-tight mb-5"
                style={{
                  fontSize: 'clamp(26px, 2.8vw, 40px)',
                  letterSpacing: '-0.028em',
                  color: '#0D0D0D',
                }}
              >
                Where Standard Analytics{' '}
                <span style={{ color: '#0B4FFF' }}>
                  Fall Short
                </span>
              </h2>

              <p className="text-[14px] leading-relaxed max-w-[280px]" style={{ color: '#4A4A4A' }}>
                Traditional tools track events. Cognera tracks behavior, intent, and cognitive state — revealing what your users are really experiencing.
              </p>

            </motion.div>
          </div>

          {/* RIGHT: scrollable problems */}
          <div className="w-full lg:w-[64%] pt-12 md:pt-16 pb-20 md:pb-24">

            {/* Mobile header */}
            <div className="lg:hidden mb-10">
              <div
                className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.18em] mb-5 px-4 py-2 rounded-full"
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  color: '#DC2626',
                }}
              >
                <AlertTriangle size={11} strokeWidth={2.5} />
                The Invisible Gap
              </div>
              <h2
                className="font-bold leading-tight mb-4"
                style={{ fontSize: 'clamp(24px, 5vw, 36px)', letterSpacing: '-0.025em', color: '#0D0D0D' }}
              >
                Where Standard Analytics{' '}
                <span style={{ color: '#0B4FFF' }}>Fall Short</span>
              </h2>
            </div>

            {problems.map((p) => (
              <ProblemRow key={p.id} problem={p} />
            ))}

            {/* Final CTA card — Auxia-style clean white */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 p-8 rounded-2xl relative overflow-hidden"
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E1D3',
                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
              }}
            >
              {/* Flowing SVG line accent */}
              <svg className="absolute top-0 right-0 w-48 h-48 opacity-[0.04]" viewBox="0 0 200 200" fill="none">
                <path d="M200,0 C150,50 100,100 0,200" stroke="#0B4FFF" strokeWidth="2" />
              </svg>
              <div className="relative z-10">
                <h3 className="font-bold text-xl mb-3 tracking-tight" style={{ color: '#0D0D0D' }}>Stop Flying Blind.</h3>
                <p className="text-sm leading-relaxed max-w-md mb-8" style={{ color: '#4A4A4A' }}>
                  Bridge the invisible gap between what your users do and why they do it. Start capturing behavioral signals in minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/get-started"
                    className="w-full sm:w-auto px-6 py-3 rounded-full font-semibold text-sm transition-all text-center"
                    style={{ background: '#0B4FFF', color: '#F0EFE3' }}
                  >
                    Start Free Trial
                  </Link>
                  <Link
                    href="/company/contact"
                    className="w-full sm:w-auto px-6 py-3 rounded-full border font-semibold text-sm transition-all text-center hover:bg-[#F5F4EC]"
                    style={{ border: '1.5px solid #0D0D0D', color: '#0D0D0D' }}
                  >
                    Talk to Sales
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
