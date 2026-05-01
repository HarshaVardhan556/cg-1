'use client'

import { motion, useTransform, useScroll } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()

  const imgY = useTransform(scrollY, [0, 600], [0, 100])
  const textY = useTransform(scrollY, [0, 600], [0, -50])
  const overallOpacity = useTransform(scrollY, [0, 450], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* ─── CINEMATIC BACKGROUND ─── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 60% 35%, rgba(180,100,30,0.55) 0%, rgba(120,60,15,0.3) 30%, transparent 65%),
            linear-gradient(180deg, #0D1B2A 0%, #162030 15%, #25180A 45%, #080C10 75%, #000000 100%)
          `,
        }}
      />

      {/* Dark vignette edges */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 100% 100% at 0% 50%, rgba(0,0,0,0.5) 0%, transparent 50%),
            radial-gradient(ellipse 100% 100% at 100% 50%, rgba(0,0,0,0.4) 0%, transparent 50%)
          `,
        }}
      />

      {/* Fine grid overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* ─── SIGNAL VISUALIZATION ─── */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 z-[1] pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Horizontal data lines */}
          {[150, 300, 450, 600, 750].map((y, i) => (
            <motion.line
              key={`h${i}`}
              x1="200" y1={y} x2="1440" y2={y}
              stroke={i % 2 === 0 ? 'rgba(16,185,129,0.12)' : 'rgba(170,255,0,0.07)'}
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.5 + i * 0.3, delay: 0.5, ease: 'easeOut' }}
            />
          ))}

          {/* Signal paths - elegant curves */}
          {[
            { d: 'M 400 800 C 600 600 900 300 1440 180', color: 'rgba(16,185,129,0.2)', width: 1.5 },
            { d: 'M 200 700 C 500 500 850 400 1440 350', color: 'rgba(170,255,0,0.12)', width: 1 },
            { d: 'M 0 600 C 300 400 700 500 1100 200 T 1440 100', color: 'rgba(16,185,129,0.1)', width: 0.8 },
          ].map((path, i) => (
            <motion.path
              key={`p${i}`}
              d={path.d}
              stroke={path.color}
              strokeWidth={path.width}
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 4 + i, delay: 0.8 + i * 0.5, ease: 'easeOut' }}
            />
          ))}

          {/* Data nodes */}
          {[
            { cx: 420, cy: 260 }, { cx: 750, cy: 350 }, { cx: 1080, cy: 210 },
            { cx: 960, cy: 490 }, { cx: 580, cy: 190 }, { cx: 1240, cy: 380 },
          ].map((node, i) => (
            <motion.circle
              key={`n${i}`}
              cx={node.cx} cy={node.cy} r={i % 3 === 0 ? 2.5 : 1.8}
              fill={i % 2 === 0 ? '#AAFF00' : '#10B981'}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.9, 0.5], scale: [0, 1.8, 1] }}
              transition={{ duration: 1.5, delay: 1.5 + i * 0.25, repeat: Infinity, repeatDelay: 4 + i * 0.5 }}
            />
          ))}
        </svg>
      </motion.div>

      {/* ─── HERO CONTENT ─── */}
      <motion.div
        style={{ y: textY, opacity: overallOpacity }}
        className="absolute inset-0 z-10 flex flex-col justify-center pt-24 pb-14 px-8 md:px-16 lg:px-20"
      >
        <div className="max-w-[1320px] mx-auto w-full">

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center gap-6 mb-7"
          >
            {/* <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
              style={{
                background: 'rgba(170,255,0,0.08)',
                border: '1px solid rgba(170,255,0,0.22)',
              }}
            > */}
            {/* <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
              <span className="text-[10px] font-mono font-bold text-[#AAFF00] uppercase tracking-[0.28em]">
                Behavioral Discovery Engine
              </span> */}
            {/* </div> */}
            <span className="hidden md:block text-white/20 text-xs font-mono tracking-widest">
              DPDP · GDPR · Zero PII
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
            className="text-white font-bold leading-none mb-5"
            style={{
              fontSize: 'clamp(34px, 7.5vw, 82px)',
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
            }}
          >
            Engineered for <br className="hidden sm:block" />
            <span
              style={{
                background: 'linear-gradient(135deg, #00E87A 0%, #AAFF00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Behavioral Intelligence.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="font-mono text-white/45 text-sm md:text-base mb-10 max-w-xl leading-relaxed"
            style={{ letterSpacing: '0.01em' }}
          >
            Powering decisions through privacy-first user analytics.
            <br />
            Cognera™ translates raw activity into actionable intelligence without ever storing PII.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4"
          >
            <Link
              href="/get-started"
              aria-label="Start your free trial of Cognera"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-[12px] tracking-[0.14em] uppercase px-7 py-4 sm:py-3.5 rounded-xl transition-all duration-200 hover:opacity-90 active:scale-95 text-center"
              style={{ background: '#AAFF00', color: '#080C10' }}
            >
              Start Free Trial
            </Link>
            <Link
              href="/company/contact"
              aria-label="Request a personalized demo from our sales team"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-medium text-sm text-white/55 hover:text-white/85 px-6 py-4 sm:py-3.5 rounded-xl border border-white/12 hover:border-white/22 transition-all duration-200 hover:bg-white/4 text-center"
            >
              Request Demo
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="grid grid-cols-2 md:flex md:flex-wrap items-start md:items-center gap-x-8 gap-y-8 md:gap-10 mt-14 pt-8 border-t border-white/[0.07]"
          >
            {[
              { num: '500M+', label: 'Sessions Analyzed' },
              { num: '<2ms', label: 'Signal Latency' },
              { num: 'Zero', label: 'PII Stored' },
              { num: '15+', label: 'Verticals Served' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <span
                  className="font-bold text-white leading-none"
                  style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', letterSpacing: '-0.02em' }}
                >
                  {stat.num}
                </span>
                <span className="text-[10px] font-mono text-white/28 uppercase tracking-[0.18em] leading-tight max-w-[100px] md:max-w-none">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-[2]"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.65))' }}
      />
    </section>
  )
}
