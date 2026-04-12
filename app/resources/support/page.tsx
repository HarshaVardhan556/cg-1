'use client'

import { motion } from 'framer-motion'
import { Mail, PhoneCall } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const faqs = [
  {
    q: 'How do I get my API key?',
    a: 'Contact us at contact@cogneradatalabs.com to initiate onboarding and receive your API key.',
  },
  {
    q: 'What platforms does the SDK support?',
    a: 'Native Android (Kotlin/Java), React Native, and Flutter. All with under 30-minute setup.',
  },
  {
    q: 'Where can I find integration documentation?',
    a: 'Full documentation is available at cogneradatalabs.com/resources/docs.',
  },
  {
    q: 'How quickly does data appear in the dashboard?',
    a: 'Session data appears within 15-30 minutes of the session ending.',
  },
]

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="SUPPORT"
        title="We're here"
        titleGradient="to help"
        subtitle="Contact our team for integration help, technical questions, or anything else."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl p-6 md:p-7 border"
              style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}
            >
              <Mail className="w-6 h-6 text-[#7B6CD9] mb-4" />
              <h2 className="text-xl font-semibold mb-3">Email Support</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">For technical questions, integration help, or billing inquiries.</p>
              <p className="text-sm text-[#55EFC4] mb-3">contact@cogneradatalabs.com</p>
              <p className="text-sm text-[#D288F2] mb-3">Send email {'->'}</p>
              <p className="text-xs text-slate-500">Response within 24 hours</p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="rounded-2xl p-6 md:p-7 border"
              style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}
            >
              <PhoneCall className="w-6 h-6 text-[#D288F2] mb-4" />
              <h2 className="text-xl font-semibold mb-3">Contact Sales</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Interested in Cognera for your organization? Let's talk about your requirements and pricing.
              </p>
              <p className="text-sm text-[#D288F2] mb-3">Book a call {'->'}</p>
              <p className="text-xs text-slate-500">For enterprise and startup plans</p>
            </motion.article>
          </div>

          <div className="rounded-2xl p-6 md:p-7 border" style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}>
            <h3 className="font-display font-bold text-2xl mb-5">Quick Help</h3>
            <div className="space-y-4">
              {faqs.map((item, index) => (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-xl border p-4"
                  style={{ borderColor: 'rgba(123,108,217,0.18)', background: 'rgba(255,255,255,0.01)' }}
                >
                  <p className="text-base font-semibold mb-2">{item.q}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}

