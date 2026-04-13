'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Search, 
  Book, 
  Shield, 
  Settings, 
  HelpCircle, 
  ChevronRight, 
  Mail, 
  MessageSquare, 
  ArrowRight,
  Sparkles,
  Zap,
  Globe,
  Clock,
  User,
  Star as StarIcon
} from 'lucide-react'
import Link from 'next/link'

const categories = [
  {
    title: 'Getting Started',
    icon: Zap,
    description: 'Learn the fundamentals of Cognera instrumentation.',
    count: '12 articles'
  },
  {
    title: 'Security & Privacy',
    icon: Shield,
    description: 'Deep-dive into our zero-PII protocols and DPDP compliance.',
    count: '8 articles'
  },
  {
    title: 'API Reference',
    icon: Book,
    description: 'Complete documentation for our edge-compute SDKs.',
    count: '24 articles'
  },
  {
    title: 'Dashboard & Billing',
    icon: Settings,
    description: 'Manage your nodes, users, and institutional account.',
    count: '6 articles'
  }
]

const faqs = [
  { q: "How does Cognera track users without PII?", a: "We use a rotating salt hashing mechanism directly in the browser. We never capture IP addresses, device IDs, or emails." },
  { q: "Can I self-host the ingestion layer?", a: "Yes, our Enterprise tier supports private cloud deployment via our secure ingestion nodes." },
  { q: "Is Cognera compliant with DPDP Act?", a: "Cognera was built from the ground up to be the world's first natively DPDP-compliant behavioral engine." }
]

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <main className="min-h-screen bg-[#FDFCFB] text-[#0A0C14] selection:bg-indigo-100">
      <Navbar dark={false} />

      {/* ─── SEARCH HUB (HERO) ─── */}
      <section className="relative pt-48 pb-32 px-8 overflow-hidden bg-white border-b border-indigo-50/50">
        <div className="absolute inset-0 z-0 opacity-[0.03] dot-matrix pointer-events-none" />
        <div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-indigo-500/5 to-transparent pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10 text-center space-y-12">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-mono font-black uppercase tracking-widest"
           >
              <HelpCircle size={12} /> Help Center
           </motion.div>
           
           <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-5xl md:text-7xl font-display font-black tracking-tighter text-[#0A0C14]"
           >
             How can we <br /><span className="text-indigo-600 italic">enable</span> you today?
           </motion.h1>
           
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="relative max-w-2xl mx-auto group shadow-2xl shadow-indigo-500/10 rounded-[2rem]"
           >
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-indigo-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for articles, SDKs, or protocols..."
                className="w-full h-20 pl-16 pr-8 bg-white border border-indigo-100 rounded-[2rem] text-base font-medium focus:ring-4 focus:ring-indigo-500/5 outline-none focus:border-indigo-600/30 transition-all placeholder:text-indigo-200"
              />
              <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2">
                 <span className="px-2 py-1 rounded-md bg-indigo-50 text-[10px] font-mono font-black text-indigo-400">CMD</span>
                 <span className="px-2 py-1 rounded-md bg-indigo-50 text-[10px] font-mono font-black text-indigo-400">K</span>
              </div>
           </motion.div>

           <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono font-black uppercase tracking-widest text-[#0A0C14]/40">
              <span>Popular:</span>
              <button className="text-indigo-600/60 hover:text-indigo-600 transition-colors border-b border-indigo-600/20">DPDP Compliance</button>
              <button className="text-indigo-600/60 hover:text-indigo-600 transition-colors border-b border-indigo-600/20">SDK Install</button>
              <button className="text-indigo-600/60 hover:text-indigo-600 transition-colors border-b border-indigo-600/20">Data Export</button>
           </div>
        </div>
      </section>

      {/* ─── KNOWLEDGE DIRECTORY ─── */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group p-10 rounded-[2.5rem] bg-white border border-indigo-50/50 hover:border-indigo-100 hover:shadow-3xl transition-all duration-500 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                   <cat.icon size={28} />
                </div>
                <h3 className="text-xl font-display font-black text-[#0A0C14] mb-3 group-hover:text-indigo-600 transition-colors">{cat.title}</h3>
                <p className="text-sm font-medium text-[#0A0C14]/40 leading-relaxed mb-8">{cat.description}</p>
                <div className="flex items-center justify-between mt-auto">
                   <span className="text-[10px] font-mono font-black text-indigo-300 uppercase tracking-widest">{cat.count}</span>
                   <ChevronRight size={18} className="text-indigo-100 group-hover:text-indigo-600 group-hover:translate-x-2 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXPERT CONNECT (LIVE SUPPORT) ─── */}
      <section className="py-24 px-8 relative overflow-hidden">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20 p-16 rounded-[4rem] bg-[#0A0C14] text-white overflow-hidden shadow-3xl">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
            
            <div className="flex-1 space-y-10 relative z-10">
               <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono font-black uppercase tracking-widest">Experts Online Now</span>
               </div>
               
               <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight leading-[0.9]">
                 Can&apos;t find what you <br />need? <span className="text-indigo-400 italic">Sync up.</span>
               </h2>
               
               <p className="text-lg text-white/40 font-body leading-relaxed max-w-sm">
                 Talk directly to the engineers who architected the behavioral engine. 
                 Sub-10 minute response for technical queries.
               </p>
               
               <div className="flex flex-wrap gap-6 pt-6">
                  <button className="flex items-center gap-3 px-8 py-4 bg-white text-[#0A0C14] rounded-2xl font-display font-black text-[11px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
                    Start Live Chat <MessageSquare size={14} />
                  </button>
                  <button className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-display font-black text-[11px] uppercase tracking-widest hover:bg-white/10 transition-all">
                    Email Support <Mail size={14} />
                  </button>
               </div>
            </div>

            <div className="w-full md:w-[420px] relative z-10">
               <div className="p-10 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-xl space-y-8">
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-indigo-500/40 shadow-2xl">
                        <User size={32} className="text-white" />
                     </div>
                     <div>
                        <h4 className="text-xl font-display font-black">Marcus Thorne</h4>
                        <p className="text-[10px] font-mono font-black text-indigo-400 uppercase tracking-widest">Lead Protocol Engineer</p>
                     </div>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 italic text-sm text-white/60 leading-relaxed font-body">
                    &quot;Our priority is ensuring your data ingestion is seamless and your privacy layer is unbreakable.&quot;
                  </div>
                  <div className="flex items-center justify-between border-t border-white/5 pt-6">
                     <div className="flex gap-1 text-emerald-400">
                        <StarIcon size={12} fill="currentColor" />
                        <StarIcon size={12} fill="currentColor" />
                        <StarIcon size={12} fill="currentColor" />
                        <StarIcon size={12} fill="currentColor" />
                        <StarIcon size={12} fill="currentColor" />
                     </div>
                     <span className="text-[10px] font-mono font-black text-white/30 uppercase tracking-[0.2em]">SLA: 99.8% CSAT</span>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* ─── COMMON PROTOCOLS (FAQ) ─── */}
      <section className="py-32 px-8">
         <div className="max-w-4xl mx-auto space-y-16">
            <div className="text-center space-y-4">
               <h3 className="text-3xl font-display font-black text-[#0A0C14]">Common Inquiries</h3>
               <p className="text-sm font-medium text-[#0A0C14]/30">The most frequently accessed technical notes.</p>
            </div>
            
            <div className="space-y-6">
               {faqs.map((faq, i) => (
                 <div key={i} className="p-10 rounded-[2.5rem] bg-white border border-indigo-50/50 hover:border-indigo-100 transition-all">
                    <h4 className="text-xl font-display font-black text-[#0A0C14] mb-4">{faq.q}</h4>
                    <p className="text-base text-[#0A0C14]/40 font-body leading-relaxed font-medium">{faq.a}</p>
                 </div>
               ))}
            </div>
            
            <div className="text-center">
               <Link href="/resources/docs" className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-widest text-indigo-600 hover:gap-4 transition-all">
                  Full Documentation <ArrowRight size={14} />
               </Link>
            </div>
         </div>
      </section>

      <Footer dark={true} />
    </main>
  )
}
