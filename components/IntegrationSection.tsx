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

export default function IntegrationSection({ className = "" }: { className?: string }) {
  return (
    <section 
      className={`py-10 md:py-16 px-6 border-y border-[#E2E8F0] ${className}`}
    >
      <div className="max-w-[1248px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-1.5 bg-white text-[#4F6EF7] text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-[#4F6EF710] mb-6 shadow-sm">
            Integration
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#0F172A] tracking-tighter mb-6 leading-tight">
            From Integration to <span className="font-serif italic bg-gradient-to-r from-[#4F6EF7] to-[#06B6D4] bg-clip-text text-transparent">Intelligence</span>
          </h2>
          <p className="text-[#475569] font-body text-lg md:text-xl max-w-2xl mx-auto opacity-80 leading-relaxed">
            A four-phase architecture powering behavioral clarity at scale.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch">
          {steps.map((step, idx) => (
            <React.Fragment key={step.id}>
              <IntegrationCard step={step} index={idx} />
              {idx < steps.length - 1 && (
                <div className="hidden md:flex items-start pt-12 shrink-0">
                  <div className="w-8 h-8 rounded-full bg-[#EEF2FF] border border-[#4F6EF720] flex items-center justify-center">
                    <ArrowRight size={14} className="text-[#4F6EF7]" />
                  </div>
                </div>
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
      className="group flex flex-col min-h-[160px] bg-white border border-[#E2E8F0] rounded-2xl p-8 transition-all duration-300 hover:bg-white hover:border-[#4F6EF720] hover:shadow-premium hover:-translate-y-1 cursor-default"
    >
      {/* Step Badge (Fix 7E) */}
      <div className="w-8 h-8 rounded-full bg-[#EEF2FF] text-[#4F6EF7] font-bold text-sm flex items-center justify-center mb-6 shadow-sm border border-[#4F6EF710]">
        {index + 1}
      </div>

      {/* Heading */}
      <h3 className="text-xl md:text-2xl font-display font-bold text-[#0F172A] tracking-tight mb-4 leading-tight">
        {step.title}
      </h3>

      {/* Description */}
      <p className="text-[#475569] font-body text-sm leading-relaxed opacity-70">
        {step.description}
      </p>
    </motion.div>
  )
}
