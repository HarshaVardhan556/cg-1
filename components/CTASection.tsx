'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Shield, Target, Gauge, Zap } from 'lucide-react'

const stats = [
  { num: '500M+',  label: 'Sessions Tracked' },
  { num: '15',     label: 'App Categories'   },
  { num: '< 2ms',  label: 'Signal Latency'   },
  { num: '0 PII',  label: 'Data Stored'      },
]

export default function CTASection() {
  return (
    <section
      className="py-24 md:py-32 px-6 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #270F59 0%, #010D26 40%, #23518C 100%)',
      }}
    >
      {/* Animated gradient orbs */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(210,136,242,0.3) 0%, transparent 55%),
            radial-gradient(ellipse at 80% 20%, rgba(123,108,217,0.4) 0%, transparent 55%)
          `,
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] border border-white/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] border border-white/5 rounded-full -translate-y-1/4 translate-x-1/4 pointer-events-none" />

      {/* Noise */}
      <div className="absolute inset-0 noise-overlay opacity-[0.04] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-widest px-5 py-2.5 rounded-full border mb-10"
          style={{
            background:  'rgba(255,255,255,0.08)',
            borderColor: 'rgba(255,255,255,0.15)',
            color:       '#D288F2',
          }}
        >
          <Zap size={12} className="fill-[#D288F2]" />
          Transform Behavioral Clarity
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display font-black text-5xl md:text-6xl lg:text-7xl text-white leading-tight tracking-tight mb-8"
        >
          Ready to see what{' '}
          <br className="hidden md:block" />
          your competitors{' '}
          <span
            className="text-shimmer"
            style={{ textShadow: '0 0 80px rgba(210,136,242,0.4)' }}
          >
            can't?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/50 text-xl leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Join the next generation of data-driven teams. Understand every interaction, 
          respect every identity, and build products users actually love.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-20"
        >
          <Link
            href="/login"
            className="font-display font-bold text-[#270F59] bg-white px-10 py-4 rounded-xl hover:bg-[#F0F0F8] hover:-translate-y-0.5 transition-all duration-200"
            style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
          >
            Book a Demo →
          </Link>
          <Link
            href="/login"
            className="font-medium text-white px-10 py-4 rounded-xl border border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-200"
          >
            Get Started Free
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1 rounded-xl px-6 py-5 border"
              style={{
                background:  'rgba(255,255,255,0.07)',
                borderColor: 'rgba(255,255,255,0.1)',
              }}
            >
              <span className="font-mono font-black text-3xl text-white">{s.num}</span>
              <span className="text-white/40 text-xs uppercase tracking-widest font-mono">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
