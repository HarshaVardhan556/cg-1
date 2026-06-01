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
          background: '#F8FAFC',
        }}
      />

      {/* Fine grid overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(15, 23, 42, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15, 23, 42, 0.04) 1px, transparent 1px)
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
          {[150, 300, 450, 600, 750].map((y, i) => (
            <motion.line
              key={`h${i}`}
              x1="200" y1={y} x2="1440" y2={y}
              stroke={i % 2 === 0 ? 'rgba(37,99,235,0.08)' : 'rgba(96,165,250,0.05)'}
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.5 + i * 0.3, delay: 0.5, ease: 'easeOut' }}
            />
          ))}

          {[
            { d: 'M 400 800 C 600 600 900 300 1440 180', color: 'rgba(37,99,235,0.12)', width: 1.5 },
            { d: 'M 200 700 C 500 500 850 400 1440 350', color: 'rgba(96,165,250,0.08)', width: 1 },
            { d: 'M 0 600 C 300 400 700 500 1100 200 T 1440 100', color: 'rgba(37,99,235,0.06)', width: 0.8 },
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

          {[
            { cx: 420, cy: 260 }, { cx: 750, cy: 350 }, { cx: 1080, cy: 210 },
            { cx: 960, cy: 490 }, { cx: 580, cy: 190 }, { cx: 1240, cy: 380 },
          ].map((node, i) => (
            <motion.circle
              key={`n${i}`}
              cx={node.cx} cy={node.cy} r={i % 3 === 0 ? 2.5 : 1.8}
              fill={i % 2 === 0 ? '#2563EB' : '#60A5FA'}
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
        className="absolute inset-0 z-10 flex flex-col justify-start pt-32 pb-14 px-8 md:px-16 lg:px-20"
      >
        <div className="max-w-[1320px] mx-auto w-full">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
            className="text-[#0F172A] font-bold leading-none mb-16"
            style={{
              fontSize: 'clamp(30px, 8vw, 82px)',
              letterSpacing: '-0.035em',
              lineHeight: 1.1,
            }}
          >
            Engineered for <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
              Behavioral Intelligence.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="font-mono text-[#475569] text-sm md:text-base mb-6 max-w-xl leading-relaxed"
            style={{ letterSpacing: '0.01em' }}
          >
            Powering decisions through privacy-first user analytics.
            <br />
            Cognera™ translates raw activity into actionable intelligence without ever storing PII.
          </motion.p>

          {/* CTA — Start Free Trial + Request Demo stacked closely */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-row items-start gap-3 mt-2"
          >
            <Link
              href="/get-started"
              aria-label="Start your free trial of Cognera"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-[12px] tracking-[0.14em] uppercase px-7 py-4 sm:py-3.5 rounded-xl transition-all duration-200 hover:opacity-90 active:scale-95 text-center shadow-[0_4px_12px_rgba(37,99,235,0.2)]"
              style={{ background: '#2563EB', color: '#FFFFFF' }}
            >
              Start Free Trial
            </Link>

            <Link
              href="/company/contact"
              aria-label="Request a personalized demo from our sales team"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-[12px] tracking-[0.14em] uppercase px-7 py-4 sm:py-3.5 rounded-xl border border-slate-200 text-[#475569] hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 text-center"
            >
              Request Demo
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="grid grid-cols-2 md:flex md:flex-wrap items-start md:items-center gap-x-8 gap-y-8 md:gap-10 mt-4 pt-4 border-t border-slate-200/80"
          >
            {[
              { num: 'Zero PII', label: 'Stored or Ingested' },
              { num: 'DPDP 2023', label: 'Architecturally Compliant' },
              { num: '<10ms', label: 'Signal Edge Latency' },
              { num: 'India-First', label: 'Sovereign Hosting' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-1.5 p-4 rounded-xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)] min-w-[140px] md:min-w-0 flex-1">
                <span
                  className="font-bold text-[#2563EB] leading-none"
                  style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', letterSpacing: '-0.02em' }}
                >
                  {stat.num}
                </span>
                <span className="text-[10px] font-mono text-[#475569] uppercase tracking-[0.12em] leading-tight max-w-[120px] md:max-w-none">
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
        style={{ background: 'linear-gradient(to bottom, transparent, #F8FAFC)' }}
      />
    </section>
  )
}