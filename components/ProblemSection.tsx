'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Repeat, BarChart, Eye, ArrowDownRight, Shield, Split } from 'lucide-react'

const problems = [
  {
    id: 'attention',
    num: '01',
    icon: Repeat,
    title: 'Fragmented Attention',
    desc: 'Users switch apps 120× per hour. Modern analytics can\'t detect when users are physically present but mentally absent — skewing engagement data entirely.',
  },
  {
    id: 'metrics',
    num: '02',
    icon: BarChart,
    title: 'Vanity Metrics',
    desc: 'Raw clicks and page views create a false sense of success. Without behavioral context, teams optimize for noise instead of real value-driven outcomes.',
  },
  {
    id: 'focus',
    num: '03',
    icon: Eye,
    title: 'No Focus Visibility',
    desc: 'You cannot distinguish a lost user wandering menus from a focused user completing a complex task. Behavioral resolution is fundamentally missing.',
  },
  {
    id: 'dropoffs',
    num: '04',
    icon: ArrowDownRight,
    title: 'Blind Drop-offs',
    desc: 'When a user leaves, do you know if it was frustration, distraction, or success? Without behavioral context every exit looks identical — churn stays unsolvable.',
  },
  {
    id: 'privacy',
    num: '05',
    icon: Shield,
    title: 'Privacy Constraints',
    desc: 'As cookies die and DPDP tightens, invasive tracking is dead. You need intelligence that respects identity while delivering deep behavioral clarity.',
  },
  {
    id: 'half',
    num: '06',
    icon: Split,
    title: 'Half the Picture',
    desc: 'Traditional analytics show WHAT happened. Behavioral intelligence reveals HOW and WHY — exposing the friction and hesitation invisible to event tracking.',
  },
]

export default function ProblemSection({ className = '' }: { className?: string }) {
  const [hovered, setHovered] = useState<string | null>(problems[0].id)

  return (
    <section
      className={`relative overflow-hidden ${className}`}
      style={{
        minHeight: '200vh',
        background: 'linear-gradient(180deg, #F8FAFB 0%, #FFFFFF 100%)',
      }}
    >
      {/* Luxury wave background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <img src="/images/luxury-wave.png" alt="" className="w-full h-full object-cover mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-white/50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 flex items-start gap-16 lg:gap-24 relative z-10">

        {/* ─── LEFT: Sticky Sidebar ─── */}
        <div className="hidden lg:block w-[40%] sticky top-0 h-screen flex flex-col justify-center pr-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-red-50 text-red-600 text-xs font-mono font-semibold uppercase tracking-[0.15em] mb-6 px-4 py-2 rounded-full border border-red-100 w-fit"
          >
            <AlertTriangle size={12} strokeWidth={2.5} /> The Invisible Crisis
          </motion.div>

          <h2 className="font-display font-bold text-4xl md:text-5xl text-midnight-navy tracking-tight leading-[1.1] mb-8">
            The Signal Gap in{' '}
            <span className="text-gradient-brand">Modern BI</span>
          </h2>

          <p className="text-soft-slate text-base font-body leading-relaxed max-w-sm opacity-80">
            Traditional metrics track events. Cognera tracks intent. We reveal the behavioral friction that vanity metrics purposefully ignore.
          </p>
          
          <div className="mt-12 space-y-4">
            {problems.map((p) => (
              <div key={p.id} className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full transition-all duration-300 ${hovered === p.id ? 'bg-[#7B6CD9] scale-150 shadow-[0_0_10px_rgba(123,108,217,0.5)]' : 'bg-midnight-navy/10'}`} />
                <span className={`text-[10px] font-mono font-bold uppercase tracking-widest transition-colors duration-300 ${hovered === p.id ? 'text-midnight-navy' : 'text-midnight-navy/20'}`}>
                  {p.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── RIGHT: Problem list (scrollable) ─── */}
        <div className="w-full lg:w-[60%] py-20 flex flex-col gap-20">
          
          {/* Mobile-only heading */}
          <div className="lg:hidden">
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 text-xs font-mono font-semibold uppercase tracking-[0.15em] mb-5 px-4 py-2 rounded-full border border-red-100">
              <AlertTriangle size={12} strokeWidth={2.5} /> The Invisible Crisis
            </div>
            <h2 className="font-display font-bold text-3xl text-midnight-navy tracking-tight leading-tight mb-4">
              The Signal Gap in{' '}
              <span className="text-gradient-brand">Modern BI</span>
            </h2>
            <p className="text-soft-slate text-sm leading-relaxed opacity-80">
              Traditional metrics track events. Cognera tracks intent.
            </p>
          </div>

          {problems.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0.3 }}
              whileInView={{ opacity: 1 }}
              onViewportEnter={() => setHovered(p.id)}
              viewport={{ amount: 0.6 }}
              transition={{ duration: 0.6 }}
              className="min-h-[60vh] flex flex-col justify-center py-20 border-b border-midnight-navy/5 last:border-0"
            >
              {/* Number */}
              <p className={`font-mono text-sm uppercase tracking-widest mb-6 transition-colors duration-500 ${hovered === p.id ? 'text-[#7B6CD9]' : 'text-midnight-navy/20'}`}>
                {p.num}
              </p>

              {/* Title row */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <h3 className={`font-display font-bold text-2xl md:text-3xl tracking-tight leading-tight transition-all duration-500 ${hovered === p.id ? 'text-midnight-navy translate-x-2' : 'text-midnight-navy/30'}`}>
                  {p.title}
                </h3>
                <p.icon
                  size={32}
                  className={`shrink-0 transition-all duration-500 ${hovered === p.id ? 'text-[#7B6CD9] opacity-100 scale-110' : 'text-midnight-navy/5 opacity-20'}`}
                  strokeWidth={1.5}
                />
              </div>

              {/* Description */}
              <p className={`text-base md:text-lg font-body leading-relaxed max-w-xl transition-all duration-500 ${hovered === p.id ? 'text-soft-slate opacity-100' : 'text-soft-slate/20'}`}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
