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
    metric: 'DPDP & GDPR Compliant',
    mockup: <PrivacySafeMockup />
  }
]

export default function CapabilitiesSection({ className = "" }: { className?: string }) {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section 
      className={`py-10 md:py-16 px-6 border-y border-[#E2E8F0] ${className}`}
    >
      <div className="max-w-[1248px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-1.5 bg-[#EEF2FF] text-[#4F6EF7] text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-[#4F6EF720] mb-6">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#0F172A] tracking-tighter mb-6 leading-tight">
            Unified Platform for <br />
            <span className="font-serif italic bg-gradient-to-r from-[#4F6EF7] to-[#06B6D4] bg-clip-text text-transparent">
              Behavioral Intelligence
            </span>
          </h2>
          <p className="text-[#475569] font-body text-lg max-w-2xl mx-auto opacity-80 leading-relaxed">
            Six integrated analytics capabilities for understanding attention, 
            engagement, and interaction behavior — with privacy by design.
          </p>
        </div>

        {/* Tabbed Layout (Fix 6) */}
        <div className="flex flex-col lg:grid lg:grid-cols-[0.35fr_0.65fr] gap-12 lg:gap-20 items-start">
          
          {/* Left Side: Navigation Tabs */}
          <div className="w-full flex md:flex-col gap-3 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
            {capabilities.map((feature, i) => (
              <button
                key={feature.id}
                onClick={() => setActiveIdx(i)}
                className={`relative flex items-center gap-4 p-5 rounded-2xl transition-all duration-300 text-left shrink-0 md:shrink
                  ${activeIdx === i 
                    ? 'bg-[#EEF2FF] border border-[#4F6EF730] shadow-premium' 
                    : 'bg-white border border-[#E2E8F0] hover:bg-[#F8FAFF] hover:border-[#4F6EF720]'
                  }`}
              >
                {/* Active Indicator Bar */}
                {activeIdx === i && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-gradient-to-b from-[#4F6EF7] to-[#06B6D4] rounded-r-full shadow-[0_0_12px_rgba(79,110,247,0.4)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <div className={`p-2.5 rounded-xl transition-colors ${activeIdx === i ? 'bg-white text-[#4F6EF7] shadow-sm' : 'bg-slate-50 text-[#94A3B8]'}`}>
                   <feature.icon size={20} />
                </div>
                <span className={`font-display font-bold text-sm tracking-tight ${activeIdx === i ? 'text-[#0F172A]' : 'text-[#475569]'}`}>
                  {feature.title}
                </span>
              </button>
            ))}
          </div>

          {/* Right Side: Detailed Content Panel */}
          <div className="w-full min-h-[500px]">
             <AnimatePresence mode="wait">
                <motion.div
                   key={activeIdx}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -20 }}
                   transition={{ duration: 0.4, ease: "easeOut" }}
                   className="bg-white border border-[#E2E8F0] rounded-[2.5rem] p-8 md:p-12 shadow-premium"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 pb-8 border-b border-[#F1F5F9]">
                    <div className="flex items-center gap-4">
                      <div className="p-4 bg-[#EEF2FF] text-[#4F6EF7] rounded-2xl">
                         {React.createElement(capabilities[activeIdx].icon, { size: 32 })}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-display font-bold text-[#0F172A] tracking-tight text-left">
                        {capabilities[activeIdx].title}
                      </h3>
                    </div>
                    <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold font-mono tracking-wider border border-emerald-100 uppercase">
                      {capabilities[activeIdx].metric}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-8 text-left">
                      <p className="text-[#475569] font-body text-lg leading-relaxed opacity-90">
                        {capabilities[activeIdx].description}
                      </p>
                      
                      <ul className="space-y-4">
                        {capabilities[activeIdx].bullets?.map((bullet, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-[#0F172A] font-medium text-sm">
                            <CheckCircle2 className="text-[#4F6EF7]" size={18} />
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      <div className="pt-4">
                        <Link 
                          href="/login" 
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F172A] text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all group"
                        >
                          Explore documentation 
                          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>

                    <div className="relative group">
                       <div className="relative z-10 rounded-3xl overflow-hidden border border-[#E2E8F0] bg-slate-50 aspect-video md:aspect-auto md:h-full flex items-center justify-center p-4">
                         {capabilities[activeIdx].mockup}
                       </div>
                       {/* Subtle Glow Backdrop */}
                       <div className="absolute inset-0 bg-indigo-500/5 blur-[80px] -z-10 rounded-full scale-110" />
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
