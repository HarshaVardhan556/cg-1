'use client'

import { motion } from 'framer-motion'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

type DetailPageTemplateProps = {
  tag: string
  title: string
  titleGradient: string
  subtitle: string
  featureTitle: string
  features: string[]
  stepsTitle: string
  steps: string[]
}

export default function DetailPageTemplate({
  tag,
  title,
  titleGradient,
  subtitle,
  featureTitle,
  features,
  stepsTitle,
  steps,
}: DetailPageTemplateProps) {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero tag={tag} title={title} titleGradient={titleGradient} subtitle={subtitle} />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl p-6 md:p-7 border"
            style={{ borderColor: 'rgba(123,108,217,0.25)', background: 'rgba(255,255,255,0.92)' }}
          >
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-5">{featureTitle}</h2>
            <ul className="space-y-3">
              {features.map((item) => (
                <li key={item} className="text-base text-slate-600 leading-relaxed">• {item}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-2xl p-6 md:p-7 border"
            style={{ borderColor: 'rgba(123,108,217,0.25)', background: 'rgba(255,255,255,0.92)' }}
          >
            <h2 className="font-display font-bold text-2xl md:text-3xl mb-5">{stepsTitle}</h2>
            <ol className="space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-base text-slate-600">
                  <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono text-white mt-0.5" style={{ background: 'linear-gradient(135deg, #270F59, #7B6CD9)' }}>
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-7 pt-6 border-t border-slate-200">
              <a
                href="/get-started"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7B6CD9] hover:text-[#270F59] transition-colors"
              >
                Get Started {'->'}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}
