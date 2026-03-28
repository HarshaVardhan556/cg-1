'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Repeat,
  BarChart,
  Eye,
  ArrowDownRight,
  Shield,
  Split,
  AlertTriangle,
  ArrowRight
} from 'lucide-react'

const problemCards = [
  {
    id: 'attention',
    title: 'Fragmented attention',
    shortDesc: 'Users switch apps constantly, breaking focus mid-task with no way to measure it.',
    detailedDesc: "Users switch apps an average of 120 times an hour, breaking deep work cycles. Modern analytics can't detect when a user is physically present but mentally elsewhere, leading to skewed engagement data.",
    icon: Repeat,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50'
  },
  {
    id: 'metrics',
    title: 'Vanity metrics',
    shortDesc: 'Engagement numbers fluctuate without actionable behavioural explanations.',
    detailedDesc: "Raw click counts and page views give a false sense of success. Without understanding the behavioral 'why' behind the action, teams optimize for noise rather than value-driven outcomes.",
    icon: BarChart,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  {
    id: 'focus',
    title: 'No focus visibility',
    shortDesc: 'Teams can\'t distinguish distracted browsing from deep, focused usage.',
    detailedDesc: "Distinguishing between a 'lost' user wandering through menus and a 'focused' user completing a complex task is impossible with basic events. You lack the resolution to see intent.",
    icon: Eye,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50'
  },
  {
    id: 'dropoffs',
    title: 'Blind drop-offs',
    shortDesc: 'Users leave without behavioural context — you see the what, never the why.',
    detailedDesc: "When a user leaves your app, do you know if it was out of frustration, distraction, or success? Without behavioral context, every exit looks the same, making churn impossible to solve.",
    icon: ArrowDownRight,
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    id: 'privacy',
    title: 'Privacy constraints',
    shortDesc: 'New regulations limit invasive, event-heavy tracking you once relied on.',
    detailedDesc: "As cookies die and regulations like DPDP tighten, old-school invasive tracking is no longer an option. You need intelligence that respects identity while providing deep behavioral clarity.",
    icon: Shield,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50'
  },
  {
    id: 'half-picture',
    title: 'Half the picture',
    shortDesc: 'Traditional analytics show what happened — but never how or why it happened.',
    detailedDesc: "Traditional data tells you what happened (a button was clicked). Behavioral intelligence tells you how it happened—revealing the friction, hesitation, and patterns that lead to growth.",
    icon: Split,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  }
]

export default function ProblemSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  const activeContent = hoveredCard
    ? problemCards.find(c => c.id === hoveredCard)
    : {
      title: 'The Invisible Problem in Digital Analytics',
      detailedDesc: "Today's analytics tools measure clicks and events. They do not understand behavioural transitions — when attention drops, when users mentally disengage, or why they switch contexts."
    }

  return (
    <section className="bg-white py-24 md:py-32 px-6 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative">

        {/* Left Column - Content */}
        <div className="lg:col-span-1 lg:block hidden" /> {/* Left Margin Spacer for better centering */}

        <div className="lg:col-span-4 lg:sticky lg:top-[140px] h-fit">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 bg-blue-50 text-blue-600 font-bold text-[10px] uppercase tracking-widest mb-8 px-3 py-1.5 rounded-full w-fit border border-rose-100"
          >
            <AlertTriangle size={14} />
            The Invisible Problem
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-display font-black text-cognera-text tracking-tighter leading-[1.1] mb-8">
            The Invisible Problem in <br />
            <span className="bg-gradient-to-r from-cognera-primary to-indigo-400 bg-clip-text text-transparent italic">Digital Analytics</span>
          </h2>

          <div className="min-h-[160px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredCard || 'default'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-cognera-text-sec text-lg leading-relaxed mb-10"
              >
                {activeContent?.detailedDesc}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <div className="h-px w-12 bg-cognera-border" />
            <span className="text-[10px] font-display font-bold text-cognera-muted uppercase tracking-[0.2em]">The Blind Spot</span>
          </div>
        </div>

        {/* Right Column - Single Column Cards */}
        <div className="lg:col-span-1 lg:block hidden" /> {/* Spacer */}

        <div className="lg:col-span-6 space-y-4">
          {problemCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative p-8 rounded-3xl border transition-all duration-500 cursor-default
                ${hoveredCard === card.id
                  ? 'bg-cognera-bg-soft border-cognera-primary/30 shadow-premium translate-x-2'
                  : 'bg-white border-cognera-border/60 hover:border-cognera-primary/20'
                }`}
            >
              <div className="flex gap-6 items-start">
                <div className={`shrink-0 p-4 rounded-2xl transition-colors duration-500 
                  ${hoveredCard === card.id ? 'bg-white shadow-sm' : card.bg}`}>
                  <card.icon size={24} className={card.color} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-display font-bold text-cognera-text group-hover:text-cognera-primary transition-colors">
                      {card.title}
                    </h3>
                    <motion.div
                      animate={{ opacity: hoveredCard === card.id ? 1 : 0, x: hoveredCard === card.id ? 0 : -10 }}
                    >
                      <ArrowRight className="text-cognera-primary" size={20} />
                    </motion.div>
                  </div>
                  <p className="text-cognera-text-sec leading-relaxed text-base font-medium opacity-80">
                    {card.shortDesc}
                  </p>
                </div>
              </div>

              {/* Decorative accent for active card */}
              {hoveredCard === card.id && (
                <motion.div
                  layoutId="active-accent"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 bg-cognera-primary rounded-r-full"
                />
              )}
            </motion.div>
          ))}

          {/* Dynamic "Life" animation - Float the whole container slightly */}
          <motion.div
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="pointer-events-none absolute inset-0 opacity-10"
          />
        </div>

      </div>
    </section>
  )
}
