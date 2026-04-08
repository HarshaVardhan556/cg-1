'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Activity, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Layers,
  Users,
  ArrowRight,
  CheckCircle2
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
    description: 'Analyse usage distribution, focus duration, and active engagement time. See exactly where attention goes across your product lifecycle.',
    icon: Clock,
    bullets: ['Active focus tracking', 'Session depth analysis', 'Engagement heatmaps'],
    metric: '99.2% Capture Rate',
    mockup: <ScreenTimeMockup />
  },
  {
    id: 2,
    title: 'App Switching Flows',
    description: 'Identify distractions and attention shifts across sessions. Map how users move between key features and where they drop off.',
    icon: Layers,
    bullets: ['Context switch mapping', 'Exit intent signals', 'Flow velocity metrics'],
    metric: 'Real-time Flow Mapping',
    mockup: <AppSwitchingMockup />
  },
  {
    id: 3,
    title: 'Flow State Detection',
    description: 'Recognize deep-focus sessions and high-engagement periods. Surface when users are in "the zone" to trigger personalized interactions.',
    icon: Zap,
    bullets: ['Deep-work identification', 'Interaction density', 'Rhythm analysis'],
    metric: 'AI-Driven Detection',
    mockup: <FlowStateMockup />
  },
  {
    id: 4,
    title: 'Behaviour Cohorts',
    description: 'Group users based on behavioural patterns, not personal data. Segment by engagement intensity and long-term retention potential.',
    icon: Users,
    bullets: ['Pattern-based grouping', 'Retention probability', 'Loyalty identifiers'],
    metric: 'Zero PII Segmentation',
    mockup: <BehaviorCohortsMockup />
  },
  {
    id: 5,
    title: 'Distraction Mapping',
    description: 'Understand how often users break focus and their recovery time. Spot interruption patterns that lead to churn.',
    icon: Activity,
    bullets: ['Interruption frequency', 'Recovery time ratio', 'Churn correlation'],
    metric: 'Friction Scoring',
    mockup: <DistractionMockup />
  },
  {
    id: 6,
    title: 'Privacy-Safe Analytics',
    description: 'Zero PII. Anonymous identifiers. DPDP-compliant by design. Get rich behavioural insights without compromising user trust.',
    icon: ShieldCheck,
    bullets: ['Edge-layer stripping', 'K-anonymity linkage', 'Compliance auditing'],
    metric: 'DPDP & GDPR Validated',
    mockup: <PrivacySafeMockup />
  }
]

