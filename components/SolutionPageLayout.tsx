'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CheckCircle2, ArrowRight, ShieldCheck, Zap, ChevronLeft } from 'lucide-react'

interface SolutionPageProps {
  badge: string
  title: string
  titleAccent: string
  subtitle: string
  challenge: string
  useCases: { title: string; desc: string }[]
  outcomes: { metric: string; label: string; color: string }[]
  howItWorks: { step: string; title: string; desc: string }[]
  bullets: string[]
  accent: string
}

export default function SolutionPageLayout({
  badge,
  title,
  titleAccent,
  subtitle,
  challenge,
  useCases,
  outcomes,
  howItWorks,
  bullets,
  accent,
}: SolutionPageProps) {
  return (
    <main className="min-h-screen" style={{ background: '#06111E' }}>
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[700px] h-[500px] blur-[160px] opacity-40"
            style={{ background: `radial-gradient(ellipse, ${accent}22 0%, transparent 70%)` }} />
          <div className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }} />
          {/* Ascending trend line */}
          <svg className="absolute bottom-0 left-0 w-full h-48 opacity-[0.08]" viewBox="0 0 1440 200" preserveAspectRatio="none" fill="none">
            <polyline
              points="0,180 200,140 400,100 600,72 800,50 1000,32 1200,18 1440,8"
              stroke="#10B981" strokeWidth="2" strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto px-8 md:px-16">
          {/* Back link */}
          <Link href="/solutions" className="inline-flex items-center gap-1.5 text-[12px] font-mono mb-10 transition-opacity hover:opacity-70"
            style={{ color: 'rgba(255,255,255,0.35)' }}>
            <ChevronLeft size={13} /> All Solutions
          </Link>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full mb-7"
              style={{ background: `${accent}15`, border: `1px solid ${accent}35`, color: accent }}>
              {badge}
            </span>

            <h1 className="font-bold text-white leading-none mb-6"
              style={{ fontSize: 'clamp(38px, 6vw, 78px)', letterSpacing: '-0.035em', lineHeight: 1.0 }}>
              {title}{' '}
              <span style={{
                background: `linear-gradient(135deg, #10B981 0%, #AAFF00 100%)`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                {titleAccent}
              </span>
            </h1>

            <p className="text-white/45 text-[16px] leading-relaxed max-w-2xl mb-10">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link href="/get-started"
                className="inline-flex items-center justify-center gap-2 font-bold text-[12px] tracking-[0.14em] uppercase px-7 py-4 sm:py-3.5 rounded-xl transition-all hover:opacity-90 text-center"
                style={{ background: '#AAFF00', color: '#06111E' }}>
                Start Free Trial <ArrowRight size={14} />
              </Link>
              <Link href="/contact-sales"
                className="inline-flex items-center justify-center gap-2 font-medium text-sm px-7 py-4 sm:py-3.5 rounded-xl border border-white/10 text-white/50 hover:text-white/80 hover:bg-white/5 transition-all text-center">
                Talk to Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── OUTCOMES ─── */}
      <section className="py-20 px-8 md:px-16" style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-[1320px] mx-auto">
          <p className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] mb-10 text-center md:text-left" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Proven outcomes
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {outcomes.map((o, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-7 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <p className="font-bold mb-2 leading-none"
                  style={{
                    fontSize: 'clamp(32px, 4vw, 52px)',
                    background: `linear-gradient(135deg, #10B981, #AAFF00)`,
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    letterSpacing: '-0.03em',
                  }}>
                  {o.metric}
                </p>
                <p className="text-[13px] font-mono" style={{ color: 'rgba(255,255,255,0.4)' }}>{o.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── THE CHALLENGE ─── */}
      <section className="py-20 px-8 md:px-16">
        <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="inline-flex text-[10px] font-mono font-bold uppercase tracking-[0.22em] mb-4 px-4 py-1.5 rounded-full"
              style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: 'rgba(239,68,68,0.9)' }}>
              The Challenge
            </span>
            <h2 className="font-bold text-white mb-5 leading-tight"
              style={{ fontSize: 'clamp(24px, 3vw, 40px)', letterSpacing: '-0.025em' }}>
              What does standard analytics miss?
            </h2>
            <p className="text-white/45 text-[15px] leading-relaxed">{challenge}</p>
          </motion.div>
          <div className="space-y-4">
            {bullets.map((b, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-3 p-4 rounded-xl"
                style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.12)' }}>
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#10B981]" />
                <span className="text-white/65 text-[14px] leading-relaxed">{b}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── USE CASES ─── */}
      <section className="py-20 px-8 md:px-16" style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-[1320px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <span className="inline-flex text-[10px] font-mono font-bold uppercase tracking-[0.22em] mb-5 px-4 py-1.5 rounded-full"
              style={{ background: `${accent}12`, border: `1px solid ${accent}30`, color: accent }}>
              Use Cases
            </span>
            <h2 className="font-bold text-white"
              style={{ fontSize: 'clamp(24px, 3.5vw, 44px)', letterSpacing: '-0.028em' }}>
              Specific answers for your team
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((uc, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-7 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <h3 className="text-white font-bold text-[16px] mb-3" style={{ letterSpacing: '-0.015em' }}>
                  {uc.title}
                </h3>
                <p className="text-white/45 text-[14px] leading-relaxed">{uc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-20 px-8 md:px-16">
        <div className="max-w-[1320px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <span className="inline-flex text-[10px] font-mono font-bold uppercase tracking-[0.22em] mb-5 px-4 py-1.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}>
              How it Works
            </span>
            <h2 className="font-bold text-white"
              style={{ fontSize: 'clamp(24px, 3.5vw, 44px)', letterSpacing: '-0.028em' }}>
              Three steps to behavioral clarity
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((step, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}>
                <div className="text-[42px] font-bold mb-5 leading-none"
                  style={{
                    background: 'linear-gradient(135deg, #10B981, #AAFF00)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    letterSpacing: '-0.04em',
                  }}>
                  {step.step}
                </div>
                <h3 className="text-white font-bold text-[17px] mb-3" style={{ letterSpacing: '-0.015em' }}>
                  {step.title}
                </h3>
                <p className="text-white/45 text-[14px] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOTTOM CTA ─── */}
      <section className="py-20 px-8 md:px-16 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #06111E 0%, #041220 100%)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="flex justify-center mb-6">
            <ShieldCheck size={32} className="text-[#10B981]/60" strokeWidth={1.5} />
          </div>
          <h2 className="font-bold text-white mb-4" style={{ fontSize: 'clamp(28px, 4vw, 50px)', letterSpacing: '-0.03em' }}>
            Ready to see this in action?
          </h2>
          <p className="text-white/40 text-[15px] leading-relaxed mb-10 max-w-xl mx-auto">
            Start your free trial or schedule a demo with our team. Zero credit card. Zero PII. Live in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/get-started"
              className="inline-flex items-center gap-2 font-bold text-[12px] tracking-[0.12em] uppercase px-8 py-4 rounded-xl transition-all hover:opacity-90"
              style={{ background: '#AAFF00', color: '#06111E' }}>
              Start Free Trial <ArrowRight size={14} />
            </Link>
            <Link href="/contact-sales"
              className="inline-flex items-center gap-2 font-medium text-sm px-8 py-4 rounded-xl border border-white/10 text-white/50 hover:text-white/80 hover:bg-white/5 transition-all">
              Schedule a Demo
            </Link>
          </div>
          <div className="flex justify-center items-center gap-6 mt-8">
            {['DPDP Validated', 'Zero PII', '<2ms Latency'].map((t, i) => (
              <span key={i} className="text-[10px] font-mono text-white/25 uppercase tracking-[0.18em]">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
