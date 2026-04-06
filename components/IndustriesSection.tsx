'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2, GraduationCap, Stethoscope, Globe,
  Wallet, ShoppingBag, Gamepad2, Layers, Tv, Rocket
} from 'lucide-react'

const industries = [
  { id: 'enterprise', name: 'Enterprise', icon: Building2, accent: 'linear-gradient(135deg, #7B6CD9, #D288F2)', title: 'Behavioral Governance at Scale', description: 'Empower large-scale organizations with privacy-first intelligence. Cognera provides deep clarity into workforce tool adoption and customer engagement without compromising global compliance standards.', metrics: [{ label: 'Infrastructure Savings', value: '40%' }, { label: 'PII Isolation', value: '100%' }, { label: 'Audit Speed', value: '10x' }] },
  { id: 'edtech', name: 'EdTech', icon: GraduationCap, accent: 'linear-gradient(135deg, #0511F2, #7B6CD9)', title: 'Optimizing Learning Outcomes', description: 'Understand how students interact with content. Cognera identifies friction points in the learning journey, helping you boost course completion rates and student retention.', metrics: [{ label: 'Course Completion', value: '+25%' }, { label: 'Student Retention', value: '+15%' }, { label: 'Signal Latency', value: '2ms' }] },
  { id: 'healthcare', name: 'Healthcare', icon: Stethoscope, accent: 'linear-gradient(135deg, #7B6CD9, #0511F2)', title: 'HIPAA-Compliant Patient Insight', description: 'Trace patient journeys with absolute privacy. Cognera allows healthcare providers to optimize digital portals while ensuring zero PHI ever leaves the device.', metrics: [{ label: 'Compliance Accuracy', value: '100%' }, { label: 'Journey Clarity', value: '4x' }, { label: 'Data Leakage', value: 'Zero' }] },
  { id: 'digital', name: 'Digital Platforms', icon: Globe, accent: 'linear-gradient(135deg, #D288F2, #7B6CD9)', title: 'Powering Global Ecosystems', description: 'Gain visibility into complex multi-app ecosystems. Cognera provides a unified view of user behavior across platforms, enabling data-driven decisions that fuel ecosystem growth.', metrics: [{ label: 'Cross-app Insights', value: 'Global' }, { label: 'Signal Depth', value: '5x' }, { label: 'Behavioral Unity', value: '100%' }] },
]

export default function IndustriesSection({ className }: { className?: string }) {
  const [activeTab, setActiveTab] = useState(industries[0].id)
  const current = industries.find(i => i.id === activeTab) || industries[0]

  return (
    <section
      className={`py-14 md:py-20 px-6 relative overflow-hidden ${className}`}
      style={{ background: 'linear-gradient(135deg, #344859 0%, #1A2D3C 100%)' }}
    >
      <div className="absolute inset-0 dark-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 noise-overlay opacity-[0.04] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest px-4 py-2 rounded-full border mb-6" style={{ background: 'rgba(123,108,217,0.1)', borderColor: 'rgba(123,108,217,0.3)', color: '#D288F2' }}>
            Use Cases
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight leading-tight">
            Built for every{' '}
            <span className="text-shimmer">digital organization</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {industries.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setActiveTab(ind.id)}
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border"
              style={
                activeTab === ind.id
                  ? { background: ind.accent, color: '#fff', borderColor: 'transparent', boxShadow: '0 4px 20px rgba(123,108,217,0.3)', transform: 'scale(1.05)' }
                  : { background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(123,108,217,0.2)', color: 'rgba(255,255,255,0.55)' }
              }
            >
              {ind.name}
            </button>
          ))}
        </div>

        {/* Content Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="rounded-2xl p-8 md:p-12 border relative overflow-hidden shadow-2xl"
            style={{
              background:  'rgba(252, 251, 247, 0.05)',
              borderColor: 'rgba(123,108,217,0.25)',
              backdropFilter: 'blur(16px)',
            }}
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 pointer-events-none" style={{ background: current.accent }} />
            <div className="absolute inset-0 noise-overlay opacity-[0.02] pointer-events-none" />

            <div className="relative z-10 grid md:grid-cols-12 gap-12">
              <div className="md:col-span-7">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: current.accent, boxShadow: '0 0 24px rgba(123,108,217,0.35)' }}
                  >
                    <current.icon size={26} className="text-white" />
                  </div>
                  <span
                    className="text-sm font-mono font-bold uppercase tracking-widest"
                    style={{
                      background: current.accent,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {current.name} Solutions
                  </span>
                </div>
                <h3 className="font-display font-bold text-3xl md:text-4xl text-white mb-6 leading-tight">
                  {current.title}
                </h3>
                <p className="text-white/50 text-lg leading-relaxed">{current.description}</p>
              </div>

              <div className="md:col-span-1 hidden md:block border-r border-white/10" />

              <div className="md:col-span-4 flex flex-col justify-center gap-8">
                {current.metrics.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                  >
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/30">{m.label}</span>
                    <div
                      className="text-4xl font-display font-black mt-1"
                      style={{
                        background: current.accent,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {m.value}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
