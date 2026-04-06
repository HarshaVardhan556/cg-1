'use client'

import React from 'react'
import Link from 'next/link'
import { motion, Variants } from 'framer-motion'
import { Quote, ShieldCheck, Zap, Activity, MousePointer2, Clock, Shield } from 'lucide-react'

const FloatingProof = ({ children, className, delay = 0 }: { children: React.ReactNode, className: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, x: className.includes('left') ? -20 : 20 }}
    animate={{
      opacity: 1,
      x: 0,
      y: [0, -12, 0]
    }}
    transition={{
      opacity: { duration: 0.8, delay: 0.6 + delay },
      x: { duration: 0.8, delay: 0.6 + delay },
      y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay }
    }}
    className={`hidden xl:flex flex-col gap-3 p-6 bg-white border border-slate-100/50 rounded-2xl shadow-[0_10px_40px_rgba(79,110,247,0.08)] w-64 absolute z-20 hover:shadow-[0_12px_48px_rgba(79,110,247,0.12)] hover:-translate-y-1 transition-all duration-300 pointer-events-auto ${className}`}
  >
    {children}
  </motion.div>
)

const FloatingProof = ({ children, className, delay = 0 }: { children: React.ReactNode, className: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, x: className.includes('left') ? -20 : 20 }}
    animate={{
      opacity: 1,
      x: 0,
      y: [0, -12, 0]
    }}
    transition={{
      opacity: { duration: 0.8, delay: 0.6 + delay },
      x: { duration: 0.8, delay: 0.6 + delay },
      y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay }
    }}
    className={`hidden xl:flex flex-col gap-3 p-6 bg-white border border-slate-100/50 rounded-2xl shadow-[0_10px_40px_rgba(79,110,247,0.08)] w-64 absolute z-20 hover:shadow-[0_12px_48px_rgba(79,110,247,0.12)] hover:-translate-y-1 transition-all duration-300 pointer-events-auto ${className}`}
  >
    {children}
  </motion.div>
)

