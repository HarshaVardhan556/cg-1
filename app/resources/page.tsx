'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  BookOpen, 
  Code2, 
  Layers, 
  Sparkles, 
  Headphones, 
  Search,
  Cpu,
  ShieldCheck,
  Zap,
  ChevronRight
} from 'lucide-react'

const resourceCategories = [
  {
    category: "The Library - Saved Configurations",
    items: [
      {
        title: 'Custom Dashboard Sets',
        description: 'Pre-built report templates designed for common executive and operational use cases. Deploy them to your workspace instantly.',
        href: '/resources/dashboards',
        icon: Layers,
        color: '#10B981',
        tag: 'Templates'
      },
      {
        title: 'Data Dictionaries',
        description: 'Clear, easily understandable definitions for every behavioral metric and standard tracked within the Cognera platform.',
        href: '/resources/dictionary',
        icon: BookOpen,
        color: '#050810',
        tag: 'Reference'
      },
      {
        title: 'Pinned Views Setup',
        description: 'Learn how to configure and save complex, multi-filter report views for one-click access in your daily workflows.',
        href: '/resources/views',
        icon: Zap,
        color: '#050810',
        tag: 'Workflow'
      }
    ]
  },
  {
    category: "Knowledge Base & Security",
    items: [
      {
        title: 'Solution Implementation',
        description: 'Industry-specific setup guides mapping user behavior directly to commercial KPIs for E-Commerce, EdTech, and more.',
        href: '/solutions',
        icon: Cpu,
        color: '#050810',
        tag: 'Strategic'
      },
      {
        title: "Platform Updates",
        description: 'Follow our release cycles for new cognitive load index metrics, cross-platform triggers, and UI enhancements.',
        href: '/resources/whats-new',
        icon: Sparkles,
        color: '#10B981',
        tag: 'Updates'
      },
      {
        title: 'Privacy Framework',
        description: 'Zero-PII compliance guides out-of-the-box. Dive into our DPDP Act 2023, GDPR, and ISO 27001 architecture.',
        href: '/platform/privacy',
        icon: ShieldCheck,
        color: '#050810',
        tag: 'Certified'
      }
    ]
  }
]

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#020807] selection:bg-[#AAFF00]/30 selection:text-[#050810]">
      <Navbar />

      {/* ══════════════════════════════════════════════
          HERO — Dark with premium glow
      ══════════════════════════════════════════════ */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden bg-[#050810]">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#10B981]/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#AAFF00]/5 blur-[100px] rounded-full" />
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-[0.2]" style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }} />
        </div>

        <div className="max-w-[1360px] mx-auto relative z-10 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm"
            >
              <Zap size={14} className="text-[#AAFF00]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-white/50">
                Cognitive Infrastructure
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1] mb-8 text-white"
            >
              Master the <br />
              <span style={{
                background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Behavioral Edge.
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl font-medium leading-relaxed text-white/40 mb-12 max-w-2xl mx-auto"
            >
              Everything you need to integrate, scale, and optimize your intelligence layer. From raw API specs to privacy framework deep-dives.
            </motion.p>

            {/* Futuristic Search */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative max-w-2xl mx-auto group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-[#10B981]/20 to-[#AAFF00]/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
              <div className="relative flex items-center bg-[#080A14] border border-white/10 p-2 rounded-2xl">
                <div className="flex-1 flex items-center px-4 gap-4">
                  <Search size={20} className="text-white/40" />
                  <input 
                    type="text" 
                    placeholder="Search documentation, guides, and reporting templates..." 
                    className="w-full bg-transparent border-none text-white placeholder:text-white/30 font-medium text-sm md:text-base outline-none focus:ring-0 px-0"
                  />
                </div>
                <button className="px-6 py-4 rounded-xl bg-[#10B981] text-[#050810] font-bold text-xs uppercase tracking-widest hover:bg-[#AAFF00] transition-all">
                  Search
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom curve into dark grid section */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#020807] to-transparent z-20" />
      </section>

      {/* ══════════════════════════════════════════════
          CONTENT GRID — Dark, profound, deep
      ══════════════════════════════════════════════ */}
      <section className="py-24 px-6 relative bg-[#020807]">
        <div className="max-w-[1360px] mx-auto space-y-24 lg:px-8">
          {resourceCategories.map((group, idx) => (
            <div key={idx}>
              <div className="flex items-center gap-6 mb-12">
                <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-[#10B981] whitespace-nowrap">
                  {group.category}
                </h3>
                <div className="h-px w-full bg-white/5" />
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -6 }}
                    className="group"
                  >
                    <Link href={item.href} className="flex h-full flex-col bg-[#0A1012] border border-white/5 rounded-[2rem] p-8 md:p-10 transition-all duration-400 hover:shadow-[0_20px_60px_-15px_rgba(16,185,129,0.15)] hover:border-[#10B981]/20">
                      
                      <div className="flex justify-between items-start mb-10">
                        <div 
                          className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500 bg-[#020807] border border-white/10"
                        >
                          <item.icon size={24} style={{ color: item.color === '#050810' ? '#10B981' : item.color }} strokeWidth={2} />
                        </div>
                        <span className="px-3 py-1.5 bg-white/5 border border-white/10 text-white/50 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest">
                          {item.tag}
                        </span>
                      </div>
                      
                      <h4 className="text-xl md:text-2xl font-bold text-white mb-4 tracking-tight leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-sm font-medium text-white/50 leading-relaxed mb-auto pb-8">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center gap-2 mt-4 text-[11px] font-mono font-bold uppercase tracking-widest text-[#10B981]">
                        Explore Series
                        <ChevronRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

          {/* ══════════════════════════════════════════════
              SUPPORT BANNER — Contrast split
          ══════════════════════════════════════════════ */}
          <div className="mt-32 rounded-[2.5rem] bg-[#050810] overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#10B981]/10 to-transparent pointer-events-none" />
            
            <div className="relative p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
              <div className="flex flex-col md:flex-row items-center md:items-start lg:items-center gap-8 text-center md:text-left">
                <div className="w-20 h-20 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#10B981] shrink-0">
                  <Headphones size={32} />
                </div>
                <div>
                  <h5 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">Technical Support Hub</h5>
                  <p className="text-white/40 font-medium text-sm md:text-base max-w-md leading-relaxed">
                    Can&apos;t find what you&apos;re looking for? Our solutions architecture team is available for deep-dives into your behavioral data strategy.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link href="/resources/support" className="px-8 py-5 rounded-xl bg-[#AAFF00] text-[#050810] font-bold text-[11px] uppercase tracking-widest hover:bg-[#88cc00] transition-colors text-center w-full sm:w-auto">
                  Contact Support
                </Link>
                <Link href="/contact-sales" className="px-8 py-5 rounded-xl border border-white/10 text-white font-bold text-[11px] uppercase tracking-widest hover:bg-white/[0.05] transition-colors text-center w-full sm:w-auto">
                  Architecture Review
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
