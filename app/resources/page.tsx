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
  ArrowRight, 
  Search,
  Cpu,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react'

const resourceCategories = [
  {
    category: "Developer Core",
    items: [
      {
        title: 'Documentation',
        description: 'Deep dives into our edge logic, signal processing, and behavioral classification engines.',
        href: '/resources/docs',
        icon: BookOpen,
        color: '#7B6CD9',
        tag: 'Essential'
      },
      {
        title: 'API Reference',
        description: 'Complete endpoint details for real-time behavioral synchronization and reporting.',
        href: '/resources/api',
        icon: Code2,
        color: '#10B981',
        tag: 'v2.4 Ready'
      },
      {
        title: 'Integrations',
        description: 'One-click pipelines for Segment, Kafka, BigQuery, and modern growth stacks.',
        href: '/resources/integrations',
        icon: Layers,
        color: '#F59E0B',
        tag: 'New'
      }
    ]
  },
  {
    category: "Knowledge & Growth",
    items: [
      {
        title: 'Solution Guides',
        description: 'Industry-specific implementation patterns for Fintech, Edtech, and E-commerce.',
        href: '/solutions',
        icon: Cpu,
        color: '#06B6D4',
        tag: 'Strategic'
      },
      {
        title: "What's New",
        description: 'Follow our release cycles for new predictive nodes and UI enhancements.',
        href: '/resources/whats-new',
        icon: Sparkles,
        color: '#F472B6',
        tag: 'Updates'
      },
      {
        title: 'Privacy Framework',
        description: 'Whitepapers on Zero-PII compliance and DPDP Act 2023 engineering.',
        href: '/platform/privacy',
        icon: ShieldCheck,
        color: '#6366F1',
        tag: 'Certified'
      }
    ]
  }
]

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#010D26] text-white overflow-hidden selection:bg-indigo-500/30">
      <Navbar dark={true} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent opacity-60" />
          <div className="absolute top-1/4 -right-40 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse-glow" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-emerald-500/5 blur-[100px] rounded-full" />
          <div className="absolute inset-0 dark-grid opacity-10" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl"
            >
              <Zap size={14} className="text-warm-gold fill-warm-gold/20" />
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-white/50">Knowledge Infrastructure</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-display font-black tracking-tight leading-[0.9] mb-12"
            >
              Master the <br />
              <span className="text-gradient-brand">Behavioral Edge.</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl font-body font-medium leading-relaxed text-white/40 mb-12 max-w-2xl"
            >
              Everything you need to integrate, scale, and optimize your intelligence layer. From raw API specs to privacy framework deep-dives.
            </motion.p>

            {/* Futuristic Search */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative max-w-xl group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-emerald-500/20 rounded-[2rem] blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
              <div className="relative flex items-center bg-[#070418]/80 backdrop-blur-xl border border-white/10 p-2 rounded-[1.8rem] shadow-3xl">
                <div className="flex-1 flex items-center px-6 gap-4">
                  <Search size={20} className="text-indigo-400" />
                  <input 
                    type="text" 
                    placeholder="Search docs, endpoints, guides..." 
                    className="w-full bg-transparent border-none text-white placeholder:text-white/20 font-body text-base outline-none focus:ring-0"
                  />
                </div>
                <button className="px-8 py-4 rounded-2xl bg-indigo-600 text-white font-display font-black text-xs uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-xl">
                  Quick Search
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto space-y-32">
          {resourceCategories.map((group, idx) => (
            <div key={idx} className="space-y-12">
              <div className="flex items-center gap-6">
                <h3 className="text-sm font-mono font-black uppercase tracking-[0.4em] text-white/20 whitespace-nowrap">
                  {group.category}
                </h3>
                <div className="h-px w-full bg-white/5" />
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {group.items.map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -8 }}
                    className="group relative"
                  >
                    <Link href={item.href} className="block h-full">
                      <div className="relative h-full bg-[#070418]/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-10 overflow-hidden hover:border-white/20 transition-all duration-500 shadow-2xl">
                        {/* Hover Gradient Effect */}
                        <div 
                          className="absolute inset-x-0 bottom-0 h-1 transition-all duration-500 opacity-0 group-hover:opacity-100"
                          style={{ backgroundColor: item.color, boxShadow: `0 0 40px 10px ${item.color}20` }}
                        />
                        
                        <div className="relative z-10 flex flex-col h-full">
                          <div className="flex justify-between items-start mb-8">
                            <div 
                              className="w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500"
                              style={{ backgroundColor: `${item.color}15`, border: `1px solid ${item.color}30` }}
                            >
                              <item.icon size={28} style={{ color: item.color }} strokeWidth={1.5} />
                            </div>
                            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-mono font-black text-white/40 uppercase tracking-widest">
                              {item.tag}
                            </span>
                          </div>
                          
                          <h4 className="text-2xl font-display font-black text-white mb-4 tracking-tight group-hover:text-white transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-sm font-body text-white/40 leading-relaxed mb-10 flex-grow">
                            {item.description}
                          </p>
                          
                          <div className="flex items-center gap-2 text-[10px] font-mono font-black uppercase tracking-widest text-white/20 group-hover:text-white transition-colors duration-500">
                            Explore Now
                            <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
                          </div>
                        </div>
                        
                        {/* Decorative Background Icon */}
                        <item.icon 
                          size={120} 
                          className="absolute -bottom-10 -right-10 text-white/[0.02] group-hover:text-white/[0.05] transition-colors duration-700" 
                          strokeWidth={1}
                        />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

          {/* Support Bar */}
          <div className="p-1 px-1 rounded-[3.5rem] bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-2xl">
            <div className="bg-[#070418]/90 p-12 rounded-[3.4rem] flex flex-col lg:flex-row items-center justify-between gap-12 border border-white/5">
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                  <Headphones size={32} />
                </div>
                <div>
                  <h5 className="text-3xl font-display font-black text-white mb-2">Technical Support Hub</h5>
                  <p className="text-white/40 font-body text-base max-w-sm leading-relaxed">
                    Can&apos;t find what you&apos;re looking for? Our security and integration engineers are online.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-6">
                <Link href="/resources/support" className="px-12 py-6 rounded-2xl bg-white text-midnight-navy font-display font-black text-xs uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-2xl">
                  Contact Support
                </Link>
                <div className="flex items-center gap-4 px-8 py-5 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
                   <div className="flex -space-x-3">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-[#070418] bg-slate-800" />
                      ))}
                   </div>
                   <span className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest">Global Support Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer dark={true} />
    </main>
  )
}
