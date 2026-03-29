'use client'

import React, { useState } from 'react'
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
    <section 
      className="py-32 px-6"
      style={{
        background: `linear-gradient(160deg,
          #EEF2FF 0%, #F5F8FF 40%, #F0FFFE 100%)`
      }}
    >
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
        <div className="flex flex-col md:flex-row gap-6 items-stretch">
          {steps.map((step, idx) => (
            <React.Fragment key={step.id}>
              <IntegrationCard step={step} index={idx} />
              {idx < steps.length - 1 && (
                <div className="hidden md:block flex-1 h-px border-t 
                  border-dashed border-[#4F6EF740] mt-12" />
              )}
            </React.Fragment>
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
      className="group flex flex-col min-h-[140px] bg-white border border-[#E2E8F0] rounded-2xl p-8 transition-all duration-300 hover:bg-white hover:border-[#4F6EF720] hover:shadow-[0_8px_40px_rgba(79,110,247,0.10)] hover:-translate-y-1 cursor-pointer"
    >
      {/* Step Number (Fix 8) */}
      <div className="mb-4">
        <span className="text-[10px] font-mono font-semibold text-[#4F6EF7] uppercase tracking-widest">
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
              className="flex items-center gap-2 text-[#4F6EF7] font-display font-black text-xs uppercase tracking-widest group/link mt-auto"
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
