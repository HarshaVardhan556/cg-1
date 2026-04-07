'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2, GraduationCap, Stethoscope, Globe,
  Wallet, ShoppingBag, Gamepad2, Layers, Tv, Rocket
} from 'lucide-react'

const industries = [
  { id: 'enterprise', name: 'Enterprise', icon: Building2, accent: 'linear-gradient(135deg, #10B981, #064E3B)', title: 'Behavioral Governance at Scale', description: 'Empower large-scale organizations with privacy-first intelligence. Cognera provides deep clarity into workforce tool adoption and customer engagement without compromising global compliance standards.', metrics: [{ label: 'Infrastructure Savings', value: '40%' }, { label: 'PII Isolation', value: '100%' }, { label: 'Audit Speed', value: '10x' }] },
  { id: 'edtech', name: 'EdTech', icon: GraduationCap, accent: 'linear-gradient(135deg, #F59E0B, #B45309)', title: 'Optimizing Learning Outcomes', description: 'Understand how students interact with content. Cognera identifies friction points in the learning journey, helping you boost course completion rates and student retention.', metrics: [{ label: 'Course Completion', value: '+25%' }, { label: 'Student Retention', value: '+15%' }, { label: 'Signal Latency', value: '2ms' }] },
  { id: 'healthcare', name: 'Healthcare', icon: Stethoscope, accent: 'linear-gradient(135deg, #10B981, #F59E0B)', title: 'HIPAA-Compliant Patient Insight', description: 'Trace patient journeys with absolute privacy. Cognera allows healthcare providers to optimize digital portals while ensuring zero PHI ever leaves the device.', metrics: [{ label: 'Compliance Accuracy', value: '100%' }, { label: 'Journey Clarity', value: '4x' }, { label: 'Data Leakage', value: 'Zero' }] },
  { id: 'digital', name: 'Digital Platforms', icon: Globe, accent: 'linear-gradient(135deg, #064E3B, #10B981)', title: 'Powering Global Ecosystems', description: 'Gain visibility into complex multi-app ecosystems. Cognera provides a unified view of user behavior across platforms, enabling data-driven decisions that fuel ecosystem growth.', metrics: [{ label: 'Cross-app Insights', value: 'Global' }, { label: 'Signal Depth', value: '5x' }, { label: 'Behavioral Unity', value: '100%' }] },
]

export default function IndustriesSection({ className = '' }: { className?: string }) {
  const [activeTab, setActiveTab] = useState(industries[0].id)
  const current = industries.find(i => i.id === activeTab) || industries[0]

  return (
    <section
      className={`py-24 md:py-40 px-6 relative overflow-hidden bg-midnight-navy ${className}`}
    >
      {/* Liquid Metal Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-luminous-emerald/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-warm-gold/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 dark-grid opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border mb-8 bg-luminous-emerald/10 border-luminous-emerald/20 text-luminous-emerald">
            Industry Standards
          </div>
          <h2 className="font-display font-black text-4xl md:text-6xl text-white tracking-tighter leading-tight">
            Engineered for <br />
            <span className="text-gradient-brand">Critical Organizations</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {industries.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setActiveTab(ind.id)}
              className="px-8 py-3.5 rounded-2xl text-[12px] font-mono font-black uppercase tracking-widest transition-all duration-500 border"
              style={
                activeTab === ind.id
                  ? { background: 'white', color: '#0F172A', borderColor: 'white', boxShadow: '0 0 30px rgba(16,185,129,0.2)', transform: 'scale(1.05)' }
                  : { background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.4)' }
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
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="rounded-[3rem] p-10 md:p-20 glass-premium border-white/5 relative overflow-hidden shadow-2xl"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 pointer-events-none opacity-50" style={{ background: current.accent }} />
            <div className="absolute inset-0 noise-overlay opacity-[0.02] pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-6 mb-10">
                  <div
                    className="w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-2xl"
                    style={{ background: current.accent }}
                  >
                    <current.icon size={30} strokeWidth={3} className="text-white" />
                  </div>
                  <span
                    className="text-[13px] font-mono font-black uppercase tracking-[0.2em] text-white/40"
                  >
                    {current.name} Solutions
                  </span>
                </div>
                <h3 className="font-display font-black text-3xl md:text-5xl text-white mb-8 leading-[1.1] tracking-tighter">
                  {current.title}
                </h3>
                <p className="text-soft-slate text-lg md:text-xl leading-relaxed opacity-60 font-body">{current.description}</p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-10">
                {current.metrics.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="group"
                  >
                    <span className="text-[11px] font-mono font-black uppercase tracking-[0.3em] text-white/30 group-hover:text-warm-gold transition-colors">{m.label}</span>
                    <div
                      className="text-5xl md:text-6xl font-display font-black mt-3 transition-transform group-hover:scale-105 origin-left"
                      style={{
                        background: current.id === 'edtech' || current.id === 'healthcare' ? 'linear-gradient(135deg, #F59E0B, #B45309)' : 'linear-gradient(135deg, #10B981, #064E3B)',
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

