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

export default function FAQSection({ className }: { className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className={`py-14 md:py-20 px-6 bg-brand-creme ${className}`}>
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-widest px-4 py-2 rounded-full border mb-6"
            style={{
              background:   'rgba(123,108,217,0.07)',
              borderColor:  'rgba(123,108,217,0.2)',
              color:        '#7B6CD9',
            }}
          >
            <HelpCircle size={12} /> Common Questions
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-brand-slate tracking-tight leading-tight">
            Behavioral Clarity{' '}
            <span className="text-gradient-brand">Frequently Asked</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-0">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border-b border-[#E8E8F0] last:border-b-0"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between py-6 text-left group"
              >
                <span
                  className="text-lg font-display font-semibold transition-colors duration-200 pr-8"
                  style={{ color: openIndex === idx ? '#7B6CD9' : '#344859' }}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className="flex-shrink-0 transition-all duration-300"
                  style={{
                    color:     openIndex === idx ? '#7B6CD9' : '#9CA3AF',
                    transform: openIndex === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="text-[#6B7280] text-base leading-relaxed pb-6">
                      {faq.answer}
                    </p>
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
