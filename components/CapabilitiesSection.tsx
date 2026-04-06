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
      className={`py-24 md:py-32 px-6 bg-white overflow-hidden ${className}`}
    >
      <div className="max-w-[1248px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20 md:mb-24">
          <span className="inline-flex items-center gap-1.5 bg-brand-violet/5 text-brand-violet text-[10px] font-mono font-black uppercase tracking-widest px-4 py-2 rounded-full border border-brand-violet/10 mb-6">
            Core Engine
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-navy tracking-tighter mb-6 leading-tight">
            Unified Platform for <br />
            <span className="text-gradient-brand">Behavioral Intelligence</span>
          </h2>
          <p className="text-brand-slate/60 font-body text-lg max-w-2xl mx-auto leading-relaxed">
            Six integrated analytics capabilities for understanding attention, 
            engagement, and interaction behavior — with privacy by design.
          </p>
        </div>

        {/* Tabbed Layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-[280px_1fr] gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Navigation Tabs */}
          <div className="w-full flex md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
            {capabilities.map((feature, i) => (
              <button
                key={feature.id}
                onClick={() => setActiveIdx(i)}
                className={`relative flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 text-left shrink-0 md:shrink
                  ${activeIdx === i 
                    ? 'bg-light-bg shadow-sm' 
                    : 'bg-white hover:bg-light-bg/50'
                  }`}
              >
                {/* Active Indicator Bar */}
                {activeIdx === i && (
                  <motion.div 
                    layoutId="cap-active-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-violet rounded-r-full shadow-brand-glow"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${activeIdx === i ? 'bg-brand-navy text-white shadow-lg' : 'bg-light-bg text-brand-slate/40'}`}>
                   <feature.icon size={18} />
                </div>
                <span className={`font-display font-bold text-[13px] tracking-tight whitespace-nowrap ${activeIdx === i ? 'text-brand-navy' : 'text-brand-slate/50'}`}>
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
                   initial={{ opacity: 0, x: 20, scale: 0.98 }}
                   animate={{ opacity: 1, x: 0, scale: 1 }}
                   exit={{ opacity: 0, x: -20, scale: 0.98 }}
                   transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                   className="bg-white border border-brand-violet/10 rounded-[2.5rem] p-8 md:p-12 shadow-premium relative overflow-hidden"
                >
                  {/* Decorative Background Element */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-violet/5 blur-[80px] -z-10 rounded-full" />
                  
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-8 border-b border-light-divider">
                    <div className="flex items-center gap-4">
                      <div className="p-4 bg-brand-navy rounded-2xl text-white shadow-brand-glow2">
                         {React.createElement(capabilities[activeIdx].icon, { size: 28 })}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-display font-bold text-brand-navy tracking-tight text-left">
                        {capabilities[activeIdx].title}
                      </h3>
                    </div>
                    <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-mono font-black tracking-widest border border-emerald-100 uppercase">
                      {capabilities[activeIdx].metric}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-[0.45fr_0.55fr] gap-12 items-center">
                    <div className="space-y-8 text-left">
                      <p className="text-brand-slate text-lg leading-relaxed font-body">
                        {capabilities[activeIdx].description}
                      </p>
                      
                      <ul className="space-y-4">
                        {capabilities[activeIdx].bullets?.map((bullet, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-brand-navy font-bold text-sm">
                            <div className="w-5 h-5 rounded-full bg-brand-violet/10 flex items-center justify-center text-brand-violet">
                              <CheckCircle2 size={12} strokeWidth={3} />
                            </div>
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4 flex gap-4">
                        <Link 
                          href="/login" 
                          className="inline-flex items-center gap-2 px-8 py-3 bg-brand-navy text-white rounded-xl font-mono font-black text-[11px] uppercase tracking-widest transition-all hover:translate-y-[-2px] hover:shadow-lg active:translate-y-0"
                        >
                          Explore <ArrowRight size={14} />
                        </Link>
                         <Link 
                          href="/login" 
                          className="inline-flex items-center gap-2 px-8 py-3 bg-white text-brand-navy border border-brand-violet/10 rounded-xl font-mono font-black text-[11px] uppercase tracking-widest transition-all hover:bg-light-bg"
                        >
                          Docs
                        </Link>
                      </div>
                    </div>

                    {/* Mockup Container */}
                    <div className="relative group perspective-1000">
                       <motion.div 
                          initial={{ rotateY: 5, rotateX: 5 }}
                          whileHover={{ rotateY: 0, rotateX: 0 }}
                          className="relative z-10 rounded-[2rem] overflow-hidden border border-brand-violet/10 bg-light-bg aspect-square flex items-center justify-center shadow-premium transition-transform duration-500"
                       >
                         {capabilities[activeIdx].mockup}
                       </motion.div>
                       
                       {/* Floating Accents */}
                       <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-violet/10 blur-2xl rounded-full" />
                       <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-brand-pink/10 blur-2xl rounded-full" />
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
