'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react'

/* ─── Types ─── */
export interface ProductFeature {
  icon: ReactNode
  title: string
  desc: string
}

export interface ProductStat {
  num: string
  label: string
}

export interface ProductStep {
  num: string
  title: string
  desc: string
}

export interface ProductPageProps {
  badge: string
  headline: string
  headlineAccent: string
  subhead: string
  stats: ProductStat[]
  featuresTitle: string
  features: ProductFeature[]
  steps: ProductStep[]
  ctaTitle: string
  ctaDesc: string
  gradientFrom: string
  gradientTo: string
  accentColor: string
}

/* ─── Shared section fade-in ─── */
function FadeIn({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function ProductPageTemplate({
  badge, headline, headlineAccent, subhead,
  stats, featuresTitle, features, steps,
  ctaTitle, ctaDesc, gradientFrom, gradientTo, accentColor,
}: ProductPageProps) {
  return (
    <main className="min-h-screen" style={{ background: '#06111E' }}>
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden pt-36 pb-24">
        {/* BG glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full blur-[160px]"
            style={{ background: `radial-gradient(ellipse, ${gradientFrom}22 0%, transparent 70%)` }} />
        </div>
        {/* Grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }} />

        <div className="relative z-10 max-w-[1320px] mx-auto px-8 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Badge */}
            <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.26em] px-4 py-1.5 rounded-full mb-8"
              style={{ background: `${accentColor}14`, border: `1px solid ${accentColor}30`, color: accentColor }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse inline-block" style={{ background: accentColor }} />
              {badge}
            </span>

            {/* Headline */}
            <h1 className="font-bold text-white mb-6 leading-none"
              style={{ fontSize: 'clamp(44px, 7vw, 88px)', letterSpacing: '-0.038em', lineHeight: 0.93 }}>
              {headline}{' '}
              <span style={{
                background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>{headlineAccent}</span>
            </h1>

            <p className="text-white/45 text-[16px] leading-relaxed max-w-2xl mb-12">{subhead}</p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link href="/get-started"
                className="inline-flex items-center gap-2 font-bold text-[12px] tracking-[0.12em] uppercase px-8 py-4 rounded-xl transition-all hover:opacity-90 active:scale-95"
                style={{ background: accentColor, color: '#06111E' }}>
                Get Started Free <ArrowRight size={15} />
              </Link>
              <Link href="/contact-sales"
                className="inline-flex items-center font-medium text-sm text-white/55 hover:text-white/85 px-8 py-4 rounded-xl border border-white/12 hover:bg-white/[0.05] transition-all">
                Talk to Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="border-y" style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}>
        <div className="max-w-[1320px] mx-auto px-8 md:px-16 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <p className="font-bold text-white mb-1" style={{ fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.025em' }}>{s.num}</p>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em]" style={{ color: 'rgba(255,255,255,0.32)' }}>{s.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1320px] mx-auto px-8 md:px-16">
          <FadeIn>
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] mb-4"
              style={{ color: accentColor }}>Core Capabilities</span>
            <h2 className="font-bold text-white mb-16" style={{ fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.028em' }}>
              {featuresTitle}
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="group p-8 rounded-2xl h-full transition-all duration-300 hover:scale-[1.01]"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${accentColor}15`, border: `1px solid ${accentColor}25` }}>
                    <span style={{ color: accentColor }}>{f.icon}</span>
                  </div>
                  <h3 className="font-bold text-white mb-3 text-[17px]">{f.title}</h3>
                  <p className="text-[14px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.48)' }}>{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-20 md:py-28" style={{ background: 'rgba(255,255,255,0.018)' }}>
        <div className="max-w-[1320px] mx-auto px-8 md:px-16">
          <FadeIn>
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] mb-4"
              style={{ color: accentColor }}>How It Works</span>
            <h2 className="font-bold text-white mb-16" style={{ fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.028em' }}>
              Three steps to clarity
            </h2>
          </FadeIn>

          <div className="space-y-px">
            {steps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="flex items-start gap-8 py-10 border-b"
                  style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span className="text-[11px] font-mono font-bold shrink-0 mt-1" style={{ color: accentColor }}>{step.num}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-[20px] mb-3" style={{ letterSpacing: '-0.015em' }}>{step.title}</h3>
                    <p className="text-[14px] leading-relaxed max-w-2xl" style={{ color: 'rgba(255,255,255,0.48)' }}>{step.desc}</p>
                  </div>
                  <ChevronRight size={18} style={{ color: 'rgba(255,255,255,0.15)' }} className="shrink-0 mt-1.5" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1320px] mx-auto px-8 md:px-16">
          <FadeIn>
            <div className="rounded-2xl p-12 md:p-16 overflow-hidden relative"
              style={{ background: 'linear-gradient(140deg, #0C1828 0%, #081420 100%)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
                style={{ background: `${accentColor}18` }} />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                <div>
                  <h2 className="font-bold text-white mb-4" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
                    {ctaTitle}
                  </h2>
                  <p className="text-white/42 text-[15px] leading-relaxed max-w-lg">{ctaDesc}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <Link href="/get-started"
                    className="inline-flex items-center gap-2 font-bold text-[12px] tracking-[0.12em] uppercase px-8 py-4 rounded-xl transition-all hover:opacity-90"
                    style={{ background: accentColor, color: '#06111E' }}>
                    Start Free Trial
                  </Link>
                  <Link href="/contact-sales"
                    className="inline-flex items-center font-medium text-sm text-white/55 hover:text-white px-8 py-4 rounded-xl border border-white/12 hover:bg-white/[0.05] transition-all">
                    Book a Demo
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
