'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Shield, Target, Gauge, Zap } from 'lucide-react'

const stats = [
  { num: '500M+',  label: 'Signals Tracked' },
  { num: '15',     label: 'Core Verticals'   },
  { num: '< 2ms',  label: 'Signal Latency'   },
  { num: '100%',   label: 'PII Isolation'    },
]

export default function CTASection() {
  return (
    <section
      className="py-32 md:py-48 px-6 relative overflow-hidden bg-midnight-navy"
    >
      {/* Liquid Metal Glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-luminous-emerald/10 blur-[150px] rounded-full animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-warm-gold/10 blur-[120px] rounded-full" />
      </div>

      {/* Decorative Geometry */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] border border-white/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] border border-white/5 rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      {/* Noise */}
      <div className="absolute inset-0 noise-overlay opacity-[0.02] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 text-[11px] font-mono font-black uppercase tracking-[0.3em] px-6 py-3 rounded-full border mb-12 bg-white/5 border-white/10 text-warm-gold shadow-2xl"
        >
          <Zap size={14} className="fill-warm-gold" />
          The New Standard in Clarity
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-white leading-[1] tracking-tighter mb-10"
        >
          Ready to See <br className="hidden md:block" />
          the <span className="text-gradient-brand">Invisible?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-soft-slate text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto mb-16 opacity-80"
        >
          Join the world's most sophisticated product teams. Experience behavioral intelligence that respects identity while delivering uncompromising resolution.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24"
        >
          <Link
            href="/login"
            className="group relative overflow-hidden px-12 py-5 rounded-2xl bg-luminous-emerald text-midnight-navy font-display font-black text-[14px] uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-luminous-emerald/10 flex items-center gap-3"
          >
            <span className="relative z-10">Request Intelligence Demo</span>
            <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
          </Link>
          <Link
            href="/login"
            className="px-12 py-5 rounded-2xl border border-white/10 text-white font-mono font-black text-[14px] uppercase tracking-widest transition-all hover:bg-white/5 hover:border-white/20 active:scale-95"
          >
            Explore API Docs
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-2 rounded-[2rem] px-8 py-8 glass-premium border-white/5"
            >
              <span className="font-display font-black text-4xl text-white tracking-tighter">{s.num}</span>
              <span className="text-soft-slate text-[10px] uppercase tracking-[0.2em] font-mono font-bold opacity-60">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

