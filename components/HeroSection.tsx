'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRef, useEffect, useState } from 'react'

// Animated behavioral flow visualization — Auxia-style
function BehavioralFlowViz() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setStep(s => (s + 1) % 3)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  const users = [
    { label: 'High-Intent Shopper', detail: 'Viewed 8 products · Cart add', color: '#0B4FFF' },
    { label: 'Cognitive Load Risk', detail: 'AFI 0.78 · 5th session today', color: '#0B4FFF' },
    { label: 'Power User Cohort', detail: 'D30 retained · Shared 3×', color: '#0B4FFF' },
  ]

  const actions = [
    { label: 'Behavioral Signal', sublabel: 'CAPTURED', icon: '⚡' },
    { label: 'Intent Scored', sublabel: 'ANALYZED', icon: '◎' },
    { label: 'Insight Delivered', sublabel: 'ACTIONED', icon: '→' },
  ]

  const outcomes = [
    { metric: '+40%', label: 'Cart Recovery' },
    { metric: '2.3×', label: 'Engagement Depth' },
    { metric: '<2ms', label: 'Signal Latency' },
  ]

  return (
    <div className="relative w-full select-none" style={{ minHeight: 420 }}>
      {/* Faint grid background */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(#E2E1D3 1px, transparent 1px), linear-gradient(90deg, #E2E1D3 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        opacity: 0.3,
        borderRadius: 16,
      }} />

      <div className="relative z-10 flex flex-col gap-5 p-2">
        {/* User persona chips — top row */}
        <div className="flex flex-col gap-2.5">
          {users.map((u, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: step === i ? 1 : 0.35, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl border"
              style={{
                background: step === i ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
                borderColor: step === i ? '#0B4FFF' : '#E2E1D3',
                boxShadow: step === i ? '0 4px 16px rgba(11,79,255,0.1)' : 'none',
                transition: 'all 0.4s ease',
              }}
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: step === i ? '#0B4FFF' : '#E2E1D3' }}>
                <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                  <path d="M7.8 6.18C9.1 6.84 10 8.19 10 9.75V10.5H2V9.75C2 8.19 2.9 6.84 4.2 6.18C4.71 6.54 5.33 6.75 6 6.75C6.67 6.75 7.29 6.54 7.8 6.18ZM6 1.25C7.31 1.25 8.38 2.31 8.38 3.63C8.38 4.94 7.31 6 6 6C4.69 6 3.63 4.94 3.63 3.63C3.63 2.31 4.69 1.25 6 1.25Z" fill={step === i ? '#F0EFE3' : '#888'} />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate" style={{ color: step === i ? '#0D0D0D' : '#888' }}>{u.label}</p>
                <p className="text-[10px] truncate mt-0.5" style={{ color: '#888' }}>{u.detail}</p>
              </div>
              {step === i && (
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#0B4FFF' }} />
              )}
            </motion.div>
          ))}
        </div>

        {/* Flowing connector line */}
        <div className="flex items-center justify-center gap-0 relative py-1">
          <svg width="100%" height="36" viewBox="0 0 400 36" preserveAspectRatio="none" fill="none" className="absolute inset-0">
            <motion.path
              d="M 0 18 C 100 18 300 18 400 18"
              stroke="#0B4FFF"
              strokeWidth="2"
              strokeDasharray="6 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 1, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop', repeatDelay: 1.5 }}
            />
          </svg>
          <div className="flex gap-3 relative z-10">
            {actions.map((a, i) => (
              <motion.div
                key={i}
                animate={{ scale: step === i ? 1.08 : 1, opacity: step === i ? 1 : 0.5 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-wider"
                style={{
                  background: step === i ? '#0B4FFF' : '#FFFFFF',
                  borderColor: step === i ? '#0B4FFF' : '#E2E1D3',
                  color: step === i ? '#F0EFE3' : '#888',
                }}
              >
                <span>{a.icon}</span>
                <span>{a.sublabel}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Outcome metrics — bottom row */}
        <div className="grid grid-cols-3 gap-2.5">
          {outcomes.map((o, i) => (
            <div
              key={i}
              className="rounded-xl border p-3 text-center"
              style={{ background: '#FFFFFF', borderColor: '#E2E1D3' }}
            >
              <p className="font-bold text-lg leading-none mb-1" style={{ color: '#0B4FFF', letterSpacing: '-0.02em' }}>{o.metric}</p>
              <p className="text-[9px] font-semibold uppercase tracking-widest" style={{ color: '#888' }}>{o.label}</p>
            </div>
          ))}
        </div>

        {/* Live indicator */}
        <div className="flex items-center justify-end gap-1.5 pr-1">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#0B4FFF' }} />
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest" style={{ color: '#888' }}>Live Signal Processing</span>
        </div>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 50% 50%, #F5F4EC 0%, #F0EFE3 75%)',
        minHeight: '100svh'
      }}
    >
      {/* Precision dot matrix overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none dot-matrix-cream opacity-60" />

      {/* Fine grid overlay — Auxia-style */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(#E2E1D3 1px, transparent 1px),
            linear-gradient(90deg, #E2E1D3 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
          opacity: 0.25,
        }}
      />

      {/* Organic SVG decoration — Auxia-style flowing line */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          fill="none"
        >
          <motion.path
            d="M0 120 C 360 80 720 160 1080 90 C 1260 60 1380 110 1440 100 L1440 200 L0 200 Z"
            fill="#F5F4EC"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </svg>
      </div>

      {/* ─── HERO CONTENT ─── */}
      <div className="relative z-10 max-w-[960px] mx-auto px-6 flex flex-col items-center text-center" style={{ paddingTop: '160px', paddingBottom: '90px' }}>

        {/* Announcement badge — Auxia-style */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <a
            href="/resources/blog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-semibold transition-all duration-200 hover:opacity-80"
            style={{
              background: '#0B4FFF',
              color: '#F0EFE3',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse inline-block" />
            Privacy-first intelligence for modern digital ecosystems →
          </a>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          style={{
            fontSize: 'clamp(42px, 5.8vw, 76px)',
            fontWeight: 700,
            letterSpacing: '-0.035em',
            lineHeight: 1.05,
            color: '#0D0D0D',
            marginBottom: '28px',
          }}
        >
          Behavioral intelligence<br />
          <span style={{ color: '#0B4FFF' }}>that drives results.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          style={{
            color: '#4A4A4A',
            fontSize: '18px',
            lineHeight: 1.75,
            maxWidth: '640px',
            marginBottom: '40px',
          }}
        >
          Cognera is the privacy-first analytics system behind every user interaction — capturing behavioral signals, scoring intent, and delivering clarity without ever storing personal data.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-row items-center justify-center gap-4 flex-wrap"
        >
          <Link
            href="/get-started"
            className="inline-flex items-center justify-center gap-2 font-semibold text-[14px] px-8 py-3.5 rounded-full transition-all duration-200 active:scale-95"
            style={{
              background: '#0B4FFF',
              color: '#F0EFE3',
              boxShadow: '0 4px 20px rgba(11,79,255,0.25)',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#0040D4')}
            onMouseLeave={e => (e.currentTarget.style.background = '#0B4FFF')}
          >
            Request a Demo
          </Link>

          <Link
            href="/resources/blog"
            className="inline-flex items-center justify-center gap-2 font-medium text-[14px] px-8 py-3.5 rounded-full border transition-all duration-200"
            style={{
              border: '1.5px solid #0D0D0D',
              color: '#0D0D0D',
              background: 'transparent',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#0D0D0D'; e.currentTarget.style.color = '#F0EFE3' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#0D0D0D' }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M13.44 6.88L5.89 2.00C5.01 1.42 3.84 2.06 3.84 3.12V12.88C3.84 13.94 5.01 14.58 5.89 14.00L13.44 9.12C14.25 8.59 14.25 7.41 13.44 6.88Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            See how it works
          </Link>
        </motion.div>

        {/* Stats strip — inline, Auxia-style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-12 pt-8 w-full max-w-[640px]"
          style={{ borderTop: '1px solid #E2E1D3' }}
        >
          {[
            { num: 'Zero PII', label: 'Stored or Ingested' },
            { num: 'DPDP 2023', label: 'Compliant' },
            { num: '<2ms', label: 'Signal Latency' },
            { num: 'India-First', label: 'Hosting' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col gap-0.5 items-center">
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#0D0D0D', letterSpacing: '-0.01em' }}>{stat.num}</span>
              <span style={{ fontSize: '11px', color: '#888', letterSpacing: '0.05em' }}>{stat.label}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}