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
      className={`py-20 md:py-32 px-6 relative bg-brand-creme ${className}`}
    >
      <div className="max-w-[1248px] mx-auto grid lg:grid-cols-[0.38fr_0.62fr] gap-16 lg:gap-20 items-start">

        {/* ─── LEFT: Sticky Sidebar (Compact) ─── */}
        <div className="lg:sticky lg:top-32 h-fit self-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-red-50 text-red-500 text-[10px] font-mono font-black uppercase tracking-widest mb-6 px-4 py-2 rounded-full border border-red-100"
          >
            <AlertTriangle size={12} /> The Invisible Problem
          </motion.div>

          <h2 className="font-display font-bold text-3xl md:text-3xl lg:text-4xl text-brand-slate tracking-tighter leading-[1.1] mb-6 max-w-sm">
            The Invisible Problem in{' '}
            <span className="text-gradient-brand">Digital Analytics</span>
          </h2>

          <p className="text-brand-slate/50 text-[15px] font-body leading-relaxed max-w-sm">
            Users switch apps 120× per hour. Modern analytics can't detect when users are physically present but mentally absent — skewing engagement data entirely.
          </p>
        </div>

        {/* ─── RIGHT: Problem list (Scrollable with Page) ─── */}
        <div className="flex flex-col gap-4 overflow-visible">
          {problems.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              onViewportEnter={() => setHovered(p.id)}
              viewport={{ margin: "-20% 0px -20% 0px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group relative flex items-start gap-5 p-5 border rounded-2xl transition-all duration-500 ${hovered === p.id ? 'bg-white border-brand-violet/20 shadow-xl shadow-brand-violet/5 scale-[1.01]' : 'bg-transparent border-transparent opacity-25 scale-[0.99]'}`}
            >
              {/* Number Badge */}
              <div
                className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-white font-mono font-black text-xs transition-all duration-500"
                style={{
                  background: hovered === p.id
                    ? 'linear-gradient(135deg, #7B6CD9, #0511F2)'
                    : 'linear-gradient(135deg, #344859, #475569)',
                }}
              >
                {p.num}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-black text-base text-brand-slate leading-tight transition-colors">
                    {p.title}
                  </h3>
                  <p.icon
                    size={16}
                    className="shrink-0 transition-all duration-500"
                    style={{ color: hovered === p.id ? '#7B6CD9' : '#9CA3AF' }}
                  />
                </div>
                <p className="text-brand-slate/60 text-[13px] font-body leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
          <div className="h-10 lg:h-32" />
        </div>
      </div>
    </section>
  )
}
