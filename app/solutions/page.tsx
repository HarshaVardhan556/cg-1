'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  TrendingUp,
  Building2,
  Gamepad2,
  BarChart2,
  Clock,
  Target,
  Users,
  Zap,
  Shield,
  ChevronRight,
} from 'lucide-react'
import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

const solutions = [
  {
    title: 'E-Commerce',
    tagline: 'Understand every step of the shopping journey',
    description:
      'Cognera classifies buyer sessions into browsing, consideration, and high-intent deep dives automatically. Daily rhythm heatmaps reveal peak commercial hours — morning, afternoon, evening, and overnight — so you know exactly when to send promotions. Micro-abandonment detection flags the precise moment a user leaves mid-session.',
    highlights: [
      'Buyer intent classification: casual → consideration → ready to buy',
      'Daily heatmaps for peak promotion timing',
      'Cross-app trigger: what users do before they purchase',
      'Shopper segmentation by daily time spent',
    ],
    stat: '40% reduction in cart abandonment',
    href: '/solutions/ecommerce',
    icon: ShoppingCart,
    accent: '#FFEAA7',
  },
  {
    title: 'EdTech',
    tagline: 'Keep learners engaged from first lesson to graduation',
    description:
      'See exactly where students lose focus — which lesson types hold attention, when cognitive fatigue sets in, and why learners drop out at specific milestones. Cognera's screen time intelligence and session depth analysis helps you redesign content pathways for measurably better completion rates.',
    highlights: [
      'Screen time tracking per lesson and content type',
      'Cognitive load index during study sessions',
      'Drop-off detection at friction points in the journey',
      'Flow state identification for high-engagement replication',
    ],
    stat: '2.8x course completion improvement',
    href: '/solutions/edtech',
    icon: GraduationCap,
    accent: '#55EFC4',
  },
  {
    title: 'FinTech',
    tagline: 'See where users hesitate — before they leave for good',
    description:
      'Financial decisions are high-stakes. Cognera surfaces hesitation patterns and drop-off signals in KYC flows, loan applications, and payment screens — without capturing any financial or personal data. Detect the exact friction point before users switch to a competitor, and act within the critical recovery window.',
    highlights: [
      'Hesitation & drop-off mapping in onboarding flows',
      'Cross-app triggers: what financial apps users check before acting',
      'Micro-abandonment with recovery timing recommendations',
      'KPI benchmarking against your retention targets',
    ],
    stat: '50% churn reduction',
    href: '/solutions/fintech',
    icon: TrendingUp,
    accent: '#7B6CD9',
  },
  {
    title: 'Enterprise',
    tagline: 'Give leadership a live view of digital tool adoption',
    description:
      'Empower large organizations with behavioral governance at scale. Engagement scorecards, stickiness ratios, and KPI benchmarking give leadership clear pass/fail status on every metric. Behavioral profiling identifies power users, passive browsers, and churn risks — across the entire workforce or customer base.',
    highlights: [
      'Engagement scorecards aligned to organizational KPIs',
      'Daily Active vs. Weekly vs. Monthly stickiness ratios',
      'Per-user behavioral profiling for account management',
      'ISO 27001 · SOC2 Type II · DPDP compliant by default',
    ],
    stat: '4x clarity on platform adoption',
    href: '/solutions/enterprise',
    icon: Building2,
    accent: '#74B9FF',
  },
  {
    title: 'Gaming',
    tagline: 'Find the exact levels that make players stay or quit',
    description:
      'Per-level screen time and session depth reveal where players drop out and which moments trigger re-engagement. Cognera identifies flow state sessions — the moments of peak focus and fun — so you can engineer more of them. Distraction mapping shows when players are pulled away and whether they return.',
    highlights: [
      'Per-level screen time and session flow analysis',
      'Flow state detection for peak engagement identification',
      'Distraction mapping: when players leave and recovery rate',
      'Behavioral segmentation: casual, power, and at-risk players',
    ],
    stat: '3x session length improvement',
    href: '/solutions/gaming',
    icon: Gamepad2,
    accent: '#FF6B6B',
  },
  {
    title: 'Healthcare',
    tagline: 'Improve patient engagement without touching personal data',
    description:
      'Understand how patients engage with health apps — track adherence patterns, identify drop-off points in care journeys, and measure the effectiveness of wellness content — all with absolute privacy. Zero PHI ever leaves the device. Cognera helps healthcare providers build more adherent digital experiences.',
    highlights: [
      'Patient journey mapping with zero PHI exposure',
      'Adherence pattern detection across care touchpoints',
      'Cognitive load measurement during complex health flows',
      'HIPAA-aligned, DPDP validated, GDPR ready',
    ],
    stat: '60% improvement in app adherence',
    href: '/solutions/healthcare',
    icon: HeartPulse,
    accent: '#96CEB4',
  },
]

