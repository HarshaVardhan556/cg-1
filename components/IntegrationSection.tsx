'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    id: '01',
    title: 'Get SDK',
    description: 'Everything you need in one package — ready when you are. No hunting, no guesswork.'
  },
  {
    id: '02',
    title: 'Integrate SDK in app',
    description: 'A few lines and your product is connected. We stay out of the way while staying in the loop.'
  },
  {
    id: '03',
    title: 'Deep analytics',
    description: 'See what actually happens when people use your product—attention, flow, and where it drops.'
  },
  {
    id: '04',
    title: 'Insights and dashboard',
    description: 'One place where data becomes clarity. Spot trends, compare segments, and move with confidence.'
  }
]

export default function IntegrationSection() {
  return (
    <section className="bg-white py-32 px-6">
      <div className="max-w-[1248px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-black text-cognera-text tracking-tighter mb-6 leading-[1.1]">
            From Integration to Intelligence
          </h2>
          <p className="text-cognera-text-sec font-body text-lg md:text-xl max-w-2xl mx-auto opacity-80 leading-relaxed">
            A four-phase architecture powering behavioral clarity at scale.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {steps.map((step, idx) => (
            <IntegrationCard key={step.id} step={step} index={idx} />
          ))}
        </div>

      </div>
    </section>
  )
}

function IntegrationCard({ step, index }: { step: typeof steps[0], index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col min-h-[140px] bg-cognera-bg-soft/40 border border-cognera-border/60 rounded-[2.5rem] p-8 transition-all duration-300 hover:bg-white hover:shadow-premium hover:-translate-y-2"
    >
      {/* Step Number */}
      <div className="mb-4">
        <span className="text-[10px] font-display font-black text-cognera-primary uppercase tracking-[0.2em] opacity-80">
          STEP {step.id}
        </span>
      </div>

      {/* Heading */}
      <h3 className="text-2xl font-display font-black text-cognera-text tracking-tighter mb-4 leading-tight">
        {step.title}
      </h3>

      {/* Description & Link - Reveal on Hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="overflow-hidden flex flex-col gap-8"
          >
            <p className="text-cognera-text-sec font-body text-sm leading-relaxed opacity-80 bg-white/50 p-4 rounded-2xl border border-cognera-border/40">
              {step.description}
            </p>
            
            <Link 
              href="/login" 
              className="flex items-center gap-2 text-cognera-primary font-display font-black text-xs uppercase tracking-widest group/link mt-auto"
            >
              Explore now 
              <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
