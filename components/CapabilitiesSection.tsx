'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { 
  Activity, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Layers,
  Users,
  ArrowRight
} from 'lucide-react'
import { 
  ScreenTimeMockup, 
  AppSwitchingMockup, 
  FlowStateMockup, 
  BehaviorCohortsMockup, 
  DistractionMockup, 
  PrivacySafeMockup 
} from './CapabilityMockups'

const capabilities = [
  {
    id: 1,
    title: 'Screen Time Intelligence',
    description: 'Analyse usage distribution, focus duration, and active engagement time. See where attention goes.',
    icon: Clock,
    mockup: <ScreenTimeMockup />
  },
  {
    id: 2,
    title: 'App Switching Flows',
    description: 'Identify distractions and attention shifts across sessions. Map how users move between apps.',
    icon: Layers,
    mockup: <AppSwitchingMockup />
  },
  {
    id: 3,
    title: 'Flow State Detection',
    description: 'Recognize deep-focus sessions and high-engagement periods. Surface when users are in the zone.',
    icon: Zap,
    mockup: <FlowStateMockup />
  },
  {
    id: 4,
    title: 'Behaviour Cohorts',
    description: 'Group users based on behavioural patterns, not personal data. Segment by engagement and retention.',
    icon: Users,
    mockup: <BehaviorCohortsMockup />
  },
  {
    id: 5,
    title: 'Distraction Mapping',
    description: 'Understand how often users break focus and their recovery time. Spot interruption patterns.',
    icon: Activity,
    mockup: <DistractionMockup />
  },
  {
    id: 6,
    title: 'Privacy-Safe Analytics',
    description: 'Zero PII. Anonymous identifiers. DPDP-compliant by design. Get rich behavioural insights.',
    icon: ShieldCheck,
    mockup: <PrivacySafeMockup />
  }
]

export default function CapabilitiesSection() {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section 
      className="py-24 md:py-32 px-6"
      style={{
        backgroundImage: `radial-gradient(
          circle, rgba(79,110,247,0.08) 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
        backgroundColor: '#FAFBFF'
      }}
    >
      <div className="max-w-[1248px] mx-auto">
        
        {/* Header (Fix 7 Headline Gradient) */}
        <div className="text-center mb-24">
          <span className="bg-indigo-50 text-indigo-600 font-display font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-full border border-indigo-100 mb-6 inline-block">Capabilities</span>
          <h2 className="text-4xl md:text-6xl font-display font-black text-cognera-text tracking-tighter mb-6 leading-[1.05]">
            Unified Platform for <br />
            <span style={{
              background: 'linear-gradient(135deg, #4F6EF7 0%, #06B6D4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'inline-block'
            }}>
              Behavioral Intelligence
            </span>
          </h2>
          <p className="text-cognera-text-sec font-body text-lg md:text-xl max-w-3xl mx-auto opacity-80 leading-relaxed">
            Six integrated analytics capabilities for understanding attention, <br />
            engagement, and interaction behavior — with privacy by design.
          </p>
        </div>

        {/* Dynamic Storytelling Section */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start relative">
          
          {/* Left Side: Scrolling Feature Cards */}
          <div className="w-full lg:w-1/2 space-y-12">
            {capabilities.map((feature, i) => (
              <CapabilityCard 
                key={feature.id} 
                feature={feature} 
                isActive={activeIdx === i} 
                onInView={() => setActiveIdx(i)}
              />
            ))}
          </div>

          {/* Right Side: Sticky Visual Previews */}
          <div className="hidden lg:block w-1/2 sticky top-32 h-[500px] perspective-1000">
             <AnimatePresence mode="wait">
                <motion.div
                   key={activeIdx}
                   initial={{ opacity: 0, scale: 0.9, rotateX: 5, y: 30 }}
                   animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                   exit={{ opacity: 0, scale: 0.95, rotateX: -5, y: -20, transition: { duration: 0.3 } }}
                   transition={{ duration: 0.6, ease: "easeOut" }}
                   className="w-full h-full"
                >
                   {capabilities[activeIdx].mockup}
                </motion.div>
             </AnimatePresence>
             
             {/* Subtle Glow Backdrop */}
             <div className="absolute inset-0 bg-indigo-500/5 blur-[100px] -z-10 rounded-full scale-125" />
          </div>

        </div>

      </div>
    </section>
  )
}

function CapabilityCard({ feature, isActive, onInView }: { feature: typeof capabilities[0], isActive: boolean, onInView: () => void }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { 
    margin: "-40% 0% -40% 0%", 
    amount: 0.2
  })

  useEffect(() => {
    if (isInView) {
      onInView()
    }
  }, [isInView])

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden p-10 transition-all duration-300 cursor-pointer border rounded-2xl md:rounded-[2.5rem]
        ${isActive 
          ? 'bg-white border-[#4F6EF730] shadow-[0_8px_40px_rgba(79,110,247,0.10)] -translate-y-1 scale-[1.02]' 
          : 'bg-white border-[#E2E8F0] opacity-40 hover:opacity-100 hover:border-[#4F6EF720] hover:shadow-[0_8px_40px_rgba(79,110,247,0.10)] hover:-translate-y-1'
        }`}
    >
      {/* Colored Left Border (Fix 9) */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-[#4F6EF7] rounded-l-lg transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />

      <div className="flex items-center gap-4 mb-6">
        <div className={`p-4 rounded-2xl transition-all duration-500 ${isActive ? 'bg-[#4F6EF7] text-white shadow-lg' : 'bg-white text-cognera-muted'}`}>
           <feature.icon size={28} />
        </div>
        <span className="text-[10px] font-display font-black text-cognera-muted uppercase tracking-[0.3em]">0{feature.id}</span>
      </div>

      <h3 className="text-2xl font-display font-black text-cognera-text tracking-tighter mb-4 leading-tight">
        {feature.title}
      </h3>
      <p className="text-cognera-text-sec font-body text-base md:text-lg leading-relaxed mb-6 opacity-80">
        {feature.description}
      </p>

      <Link 
        href="/login" 
        className="flex items-center gap-2 text-[#4F6EF7] font-display font-black text-xs uppercase tracking-widest group/link"
      >
        Learn more 
        <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
      </Link>

      {/* Mobile-only visual */}
      <div className="lg:hidden w-full h-64 mt-10">
        {feature.mockup}
      </div>
    </motion.div>
  )
}
