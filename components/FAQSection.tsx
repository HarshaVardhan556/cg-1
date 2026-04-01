'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle } from 'lucide-react'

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
    <section className={`py-24 px-6 ${className}`}>
      <div className="max-w-[1248px] mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 bg-[#4F6EF7]/5 text-[#4F6EF7] text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border border-[#4F6EF710] mb-6">
            <HelpCircle size={12} /> Common Questions
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#0F172A] tracking-tight leading-tight">
            Behavioral Clarity <br />
            <span className="font-serif italic bg-gradient-to-r from-[#4F6EF7] to-[#06B6D4] bg-clip-text text-transparent">
              Frequently Asked
            </span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === idx 
                  ? 'bg-white border-[#4F6EF730] shadow-premium' 
                  : 'bg-white border-[#E2E8F0] hover:border-[#4F6EF720]'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`text-lg font-display font-bold transition-colors ${
                  openIndex === idx ? 'text-[#4F6EF7]' : 'text-[#0F172A]'
                }`}>
                  {faq.question}
                </span>
                <div className={`shrink-0 ml-4 p-1 rounded-full transition-all duration-500 ${
                  openIndex === idx ? 'bg-[#4F6EF7] text-white rotate-0' : 'bg-[#F1F5F9] text-[#94A3B8] rotate-90'
                }`}>
                  {openIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                </div>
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
                    <div className="p-6 pt-0 text-[#475569] font-body text-base leading-relaxed opacity-80 border-t border-[#F1F5F9] mt-0">
                      {faq.answer}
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
