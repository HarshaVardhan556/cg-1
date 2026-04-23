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
      className="py-36 px-8 md:px-16 relative overflow-hidden"
      style={{ background: '#010D26' }}
    >
      {/* Subtle ascending graph lines — like the reference image */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full h-full opacity-[0.06]"
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Vertical bar columns */}
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={i}
              x1={i * 62 + 10} y1="400"
              x2={i * 62 + 10} y2="0"
              stroke="#FFFFFF"
              strokeOpacity="0.05"
              strokeWidth="0.5"
            />
          ))}
          {/* Ascending trend line */}
          <polyline
            points="0,360 120,310 240,270 360,220 480,180 600,150 720,120 840,95 960,72 1080,55 1200,38 1320,22 1440,10"
            stroke="#10B981"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Secondary line */}
          <polyline
            points="0,390 120,360 240,330 360,295 480,265 600,240 720,215 840,195 960,178 1080,162 1200,148 1320,135 1440,120"
            stroke="#FFFFFF"
            strokeWidth="1"
            fill="none"
            opacity="0.1"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="font-bold leading-[1.02] mx-auto"
          style={{
            fontSize: 'clamp(38px, 6.5vw, 86px)',
            letterSpacing: '-0.035em',
            color: '#FFFFFF',
          }}
        >
          Imagine having a crystal-clear view of{' '}
          <em
            className="not-italic"
            style={{
              background: 'linear-gradient(135deg, #10B981 0%, #00D97E 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            every decision
          </em>{' '}
          your users are about to make.
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto mt-10 origin-left"
          style={{
            width: 80,
            height: 2,
            background: 'linear-gradient(90deg, #10B981, transparent)',
            borderRadius: 4,
          }}
        />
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
      className="py-12 border-b border-white/10 last:border-0"
    >
      {/* Step + icon row */}
      <div className="flex items-start gap-6 mb-5">
        <div className="flex flex-col gap-3 pt-1 flex-shrink-0 w-8">
          <motion.p
            animate={{ color: isActive ? '#10B981' : 'rgba(255,255,255,0.2)' }}
            transition={{ duration: 0.4 }}
            className="text-[11px] font-mono font-bold tracking-[0.22em]"
          >
            {problem.num}
          </motion.p>
          <motion.div
            animate={{ opacity: isActive ? 1 : 0.15, color: isActive ? '#10B981' : '#FFFFFF' }}
            transition={{ duration: 0.4 }}
          >
            <problem.icon size={20} strokeWidth={1.5} />
          </motion.div>
        </div>

        <div className="flex-1">
          <motion.h3
            animate={{ color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.22)' }}
            transition={{ duration: 0.4 }}
            className="font-bold leading-tight mb-4"
            style={{
              fontSize: 'clamp(22px, 3vw, 36px)',
              letterSpacing: '-0.022em',
            }}
          >
            {problem.title}
          </motion.h3>

          <motion.p
            animate={{ opacity: isActive ? 0.65 : 0.2 }}
            transition={{ duration: 0.4 }}
            className="text-white text-[15px] leading-[1.7] max-w-lg"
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

      <section style={{ background: '#010D26' }} className="relative">
        {/* Subtle graph lines in the background of the problems section too */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.035]"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            fill="none"
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <line
                key={i}
                x1={i * 76} y1="0"
                x2={i * 76} y2="900"
                stroke="#FFFFFF"
                strokeOpacity="0.05"
                strokeWidth="0.6"
              />
            ))}
            <polyline
              points="0,800 200,650 400,520 600,400 800,300 1000,210 1200,140 1440,70"
              stroke="#10B981"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="max-w-[1320px] mx-auto px-8 md:px-16 flex items-start gap-16 lg:gap-28">

          {/* LEFT sticky sidebar */}
          <div className="hidden lg:block w-[36%] sticky top-24 h-[calc(100vh-6rem)] pt-20">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Red alert badge */}
              <div
                className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.18em] mb-6 px-4 py-2 rounded-full border"
                style={{
                  background: 'rgba(239,68,68,0.07)',
                  borderColor: 'rgba(239,68,68,0.2)',
                  color: 'rgba(220,50,50,0.9)',
                }}
              >
                <AlertTriangle size={11} strokeWidth={2.5} />
                The Invisible Gap
              </div>

              <h2
                className="font-bold leading-tight mb-5"
                style={{
                  fontSize: 'clamp(28px, 3vw, 42px)',
                  letterSpacing: '-0.028em',
                  color: '#FFFFFF',
                }}
              >
                Why Standard Analytics{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #10B981 0%, #00D97E 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Fall Short
                </span>
              </h2>

              <p className="text-white/50 text-[14px] leading-relaxed max-w-[280px]">
                Traditional tools track events. Cognera tracks behavior, intent, and cognitive state — revealing what your users are really experiencing.
              </p>

              {/* Progress indicator */}
              <div className="mt-12 space-y-2">
                {problems.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-3">
                    <div
                      className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                      style={{ background: 'rgba(255,255,255,0.15)' }}
                    />
                    <span className="text-[10px] font-mono text-white/30 tracking-wider">
                      {p.num}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT: scrollable problems */}
          <div className="w-full lg:w-[64%] pt-20 pb-20">

            {/* Mobile header */}
            <div className="lg:hidden mb-10">
              <div
                className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.18em] mb-5 px-4 py-2 rounded-full border"
                style={{
                  background: 'rgba(239,68,68,0.07)',
                  borderColor: 'rgba(239,68,68,0.2)',
                  color: 'rgba(220,50,50,0.9)',
                }}
              >
                <AlertTriangle size={11} strokeWidth={2.5} />
                The Invisible Gap
              </div>
              <h2
                className="font-bold leading-tight mb-4"
                style={{ fontSize: 'clamp(26px, 5vw, 38px)', letterSpacing: '-0.025em', color: '#FFFFFF' }}
              >
                Why Standard Analytics{' '}
                <span style={{
                  background: 'linear-gradient(135deg, #10B981 0%, #00D97E 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Fall Short
                </span>
              </h2>
            </div>

            {problems.map((p) => (
              <ProblemRow key={p.id} problem={p} />
            ))}

            {/* Final "Solve This" CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 p-8 rounded-2xl bg-[#0A0F1E] border border-white/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#10B981]/10 blur-[80px] rounded-full pointer-events-none" />
              <div className="relative z-10">
                <h3 className="text-white font-bold text-xl mb-3 tracking-tight">Stop Flying Blind.</h3>
                <p className="text-white/40 text-sm leading-relaxed max-w-md mb-8">
                  Bridge the invisible gap between what your users do and why they do it. Start capturing behavioral signals in minutes.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/get-started" className="px-6 py-3 rounded-xl bg-[#10B981] text-[#010614] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all">
                    Start Free Trial
                  </Link>
                  <Link href="/company/contact" className="px-6 py-3 rounded-xl border border-white/10 text-white/60 text-xs font-semibold hover:bg-white/5 transition-all">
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
