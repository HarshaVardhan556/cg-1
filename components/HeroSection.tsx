'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useState, useRef } from 'react'
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react'

const CategoryOrbit = dynamic(() => import('./CategoryOrbit'), { ssr: false })

const stats = [
  { num: '500M+', label: 'Sessions' },
  { num: '15',    label: 'Categories' },
  { num: 'Zero',  label: 'PII Stored' },
  { num: '<2ms',  label: 'Latency' },
]

export default function HeroSection() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    const x = (clientX / innerWidth - 0.5) * 20
    const y = (clientY / innerHeight - 0.5) * 20
    setMouse({ x, y })
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden bg-midnight-navy pt-20 pb-12"
    >
      {/* ─── LUXURY ASSETS BACKGROUND ─── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.img 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.25, scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          src="/images/luxury-wave.png" 
          alt="" 
          className="w-full h-full object-cover mix-blend-screen opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy via-transparent to-midnight-navy" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight-navy/40 via-transparent to-midnight-navy/40" />
      </div>
      
      {/* ─── LIQUID METAL BACKGROUND ─── */}
      <div className="absolute inset-0 bg-holographic opacity-15 pointer-events-none" />
      
      {/* ─── DASHBOARD MOCKUP FLOATING ─── */}
      <motion.div 
        initial={{ opacity: 0, x: 100, y: 100, rotate: -5 }}
        animate={{ opacity: 0.1, x: 0, y: 0, rotate: -10 }}
        transition={{ duration: 3, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="absolute -bottom-40 -right-20 w-[1200px] h-[1200px] pointer-events-none z-0 hidden lg:block"
      >
        <img src="/images/dashboard-luxury.png" alt="" className="w-full h-full object-contain blur-[4px] opacity-30" />
      </motion.div>

      {/* ─── SIGNATURE ELEMENTS (Animated Lines) ─── */}
      <div className="absolute top-1/4 left-0 w-full opacity-20 pointer-events-none">
        <div className="signature-line" style={{ animationDelay: '0s' }} />
      </div>
      <div className="absolute top-2/3 left-0 w-full opacity-10 pointer-events-none">
        <div className="signature-line" style={{ animationDelay: '-4s', transform: 'scaleX(-1)' }} />
      </div>

      {/* ─── GEOMETRIC ACCENTS ─── */}
      <div className="absolute top-20 left-10 w-4 h-4 border border-warm-gold/20 rounded-full animate-float opacity-30" />
      <div className="absolute bottom-40 right-20 w-8 h-8 border-t border-l border-warm-gold/20 animate-orbit-spin opacity-20" />
      <div className="absolute top-1/2 right-10 w-2 h-20 bg-gradient-to-b from-transparent via-luminous-emerald/10 to-transparent rotate-45" />

      {/* ─── NOISE OVERLAY ─── */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 md:px-12">
        <motion.div 
          style={{ y: y1, opacity }}
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          {/* Elite Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 mb-10 px-6 py-2.5 rounded-full border border-luminous-emerald/20 bg-luminous-emerald/5 backdrop-blur-md"
          >
            <div className="w-2 h-2 rounded-full bg-luminous-emerald animate-pulse" />
            <span className="text-[11px] font-mono font-black text-luminous-emerald uppercase tracking-[0.3em]">
              The Gold Standard in Privacy
            </span>
          </motion.div>

          {/* Luxury Headline */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-display font-black text-5xl md:text-6xl leading-[1.05] tracking-tight mb-8 text-white"
          >
            Behavioral <br /> 
            <span className="text-gradient-holographic">Clarity.</span>
          </motion.h1>

          {/* Refined Subtext */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.4 }}
            className="text-iridescent-pearl text-base md:text-lg font-body font-normal leading-relaxed max-w-md mb-10 text-white/50"
          >
            Sophisticated, privacy-first intelligence for the modern enterprise. 
            Understand intent without compromising identity.
          </motion.p>

          {/* Premium CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6 mb-16"
          >
            <Link
              href="/login"
              className="group relative inline-flex items-center gap-2 overflow-hidden px-10 py-5 rounded-2xl bg-gradient-to-r from-luminous-emerald to-emerald-600 text-midnight-navy font-display font-black text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-luminous-emerald/20"
            >
              <span className="relative z-10">Start Free Trial</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
              {/* Gold Shimmer Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-warm-gold/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </Link>
            
            <Link
              href="#"
              className="inline-flex items-center gap-2 px-10 py-5 rounded-2xl border border-white/10 text-white font-mono font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              Request Pilot
            </Link>
          </motion.div>

          {/* Floating Stats Display */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="w-full grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-8"
          >
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-2 group cursor-default">
                <span className="text-2xl md:text-3xl font-display font-black font-mono text-white group-hover:text-warm-gold transition-colors duration-500 tracking-tight">
                  {s.num}
                </span>
                <span className="text-xs font-mono font-normal text-soft-slate uppercase tracking-widest">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ─── FOOTER GRADIENT ─── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-midnight-navy to-transparent pointer-events-none" />
    </section>
  )
}

