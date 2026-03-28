'use client'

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
      {/* Subtle Radial Light */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-[#4F46E5] opacity-[0.03] rounded-full blur-[120px] pointer-events-none"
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
          className="inline-flex items-center gap-2.5 bg-white border border-cognera-border/50 rounded-full px-5 py-2 shadow-sm hover:shadow-md transition-shadow"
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
          Respect privacy.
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
          <button 
            aria-label="Request a pilot program"
            className="group relative bg-gradient-to-r from-cognera-primary to-cognera-secondary text-white px-10 md:px-12 py-4.5 rounded-xl font-bold text-lg shadow-[0_8px_32px_rgba(79,70,229,0.25)] hover:shadow-[0_12px_48px_rgba(79,70,229,0.35)] hover:-translate-y-1 transition-all duration-300"
          >
            Get Started Free
          </button>
          <button 
            aria-label="Book a demonstration"
            className="bg-white text-cognera-text font-bold text-lg px-10 md:px-12 py-4.5 rounded-xl border border-cognera-border hover:bg-cognera-bg-soft hover:shadow-sm hover:-translate-y-1 transition-all duration-300"
          >
            Book a Demo
          </button>
        </motion.div>

      </motion.div>
    </section>
  )
}
