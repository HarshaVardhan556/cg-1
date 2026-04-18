'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "What is the Cognera Home Screen and what can I see there?",
    answer: "The Home Screen is your executive command center. The moment you log in, it shows you a live health check of your platform — total sessions, active reports, trend summaries across Growth, Engagement, Behaviour, and Cognitive Load dimensions. It also surfaces smart Focus Highlights that flag specific reports requiring your immediate attention, so you can make decisions in seconds rather than navigating across pages."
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
    <section className={`py-20 md:py-24 px-6 bg-iridescent-pearl relative overflow-hidden ${className}`}>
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
              stroke="#0A0F1E"
              strokeWidth="0.5"
            />
          ))}
          {/* Ascending trend line */}
          <polyline
            points="0,560 160,470 320,390 480,315 640,250 800,192 960,142 1120,100 1280,65 1440,35"
            stroke="#10B981"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Data nodes on the trend line */}
          {[
            [0,560],[160,470],[320,390],[480,315],[640,250],[800,192],[960,142],[1120,100],[1280,65],[1440,35]
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill="#10B981" opacity="0.5" />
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
                fill="#0A0F1E"
                opacity="0.03"
                rx="3"
              />
            )
          })}
        </svg>
      </div>

      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-luminous-emerald/[0.01] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border border-midnight-navy/5 bg-midnight-navy/5 text-midnight-navy/40 mb-8 shadow-sm">
            <HelpCircle size={14} className="text-luminous-emerald" /> Common Questions
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-midnight-navy tracking-tight leading-tight mb-6">
            Frequently Asked{' '}
            <br />
            <span className="text-gradient-brand">Questions</span>
          </h2>
          <p className="text-soft-slate text-sm font-body leading-relaxed opacity-60 max-w-xl mx-auto">
            Everything you need to know about what Cognera shows, how it works, and how it protects your users.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`rounded-3xl border transition-all duration-500 overflow-hidden ${openIndex === idx ? 'bg-white border-luminous-emerald/20 shadow-2xl scale-[1.02]' : 'bg-transparent border-midnight-navy/5 hover:border-midnight-navy/10 hover:bg-white/50'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left group"
              >
                <span className={`text-base font-display font-semibold tracking-tight leading-tight transition-colors duration-500 ${openIndex === idx ? 'text-midnight-navy' : 'text-midnight-navy/60 group-hover:text-midnight-navy'}`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${openIndex === idx ? 'bg-[#7B6CD9] text-white rotate-180 shadow-xl' : 'bg-midnight-navy/5 text-midnight-navy/20 group-hover:bg-midnight-navy/10'}`}>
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
                      <div className="h-px w-full bg-gradient-to-r from-luminous-emerald/20 via-transparent to-transparent mb-8" />
                      <p className="text-soft-slate text-sm leading-relaxed font-body opacity-80">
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
