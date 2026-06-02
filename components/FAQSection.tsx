'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "What is the Cognera Home Screen and what can I see there?",
    answer: "The Home Screen is your executive command center. The moment you log in, it shows you a real-time health check of your platform — total sessions, active reports, trend summaries across Growth, Engagement, Behaviour, and Cognitive Load dimensions. It also surfaces smart Focus Highlights that flag specific reports requiring your immediate attention, so you can make decisions in seconds rather than navigating across pages."
  },
  {
    question: "What is the Business Objectives Suite and how does it help my team?",
    answer: "The Business Objectives Suite is the analytical core of Cognera. It contains reports that directly tie user behavior to commercial outcomes: E-Commerce Intelligence (buyer journey classification, heatmaps, micro-abandonment), Cross-Platform Intelligence (trigger analysis, acquisition path tracking), Engagement Scorecards (stickiness ratios, KPI benchmarking), Attention & Cognitive Load (fatigue risk, RLI), App & Category Analysis, Temporal & Rhythm Patterns, and Per-User Behaviour Intelligence. Each report answers a specific business question."
  },
  {
    question: "How does Cognera protect user privacy while still delivering deep insights?",
    answer: "Cognera is built Zero-PII by design. All behavioral signals — screen time, session patterns, engagement depth — are anonymized directly on the user's device before being transmitted. We never collect names, emails, device IDs, or any personal identifiers. Our architecture fully complies with India's DPDP Act 2023, GDPR, and uses K-anonymity linkage and 256-bit rotating salt hashing to connect behavioral patterns across sessions without identifying anyone."
  },
  {
    question: "What does the User Intelligence section show?",
    answer: "The User Intelligence section answers who your users are and how they're growing. It includes a Usercounts & Activity Overview for historical audience trends and churn cycles, Demographic Details that break down your audience by geography, device, OS, and age group, and User Details — a drill-down view of a single user's complete activity history, useful for customer support, account management, or investigating unusual behavior."
  },
  {
    question: "Can I save and reuse my reports and dashboard configurations?",
    answer: "Yes. The Library is your personal repository within Cognera. You can save complex multi-filter report configurations as Pinned Views for single-click access, store Custom Dashboard Configurations tailored to specific teams or stakeholders, access pre-built Template Reports for common use cases, and look up Data Dictionaries with clear definitions for every metric tracked on the platform."
  },
  {
    question: "What are Temporal & Rhythm Patterns and why do they matter?",
    answer: "Temporal & Rhythm Patterns reveal when your users are most active — time of day, day of week, and engagement intensity across different windows. This section includes an automated Insights & Decisions panel that surfaces prioritized recommendations: the best days to run campaigns, release features, send push notifications, or reduce notification frequency. It turns raw timing data directly into executable action items for your team."
  }
]

export default function FAQSection({ className = "" }: { className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className={`py-24 md:py-32 px-6 relative overflow-hidden ${className}`} style={{ background: '#F5F4EC' }}>
      {/* Ascending graph lines background — like the reference image */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.05]"
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Vertical grid columns */}
          {Array.from({ length: 22 }).map((_, i) => (
            <line
              key={i}
              x1={i * 68} y1="0"
              x2={i * 68} y2="600"
              stroke="#0F172A"
              strokeOpacity="0.05"
              strokeWidth="0.5"
            />
          ))}
          {/* Ascending trend line */}
          <polyline
            points="0,560 160,470 320,390 480,315 640,250 800,192 960,142 1120,100 1280,65 1440,35"
            stroke="#0B4FFF"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Data nodes on the trend line */}
          {[
            [0, 560], [160, 470], [320, 390], [480, 315], [640, 250], [800, 192], [960, 142], [1120, 100], [1280, 65], [1440, 35]
            ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill="#0B4FFF" opacity="0.4" />
          ))}
          {/* Bar columns underneath */}
          {Array.from({ length: 22 }).map((_, i) => {
            const h = 60 + (i / 21) * 220
            return (
              <rect
                key={`bar-${i}`}
                x={i * 68 + 8}
                y={600 - h}
                width="36"
                height={h}
                fill="#0F172A"
                opacity="0.015"
                rx="3"
              />
            )
          })}
        </svg>
      </div>

      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#2563EB]/[0.01] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border mb-8" style={{ borderColor: '#E2E1D3', background: '#FFFFFF', color: '#888' }}>
            <HelpCircle size={14} style={{ color: '#0B4FFF' }} /> Common Questions
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-6" style={{ color: '#0D0D0D', letterSpacing: '-0.03em' }}>
            Frequently Asked{' '}
            <br />
            <span style={{ color: '#0B4FFF' }}>Questions</span>
          </h2>
          <p className="text-sm leading-relaxed max-w-xl mx-auto" style={{ color: '#4A4A4A' }}>
            Everything you need to know about what Cognera shows, how it works, and how it protects your users.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-500 overflow-hidden ${openIndex === idx ? 'border-[#0B4FFF]/20 shadow-md' : 'border-[#E2E1D3] hover:bg-[#F5F4EC]'}`}
              style={{ background: '#FFFFFF' }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                suppressHydrationWarning
                className="w-full flex items-center justify-between p-5 md:p-6 text-left group cursor-pointer"
              >
                <span className={`text-base font-semibold tracking-tight leading-tight transition-colors duration-500 ${openIndex === idx ? '' : 'group-hover:text-[#0D0D0D]'}`} style={{ color: openIndex === idx ? '#0D0D0D' : '#4A4A4A' }}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${openIndex === idx ? 'rotate-180' : ''}`} style={{ background: openIndex === idx ? '#0B4FFF' : '#F5F4EC', color: openIndex === idx ? 'white' : '#888' }}>
                  <ChevronDown size={16} strokeWidth={2.5} />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 md:px-6 pb-6">
                      <div className="h-px w-full mb-8" style={{ background: 'linear-gradient(90deg, rgba(11,79,255,0.2) 0%, transparent 100%)' }} />
                      <p className="text-sm leading-relaxed" style={{ color: '#4A4A4A' }}>
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
