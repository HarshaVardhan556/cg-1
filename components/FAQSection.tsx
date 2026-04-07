'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "What exactly is Behavioral Intelligence?",
    answer: "Traditional analytics tell you WHAT happened (e.g., a button was clicked). Behavioral Intelligence tells you HOW and WHY it happened. Cognera reveals the friction, hesitation, and intent behind every interaction, providing deep clarity into user journeys without invasive tracking."
  },
  {
    question: "How does Cognera ensure DPDP 2023 compliance?",
    answer: "Cognera was built with the Digital Personal Data Protection Act in mind. Our architecture is 'Zero-PII' by design—we never capture names, emails, or device IDs. All behavioral signals are anonymized directly on the user's device before being transmitted to our servers."
  },
  {
    question: "Will the Cognera SDK slow down my application performance?",
    answer: "Not at all. The Cognera edge-SDK is ultra-lightweight and operates asynchronously. Each signal is processed with less than 2ms of latency, ensuring that your app's performance remains high while you gain deep behavioral insights."
  },
  {
    question: "Can I integrate Cognera with my existing data stack?",
    answer: "Yes. Cognera is designed to be the missing behavioral layer in your stack. You can push Cognera's high-intent segments and behavioral signals directly into tools like Mixpanel, Amplitude, HubSpot, and Segment via our pre-built integrations."
  },
  {
    question: "How does anonymous session stitching work without PII?",
    answer: "We use a proprietary behavioral fingerprinting technique combined with 256-bit rotating salt hashing. This allows us to link anonymized behavioral patterns across sessions to understand intent cycles, without ever knowing the actual identity of the user."
  },
  {
    question: "Who is the ideal user for the Cognera platform?",
    answer: "Cognera is built for Product Managers who need deeper journey clarity, Data Teams who want high-fidelity behavioral signals, and Security Officers who need to maintain strict privacy standards in fast-growing digital organizations."
  }
]

export default function FAQSection({ className = "" }: { className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className={`py-32 md:py-48 px-6 bg-iridescent-pearl relative overflow-hidden ${className}`}>
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-luminous-emerald/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border border-midnight-navy/5 bg-midnight-navy/5 text-midnight-navy/40 mb-8 shadow-sm">
            <HelpCircle size={14} className="text-luminous-emerald" /> Information Matrix
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-black text-midnight-navy tracking-tighter leading-tight mb-8">
            Frequently Asked <br />
            <span className="text-gradient-brand">Behavioral Matrix</span>
          </h2>
          <p className="text-soft-slate text-lg font-body leading-relaxed opacity-60 max-w-xl mx-auto">
            Deep exploration of the Cognera architecture and privacy-first behavioral framework.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`rounded-3xl border transition-all duration-500 overflow-hidden ${openIndex === idx ? 'bg-white border-luminous-emerald/20 shadow-2xl scale-[1.02]' : 'bg-transparent border-midnight-navy/5 hover:border-midnight-navy/10 hover:bg-white/50'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-8 md:p-10 text-left group"
              >
                <span className={`text-xl md:text-2xl font-display font-black tracking-tight leading-tight transition-colors duration-500 ${openIndex === idx ? 'text-midnight-navy' : 'text-midnight-navy/60 group-hover:text-midnight-navy'}`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${openIndex === idx ? 'bg-luminous-emerald text-midnight-navy rotate-180 shadow-2xl' : 'bg-midnight-navy/5 text-midnight-navy/20 group-hover:bg-midnight-navy/10'}`}>
                  <ChevronDown size={22} strokeWidth={3} />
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
                    <div className="px-8 md:px-10 pb-10">
                      <div className="h-px w-full bg-gradient-to-r from-luminous-emerald/20 via-transparent to-transparent mb-8" />
                      <p className="text-soft-slate text-lg leading-relaxed font-body opacity-80">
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

