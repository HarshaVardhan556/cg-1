'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ShoppingCart,
  TrendingUp,
  BarChart2,
  Clock,
  Target,
  Users,
  Zap,
  Shield,
  ChevronRight,
  BrainCircuit,
  Grid,
  Activity
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABanner from '@/components/CTABanner'

const solutions = [
  {
    title: 'E-Commerce Intelligence',
    tagline: 'Map the complete shopping journey',
    description: 'Automatically classify buyer sessions into browsing intent tiers. Discover exactly when to send promotions with daily rhythm heatmaps and understand competitive exposure.',
    highlights: [
      'Buyer Journey Classification',
      'Shopper Segmentation',
      'Daily Rhythm Heatmaps',
      'Category Reach Analysis',
    ],
    stat: 'Convert high-intent browsers',
    href: '/solutions/ecommerce',
    icon: ShoppingCart,
    accent: '#10B981',
  },
  {
    title: 'Cross-Platform Intelligence',
    tagline: 'Reveal hidden triggers behind shopping behavior',
    description: 'Understand what users do across their entire digital day. Identify which app categories precede a purchase and detect micro-abandonments instantly.',
    highlights: [
      'Cross-App Trigger Analysis',
      'Acquisition Path Tracking',
      'Micro-Abandonment Detection',
      'Strategic Action Panel',
    ],
    stat: 'Optimize acquisition spend',
    href: '/solutions/cross-platform',
    icon: Activity,
    accent: '#AAFF00',
  },
  {
    title: 'Engagement & Scorecard',
    tagline: 'Comparative health check for leadership',
    description: 'Continuously measure current KPIs against your historical benchmarks and organizational targets, producing a clear pass/fail status for each metric.',
    highlights: [
      'User Stickiness Ratios (DAU/WAU/MAU)',
      'Performance Benchmarking',
      'Historical Target Tracking',
      'Executive Leadership Reviews',
    ],
    stat: 'Target-driven accountability',
    href: '/solutions/engagement',
    icon: TrendingUp,
    accent: '#10B981',
  },
  {
    title: 'Attention & Cognitive Load',
    tagline: 'Measure user mental fatigue and strain',
    description: 'A specialized wellness and usability report that measures whether your platform design and notification frequency is helping — or overwhelming — your users.',
    highlights: [
      'Attention Fatigue Index (AFI)',
      'Relative Load Index (RLI)',
      'Fatigue Risk Scoring',
      'UI Complexity Evaluation',
    ],
    stat: 'Optimize notification timing',
    href: '/solutions/cognitive-load',
    icon: BrainCircuit,
    accent: '#AAFF00',
  },
  {
    title: 'App & Category Analysis',
    tagline: 'Track exactly where attention is directed',
    description: 'Break down the proportion of total platform time each category receives. See whether newly introduced sections are successfully drawing attention.',
    highlights: [
      'Screen Time Share',
      'New Category Adoption Tracking',
      'Screen Time & Session Buckets',
      'Average Session Duration by Category',
    ],
    stat: 'Evaluate feature adoption',
    href: '/solutions/category-analysis',
    icon: Grid,
    accent: '#10B981',
  },
  {
    title: 'Temporal & Rhythm Patterns',
    tagline: 'Align communications with natural usage',
    description: 'Visualize when your users are most active. Reveal which days see the highest traffic to enable strategic scheduling of push notifications and campaigns.',
    highlights: [
      'Time-of-Day Analysis',
      'Day-of-Week Patterns',
      'Engagement Intensity Mapping',
      'Automated Insights & Decisions',
    ],
    stat: 'Perfect communication timing',
    href: '/solutions/temporal-patterns',
    icon: Clock,
    accent: '#AAFF00',
  },
]

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-[#030610] selection:bg-[#AAFF00]/30 selection:text-[#050810]">
      <Navbar />

      {/* ══════════════════════════════════════════════
          HERO — Dark with premium glow
      ══════════════════════════════════════════════ */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden bg-[#050810]">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#10B981]/15 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#AAFF00]/10 blur-[100px] rounded-full" />
          <div className="absolute inset-0 opacity-[0.2]" style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }} />
        </div>

        <div className="max-w-[1360px] mx-auto relative z-10 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm"
          >
            <Zap size={14} className="text-[#AAFF00]" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-white/50">
              Business Objectives Suite
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1] mb-8 text-white max-w-5xl mx-auto"
          >
            Intelligence designed for <br />
            <span style={{
              background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Decision-Makers.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl font-medium leading-relaxed text-white/40 mb-12 max-w-3xl mx-auto"
          >
            Every screen in Cognera is built around a business question. Discover deep-dive reports linking user behavior directly to commercial and engagement KPIs.
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#030610] to-transparent z-20" />
      </section>

      {/* ══════════════════════════════════════════════
          SOLUTIONS GRID — Nightshade theme
      ══════════════════════════════════════════════ */}
      <section className="py-24 px-6 relative bg-[#030610]">
        <div className="max-w-[1360px] mx-auto relative z-10 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-bold mb-6 text-3xl md:text-5xl text-white tracking-tight">
              Actionable Intelligence,<br />
              <span className="text-[#10B981]">Not Vanity Metrics.</span>
            </h2>
            <p className="text-white/50 text-base max-w-2xl mx-auto font-medium">
              Explore our core analytical suites designed to answer specific strategic questions regarding e-commerce, retention, cognitive load, and platform adoption.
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
                  className="rounded-2xl p-8 flex flex-col hover:-translate-y-1 transition-all duration-300 bg-[#080A15] border border-white/5 hover:shadow-[0_20px_60px_-15px_rgba(16,185,129,0.15)] hover:border-[#10B981]/20 group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500"
                      style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}
                    >
                      <Icon className="w-5 h-5 text-[#10B981]" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-white tracking-tight">{card.title}</h3>
                  <p className="text-[#10B981] text-xs font-bold uppercase tracking-widest mb-4">{card.tagline}</p>
                  <p className="text-white/50 text-sm leading-relaxed mb-6 flex-1 font-medium">{card.description}</p>

                  <ul className="space-y-3 mb-8">
                    {card.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-[13px] font-medium text-white/70">
                        <ChevronRight size={14} className="mt-0.5 flex-shrink-0 text-[#10B981]" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mb-6 px-4 py-2.5 rounded-xl text-[11px] font-mono font-bold uppercase tracking-widest bg-[#10B981]/10 text-[#10B981] inline-block w-fit">
                    ✦ {card.stat}
                  </div>

                  <Link
                    href="/contact-sales"
                    className="inline-flex items-center gap-2 text-sm font-bold hover:gap-3 transition-all text-white/80 group-hover:text-[#10B981]"
                  >
                    View Report Preview
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          INTELLIGENCE OVERVIEW — Dark section
      ══════════════════════════════════════════════ */}
      <section className="py-24 px-6 relative bg-[#050810] overflow-hidden">
        <div className="max-w-[1360px] mx-auto relative z-10 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
                Per-User Behaviour <br />
                <span className="text-[#10B981]">Intelligence</span>
              </h2>
              <p className="text-white/40 text-lg leading-relaxed mb-8">
                Zoom in from the macro to the individual level. Profile how different types of users behave, track their unique footprints, and identify exactly who is about to churn or convert.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-white/70">
                  <div className="w-6 h-6 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                    <Shield size={12} className="text-[#10B981]" />
                  </div>
                  <span className="font-medium">Automatic Behavioral Profiling</span>
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <div className="w-6 h-6 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                    <Zap size={12} className="text-[#10B981]" />
                  </div>
                  <span className="font-medium">Anomaly & Surge Detection</span>
                </li>
                <li className="flex items-center gap-3 text-white/70">
                  <div className="w-6 h-6 rounded-full bg-[#10B981]/20 flex items-center justify-center">
                    <Target size={12} className="text-[#10B981]" />
                  </div>
                  <span className="font-medium">Engagement Rankings</span>
                </li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
               <div className="absolute inset-0 bg-gradient-to-r from-[#10B981] to-[#AAFF00] rounded-3xl blur-[80px] opacity-20" />
               <div className="relative bg-[#080A14] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
                 <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-3">
                     <Users className="text-[#AAFF00]" size={24} />
                     <span className="text-white font-bold text-lg">Goal-Oriented User</span>
                   </div>
                   <span className="px-3 py-1 bg-[#10B981]/20 text-[#10B981] text-[10px] font-mono font-bold uppercase tracking-widest rounded-full">Surging</span>
                 </div>
                 <div className="space-y-6">
                   <div>
                     <div className="flex justify-between text-xs font-medium text-white/50 mb-2">
                       <span>Conversion Intent</span>
                       <span className="text-white/90">94%</span>
                     </div>
                     <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-gradient-to-r from-[#10B981] to-[#AAFF00] w-[94%]" />
                     </div>
                   </div>
                   <div>
                     <div className="flex justify-between text-xs font-medium text-white/50 mb-2">
                       <span>Attention Fatigue</span>
                       <span className="text-[#10B981]">Low</span>
                     </div>
                     <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-[#10B981] w-[20%]" />
                     </div>
                   </div>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
