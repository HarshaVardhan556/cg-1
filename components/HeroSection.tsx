'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useState } from 'react'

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
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    const x = (clientX / innerWidth - 0.5) * 20
    const y = (clientY / innerHeight - 0.5) * 20
    setMouse({ x, y })
  }
  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] flex flex-col overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #344859 0%, #1A2D3C 100%)',
      }}
    >
      {/* ─── INTERACTIVE MOUSE GLOW ─── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30 transition-transform duration-700 ease-out"
        style={{
          background: `radial-gradient(600px circle at calc(50% + ${mouse.x * 2}px) calc(50% + ${mouse.y * 2}px), rgba(123,108,217,0.15), transparent 80%)`,
        }}
      />

      {/* ─── ANIMATED MESH GRADIENT (Subtle) ─── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 40%, rgba(123,108,217,0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 10%, rgba(5,17,242,0.08) 0%, transparent 40%)
          `,
        }}
      />

      {/* ─── NOISE TEXTURE ─── */}
      <div className="absolute inset-0 noise-overlay opacity-[0.06] pointer-events-none" />

      {/* ─── DARK GRID ─── */}
      <div className="absolute inset-0 dark-grid opacity-30 pointer-events-none" />

      {/* ─── MAIN CONTENT (Static for instant load) ─── */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 pt-32 pb-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-0 items-center min-h-[75vh]">

          {/* ─── LEFT: COPY ─── */}
          <div className="flex flex-col gap-0 transform transition-transform duration-1000 ease-out" style={{ transform: `translate(${mouse.x * -0.2}px, ${mouse.y * -0.2}px)` }}>

            {/* Badge */}
            <div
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
            </div>

            {/* Headline */}
            <h1 className="font-display font-black tracking-tight leading-[1.0] mb-8">
              {words.map((word, i) => (
                <span
                  key={word.text}
                  className={`block text-5xl md:text-6xl lg:text-7xl tracking-tighter ${word.gradient ? 'text-shimmer font-black' : 'text-white font-bold'}`}
                >
                  {word.text}
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <p className="text-white/50 text-lg md:text-xl leading-relaxed font-body font-light max-w-lg mb-10">
              The most advanced mobile behavioral analytics SDK. Track 15 app categories 
              with zero PII — built for enterprises who demand privacy-by-design.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
              <Link
                href="/login"
                className="w-full sm:w-auto text-center font-display font-bold text-white px-10 py-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-[1.05] hover:shadow-brand-glow"
                style={{
                  background: 'linear-gradient(135deg, #7B6CD9 0%, #0511F2 100%)',
                }}
              >
                Get Started Free →
              </Link>
              <Link
                href="#"
                className="w-full sm:w-auto text-center font-medium text-white/80 hover:text-white px-8 py-4 rounded-xl border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-200"
              >
                Explore Demo
              </Link>
            </div>

            {/* Stats */}
            <div className="border-t border-white/10 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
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
            </div>
          </div>

          {/* ─── RIGHT: CATEGORY ORBIT (Subtle Parallax) ─── */}
          <div 
            className="relative h-[480px] md:h-[560px] lg:h-[620px] hidden lg:flex items-center justify-center transition-transform duration-1000 ease-out"
            style={{ transform: `translate(${mouse.x * 0.4}px, ${mouse.y * 0.4}px) rotateX(${mouse.y * -0.1}deg) rotateY(${mouse.x * 0.1}deg)` }}
          >
            <CategoryOrbit />
          </div>
        </div>
      </div>

      {/* Spacer to prevent overlap with next section if needed */}
      <div className="h-20" />
    </section>
  )
}
