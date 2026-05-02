'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  Building2,
  GraduationCap,
  Wallet,
  ShoppingCart,
  ChevronRight,
} from 'lucide-react'

const industries = [
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    icon: ShoppingCart,
    title: 'Understand Every Step of the Shopping Journey',
    description:
      'Cognera maps your users from first visit to checkout — classifying sessions into browsing, consideration, and high-intent tiers. See peak shopping hours with daily rhythm heatmaps, identify micro-abandonment moments, and understand which cross-app triggers drive purchases.',
    metrics: [
      { label: 'Cart Abandonment Reduction', value: '40%' },
      { label: 'Buyer Intent Classification', value: 'Auto' },
      { label: 'Peak Hour Accuracy', value: '99%' },
    ],
  },
  {
    id: 'edtech',
    name: 'EdTech',
    icon: GraduationCap,
    title: 'Keep Learners Engaged from First Lesson to Last',
    description:
      'Observe exactly how students interact with your content — where focus drops, which lesson sections hold attention, and when cognitive fatigue sets in. Cognera helps EdTech platforms identify friction in the learning journey and boost course completion rates.',
    metrics: [
      { label: 'Course Completion', value: '+28%' },
      { label: 'Dropout Detection', value: 'Early' },
      { label: 'Attention Resolution', value: 'Session' },
    ],
  },
  {
    id: 'fintech',
    name: 'FinTech',
    icon: Wallet,
    title: 'Detect Hesitation Before Users Walk Away',
    description:
      'Financial decisions are high-stakes and hesitation-prone. Cognera surfaces friction in KYC flows, loan applications, and payment screens — without touching any sensitive financial or personal data. Detect abandonment moments and reduce drop-off with precision.',
    metrics: [
      { label: 'Conversion Lift', value: '+22%' },
      { label: 'DPDP Compliance', value: '100%' },
      { label: 'Churn Detection', value: 'Early' },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building2,
    title: 'Behavioral Governance at Scale',
    description:
      'Give leadership teams a clear, real-time view of how digital tools are adopted across the organization. Cognera provides engagement scorecards, stickiness ratios, and KPI benchmarking — all while maintaining strict privacy compliance for global enterprise requirements.',
    metrics: [
      { label: 'Tool Adoption Clarity', value: '4x' },
      { label: 'PII Isolation', value: '100%' },
      { label: 'Audit Speed', value: '10x' },
    ],
  },
]

export default function IndustriesSection({ className = '' }: { className?: string }) {
  const [activeTab, setActiveTab] = useState(industries[0].id)
  const current = industries.find((i) => i.id === activeTab) || industries[0]
  const CurrentIcon = current.icon

  return (
    <section
      className={`relative overflow-hidden ${className}`}
      style={{ background: '#010D26' }}
    >
      {/* Subtle graph background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          fill="none"
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <line
              key={i}
              x1={i * 96} y1="0"
              x2={i * 96} y2="700"
              stroke="#FFFFFF"
              strokeOpacity="0.05"
              strokeWidth="0.5"
            />
          ))}
          <polyline
            points="0,650 180,520 360,400 540,300 720,220 900,155 1080,100 1260,58 1440,28"
            stroke="#AAFF00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="max-w-[1320px] mx-auto px-8 md:px-16 py-20 md:py-24 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <span
            className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.22em] px-4 py-2 rounded-full border mb-6"
            style={{
              background: 'rgba(16,185,129,0.1)',
              borderColor: 'rgba(16,185,129,0.2)',
              color: '#10B981',
            }}
          >
            By Industry
          </span>

          <h2
            className="font-bold leading-tight mb-4"
            style={{
              fontSize: 'clamp(28px, 4.5vw, 48px)',
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            Built for the teams and products{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              that move fast.
            </span>
          </h2>

          <p className="text-white/50 text-[15px] max-w-xl leading-relaxed">
            Cognera adapts to your vertical. Pre-built behavioral frameworks tailored to your specific engagement and privacy requirements.
          </p>
        </motion.div>

        {/* Tab navigation */}
        <div className="flex flex-wrap md:flex-nowrap md:overflow-x-visible overflow-x-auto gap-2 mb-10 pb-4 scrollbar-hide">
          {industries.map((ind) => {
            const isActive = ind.id === activeTab
            const TabIcon = ind.icon
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                suppressHydrationWarning
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-250"
                style={
                  isActive
                    ? {
                        background: '#10B981',
                        color: '#010614',
                        border: '1px solid #10B981',
                        boxShadow: '0 4px 12px rgba(16,185,129,0.2)',
                      }
                    : {
                        background: 'transparent',
                        color: 'rgba(255,255,255,0.4)',
                        border: '1px solid rgba(255,255,255,0.12)',
                      }
                }
              >
                <TabIcon
                  size={14}
                  strokeWidth={isActive ? 2 : 1.5}
                  style={{ color: isActive ? '#010614' : 'rgba(255,255,255,0.35)' }}
                />
                {ind.name}
              </button>
            )
          })}
        </div>

        {/* Content card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(140deg, #040816 0%, #010614 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
            }}
          >
            <div className="grid lg:grid-cols-2">

              {/* Left: description */}
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'rgba(170,255,0,0.1)',
                      border: '1px solid rgba(170,255,0,0.2)',
                    }}
                  >
                    <CurrentIcon size={20} strokeWidth={1.5} className="text-[#AAFF00]" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-white/25 uppercase tracking-[0.22em]">
                    {current.name} Solution
                  </span>
                </div>

                <h3
                  className="font-bold text-white mb-5 leading-tight"
                  style={{
                    fontSize: 'clamp(22px, 2.5vw, 30px)',
                    letterSpacing: '-0.022em',
                  }}
                >
                  {current.title}
                </h3>

                <p className="text-white/40 text-[14px] leading-relaxed max-w-md">
                  {current.description}
                </p>

                {/* Accent line & CTA */}
                <div className="mt-10 flex flex-col sm:flex-row items-center gap-6">
                  <div
                    className="h-px w-12 hidden sm:block"
                    style={{ background: 'linear-gradient(90deg, #AAFF00, transparent)' }}
                  />
                  <Link 
                    href={`/solutions/${current.id}`}
                    className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-[#AAFF00] uppercase tracking-[0.2em] group/btn"
                  >
                    Explore {current.name} Solutions
                    <div className="w-5 h-5 rounded-full border border-[#AAFF00]/40 flex items-center justify-center group-hover/btn:bg-[#AAFF00] group-hover/btn:text-[#010614] transition-all duration-300">
                      <ChevronRight size={12} strokeWidth={3} />
                    </div>
                  </Link>
                </div>
              </div>

              {/* Right: metrics */}
              <div
                className="p-8 md:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/5"
              >
                <div className="space-y-9">
                  {current.metrics.map((m, i) => (
                    <motion.div
                      key={`${activeTab}-${i}`}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <p className="text-[10px] font-mono text-white/25 uppercase tracking-[0.18em] mb-2">
                        {m.label}
                      </p>
                      <p
                        className="font-bold tracking-tight leading-none"
                        style={{
                          fontSize: 'clamp(30px, 4vw, 48px)',
                          background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                          letterSpacing: '-0.03em',
                        }}
                      >
                        {m.value}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* CTA */}
                <p className="text-[10px] font-mono text-white/20 mt-10 tracking-wider">
                  DPDP VALIDATED · ZERO PII · GDPR READY
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
