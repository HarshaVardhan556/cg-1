"use client"

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { PrivacySafeMockup, FlowStateMockup, BehaviorCohortsMockup } from './CapabilityMockups'

const features = [
  {
    id: 'f1',
    title: 'Absolute Privacy',
    description: 'Transform raw clicks into pure intentional insights. Our edge-encryption protocol ensures PII never leaves the origin. 100% GDPR and CCPA compliant without a single cookie banner.',
    Mockup: PrivacySafeMockup,
    badge: 'ZERO PII'
  },
  {
    id: 'f2',
    title: 'Flow-State Visualization',
    description: 'Watch users move through your product in real-time. Uncover friction points instantly with our fluid heatmapping architecture. Discover exactly why users drop off.',
    Mockup: FlowStateMockup,
    badge: 'LIVE TELEMETRY'
  },
  {
    id: 'f3',
    title: 'Contextual Cohorting',
    description: 'Group users by natural behavior patterns, not arbitrary demographics. Our AI instantly surfaces the hidden signals of your most valuable power-users.',
    Mockup: BehaviorCohortsMockup,
    badge: 'AUTO CLUSTERING'
  }
]

export default function FeatureCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Subtle parallax move for the title
  const titleY = useTransform(scrollYProgress, [0, 0.5], [50, 0])

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-[#010D26] overflow-hidden py-24 md:py-32"
    >
      {/* Dark Ambient Grid behind Carousel */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-12 md:mb-20">
        <motion.div style={{ y: titleY }}>
          <h2 className="text-[#D288F2] font-semibold tracking-widest text-sm md:text-base uppercase mb-3">
            Core Capabilities
          </h2>
          <h3 className="text-white font-display font-bold text-4xl md:text-6xl max-w-2xl leading-[1.1]">
            Understand it all,<br/> and act instantly!
          </h3>
        </motion.div>
      </div>

      {/* HORIZONTAL CAROUSEL CONTAINER */}
      <div 
        ref={carouselRef}
        className="relative z-10 flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-6 md:gap-10 px-6 md:px-12 pb-16 pt-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* Helper style to completely hide scrollbars in webkit */}
        <style dangerouslySetInnerHTML={{__html: `
          .hide-scrollbar::-webkit-scrollbar { display: none; }
        `}} />

        {features.map((feat, idx) => (
          <div 
            key={feat.id}
            className="flex-shrink-0 snap-center w-[90vw] md:w-[75vw] lg:w-[65vw] max-w-[900px] h-full"
          >
            <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 lg:p-16 h-full flex flex-col md:flex-row gap-10 md:gap-16 shadow-[0_32px_64px_rgba(0,0,0,0.4)] relative overflow-hidden group">
              
              {/* Content Side */}
              <div className="flex-1 flex flex-col justify-center order-2 md:order-1 relative z-10">
                <div className="inline-flex items-center self-start px-3 py-1 bg-[#EEF2FF] text-[#0511F2] rounded-full text-xs font-bold tracking-wider mb-6">
                  {feat.badge}
                </div>
                <h4 className="text-3xl md:text-4xl font-display font-bold text-[#0F172A] mb-4">
                  {feat.title}
                </h4>
                <p className="text-[#475569] text-base md:text-lg leading-relaxed">
                  {feat.description}
                </p>
                <div className="mt-8">
                  <button className="text-[#0511F2] font-semibold text-lg flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                    Explore feature <span className="text-xl leading-none">&rarr;</span>
                  </button>
                </div>
              </div>

              {/* Mockup Side */}
              <div className="flex-1 flex items-center justify-center order-1 md:order-2 bg-[#FAFBFF] rounded-2xl md:rounded-3xl p-6 relative border border-[#E2E8F0]/60 z-10">
                <div className="w-full h-full min-h-[250px] relative transition-transform duration-700 group-hover:scale-[1.02]">
                  <feat.Mockup />
                </div>
              </div>

              {/* Subtle ambient light inside card */}
              <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-[#EEF2FF] to-transparent opacity-50 z-0 pointer-events-none rounded-tr-[3rem]" />
            </div>
          </div>
        ))}
        
        {/* Spacer to allow full scroll of the last item */}
        <div className="flex-shrink-0 w-[5vw] md:w-[15vw]" />
      </div>
      
    </section>
  )
}
