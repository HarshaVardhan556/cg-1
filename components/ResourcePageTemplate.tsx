'use client'

import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { useRef, type ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

export interface ResourceCard {
  icon: ReactNode
  title: string
  desc: string
  href: string
  tag?: string
}

export interface ResourcePageProps {
  badge: string
  headline: string
  headlineAccent: string
  subhead: string
  accentColor: string
  gradientFrom: string
  gradientTo: string
  cards: ResourceCard[]
  featuredTitle?: string
  featuredDesc?: string
  featuredCta?: string
  featuredHref?: string
  children?: ReactNode
}

function FadeIn({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.23, 1, 0.32, 1] }}
      className={className}>
      {children}
    </motion.div>
  )
}

export default function ResourcePageTemplate({
  badge, headline, headlineAccent, subhead, accentColor, gradientFrom, gradientTo,
  cards, featuredTitle, featuredDesc, featuredCta, featuredHref, children,
}: ResourcePageProps) {
  return (
    <main className="min-h-screen" style={{ background: '#06111E' }}>
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden pt-36 pb-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[150px]"
            style={{ background: `radial-gradient(ellipse, ${gradientFrom}1A 0%, transparent 70%)` }} />
        </div>
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.016) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.016) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }} />

        <div className="relative z-10 max-w-[1320px] mx-auto px-8 md:px-16">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.23, 1, 0.32, 1] }}>
            <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.24em] px-4 py-1.5 rounded-full mb-8"
              style={{ background: `${accentColor}14`, border: `1px solid ${accentColor}28`, color: accentColor }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse inline-block" style={{ background: accentColor }} />
              {badge}
            </span>
            <h1 className="font-bold text-white mb-5 leading-none"
              style={{ fontSize: 'clamp(40px, 6.5vw, 80px)', letterSpacing: '-0.036em', lineHeight: 0.94 }}>
              {headline}{' '}
              <span style={{ background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {headlineAccent}
              </span>
            </h1>
            <p className="text-white/42 text-[15px] leading-relaxed max-w-2xl">{subhead}</p>
          </motion.div>
        </div>
      </section>

      {/* ─── CARDS GRID ─── */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1320px] mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cards.map((card, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <Link href={card.href}
                  className="group flex flex-col p-8 rounded-2xl h-full transition-all duration-300 hover:scale-[1.02]"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  {card.tag && (
                    <span className="inline-block text-[9px] font-mono font-bold uppercase tracking-[0.2em] mb-5 px-3 py-1 rounded-full"
                      style={{ background: `${accentColor}14`, color: accentColor }}>
                      {card.tag}
                    </span>
                  )}
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${accentColor}15`, border: `1px solid ${accentColor}22` }}>
                    <span style={{ color: accentColor }}>{card.icon}</span>
                  </div>
                  <h3 className="font-bold text-white text-[17px] mb-3 group-hover:text-white/90 transition-colors">{card.title}</h3>
                  <p className="text-[13px] leading-relaxed flex-1" style={{ color: 'rgba(255,255,255,0.45)' }}>{card.desc}</p>
                  <div className="flex items-center gap-1.5 mt-6 text-[12px] font-semibold transition-colors duration-200"
                    style={{ color: accentColor }}>
                    Learn more <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXTRA CONTENT SLOT ─── */}
      {children}

      {/* ─── FEATURED CTA ─── */}
      {featuredTitle && (
        <section className="py-20 md:py-28">
          <div className="max-w-[1320px] mx-auto px-8 md:px-16">
            <FadeIn>
              <div className="rounded-2xl p-10 md:p-14 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #0C1828 0%, #081420 100%)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-[100px]"
                  style={{ background: `${accentColor}18` }} />
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                  <div>
                    <h2 className="font-bold text-white mb-3" style={{ fontSize: 'clamp(22px, 3vw, 36px)', letterSpacing: '-0.022em' }}>
                      {featuredTitle}
                    </h2>
                    <p className="text-white/42 text-[14px] leading-relaxed max-w-lg">{featuredDesc}</p>
                  </div>
                  <Link href={featuredHref || '/get-started'}
                    className="inline-flex items-center gap-2 font-bold text-[12px] tracking-[0.12em] uppercase px-8 py-4 rounded-xl transition-all hover:opacity-90 shrink-0"
                    style={{ background: accentColor, color: '#06111E' }}>
                    {featuredCta || 'Get Started'} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