export default function CapabilitiesSection({ className = "" }: { className?: string }) {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section 
      className={`py-20 md:py-24 px-6 overflow-hidden relative ${className}`}
      style={{
        background: 'linear-gradient(135deg, #041420 0%, #051B2C 50%, #041420 100%)',
      }}
    >
      {/* Immersive Background */}
      <div className="absolute inset-0 dark-grid opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-luminous-emerald/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-[1320px] mx-auto relative z-10">
        
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border mb-8 bg-luminous-emerald/10 border-luminous-emerald/20 text-luminous-emerald shadow-2xl">
            Core Engine
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mb-4 leading-tight">
            Unified Behavioral <br />
            <span className="text-gradient-brand">Intelligence Core</span>
          </h2>
          <p className="text-white/40 font-body text-sm max-w-xl mx-auto leading-relaxed">
            Six integrated analytics dimensions for understanding attention, 
            engagement, and intent — with privacy built into the DNA.
          </p>
        </div>

        {/* Tabbed Layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-[320px_1fr] gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Navigation Tabs */}
          <div className="w-full flex md:flex-col gap-3 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
            {capabilities.map((feature, i) => (
              <button
                key={feature.id}
                onClick={() => setActiveIdx(i)}
                className={`relative flex items-center gap-5 p-5 rounded-2xl transition-all duration-500 text-left shrink-0 md:shrink border
                  ${activeIdx === i 
                    ? 'bg-white/5 border-white/10 shadow-2xl scale-[1.02]' 
                    : 'bg-transparent border-transparent hover:bg-white/5 opacity-40 hover:opacity-100'
                  }`}
              >
                {/* Active Indicator Bar */}
                {activeIdx === i && (
                  <motion.div 
                    layoutId="cap-active-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-luminous-emerald rounded-r-full shadow-[0_0_20px_rgba(16,185,129,0.8)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${activeIdx === i ? 'bg-[#7B6CD9] text-white shadow-[0_0_20px_rgba(123,108,217,0.4)]' : 'bg-white/5 text-white/30'}`}>
                   <feature.icon size={18} strokeWidth={2} />
                </div>
                <span className={`font-display font-black text-sm tracking-tighter uppercase transition-colors ${activeIdx === i ? 'text-white' : 'text-white/40'}`}>
                  {feature.title}
                </span>
              </button>
            ))}
          </div>

          {/* Right Side: Content Panel */}
          <div className="w-full relative">
             <AnimatePresence mode="wait">
                <motion.div
                   key={activeIdx}
                   initial={{ opacity: 0, y: 30 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -30 }}
                   transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                   className="glass-premium border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden group"
                >
                  <div className="absolute inset-0 noise-overlay opacity-[0.02] pointer-events-none" />
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 pb-8 border-b border-white/5">
                    <div className="flex items-center gap-6">
                       <div className="w-12 h-12 bg-gradient-to-br from-[#7B6CD9] to-[#270F59] rounded-2xl text-white flex items-center justify-center shadow-xl">
                          {React.createElement(capabilities[activeIdx].icon, { size: 22, strokeWidth: 2 })}
                      </div>
                       <h3 className="text-xl md:text-2xl font-display font-semibold text-white tracking-tight leading-tight text-left">
                        {capabilities[activeIdx].title}
                      </h3>
                    </div>
                    <div className="px-6 py-3 bg-white/5 text-warm-gold rounded-full text-[11px] font-mono font-black tracking-[0.2em] border border-white/10 uppercase shadow-xl">
                      {capabilities[activeIdx].metric}
                    </div>
                  </div>

                  <div className="grid lg:grid-cols-[0.45fr_0.55fr] gap-16 lg:gap-24 items-center">
                    <div className="space-y-12 text-left">
                       <p className="text-white/50 text-sm leading-relaxed font-body">
                        {capabilities[activeIdx].description}
                      </p>
                      
                      <ul className="grid gap-6">
                        {capabilities[activeIdx].bullets?.map((bullet, idx) => (
                          <li key={idx} className="flex items-center gap-5 text-white font-black text-sm tracking-tight">
                            <div className="w-6 h-6 rounded-full bg-luminous-emerald/10 flex items-center justify-center text-luminous-emerald">
                              <CheckCircle2 size={16} strokeWidth={3} />
                            </div>
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <div className="pt-8 flex flex-wrap gap-6">
                        <Link 
                          href="/login" 
                          className="group relative overflow-hidden px-10 py-4 bg-luminous-emerald text-midnight-navy rounded-2xl font-display font-black text-[12px] uppercase tracking-widest transition-all hover:scale-105"
                        >
                          <span className="relative z-10 flex items-center gap-2">Initiate Pulse <ArrowRight size={14} strokeWidth={3} /></span>
                        </Link>
                         <Link 
                           href="/login" 
                           className="px-10 py-4 bg-white/5 text-white border border-white/10 rounded-2xl font-mono font-black text-[12px] uppercase tracking-widest transition-all hover:bg-white/10"
                         >
                           Documentation
                         </Link>
                      </div>
                    </div>

                    {/* Mockup Container */}
                    <div className="relative group perspective-1000">
                       <motion.div 
                          className="relative z-10 rounded-[3rem] overflow-hidden border border-white/5 bg-white/[0.02] aspect-square flex items-center justify-center shadow-2xl transition-transform duration-700 hover:scale-[1.02]"
                       >
                         {/* Deep Asset Integration: Dashboard Luxury Background */}
                         <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-1000">
                            <img src="/images/dashboard-luxury.png" alt="" className="w-full h-full object-cover scale-150 rotate-12 blur-sm" />
                         </div>
                         <div className="relative z-10 w-full h-full flex items-center justify-center">
                            {capabilities[activeIdx].mockup}
                         </div>
                       </motion.div>
                       
                       {/* Floating Accents */}
                       <div className="absolute -top-10 -right-10 w-40 h-40 bg-luminous-emerald/10 blur-3xl rounded-full opacity-40 group-hover:opacity-60 transition-opacity" />
                       <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-warm-gold/5 blur-3xl rounded-full opacity-30 group-hover:opacity-50 transition-opacity" />
                    </div>
                  </div>
                </motion.div>
             </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  )
}

