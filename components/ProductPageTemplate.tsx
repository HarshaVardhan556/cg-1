'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ArrowRight, Sparkles, ChevronRight, BarChart3, Zap, ShieldCheck } from 'lucide-react'

/* ─── Types ─── */
export interface ProductFeature {
  icon: ReactNode
  title: string
  desc: string
}

export interface ProductStat {
  num: string
  label: string
}

export interface ProductStep {
  num: string
  title: string
  desc: string
}

export interface ProductPageProps {
  badge: string
  headline: string
  headlineAccent: string
  subhead: string
  stats: ProductStat[]
  featuresTitle: string
  features: ProductFeature[]
  steps: ProductStep[]
  ctaTitle: string
  ctaDesc: string
  gradientFrom: string
  gradientTo: string
  accentColor: string
}

export default function ProductPageTemplate({
  badge, headline, headlineAccent, subhead,
  stats, featuresTitle, features, steps,
  ctaTitle, ctaDesc, gradientFrom, gradientTo, accentColor,
}: ProductPageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroY = useTransform(scrollY, [0, 400], [0, 100])

  return (
    <main className="min-h-screen bg-[#080A12] overflow-x-hidden selection:bg-[#AAFF00]/20 selection:text-[#080A12]" ref={containerRef}>
      <Navbar />

      {/* ─── WORLD CLASS CINEMATIC HERO ─── */}
      <section className="relative pt-44 pb-32 overflow-hidden border-b border-white/[0.03]">
        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="absolute inset-0 z-0">
          <div className="ambient-glow top-0 left-0 bg-[#10B981]/15" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#AAFF00]/5 blur-[130px] rounded-full" />
          <div className="absolute inset-0 dark-grid opacity-[0.2]" />
          <div className="absolute inset-0 noise-overlay opacity-[0.03]" />
        </motion.div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-8 md:px-16 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="inline-flex items-center gap-3 text-[10px] font-mono font-black uppercase tracking-[0.4em] px-5 py-2 rounded-full border border-white/10 bg-white/5 text-white/50 mb-10">
              <Sparkles size={12} className="text-[#AAFF00]" />
              {badge}
            </span>

            <h1 className="text-white font-bold leading-[0.92] mb-10 text-balance max-w-4xl animate-reveal"
              style={{ fontSize: 'clamp(44px, 8vw, 84px)', letterSpacing: '-0.045em' }}>
              {headline} <br />
              <span className="text-gradient-brand italic">
                {headlineAccent}
              </span>
            </h1>

            <p className="text-white/40 text-lg md:text-xl leading-relaxed max-w-2xl mb-14 font-medium">
              {subhead}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
              <Link href="/get-started"
                className="btn-terminal-green h-15 px-12 rounded-2xl flex items-center justify-center gap-4 text-base shadow-[0_0_30px_rgba(170,255,0,0.25)] group"
              >
                Initalize Free Trial 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/company/contact"
                className="h-15 px-10 rounded-2xl border border-white/10 text-white/40 font-bold hover:bg-white/5 hover:text-white transition-all flex items-center justify-center text-sm uppercase tracking-widest"
              >
                Request Access
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── KINETIC STATS ─── */}
      <section className="py-24 px-8 md:px-16 lg:px-20 bg-[#060810] border-b border-white/[0.03]">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter text-white">
                  {s.num}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] shadow-[0_0_8px_#AAFF00]" />
                  <p className="text-[11px] font-mono font-black uppercase tracking-[0.2em] text-white/20 truncate">
                    {s.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURE RADIANCE ─── */}
      <section className="py-40 px-8 md:px-16 lg:px-20 bg-[#080A12]">
        <div className="max-w-[1360px] mx-auto">
          <div className="max-w-3xl mb-32 text-center md:text-left">
            <span className="text-[#AAFF00] font-mono text-[11px] font-black uppercase tracking-[0.5em] mb-8 block">Capability Suite</span>
            <h2 className="text-white font-bold text-4xl md:text-6xl tracking-tighter leading-[1.05] animate-reveal">
              {featuresTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-12 group hover:bg-white/[0.04] transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-[1.25rem] bg-white/5 border border-white/10 flex items-center justify-center mb-10 group-hover:bg-[#AAFF00]/10 group-hover:border-[#AAFF00]/30 transition-all duration-500">
                  <div className="text-white/30 group-hover:text-[#AAFF00] transition-colors">
                    {f.icon}
                  </div>
                </div>
                <h3 className="text-white font-bold text-2xl mb-5 tracking-tight group-hover:text-white transition-colors">
                  {f.title}
                </h3>
                <p className="text-white/35 text-[17px] leading-relaxed group-hover:text-white/50 transition-colors">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCEDURAL WORKFLOW ─── */}
      <section className="py-40 px-8 md:px-16 lg:px-20 bg-[#060810] border-y border-white/[0.03]">
        <div className="max-w-[1360px] mx-auto grid lg:grid-cols-[1fr_2fr] gap-32 items-start">
          <div className="sticky top-32">
            <span className="text-[#AAFF00] font-mono text-[11px] font-black uppercase tracking-[0.4em] mb-8 block font-black">Implementation</span>
            <h2 className="text-white font-bold text-4xl md:text-6xl tracking-tighter leading-[1.05]">
              Rapid deployment <br />protocol
            </h2>
            <p className="text-white/40 text-xl leading-relaxed mt-10 max-w-sm font-medium">
              Our engineering-first approach ensures you go from integration to first insight in under 12 minutes.
            </p>
            
            <div className="mt-14 inline-flex items-center gap-4 px-6 py-3 rounded-2xl border border-[#AAFF00]/10 bg-[#AAFF00]/5">
              <ShieldCheck size={20} className="text-[#AAFF00]" />
              <p className="text-[10px] font-mono font-black text-white/40 uppercase tracking-[0.25em]">Validated Sync Protocol</p>
            </div>
          </div>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="surface-elevated p-12 rounded-[2.5rem] hover:bg-white/[0.04] hover:border-[#AAFF00]/20 transition-all duration-500 group"
              >
                <div className="flex items-start gap-10">
                  <div className="text-4xl font-black text-white/[0.04] group-hover:text-[#AAFF00]/10 transition-colors font-mono shrink-0">
                    {step.num}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-2xl mb-4 tracking-tight group-hover:text-white transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-white/35 text-[17px] leading-relaxed group-hover:text-white/50 transition-colors font-medium">
                      {step.desc}
                    </p>
                  </div>
                  <ChevronRight size={28} className="text-white/5 mt-1 group-hover:translate-x-1 group-hover:text-[#AAFF00]/30 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL ACTION PACK ─── */}
      <section className="py-48 px-8 md:px-16 lg:px-20 relative overflow-hidden bg-[#080A12]">
        <div className="max-w-[1360px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="surface-elevated p-20 md:p-32 rounded-[4rem] relative overflow-hidden border-white/[0.03] shadow-2xl text-center group"
          >
            <div className="ambient-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#AAFF00]/10 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
            
            <div className="relative z-10">
              <h2 className="text-white font-bold mb-10 leading-[0.95] tracking-tighter" style={{ fontSize: 'clamp(40px, 7vw, 84px)' }}>
                {ctaTitle}
              </h2>
              <p className="text-white/40 text-xl md:text-2xl leading-relaxed mb-16 max-w-3xl mx-auto font-medium">
                {ctaDesc}
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link href="/get-started"
                    className="btn-terminal-green h-20 px-16 rounded-[2rem] flex items-center justify-center gap-5 text-xl shadow-[0_0_50px_rgba(170,255,0,0.3)] group-hover:shadow-[0_0_70px_rgba(170,255,0,0.4)] transition-all"
                  >
                    Start Your Journey
                    <Zap size={24} />
                  </Link>
                </motion.div>
                <Link href="/company/contact"
                  className="h-20 px-14 rounded-[2rem] border border-white/10 text-white/40 font-bold hover:bg-white/5 hover:text-white transition-all flex items-center justify-center text-sm uppercase tracking-[0.3em] font-black"
                >
                  Book Protocol Demo
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
