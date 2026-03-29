'use client'

import Link from 'next/link'
import { motion, Variants } from 'framer-motion'
import { CheckCircle2, LayoutDashboard, Database, PieChart } from 'lucide-react'

export default function HeroSection() {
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
      className="relative flex flex-col items-center pt-32 md:pt-48 pb-16 md:pb-24 px-6 text-center overflow-hidden min-h-screen"
    >
      {/* FIX 1 — HERO BACKGROUND */}
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={{
        background: `
          radial-gradient(ellipse 80% 60% at 15% 0%,
            rgba(79,110,247,0.12) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 85% 10%,
            rgba(6,182,212,0.09) 0%, transparent 55%),
          radial-gradient(ellipse 40% 40% at 50% 100%,
            rgba(79,110,247,0.07) 0%, transparent 60%),
          linear-gradient(160deg,
            #EEF2FF 0%, #F5F8FF 30%,
            #F0FFFE 60%, #FAFBFF 100%)`
      }} />

      <div aria-hidden="true" className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `radial-gradient(
            circle, rgba(79,110,247,0.12) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          opacity: 0.5
        }}
      />

      <div aria-hidden="true" className="absolute -top-48 -left-48 
        -z-10 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle,
            rgba(79,110,247,0.14) 0%,
            rgba(79,110,247,0.04) 40%,
            transparent 70%)`,
          filter: 'blur(48px)',
          animation: 'orbFloat 12s ease-in-out infinite'
        }}
      />

      <div aria-hidden="true" className="absolute -bottom-48 
        -right-24 -z-10 w-[600px] h-[600px] rounded-full
        pointer-events-none"
        style={{
          background: `radial-gradient(circle,
            rgba(6,182,212,0.12) 0%,
            rgba(6,182,212,0.03) 40%,
            transparent 70%)`,
          filter: 'blur(56px)',
          animation: 'orbFloat 15s ease-in-out infinite reverse'
        }}
      />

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
          className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-cognera-text max-w-4xl"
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
          className="font-body font-normal text-lg md:text-xl text-cognera-text-sec max-w-2xl leading-relaxed opacity-90"
        >
          Unlock deep behavioral insights without storing personal identifiers. 
          Zero PII. Built for a privacy-first world.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          variants={item}
          className="flex flex-wrap justify-center gap-5 mt-4 w-full"
        >
          <Link 
            href="/login"
            className="group relative bg-[#4F6EF7] text-white px-10 md:px-12 py-4.5 rounded-xl font-bold text-lg transition-all duration-200 hover:-translate-y-0.5"
            style={{
              boxShadow: '0 4px 20px rgba(79,110,247,0.35)'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 8px 32px rgba(79,110,247,0.45)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 4px 20px rgba(79,110,247,0.35)')}
          >
            Get Started Free
          </Link>
          <Link 
            href="/login"
            className="bg-white text-cognera-text font-bold text-lg px-10 md:px-12 py-4.5 rounded-2xl border border-[#E2E8F0] hover:border-[#4F6EF720] hover:shadow-[0_8px_40px_rgba(79,110,247,0.10)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            Book a Demo
          </Link>
        </motion.div>

        {/* Stats Row Separator (Fix 4) */}
        <div className="w-full max-w-2xl mx-auto h-px 
          bg-gradient-to-r from-transparent via-[#E2E8F0] 
          to-transparent mt-10 mb-8" />
        
        {/* Placeholder for stats row if needed, since the divider was requested to be above it */}
        <div className="flex gap-12 md:gap-20 opacity-60">
           <div className="flex flex-col">
              <span className="text-2xl font-display font-black text-cognera-text">50M+</span>
              <span className="text-[10px] font-bold text-cognera-muted uppercase tracking-widest">Events Processed</span>
           </div>
           <div className="flex flex-col">
              <span className="text-2xl font-display font-black text-cognera-text">100%</span>
              <span className="text-[10px] font-bold text-cognera-muted uppercase tracking-widest">Privacy Safe</span>
           </div>
           <div className="flex flex-col">
              <span className="text-2xl font-display font-black text-cognera-text">GDPR</span>
              <span className="text-[10px] font-bold text-cognera-muted uppercase tracking-widest">Compliant</span>
           </div>
        </div>

      </motion.div>
    </section>
  )
}
