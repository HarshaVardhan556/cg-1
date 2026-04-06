'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import dynamic from 'next/dynamic'

const CategoryOrbit = dynamic(() => import('./CategoryOrbit'), { ssr: false })

const words = [
  { text: 'Analyze.', gradient: false },
  { text: 'Protect.',  gradient: true  },
  { text: 'Thrive.',   gradient: false },
]

const stats = [
  { num: '500M+', label: 'Sessions Analyzed' },
  { num: '15',    label: 'App Categories' },
  { num: '0',     label: 'PII Stored' },
  { num: '2ms',   label: 'Signal Latency' },
]

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #010D26 0%, #270F59 40%, #010D26 70%, #0A0A1A 100%)',
      }}
    >
      {/* ─── ANIMATED MESH GRADIENT ─── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(123,108,217,0.35) 0%, transparent 55%),
            radial-gradient(ellipse at 80% 20%, rgba(210,136,242,0.18) 0%, transparent 55%),
            radial-gradient(ellipse at 60% 80%, rgba(35,81,140,0.4)   0%, transparent 55%)
          `,
          animation: 'orbDrift 18s ease-in-out infinite',
        }}
      />

      {/* ─── NOISE TEXTURE ─── */}
      <div className="absolute inset-0 noise-overlay opacity-[0.06] pointer-events-none" />

      {/* ─── DARK GRID ─── */}
      <div className="absolute inset-0 dark-grid opacity-40 pointer-events-none" />

      {/* ─── MAIN CONTENT ─── */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 pt-32 pb-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-0 items-center min-h-[80vh]">

          {/* ─── LEFT: COPY ─── */}
          <div className="flex flex-col gap-0">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 mb-8 self-start border rounded-full px-4 py-2"
              style={{
                borderColor: 'rgba(123,108,217,0.35)',
                background:  'rgba(123,108,217,0.1)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute h-full w-full rounded-full bg-[#D288F2] opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-[#D288F2]" />
              </span>
              <span className="text-xs font-mono font-semibold text-[#D288F2] uppercase tracking-[0.2em]">
                Privacy-First Intelligence
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-display font-black tracking-tight leading-[1.0] mb-8">
              {words.map((word, i) => (
                <motion.span
                  key={word.text}
                  initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0,  filter: 'blur(0px)'  }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className={`block text-6xl md:text-7xl lg:text-8xl ${word.gradient ? 'text-shimmer' : 'text-white'}`}
                >
                  {word.text}
                </motion.span>
              ))}
            </h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-white/50 text-lg md:text-xl leading-relaxed font-body font-light max-w-lg mb-10"
            >
              The most advanced mobile behavioral analytics SDK. Track 15 app categories 
              with zero PII — built for enterprises who demand privacy-by-design.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-start gap-4 mb-12"
            >
              <Link
                href="/login"
                className="font-display font-semibold text-white px-8 py-4 rounded-xl transition-all duration-200 hover:brightness-125 hover:-translate-y-0.5"
                style={{
                  background:  'linear-gradient(135deg, #270F59 0%, #7B6CD9 100%)',
                  border:      '1px solid rgba(123,108,217,0.4)',
                  boxShadow:   '0 8px 32px rgba(123,108,217,0.35)',
                }}
              >
                Get Started Free →
              </Link>
              <Link
                href="#"
                className="font-medium text-white/80 hover:text-white px-8 py-4 rounded-xl border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-200"
              >
                Explore Demo
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="border-t border-white/10 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8"
            >
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span
                    className="font-mono font-black text-2xl md:text-3xl"
                    style={{
                      background: 'linear-gradient(135deg, #7B6CD9, #D288F2)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {s.num}
                  </span>
                  <span className="text-white/40 text-xs uppercase tracking-widest font-mono">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ─── RIGHT: CATEGORY ORBIT ─── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
            animate={{ opacity: 1, scale: 1,    rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[480px] md:h-[560px] lg:h-[620px] hidden lg:flex items-center justify-center"
          >
            <CategoryOrbit />
          </motion.div>
        </div>
      </div>

      {/* ─── WAVE TRANSITION → WHITE ─── */}
      <div className="relative z-20 w-full overflow-hidden leading-none pointer-events-none" style={{ marginBottom: '-2px' }}>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full block" style={{ minHeight: '80px' }}>
          <path fill="#FFFFFF" d="M0,120 C360,20 720,100 1080,40 C1260,10 1380,60 1440,80 L1440,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  )
}
