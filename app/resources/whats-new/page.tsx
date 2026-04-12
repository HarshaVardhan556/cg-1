'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Cpu, 
  ShieldCheck, 
  Signal, 
  Code2, 
  Clock,
  Layers,
  Search,
  CheckCircle2,
  Calendar
} from 'lucide-react'
import Link from 'next/link'

const updates = [
  {
    version: 'v2.4.0',
    date: 'March 10, 2026',
    title: 'Flow State Detection Engine',
    desc: 'Introducing advanced focus-cycle detection for gaming and education apps. Distinguish between passive viewing and cognitive engagement automatically.',
    tags: ['Core', 'Behavioral'],
    icon: Signal,
    color: '#7B6CD9'
  },
  {
    version: 'v2.3.8',
    date: 'February 22, 2026',
    title: 'Enterprise Edge Syncing',
    desc: 'New background synchronization protocols that reduce battery impact by 40% while maintaining real-time signal integrity.',
    tags: ['SDK', 'Performance'],
    icon: Cpu,
    color: '#10B981'
  },
  {
    version: 'v2.3.5',
    date: 'February 05, 2026',
    title: 'DPDP Act 2023 Validator',
    desc: 'Local hashing updates to align with the latest Digital Personal Data Protection Act requirements for Indian regions.',
    tags: ['Compliance', 'Security'],
    icon: ShieldCheck,
    color: '#F59E0B'
  },
  {
    version: 'v2.3.0',
    date: 'January 15, 2026',
    title: 'Cross-Node Behavioral Mapping',
    desc: 'Map behavioral patterns across multiple device nodes without collecting invasive identifiers.',
    tags: ['Architecture', 'Identity'],
    icon: Layers,
    color: '#06B6D4'
  }
]

export default function WhatsNewPage() {
  return (
    <main className="min-h-screen bg-[#070418] text-white selection:bg-indigo-500/30 overflow-hidden">
      <Navbar dark={true} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden bg-[#010D26]">
        <div className="absolute inset-0 z-0 opacity-10 dark-grid" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-indigo-500/10 to-transparent blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
          >
             <Sparkles size={16} className="text-luminous-emerald" />
             <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em]">Product Evolution Log</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-12"
          >
            The Pace of <br />
            <span className="text-gradient-brand">Innovation.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-body font-medium leading-relaxed text-white/40 mb-12 max-w-2xl mx-auto"
          >
            Follow our weekly iterations as we build the world&apos;s most sophisticated behavioral intelligence layer.
          </motion.p>
        </div>
      </section>

      {/* Changelog Feed */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          
          <div className="space-y-32">
            {updates.map((update, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative grid md:grid-cols-[200px_1fr] gap-12 group"
              >
                {/* Date/Version Sidebar */}
                <div className="md:sticky md:top-32 h-fit space-y-4">
                   <div className="text-sm font-mono font-black text-indigo-400 group-hover:text-white transition-colors uppercase tracking-[0.1em]">{update.version}</div>
                   <div className="flex items-center gap-3 text-white/20">
                      <Calendar size={14} />
                      <span className="text-[10px] font-mono font-black uppercase tracking-widest">{update.date}</span>
                   </div>
                   <div className="w-px h-24 bg-gradient-to-b from-indigo-500/30 to-transparent mt-8 hidden md:block" />
                </div>

                {/* Content Card */}
                <div className="relative p-12 rounded-[3rem] bg-white/02 border border-white/5 group-hover:bg-white/05 group-hover:border-white/10 transition-all duration-500 shadow-3xl overflow-hidden">
                   {/* Background Glow */}
                   <div 
                     className="absolute -top-10 -right-10 w-48 h-48 blur-[80px] rounded-full transition-opacity duration-1000 opacity-20 group-hover:opacity-40" 
                     style={{ backgroundColor: update.color }}
                   />
                   
                   <div className="relative z-10 space-y-10">
                      <div className="flex justify-between items-start">
                         <div 
                            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110 duration-500"
                            style={{ background: `linear-gradient(135deg, ${update.color}20, ${update.color}40)`, border: `1px solid ${update.color}30` }}
                         >
                            <update.icon size={28} style={{ color: update.color }} />
                         </div>
                         <div className="flex flex-wrap gap-2">
                            {update.tags.map((tag, idx) => (
                              <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-mono font-black text-white/40 uppercase tracking-widest">
                                {tag}
                              </span>
                            ))}
                         </div>
                      </div>

                      <div className="space-y-6">
                         <h3 className="text-3xl font-display font-black text-white tracking-tight leading-tight group-hover:text-indigo-400 transition-colors">
                            {update.title}
                         </h3>
                         <p className="text-base font-body text-white/40 leading-relaxed font-medium max-w-2xl">
                            {update.desc}
                         </p>
                      </div>

                      <div className="pt-10 border-t border-white/5 flex flex-wrap items-center justify-between gap-8">
                         <div className="flex items-center gap-10">
                            <div className="flex items-center gap-3">
                               <CheckCircle2 size={16} className="text-emerald-500" />
                               <span className="text-[10px] font-mono font-black text-white/40 uppercase tracking-widest">Validated</span>
                            </div>
                            <div className="flex items-center gap-3">
                               <Clock size={16} className="text-indigo-400" />
                               <span className="text-[10px] font-mono font-black text-white/40 uppercase tracking-widest">Deployed</span>
                            </div>
                         </div>
                         <Link href="/resources/docs" className="inline-flex items-center gap-3 text-[10px] font-mono font-black uppercase tracking-[0.2em] text-white hover:text-indigo-400 transition-all group/link">
                            API Specifications <ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform" />
                         </Link>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Subscription Section */}
          <div className="mt-32 p-1 px-1 rounded-[4rem] bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20">
             <div className="bg-[#070418] p-12 md:p-20 rounded-[3.9rem] flex flex-col lg:flex-row items-center justify-between gap-12 border border-white/5">
                <div className="space-y-4">
                   <h4 className="text-3xl font-display font-black text-white">Join the Devlog.</h4>
                   <p className="text-white/40 font-body text-lg max-w-sm">
                      Get technical deep-dives and release notes delivered directly to your inbox.
                   </p>
                </div>
                <div className="w-full max-w-md space-y-4">
                   <div className="relative flex items-center bg-white/05 border border-white/10 p-2 rounded-2xl group focus-within:ring-4 focus:ring-indigo-500/10 transition-all">
                      <input type="email" placeholder="name@company.com" className="flex-1 bg-transparent border-none text-white text-sm font-medium px-6 outline-none" />
                      <button className="px-8 py-4 rounded-xl bg-white text-midnight-navy font-display font-black text-[10px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">Subscribe</button>
                   </div>
                   <div className="flex items-center gap-3 px-6 text-[9px] font-mono text-white/20 uppercase tracking-widest">
                      <ShieldCheck size={12} /> Privacy first. Zero spam engineers.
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
