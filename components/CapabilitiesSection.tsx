'use client'

import React, { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  Activity,
  Zap,
  ShieldCheck,
  Clock,
  Layers,
  Users,
  CheckCircle2,
  BarChart2,
} from 'lucide-react'
import {
  ScreenTimeMockup,
  AppSwitchingMockup,
  FlowStateMockup,
  PrivacySafeMockup,
  TemporalPieMockup,
  EngagementTrendMockup,
} from './CapabilityMockups'

const capabilities = [
  {
    id: 1,
    step: '01',
    title: ' Metric Trends',
    description:
      'Your executive command center. The moment you log in, see a live pulse check across Growth, Engagement, Behaviour, and Cognitive Load — with smart alerts flagging what needs your attention right now.',
    icon: BarChart2,
    bullets: ['Growth & retention at a glance', 'Cognitive load health indicators', 'Focus alerts & signal notifications'],
    metric: 'Executive Command Center',
    mockup: <ScreenTimeMockup />,
  },
  {
    id: 2,
    step: '02',
    title: 'Business Objectives Suite',
    description:
      'Deep-dive reports that directly tie user behavior to commercial outcomes. E-Commerce Intelligence, Cross-Platform Triggers, Engagement Scorecards, and Attention & Cognitive Load reports — all in one place.',
    icon: Layers,
    bullets: ['Buyer journey classification', 'Micro-abandonment detection', 'KPI benchmarking vs. targets'],
    metric: 'Commercial Intelligence',
    mockup: <AppSwitchingMockup />,
  },
  {
    id: 3,
    step: '03',
    title: 'Attention & Cognitive Load',
    description:
      'Understand whether your platform design is helping or overwhelming your users. The Attention Fatigue Index and Relative Load Index reveal when notification volume or UI complexity is working against engagement.',
    icon: Zap,
    bullets: ['Attention Fatigue Index (AFI)', 'Relative Load Index (RLI)', 'High-load session risk scoring'],
    metric: 'Wellbeing Analytics',
    mockup: <FlowStateMockup />,
  },
  {
    id: 4,
    step: '04',
    title: 'Temporal & Rhythm Patterns',
    description:
      'Discover exactly when your users are most active. Time-of-day analysis, day-of-week patterns, and an automated Insights panel surfaces the best moments to push notifications, run campaigns, or release features.',
    icon: Clock,
    bullets: ['Peak hour identification', 'Day-of-week engagement maps', 'AI-generated timing recommendations'],
    metric: 'Scheduling Intelligence',
    mockup: <TemporalPieMockup />,
  },
  {
    id: 5,
    step: '05',
    title: 'Per-User Behaviour Intelligence',
    description:
      'Zoom from the macro to the individual. Automatically profiles users as goal-oriented, passive browsers, distracted users, or power users — and flags surging users ready to convert and declining users at churn risk.',
    icon: Users,
    bullets: ['Behavioral type profiling', 'Surge & churn risk detection', 'Engagement rankings by time & depth'],
    metric: 'Individual-Level Signals',
    mockup: <EngagementTrendMockup />,
  },
  {
    id: 6,
    step: '06',
    title: 'User Intelligence & Library',
    description:
      'Audience-level demographics, device & OS breakdowns, a single-user activity drill-down for support and account management — plus a personal Library of saved views, custom dashboards, and template reports.',
    icon: ShieldCheck,
    bullets: ['Demographic breakdowns & geography', 'Single-user activity history', 'Saved views & report templates'],
    metric: 'Zero PII · DPDP Ready',
    mockup: <PrivacySafeMockup />,
  },
]

