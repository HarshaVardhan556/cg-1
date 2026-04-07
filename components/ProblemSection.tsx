'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Repeat, BarChart, Eye, ArrowDownRight, Shield, Split, ArrowRight } from 'lucide-react'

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
      className={`py-24 md:py-32 px-6 relative bg-iridescent-pearl overflow-hidden ${className}`}
    >
      {/* Design Background: Like Hero Section */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <img src="/images/luxury-wave.png" alt="" className="w-full h-full object-cover mix-blend-multiply opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-iridescent-pearl via-transparent to-iridescent-pearl" />
      </div>
      
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[0.4fr_0.6fr] gap-20 lg:gap-32 items-start relative z-10">

        {/* ─── LEFT: Sticky Sidebar (Compact) ─── */}
        <div className="lg:sticky lg:top-40 h-fit self-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-red-50 text-red-600 text-[11px] font-mono font-black uppercase tracking-[0.2em] mb-8 px-5 py-2.5 rounded-full border border-red-100"
          >
            <AlertTriangle size={14} strokeWidth={3} /> The Invisible Crisis
          </motion.div>

          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-midnight-navy tracking-tighter leading-[1] mb-10">
            The Signal Gap in{' '}
            <span className="text-gradient-brand">Modern BI</span>
          </h2>

          <p className="text-soft-slate text-lg md:text-xl font-body leading-relaxed max-w-sm opacity-80">
            Traditional metrics track events. Cognera tracks intent. We reveal the behavioral friction that vanity metrics purposefully ignore.
          </p>
        </div>

        {/* ─── RIGHT: Problem list (Scrollable with Page) ─── */}
        <div className="flex flex-col gap-6 overflow-visible">
          {problems.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              onViewportEnter={() => setHovered(p.id)}
              viewport={{ margin: "-20% 0px -20% 0px" }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className={`group relative flex items-start gap-8 p-10 rounded-[2.5rem] transition-all duration-700 ${hovered === p.id ? 'bg-white border-white shadow-2xl shadow-midnight-navy/5 scale-[1.02]' : 'bg-transparent border-transparent opacity-20 scale-[0.98]'}`}
            >
              {/* Number Badge */}
              <div
                className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-midnight-navy font-mono font-black text-sm transition-all duration-700 shadow-xl"
                style={{
                  background: hovered === p.id
                    ? 'linear-gradient(135deg, #10B981, #064E3B)'
                    : 'linear-gradient(135deg, #F8FAFB, #E2E8F0)',
                  color: hovered === p.id ? '#FFFFFF' : '#64748B'
                }}
              >
                {p.num}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-black text-xl md:text-2xl text-midnight-navy tracking-tight leading-tight transition-colors">
                    {p.title}
                  </h3>
                  <p.icon
                    size={22}
                    className="shrink-0 transition-all duration-700"
                    style={{ color: hovered === p.id ? '#10B981' : '#9CA3AF' }}
                  />
                </div>
                <p className="text-soft-slate text-base md:text-lg font-body leading-relaxed opacity-80">{p.desc}</p>
              </div>
            </motion.div>
          ))}
          <div className="h-20 lg:h-40" />
        </div>
      </div>
    </section>
  )
}

