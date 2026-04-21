'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { useRef, type ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ArrowRight, ArrowUpRight, Search, BookOpen, Layers, Zap, Sparkles } from 'lucide-react'

export interface ResourceCard {
  icon: ReactNode
  title: string
  desc: string
  href: string
  tag?: string
  isFeatured?: boolean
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
  layoutVariant?: number
}

export default function ResourcePageTemplate({
  badge, headline, headlineAccent, subhead, accentColor, gradientFrom, gradientTo,
  cards, featuredTitle, featuredDesc, featuredCta, featuredHref, children, layoutVariant = 1
}: ResourcePageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])

  const layouts: Record<number, string[]> = {
    1: ['hero', 'cards', 'extra', 'featured'],
    2: ['hero', 'extra', 'cards', 'featured'],
    3: ['hero', 'featured', 'cards', 'extra'],
    4: ['hero', 'cards', 'featured', 'extra'],
  };
  const currentLayout = layouts[layoutVariant] || layouts[1];
  const getOrder = (id: string) => currentLayout.indexOf(id) + 1;

  return (
    <main className="min-h-screen bg-[#080A12] selection:bg-[#AAFF00]/20 selection:text-[#080A12] flex flex-col" ref={containerRef}>
      <div style={{ order: 0 }}><Navbar /></div>

      {/* ─── WORLD CLASS CINEMATIC HERO ─── */}
      <section className="relative pt-44 pb-32 overflow-hidden border-b border-white/[0.03]" style={{ order: getOrder('hero') }}>
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <div className="ambient-glow top-0 left-1/2 -translate-x-1/2 bg-[#10B981]/15 blur-[160px]" />
          <div className="absolute inset-0 dark-grid opacity-[0.2]" />
          <div className="absolute inset-0 noise-overlay opacity-[0.03]" />
        </motion.div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-8 md:px-16 lg:px-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="inline-flex items-center gap-3 text-[10px] font-mono font-black uppercase tracking-[0.4em] px-6 py-2 rounded-full border border-white/10 bg-white/5 text-white/50 mb-10">
              <Sparkles size={12} className="text-[#AAFF00]" />
              {badge}
            </span>
            
            <h1 className="text-white font-bold mb-8 leading-[0.9] text-balance animate-reveal"
              style={{ fontSize: 'clamp(48px, 8vw, 96px)', letterSpacing: '-0.045em' }}>
              {headline} <br />
              <span className="text-gradient-brand italic">
                {headlineAccent}
              </span>
            </h1>
            
            <p className="text-white/40 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-medium mb-14">
              {subhead}
            </p>

            <div className="relative max-w-2xl mx-auto group">
              <div className="absolute inset-0 bg-[#AAFF00]/5 blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#AAFF00] transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search protocol index..."
                className="w-full h-18 bg-white/[0.02] border border-white/10 rounded-2xl pl-16 pr-8 text-white text-lg font-medium focus:outline-none focus:border-[#AAFF00]/40 focus:bg-white/[0.04] transition-all relative z-10"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── KNOWLEDGE GRID: ELEVATED BENTO ─── */}
      <section className="py-24 px-8 md:px-16 lg:px-20 bg-[#060810] border-b border-white/[0.03]" style={{ order: getOrder('cards') }}>
        <div className="max-w-[1360px] mx-auto">
          <div className="flex items-center justify-between mb-20">
            <div className="flex items-center gap-4 text-white/20 text-[11px] font-mono font-black uppercase tracking-[0.3em]">
              <Layers size={14} />
              System Index: {cards.length} Articles
            </div>
            <div className="flex gap-3">
              {['All', 'Guides', 'Technical', 'Strategy'].map((filter) => (
                <button key={filter} className="px-5 py-2 rounded-xl border border-white/5 bg-white/2 text-[10px] font-mono font-black text-white/30 hover:text-[#AAFF00] hover:border-[#AAFF00]/20 hover:bg-[#AAFF00]/5 transition-all uppercase tracking-[0.2em]">
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={card.href} className="group glass-card p-12 h-full flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#AAFF00]/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="flex justify-between items-start mb-12">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/30 group-hover:text-[#AAFF00] group-hover:border-[#AAFF00]/30 group-hover:bg-[#AAFF00]/10 transition-all duration-500">
                      {card.icon}
                    </div>
                    {card.tag && (
                      <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-white/20 group-hover:text-[#AAFF00]/40 transition-colors">
                        {card.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="text-white font-bold text-2xl mb-5 tracking-tight group-hover:text-white transition-colors">
                    {card.title}
                  </h3>
                  
                  <p className="text-white/35 text-[16px] leading-relaxed mb-12 flex-1 group-hover:text-white/50 transition-colors">
                    {card.desc}
                  </p>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-3 text-[11px] font-mono font-black uppercase tracking-[0.2em] text-[#AAFF00]/60 group-hover:text-[#AAFF00] transition-all">
                      Access Protocol
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                    <BookOpen size={18} className="text-white/5 group-hover:text-white/20 transition-all" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXTRA CONTENT SLOT ─── */}
      {children && (
        <section className="bg-[#080A12] py-20 relative overflow-hidden" style={{ order: getOrder('extra') }}>
          <div className="ambient-glow bottom-0 left-0 bg-[#10B981]/5" />
          <div className="relative z-10">{children}</div>
        </section>
      )}

      {/* ─── FEATURED HUB ACTION ─── */}
      {featuredTitle && (
        <section className="py-40 px-8 md:px-16 lg:px-20 relative overflow-hidden bg-[#060810] border-t border-white/[0.03]" style={{ order: getOrder('featured') }}>
          <div className="max-w-[1360px] mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="surface-elevated p-16 md:p-24 rounded-[3.5rem] relative overflow-hidden group shadow-2xl border-white/[0.04]"
            >
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#AAFF00]/5 blur-[120px] rounded-full group-hover:scale-110 transition-transform duration-1000" />
              
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-20 relative z-10">
                <div className="max-w-xl">
                  <div className="flex items-center gap-4 text-[#AAFF00] font-mono text-[11px] font-black uppercase tracking-[0.4em] mb-8">
                    <Zap size={16} /> Global Protocol Hub
                  </div>
                  <h2 className="text-white font-bold text-4xl md:text-6xl tracking-tighter mb-8 leading-[1.05]">
                    {featuredTitle}
                  </h2>
                  <p className="text-white/40 text-xl leading-relaxed mb-0 font-medium">
                    {featuredDesc}
                  </p>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link href={featuredHref || '/get-started'}
                    className="btn-terminal-green h-20 px-16 rounded-[2rem] flex items-center justify-center gap-5 text-xl shadow-[0_0_50px_rgba(170,255,0,0.25)] group"
                  >
                    {featuredCta || 'Execute Access'} 
                    <ArrowUpRight size={26} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <div style={{ order: 10 }}><Footer /></div>
    </main>
  )
}