// Four key platform capabilities shown as a grid
const platformHighlights = [
  {
    icon: BarChart2,
    title: 'Real-Time Reports',
    desc: 'Live view of active users and which pages they are on right now — updated every few seconds.',
  },
  {
    icon: Clock,
    title: 'Temporal Patterns',
    desc: 'Identify peak usage hours and the best days to push campaigns, releases, or notifications.',
  },
  {
    icon: Target,
    title: 'Behavioral Profiling',
    desc: 'Automatically classify users as goal-oriented, passive, distracted, or power users.',
  },
  {
    icon: Shield,
    title: 'Zero PII. Always.',
    desc: 'DPDP, GDPR, and HIPAA aligned. Rich intelligence without collecting a single personal identifier.',
  },
]

export default function SolutionsPage() {
  return (
    <main className="min-h-screen" style={{ background: '#F4F7FF', color: '#0F172A' }}>
      <PageHero
        tag="SOLUTIONS"
        title="Intelligence built for"
        titleGradient="every digital product"
        subtitle="Cognera adapts to your industry — delivering behavioral insights that answer the business questions that matter most to your team."
      />

      {/* Platform highlights strip */}
      <section className="py-14 px-6" style={{ background: '#0A0F1E' }}>
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {platformHighlights.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-5 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'rgba(170,255,0,0.1)', border: '1px solid rgba(170,255,0,0.2)' }}
                >
                  <Icon size={18} strokeWidth={1.5} style={{ color: '#AAFF00' }} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-1">{item.title}</p>
                  <p className="text-white/40 text-[13px] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Solutions grid */}
      <section className="py-20 md:py-24 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        {/* Subtle graph background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none">
            {Array.from({ length: 20 }).map((_, i) => (
              <line key={i} x1={i * 76} y1="0" x2={i * 76} y2="800" stroke="#0A0F1E" strokeWidth="0.5" />
            ))}
            <polyline
              points="0,750 160,620 320,500 480,390 640,295 800,215 960,148 1120,96 1280,55 1440,25"
              stroke="#10B981" strokeWidth="2" fill="none" strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span
              className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.22em] px-4 py-2 rounded-full border mb-5"
              style={{ background: 'rgba(16,185,129,0.08)', borderColor: 'rgba(16,185,129,0.2)', color: '#10B981' }}
            >
              All Solutions
            </span>
            <h2 className="font-bold mb-3" style={{ fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.03em', color: '#0A0F1E' }}>
              Choose your vertical.{' '}
              <span style={{ background: 'linear-gradient(135deg, #10B981, #00D97E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                We'll handle the intelligence.
              </span>
            </h2>
            <p className="text-[#0A0F1E]/50 text-sm max-w-xl">
              Every solution is pre-configured with behavioral frameworks that match your vertical's unique engagement patterns and compliance requirements.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="rounded-2xl p-7 border flex flex-col hover:-translate-y-1 transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(10,15,30,0.1)' }}
                >
                  <div
                    className="w-11 h-11 rounded-xl mb-5 flex items-center justify-center"
                    style={{ background: `${card.accent}22`, border: `1px solid ${card.accent}44` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: card.accent }} />
                  </div>
                  <h2 className="text-lg font-bold mb-1" style={{ color: '#0A0F1E' }}>{card.title}</h2>
                  <p className="text-sm font-semibold mb-3" style={{ color: card.accent }}>{card.tagline}</p>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1">{card.description}</p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-5">
                    {card.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
                        <ChevronRight size={12} className="mt-0.5 flex-shrink-0 text-[#10B981]" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Stat */}
                  <div className="mb-5 px-3 py-2 rounded-xl text-xs font-mono font-bold" style={{ background: `${card.accent}15`, color: card.accent }}>
                    ↑ {card.stat}
                  </div>

                  <Link
                    href="/contact-sales"
                    className="inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all"
                    style={{ color: '#10B981' }}
                  >
                    Talk to us about {card.title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}
