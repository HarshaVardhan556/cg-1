'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CheckCircle2, ArrowRight, ShieldCheck, Zap, ChevronLeft, Target, Sparkles, BarChart3, ChevronRight } from 'lucide-react'

interface SolutionPageProps {
  badge: string
  title: string
  titleAccent: string
  subtitle: string
  challenge: string
  useCases: { title: string; desc: string }[]
  outcomes: { metric: string; label: string; color: string }[]
  howItWorks: { step: string; title: string; desc: string }[]
  bullets: string[]
  accent: string
  layoutVariant?: number
}

export default function SolutionPageLayout({
  badge,
  title,
  titleAccent,
  subtitle,
  challenge,
  useCases,
  outcomes,
  howItWorks,
  bullets,
  accent,
  layoutVariant = 1,
}: SolutionPageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroScale = useTransform(scrollY, [0, 400], [1, 1.05])
  const heroY = useTransform(scrollY, [0, 400], [0, 100])

  const layouts: Record<number, string[]> = {
    1: ['hero', 'outcomes', 'challenge', 'how', 'usecases', 'cta'],
    2: ['hero', 'usecases', 'outcomes', 'challenge', 'how', 'cta'],
    3: ['hero', 'challenge', 'how', 'outcomes', 'usecases', 'cta'],
    4: ['hero', 'how', 'challenge', 'usecases', 'outcomes', 'cta'],
    5: ['hero', 'outcomes', 'usecases', 'challenge', 'how', 'cta'],
    6: ['hero', 'usecases', 'challenge', 'how', 'outcomes', 'cta'],
    7: ['hero', 'challenge', 'usecases', 'outcomes', 'how', 'cta'],
    8: ['hero', 'how', 'usecases', 'challenge', 'outcomes', 'cta'],
  };
  const currentLayout = layouts[layoutVariant] || layouts[1];
  const getOrder = (id: string) => currentLayout.indexOf(id) + 1;

  return (
    <main className="min-h-screen bg-[#080A12] overflow-x-hidden selection:bg-[#AAFF00]/20 flex flex-col" ref={containerRef}>
      <div style={{ order: 0 }}><Navbar /></div>

      {/* ─── WORLD-CLASS CINEMATIC HERO ─── */}
      <section className="relative pt-44 pb-32 overflow-hidden border-b border-white/[0.03]" style={{ order: getOrder('hero') }}>
        {/* Animated Background Layers */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
            className="absolute inset-0"
          >
            <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] rounded-full blur-[140px] opacity-20"
              style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 70%)` }} />
            <div className="ambient-glow top-0 left-0 bg-[#AAFF00]/20" />
            
            {/* Fine Grid & Noise */}
            <div className="absolute inset-0 dark-grid opacity-[0.2]" />
            <div className="absolute inset-0 noise-overlay opacity-[0.03]" />
          </motion.div>
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-8 md:px-16 lg:px-20">
          <Link 
            href="/solutions" 
            className="group inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-[0.4em] mb-12 text-white/30 hover:text-[#AAFF00] transition-all duration-300"
          >
            <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span className="link-underline">Protocol Index</span>
          </Link>

          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex items-center gap-4 mb-10">
                <span className="inline-flex items-center gap-3 text-[10px] font-mono font-black uppercase tracking-[0.4em] px-5 py-2 rounded-full border border-white/10 bg-white/5 text-white/50">
                  <Sparkles size={12} className="text-[#AAFF00]" />
                  {badge}
                </span>
              </div>

              <h1 className="text-white font-bold leading-[0.92] mb-10 text-balance animate-reveal"
                style={{ fontSize: 'clamp(44px, 8vw, 92px)', letterSpacing: '-0.045em' }}>
                {title} <br />
                <span className="text-gradient-brand">
                  {titleAccent}
                </span>
              </h1>

              <p className="text-white/40 text-lg md:text-xl leading-relaxed max-w-2xl mb-14 font-medium">
                {subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
                <Link href="/get-started"
                  className="btn-terminal-green h-15 px-12 rounded-2xl flex items-center justify-center gap-4 text-base shadow-[0_0_30px_rgba(170,255,0,0.2)] group"
                >
                  Initiate Trial 
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/company/contact"
                  className="h-15 px-10 rounded-2xl border border-white/10 text-white/40 font-bold hover:bg-white/5 hover:text-white transition-all flex items-center justify-center text-sm uppercase tracking-widest"
                >
                  Architecture Review
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── OUTCOMES: HIGH-FIDELITY BENTO ─── */}
      <section className="py-32 px-8 md:px-16 lg:px-20 relative overflow-hidden bg-[#060810] border-y border-white/[0.04]" style={{ order: getOrder('outcomes') }}>
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24">
            <div>
              <p className="text-[11px] font-mono font-black uppercase tracking-[0.4em] text-[#10B981] mb-6">Strategic Yield</p>
              <h2 className="text-white font-bold text-4xl md:text-6xl tracking-tight leading-[1.1]">Institutional grade <br />behavioral outcomes</h2>
            </div>
            <div className="flex items-center gap-4 text-white/20 font-mono text-[10px] uppercase font-black tracking-[0.3em] hidden md:flex">
              <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] shadow-[0_0_10px_#AAFF00]" />
              Sync: Verified
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {outcomes.map((o, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card p-12 relative group overflow-hidden"
              >
                <p className="text-6xl md:text-7xl font-bold mb-6 tracking-tighter text-white">
                  {o.metric}
                </p>
                <p className="text-sm font-mono font-black uppercase tracking-[0.3em] text-white/30 group-hover:text-[#AAFF00] transition-colors">
                  {o.label}
                </p>
                
                {/* Decorative background element */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#10B981]/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── THE CHALLENGE: CINEMATIC SPLIT ─── */}
      <section className="py-40 px-8 md:px-16 lg:px-20 relative overflow-hidden bg-[#080A12]" style={{ order: getOrder('challenge') }}>
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#AAFF00]/5 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto grid lg:grid-cols-2 gap-32 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-32"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-xl bg-red-500/5 border border-red-500/20 text-red-500 text-[10px] font-mono font-black uppercase tracking-[0.3em] mb-10">
              <ShieldCheck size={14} /> Intelligence Gap
            </div>
            <h2 className="text-white font-bold text-4xl md:text-6xl tracking-tighter mb-10 leading-[1.05]">
              Standard event <br />analytics <span className="text-white/20 italic">fails</span>
            </h2>
            <p className="text-white/40 text-xl leading-relaxed max-w-xl font-medium">
              {challenge}
            </p>
          </motion.div>

          <div className="grid gap-6">
            {bullets.map((b, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="surface-elevated p-10 rounded-[2rem] hover:bg-white/[0.04] hover:border-[#AAFF00]/20 transition-all duration-500 group"
              >
                <div className="flex items-start gap-6">
                  <div className="w-8 h-8 rounded-xl bg-[#10B981]/10 flex items-center justify-center shrink-0 group-hover:bg-[#10B981]/30 transition-all">
                    <CheckCircle2 size={16} className="text-[#10B981]" />
                  </div>
                  <span className="text-white/50 text-[17px] font-bold leading-relaxed group-hover:text-white transition-colors">{b}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS: RADIANT STEPS ─── */}
      <section className="py-40 px-8 md:px-16 lg:px-20 bg-[#060810] border-y border-white/[0.03]" style={{ order: getOrder('how') }}>
        <div className="max-w-[1360px] mx-auto">
          <div className="max-w-3xl mb-32">
            <p className="text-[11px] font-mono font-black uppercase tracking-[0.4em] text-[#AAFF00] mb-8">Engine Architecture</p>
            <h2 className="text-white font-bold text-4xl md:text-6xl tracking-tight leading-[1.1]">
              A three-phase protocol for <br />behavioral clarity
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-16 relative">
            {howItWorks.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="relative group"
              >
                <div className="text-[100px] font-bold absolute -top-20 -left-6 text-white/[0.03] group-hover:text-[#AAFF00]/5 transition-colors font-mono pointer-events-none">
                  {step.step}
                </div>
                <h3 className="text-white font-bold text-2xl mb-6 tracking-tight group-hover:text-[#AAFF00] transition-colors">
                  {step.title}
                </h3>
                <p className="text-white/30 text-lg leading-relaxed group-hover:text-white/50 transition-colors">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── USE CASES: GLASS GRID ─── */}
      <section className="py-40 px-8 md:px-16 lg:px-20 bg-[#080A12]" style={{ order: getOrder('usecases') }}>
        <div className="max-w-[1360px] mx-auto">
          <div className="text-center mb-24">
            <span className="text-[10px] font-mono font-black uppercase tracking-[0.5em] text-white/20">Operational Modules</span>
            <h2 className="text-white font-bold text-4xl md:text-6xl tracking-tighter mt-8 leading-[1.1] animate-reveal">Specific answers for <br />high-growth teams</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((uc, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="surface-elevated p-12 hover:bg-white/[0.04] transition-all duration-500 cursor-default rounded-[2.5rem] group"
              >
                <Zap size={22} className="text-[#AAFF00] mb-10 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                <h3 className="text-white font-bold text-2xl mb-5 tracking-tight group-hover:text-white">
                  {uc.title}
                </h3>
                <p className="text-white/40 text-lg leading-relaxed group-hover:text-white/60 transition-colors">
                  {uc.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL ACTION ─── */}
      <section className="py-48 px-8 md:px-16 lg:px-20 relative overflow-hidden bg-[#060810]" style={{ order: getOrder('cta') }}>
        <div className="absolute inset-0 z-0">
          <div className="ambient-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#10B981]/15" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white font-bold mb-10 leading-[0.95]" style={{ fontSize: 'clamp(40px, 7vw, 84px)', letterSpacing: '-0.045em' }}>
              Engineered for the <br /><span className="text-gradient-brand italic">Behavioral Future</span>
            </h2>
            <p className="text-white/40 text-xl md:text-2xl leading-relaxed mb-16 max-w-3xl mx-auto font-medium">
              Join the new generation of product teams using high-fidelity behavioral signals to drive sustainable, cross-platform growth.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/get-started"
                className="btn-terminal-green h-16 px-14 rounded-2xl flex items-center justify-center gap-5 text-xl shadow-[0_0_40px_rgba(170,255,0,0.3)] group"
              >
                Initalize Protocol <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/company/contact"
                className="h-16 px-12 rounded-2xl border border-white/10 text-white/40 font-bold hover:bg-white/5 hover:text-white transition-all flex items-center justify-center text-sm uppercase tracking-[0.2em]"
              >
                Schedule Architecture Review
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <div style={{ order: 10 }}><Footer /></div>
    </main>
  )
}