export default function HeroSection({ className = "" }: { className?: string }) {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  }

  const item: Variants = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  }

  return (
    <section
      role="main"
      className="relative flex flex-col items-center pt-32 md:pt-48 pb-4 px-6 text-center overflow-hidden min-h-screen"
    >
      {/* HYBRID PREMIUM BACKGROUND (Neutralized for Global Aura) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={{
        background: `transparent`
      }} />

      {/* Grid Pattern (Subtle) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(
            circle, rgba(79,110,247,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          opacity: 0.4
        }}
      />

      {/* FLOATING SOCIAL PROOF - LEFT SIDE */}
      <FloatingProof className="left-10 top-1/4" delay={0}>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <Shield size={16} />
          </div>
          <span className="text-[10px] font-display font-black text-indigo-400 uppercase tracking-widest leading-none">PII Isolation</span>
        </div>
        <p className="text-[13px] font-body text-cognera-text text-left leading-relaxed">
          "Guaranteed 100% PII isolation at the <span className="font-bold text-indigo-600">edge layer</span>."
        </p>
        <p className="text-[10px] italic text-cognera-muted text-left">— Privacy Architect</p>
      </FloatingProof>

      <FloatingProof className="left-20 top-[55%]" delay={2}>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <Zap size={16} />
          </div>
          <span className="text-[10px] font-display font-black text-indigo-400 uppercase tracking-widest leading-none">Flow Detection</span>
        </div>
        <p className="text-[13px] font-body text-cognera-text text-left leading-relaxed">
          Surface when users are in the zone with <span className="font-bold text-indigo-600">high-engagement</span> detection.
        </p>
      </FloatingProof>

      {/* FLOATING SOCIAL PROOF (IMAGE 1 STYLE) - RIGHT SIDE */}
      <FloatingProof className="right-10 top-[20%]" delay={1}>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <Quote size={16} />
          </div>
          <span className="text-[10px] font-display font-black text-indigo-400 uppercase tracking-widest leading-none">Compliance</span>
        </div>
        <p className="text-[13px] font-body text-cognera-text text-left leading-relaxed">
          "Zero PII identifiers. <span className="font-bold text-indigo-600">DPDP-compliant</span> by design."
        </p>
        <p className="text-[10px] italic text-cognera-muted text-left">— Head of Data at FinTech</p>
      </FloatingProof>

      <FloatingProof className="right-24 top-[60%]" delay={3}>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <Activity size={16} />
          </div>
          <span className="text-[10px] font-display font-black text-indigo-400 uppercase tracking-widest leading-none">Behavioral Intel</span>
        </div>
        <p className="text-[13px] font-body text-cognera-text text-left leading-relaxed">
          Map distraction shifts and <span className="font-bold text-indigo-600">recovery time</span> across app sessions.
        </p>
      </FloatingProof>

      {/* HERO CONTENT */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-8 md:gap-10"
      >
        {/* Badge Pill */}
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2.5 bg-white border border-[#E2E8F0] rounded-full px-5 py-2 shadow-sm hover:shadow-[0_8px_32px_rgba(79,110,247,0.10)] hover:border-[#4F6EF730] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-cognera-primary animate-pulse" />
          <span className="text-[13px] font-bold text-cognera-text tracking-wide uppercase">Privacy-First Behavioral Intelligence</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-cognera-text max-w-4xl"
        >
          Understand behavior.<br />
          <span style={{
            background: 'linear-gradient(135deg, #4F6EF7 0%, #06B6D4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            display: 'inline-block'
          }}>
            Respect privacy.
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={item}
          className="font-body font-bold text-lg md:text-xl text-cognera-text-sec max-w-2xl leading-relaxed opacity-80"
        >
          Unlock deep behavioral insights without storing personal identifiers.
          Zero PII. <span className="text-black">Built for a privacy-first world.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-wrap justify-center gap-4 mt-4 w-full"
        >
          <Link
            href="/login"
            className="relative bg-gradient-to-r from-[#4F6EF7] to-[#6366F1] text-white px-10 md:px-12 py-[18px] rounded-xl font-bold text-base md:text-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(79,110,247,0.4)]"
            style={{
              boxShadow: '0 4px 20px rgba(79,110,247,0.30)'
            }}
          >
            Get Started Free
          </Link>
          <Link
            href="/login"
            className="bg-white/80 backdrop-blur-sm text-[#0F172A] font-bold text-base md:text-lg px-10 md:px-12 py-[18px] rounded-xl border border-[#E2E8F0] hover:border-[#4F6EF730] hover:bg-white hover:shadow-[0_8px_32px_rgba(79,110,247,0.08)] hover:-translate-y-0.5 transition-all duration-300"
          >
            Book a Demo
          </Link>
        </motion.div>

        {/* Stats Row Separator */}
        <div className="w-full max-w-2xl mx-auto h-px 
          bg-gradient-to-r from-transparent via-[#E2E8F0] 
          to-transparent mt-10 mb-8" />

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center gap-10 md:gap-16">
          <div className="flex flex-col items-center">
            <span className="font-display font-black text-3xl md:text-4xl text-[#0F172A] tracking-tight">99.9%</span>
            <span className="font-body text-xs text-[#94A3B8] uppercase tracking-widest mt-2">Privacy Safe</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display font-black text-3xl md:text-4xl text-[#0F172A] tracking-tight">3x</span>
            <span className="font-body text-xs text-[#94A3B8] uppercase tracking-widest mt-2">Insight Velocity</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display font-black text-3xl md:text-4xl text-[#0F172A] tracking-tight">0</span>
            <span className="font-body text-xs text-[#94A3B8] uppercase tracking-widest mt-2">PII Stored</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display font-black text-3xl md:text-4xl text-[#0F172A] tracking-tight">48hr</span>
            <span className="font-body text-xs text-[#94A3B8] uppercase tracking-widest mt-2">Time-to-Value</span>
          </div>
        </div>

      </motion.div>
    </section>
  )
}
