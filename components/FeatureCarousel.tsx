"use client"

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PrivacySafeMockup, FlowStateMockup, BehaviorCohortsMockup } from './CapabilityMockups'
import { ArrowUpRight } from 'lucide-react'

const features = [
  {
    id: 'f1',
    title: 'Absolute Privacy',
    description: 'Transform raw clicks into pure intentional insights. Our edge-encryption protocol ensures PII never leaves the origin. 100% GDPR and CCPA compliant without a single cookie banner.',
    Mockup: PrivacySafeMockup,
    badge: 'ZERO PII EXPOSURE',
    accent: '#10B981' // Emerald
  },
  {
    id: 'f2',
    title: 'Flow-State Visualization',
    description: 'Watch users move through your product in real-time. Uncover friction points instantly with our fluid heatmapping architecture. Discover exactly why users drop off.',
    Mockup: FlowStateMockup,
    badge: 'REAL-TIME TELEMETRY',
    accent: '#F59E0B' // Gold
  },
  {
    id: 'f3',
    title: 'Behavioral Cohorting',
    description: 'Group users by natural behavior patterns, not arbitrary demographics. Our AI instantly surfaces the hidden signals of your most valuable power-users.',
    Mockup: BehaviorCohortsMockup,
    badge: 'AI CLUSTERING ENGINE',
    accent: '#10B981' // Emerald
  }
]

export default function FeatureCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const titleY = useTransform(scrollYProgress, [0, 0.4], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-midnight-navy overflow-hidden py-32 md:py-48"
    >
      {/* Premium Ambient Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)
            `,
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)'
          }}
        />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-luminous-emerald/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2" />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 mb-20 md:mb-32">
        <motion.div style={{ y: titleY, opacity }}>
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border mb-8 bg-luminous-emerald/10 border-luminous-emerald/20 text-luminous-emerald shadow-2xl">
            Core Precision
          </span>
          <h2 className="text-white font-display font-black text-5xl md:text-8xl tracking-tighter leading-[1] max-w-4xl mb-10">
            Intelligence <br />
            <span className="text-gradient-brand">Without Limits.</span>
          </h2>
          <p className="text-soft-slate text-xl md:text-2xl font-body max-w-2xl opacity-60 leading-relaxed">
            Revolutionizing the way product teams see, understand, and optimize behavioral journeys.
          </p>
        </motion.div>
      </div>

      {/* HORIZONTAL CAROUSEL CONTAINER */}
      <div 
        className="relative z-10 flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-10 md:gap-16 px-6 md:px-[calc(50vw-660px+24px)] pb-24 pt-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          .hide-scrollbar::-webkit-scrollbar { display: none; }
        `}} />

        {features.map((feat, idx) => (
          <div 
            key={feat.id}
            className="flex-shrink-0 snap-center w-[85vw] md:w-[800px] first:ml-0 last:mr-10"
          >
            <div className="glass-premium rounded-[3rem] p-10 md:p-16 h-full flex flex-col md:grid md:grid-cols-2 gap-12 border-white/5 relative overflow-hidden group shadow-2xl transition-all duration-500 hover:border-white/10">
              
              {/* Content Side */}
              <div className="flex flex-col justify-center relative z-10">
                <div className="mb-10 w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-luminous-emerald/30 group-hover:bg-luminous-emerald/10 transition-all duration-500">
                  <span className="text-white font-mono font-black text-sm group-hover:text-luminous-emerald transition-colors">0{idx + 1}</span>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-display font-black text-white mb-6 tracking-tight leading-tight">
                  {feat.title}
                </h3>
                <p className="text-soft-slate text-lg leading-relaxed opacity-60 mb-10 font-body">
                  {feat.description}
                </p>
                
                <button className="flex items-center gap-3 text-white font-mono font-black text-xs uppercase tracking-widest group/btn hover:text-luminous-emerald transition-colors">
                  Details <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1" />
                </button>
              </div>

              {/* Mockup Side */}
              <div className="flex items-center justify-center bg-white/[0.02] rounded-3xl p-8 relative border border-white/5 z-10 group-hover:bg-white/[0.04] transition-all duration-500">
                <div className="w-full h-full min-h-[300px] relative transition-transform duration-700 group-hover:scale-[1.05]">
                  <feat.Mockup />
                </div>
              </div>

              {/* Subtle Glowing Gradient */}
              <div 
                className="absolute -bottom-20 -right-20 w-80 h-80 blur-[80px] rounded-full opacity-20 pointer-events-none transition-all duration-700 group-hover:opacity-40"
                style={{ background: feat.accent }}
              />
            </div>
          </div>
        ))}
      </div>
      
    </section>
  )
}

