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
  const [hovered, setHovered] = useState<string | null>(null)
  const active = hovered ? problems.find(p => p.id === hovered) : null

  return (
    <section
      className={`py-24 md:py-32 px-6 relative overflow-x-clip ${className}`}
      style={{
        background: 'linear-gradient(135deg, #FAFAFA 0%, #F5F3FF 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start">

        {/* ─── LEFT: Sticky heading ─── */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 h-fit">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-widest mb-8 px-4 py-2 rounded-full border border-red-100"
          >
            <AlertTriangle size={12} /> The Invisible Problem
          </motion.div>

          <h2 className="font-display font-bold text-4xl md:text-5xl text-[#0F0F23] tracking-tight leading-[1.1] mb-8">
            The Invisible Problem in{' '}
            <span className="text-gradient-brand">Digital Analytics</span>
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={hovered || 'default'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="text-[#6B7280] text-lg leading-relaxed min-h-[100px]"
            >
              {active
                ? active.desc
                : "Today's analytics tools measure clicks and events. They do not understand behavioral transitions — when attention drops, when users mentally disengage, or why they switch contexts."}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ─── RIGHT: Problem list ─── */}
        <div className="lg:col-span-7 flex flex-col">
          {problems.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              className="group relative flex items-start gap-5 py-7 border-b border-[#E8E8F0] last:border-0 transition-all duration-300 rounded-xl -mx-4 px-4 cursor-default hover:bg-[#270F59]/[0.03]"
            >
              {/* Number badge */}
              <div
                className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-white font-mono font-bold text-sm transition-all duration-300"
                style={{
                  background: hovered === p.id
                    ? 'linear-gradient(135deg, #270F59, #7B6CD9)'
                    : 'linear-gradient(135deg, #344859, #23518C)',
                  boxShadow: hovered === p.id ? '0 0 20px rgba(123,108,217,0.4)' : 'none',
                }}
              >
                {p.num}
              </div>

              {/* Icon */}
              <p.icon
                size={20}
                className="shrink-0 mt-0.5 transition-colors duration-300"
                style={{ color: hovered === p.id ? '#7B6CD9' : '#9CA3AF' }}
              />

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3
                    className="font-display font-semibold text-xl transition-colors duration-300"
                    style={{ color: hovered === p.id ? '#270F59' : '#0F0F23' }}
                  >
                    {p.title}
                  </h3>
                  <ArrowRight
                    size={18}
                    className="transition-all duration-300"
                    style={{
                      color:   '#7B6CD9',
                      opacity: hovered === p.id ? 1 : 0,
                      transform: hovered === p.id ? 'translateX(0)' : 'translateX(-8px)',
                    }}
                  />
                </div>
                <p className="text-[#6B7280] text-sm leading-relaxed">{p.desc}</p>
              </div>

              {/* Active left accent */}
              {hovered === p.id && (
                <motion.div
                  layoutId="prob-accent"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 rounded-r-full"
                  style={{ background: 'linear-gradient(to bottom, #270F59, #7B6CD9)' }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
