'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const posts = [
  {
    category: 'PRODUCT',
    title: 'How Session-Level Tracking Changes Everything for Mobile Analytics',
    excerpt: 'Traditional analytics tell you what users clicked. Cognera tells you how long they actually engaged.',
    meta: 'March 2026 - 4 min read',
  },
  {
    category: 'PRIVACY',
    title: 'Building DPDP-Compliant Analytics: Our Anonymisation Approach',
    excerpt: 'How we ensure zero PII collection while delivering category-level insights at scale.',
    meta: 'February 2026 - 6 min read',
  },
  {
    category: 'INTEGRATION',
    title: "Integrating Cognera in Under 30 Minutes: A Developer's Guide",
    excerpt: 'Step-by-step walkthrough of adding Cognera SDK to your Android, React Native, or Flutter app.',
    meta: 'February 2026 - 8 min read',
  },
  {
    category: 'ANALYTICS',
    title: 'The 15 App Categories That Define Mobile User Behaviour',
    excerpt: 'Why we chose these specific 15 categories and how they map to real digital behaviour patterns.',
    meta: 'January 2026 - 5 min read',
  },
  {
    category: 'USE CASES',
    title: 'How EdTech Apps Use Category Data to Improve Learner Retention',
    excerpt: 'Real patterns from education apps using Cognera to understand when students disengage and why.',
    meta: 'January 2026 - 7 min read',
  },
  {
    category: 'PRODUCT',
    title: 'REST API Deep Dive: Querying Behavioural Data Programmatically',
    excerpt: 'Everything you need to know about the Cognera REST API - filtering, pagination, webhooks, and exports.',
    meta: 'December 2025 - 9 min read',
  },
]

export default function ResourcesBlogPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="BLOG"
        title="Insights on"
        titleGradient="Behavioural Analytics"
        subtitle="Best practices, product updates, and thought leadership from the Cognera team."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto space-y-8">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl p-8 md:p-10 border grid lg:grid-cols-2 gap-8"
            style={{ background: 'rgba(39,15,89,0.3)', borderColor: 'rgba(123,108,217,0.3)' }}
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#7B6CD9] mb-3">Featured - SDK</p>
              <p className="text-sm text-slate-500 mb-3">March 2026</p>
              <h2 className="font-display font-bold text-3xl mb-4 leading-tight">Introducing Cognera SDK 1.0: Category-Level Behavioural Analytics for Android</h2>
              <p className="text-base text-slate-600 mb-6 leading-relaxed">
                Today we're launching Cognera SDK - a lightweight Android integration that tells you what your users do across all apps,
                classified by category, without storing a single byte of personal data.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-slate-500">5 min read</span>
                <a href="#" className="inline-flex items-center gap-2 text-[#D288F2]">Read article {'->'}</a>
              </div>
            </div>
            <div className="rounded-2xl min-h-[220px] border" style={{ borderColor: 'rgba(123,108,217,0.25)', background: 'radial-gradient(circle at 20% 20%, rgba(123,108,217,0.45), transparent 60%), radial-gradient(circle at 80% 75%, rgba(210,136,242,0.5), transparent 55%), linear-gradient(135deg, rgba(39,15,89,0.8), rgba(1,13,38,0.8))' }} />
          </motion.article>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl p-6 border hover:-translate-y-1 transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.12)' }}
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[#7B6CD9] mb-3">{post.category}</p>
                <h3 className="text-base font-semibold mb-2 leading-snug">{post.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-400">{post.meta}</p>
                  <ArrowRight className="w-4 h-4 text-[#7B6CD9]" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}