// Individual capability row
function CapabilityRow({
  cap,
  index,
  isActive,
  onHover,
  onInView,
}: {
  cap: (typeof capabilities)[0]
  index: number
  isActive: boolean
  onHover: () => void
  onInView: (index: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { margin: '-35% 0px -35% 0px' })

  React.useEffect(() => {
    if (isInView) {
      onInView(index)
    }
  }, [isInView, index, onInView])

  const active = isActive || isInView

  return (
    <div
      ref={ref}
      onMouseEnter={onHover}
      className="group border-b border-white/10 last:border-0 py-10 cursor-default"
    >
      {/* Step number */}
      <motion.p
        animate={{ color: active ? '#10B981' : 'rgba(255,255,255,0.2)' }}
        transition={{ duration: 0.3 }}
        className="text-[11px] font-mono font-bold tracking-[0.25em] mb-4"
      >
        {cap.step}
      </motion.p>

      {/* Title */}
      <motion.h3
        animate={{
          color: active ? '#FFFFFF' : 'rgba(255,255,255,0.25)',
        }}
        transition={{ duration: 0.3 }}
        className="font-bold leading-tight mb-4"
        style={{
          fontSize: 'clamp(22px, 2.5vw, 32px)',
          letterSpacing: '-0.022em',
        }}
      >
        {cap.title}
      </motion.h3>

      {/* Description */}
      <motion.p
        animate={{ opacity: active ? 0.7 : 0.2 }}
        transition={{ duration: 0.3 }}
        className="text-white text-[15px] leading-[1.7] max-w-sm mb-7"
      >
        {cap.description}
      </motion.p>

      {/* Bullets */}
      <motion.ul
        animate={{ opacity: active ? 1 : 0.18 }}
        transition={{ duration: 0.3 }}
        className="space-y-2.5 mb-7"
      >
        {cap.bullets.map((bullet, i) => (
          <li key={i} className="flex items-center gap-3 text-white text-sm">
            <CheckCircle2
              size={14}
              className="flex-shrink-0"
              style={{ color: active ? '#10B981' : 'rgba(255,255,255,0.2)' }}
            />
            <span style={{ color: active ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.2)' }}>
              {bullet}
            </span>
          </li>
        ))}
      </motion.ul>

      {/* Metric badge */}
      <motion.div
        animate={{ opacity: active ? 1 : 0.18 }}
        transition={{ duration: 0.3 }}
      >
        <span
          className="inline-flex px-4 py-2 rounded-full text-[10px] font-mono font-bold uppercase tracking-[0.18em]"
          style={{
            background: active ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.05)',
            border: `1px solid ${active ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.1)'}`,
            color: active ? '#10B981' : 'rgba(255,255,255,0.3)',
            transition: 'all 0.3s',
          }}
        >
          {cap.metric}
        </span>
      </motion.div>
    </div>
  )
}

export default function CapabilitiesSection({ className = '' }: { className?: string }) {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section
      className={`relative ${className}`}
      style={{ background: '#040816' }}
    >
      {/* Subtle ascending graph in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <line
              key={i}
              x1={i * 84} y1="0"
              x2={i * 84} y2="900"
              stroke="#FFFFFF"
              strokeWidth="0.5"
            />
          ))}
          <polyline
            points="0,850 200,700 400,560 600,430 800,320 1000,220 1200,140 1440,60"
            stroke="#10B981"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* ─── SECTION HEADER ─── */}
      <div className="max-w-[1320px] mx-auto px-6 md:px-16 pt-20 pb-0 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Label */}
          <span
            className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full border mb-6"
            style={{
              background: 'rgba(16,185,129,0.08)',
              borderColor: 'rgba(16,185,129,0.2)',
              color: '#10B981',
            }}
          >
            Platform Capabilities
          </span>

          {/* Headline */}
          <h2
            className="font-bold leading-tight mb-4"
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            Everything your team needs{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #00D97E 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              to understand users.
            </span>
          </h2>
          <p className="text-white/50 text-[15px] leading-relaxed max-w-lg">
            Six integrated sections designed to answer every business question — from high-level executive summaries to granular individual user activity.
          </p>
        </motion.div>
      </div>

      {/* ─── SPLIT STICKY LAYOUT ─── */}
      <div className="max-w-[1320px] mx-auto px-8 md:px-16 relative z-10">
        <div className="flex gap-16 lg:gap-20 items-start">

          {/* LEFT: Scrollable steps */}
          <div className="w-full lg:w-[48%] pb-24 pt-4">
            {capabilities.map((cap, i) => (
              <CapabilityRow
                key={cap.id}
                cap={cap}
                index={i}
                isActive={activeIdx === i}
                onHover={() => setActiveIdx(i)}
                onInView={(idx) => setActiveIdx(idx)}
              />
            ))}

            {/* Bottom CTA */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link
                href="/get-started"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-[11px] tracking-[0.14em] uppercase px-7 py-3.5 rounded-xl transition-all duration-200 hover:opacity-90 active:scale-95 text-center"
                style={{ background: '#10B981', color: '#010614' }}
              >
                Start Free Trial
              </Link>
              <Link
                href="/resources"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-medium text-sm px-7 py-3.5 rounded-xl border border-white/15 text-white/60 hover:text-white/90 hover:bg-white/5 transition-all duration-200 text-center"
              >
                View Documentation →
              </Link>
            </div>
          </div>

          {/* RIGHT: Sticky visual panel */}
          <div className="hidden lg:flex lg:w-[52%] sticky top-24 h-[calc(100vh-8rem)] items-center justify-center">
            <div className="w-full relative" style={{ maxWidth: 520 }}>
              {/* Outer device frame */}
              <div
                className="w-full relative overflow-hidden"
                style={{
                  minHeight: 480,
                }}
              >
                {/* Glow orb */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-[90px] pointer-events-none"
                  style={{ background: 'rgba(16,185,129,0.12)' }}
                />

                {/* Top bar — device chrome */}
                <div
                  className="flex items-center justify-between px-5 py-3.5 border-b"
                  style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#AAFF00]/40" />
                    <span className="text-[10px] font-mono text-white/30 tracking-widest">COGNERA PLATFORM</span>
                  </div>
                  <span
                    className="text-[10px] font-mono font-bold tracking-[0.15em] px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(170,255,0,0.1)', color: '#AAFF00', border: '1px solid rgba(170,255,0,0.2)' }}
                  >
                    {capabilities[activeIdx].step} / 06
                  </span>
                </div>

                {/* Mockup area */}
                <div className="relative z-10 p-8 flex items-center justify-center" style={{ minHeight: 400 }}>
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={activeIdx}
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -15, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      className="w-full flex items-center justify-center"
                    >
                      {capabilities[activeIdx].mockup}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom status bar */}
                <div
                  className="px-5 py-3 flex items-center justify-between border-t"
                  style={{ borderColor: 'rgba(255,255,255,0.05)' }}
                >
                  <span className="text-[10px] font-mono text-white/25">
                    {capabilities[activeIdx].title}
                  </span>
                  <span className="text-[10px] font-mono text-[#10B981]/60">
                    {capabilities[activeIdx].metric}
                  </span>
                </div>
              </div>

              {/* Reflect / ground shadow */}
              <div
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-xl pointer-events-none"
                style={{ background: 'rgba(16,185,129,0.15)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
