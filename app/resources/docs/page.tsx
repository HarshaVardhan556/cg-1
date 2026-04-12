'use client'

import { motion } from 'framer-motion'
import { Code2, Layers, Smartphone } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const quickStarts = [
  {
    icon: Smartphone,
    title: 'Native Android',
    subtitle: 'Kotlin / Java',
    step: 'Gradle dependency (AAR)',
    time: '< 30 min',
    cta: 'View Android docs ->',
    accent: '#7B6CD9',
  },
  {
    icon: Code2,
    title: 'React Native',
    subtitle: 'JavaScript / TypeScript',
    step: 'npm install @cognera/sdk',
    time: '< 30 min',
    cta: 'View RN docs ->',
    accent: '#D288F2',
  },
  {
    icon: Layers,
    title: 'Flutter',
    subtitle: 'Dart',
    step: 'pub.dev package',
    time: '< 30 min',
    cta: 'View Flutter docs ->',
    accent: '#55EFC4',
  },
]

const sidebar = [
  { heading: 'Getting Started', items: ['Overview', 'Quick Start', 'Authentication'] },
  { heading: 'Integration Guides', items: ['Android SDK', 'React Native', 'Flutter', 'Permissions Setup'] },
  { heading: 'Core Concepts', items: ['Session Tracking', 'App Categories', 'Privacy & Anonymisation', 'Data Model'] },
  { heading: 'API Reference', items: ['REST API', 'Webhooks', 'Data Formats', 'Rate Limits'] },
  { heading: 'Dashboard', items: ['Overview', 'Category Reports', 'Exporting Data'] },
]

const needs = ['Valid API key (from Cognera onboarding)', 'Android application (native, RN, or Flutter)', 'Usage Access permission setup']

const steps = [
  'Contact Cognera to receive your API key',
  'Add SDK package to your application',
  'Configure usage access permission',
  'Initialise SDK with API key',
  'Access dashboard - data appears in first sessions',
]

export default function ResourcesDocsPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="DOCUMENTATION"
        title="Build faster with"
        titleGradient="Cognera SDK"
        subtitle="Everything you need to integrate Cognera into your Android, React Native, or Flutter application."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickStarts.map((card, idx) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl p-6 md:p-7 border"
                  style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}
                >
                  <div className="w-11 h-11 rounded-xl mb-4 flex items-center justify-center" style={{ background: `${card.accent}26` }}>
                    <Icon className="w-5 h-5" style={{ color: card.accent }} />
                  </div>
                  <h2 className="text-lg font-semibold mb-1">{card.title}</h2>
                  <p className="text-xs text-slate-500 mb-3">{card.subtitle}</p>
                  <p className="text-sm text-slate-700 mb-2">{card.step}</p>
                  <span className="inline-block text-xs font-mono px-2 py-1 rounded-full bg-[#EEF2FF] text-[#270F59] mb-4">{card.time}</span>
                  <p className="text-sm" style={{ color: card.accent }}>{card.cta}</p>
                </motion.div>
              )
            })}
          </div>

          <div className="grid lg:grid-cols-[300px_1fr] gap-6">
            <aside className="rounded-2xl p-6 border h-fit lg:sticky lg:top-24" style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}>
              {sidebar.map((group) => (
                <div key={group.heading} className="mb-6 last:mb-0">
                  <p className="font-mono text-xs text-[#7B6CD9] uppercase tracking-widest mb-3">{group.heading}</p>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-slate-600">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </aside>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl p-6 md:p-7 border"
              style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}
            >
              <h2 className="font-display font-bold text-3xl mb-4">Getting Started with Cognera SDK</h2>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                Cognera SDK is a lightweight Android analytics integration that measures application screentime at the session level.
                Every period of active engagement with an application is recorded as a session, enriched with a category identifier,
                and delivered to your analytics dashboard.
              </p>

              <h3 className="font-display text-xl font-semibold mb-4">What You'll Need</h3>
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {needs.map((item) => (
                  <div key={item} className="rounded-xl border p-4 text-sm text-slate-700" style={{ borderColor: 'rgba(123,108,217,0.2)', background: 'rgba(255,255,255,0.92)' }}>
                    {item}
                  </div>
                ))}
              </div>

              <h3 className="font-display text-xl font-semibold mb-4">Integration Steps</h3>
              <ol className="space-y-3 mb-8">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-base text-slate-700">
                    <span className="w-6 h-6 rounded-full bg-[#7B6CD9] text-white text-xs font-mono flex items-center justify-center mt-0.5">{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="rounded-xl p-6 border font-mono text-sm text-[#55EFC4]" style={{ background: '#0D0628', borderColor: 'rgba(123,108,217,0.2)' }}>
                CogneraSDK.initialize(apiKey: "YOUR_API_KEY")
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}

