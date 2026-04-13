'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  BookOpen, 
  Code2, 
  Layers, 
  Smartphone, 
  CheckCircle2, 
  ChevronRight, 
  Search, 
  Copy,
  Terminal,
  Cpu,
  Zap,
  ArrowUpRight,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'

const sidebarNav = [
  {
    title: 'Foundations',
    links: [
      { name: 'Architecture Overview', href: '#' },
      { name: 'Identity Philosophy', href: '#' },
      { name: 'Security & Compliance', href: '#' },
      { name: 'Environment Setup', href: '#' }
    ]
  },
  {
    title: 'Integrations',
    links: [
      { name: 'Android Native SDK', href: '#', active: true },
      { name: 'React Native Bridge', href: '#' },
      { name: 'Flutter Plugin', href: '#' },
      { name: 'Unity Engine Hub', href: '#' }
    ]
  },
  {
    title: 'Core Engine',
    links: [
      { name: 'Signal Processing', href: '#' },
      { name: 'Behavioral Clusters', href: '#' },
      { name: 'Intent Mapping', href: '#' },
      { name: 'Lifecycle Hooks', href: '#' }
    ]
  },
  {
    title: 'Advanced API',
    links: [
      { name: 'Webhooks & Events', href: '#' },
      { name: 'Raw Signal Export', href: '#' },
      { name: 'Custom Logic Nodes', href: '#' }
    ]
  }
]

const techStacks = [
  { icon: Smartphone, name: 'Android', lang: 'Kotlin / Java', cmd: 'implementation "com.cognera:sdk:2.4.0"', color: '#7B6CD9', glow: 'rgba(123, 108, 217, 0.2)' },
  { icon: Code2, name: 'React Native', lang: 'TS / JS', cmd: 'npm install @cognera-labs/sdk', color: '#D288F2', glow: 'rgba(210, 136, 242, 0.2)' },
  { icon: Layers, name: 'Flutter', lang: 'Dart', cmd: 'flutter pub add cognera_sdk', color: '#55EFC4', glow: 'rgba(85, 239, 196, 0.2)' },
]

export default function DocumentationPage() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText('implementation "com.cognera:sdk:2.4.0"')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-white text-[#0A0C14] selection:bg-indigo-100/50">
      <Navbar dark={false} />
      
      {/* ─── PREMIUM HEADER / HUD ─── */}
      <section className="pt-48 pb-16 relative overflow-hidden bg-[#FAFBFF]">
        <div className="absolute inset-0 z-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
           <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[length:40px_40px]" />
        </div>
        <div className="max-w-[1440px] mx-auto px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="space-y-6">
               <div className="flex items-center gap-3">
                  <div className="px-3 py-1.5 rounded-lg bg-indigo-600/10 border border-indigo-600/20 text-indigo-600 text-[10px] font-mono font-black uppercase tracking-[0.2em] shadow-sm">
                    Docs v3.4.2
                  </div>
                  <div className="h-px w-8 bg-indigo-100" />
                  <span className="text-[10px] font-mono font-black text-indigo-300 uppercase tracking-widest">Released: April 2026</span>
               </div>
               <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-[#0A0C14] leading-[0.9]">
                 The Engineering <br />
                 <span className="text-indigo-600 italic">Manifesto.</span>
               </h1>
               <p className="text-lg font-body text-[#0A0C14]/50 max-w-xl font-medium leading-relaxed">
                 Implementation architecture for high-resolution behavioral intelligence. 
                 Designed for scale, secured by the protocol.
               </p>
            </div>
            
            <div className="relative w-full max-w-md group">
               <div className="absolute -inset-1 bg-indigo-500/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
               <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-indigo-200 group-focus-within:text-indigo-600 transition-colors duration-500" />
               <input 
                 type="text" 
                 placeholder="Search protocols & APIs..." 
                 className="relative w-full bg-white border border-indigo-100 rounded-[1.5rem] py-6 pl-16 pr-8 text-sm font-medium focus:ring-0 focus:border-indigo-600/40 outline-none transition-all shadow-[0_10px_40px_rgba(0,0,0,0.02)]"
               />
               <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 bg-[#FAFBFF] border border-indigo-50 rounded-lg text-[10px] font-mono font-black text-indigo-400">
                 <span className="opacity-40">⌘</span> <span>K</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MAIN DOCUMENTATION ARCHITECTURE ─── */}
      <div className="max-w-[1440px] mx-auto px-8 py-20 flex gap-20">
        
        {/* Left Nav Architecture */}
        <aside className="hidden lg:block w-[280px] shrink-0 space-y-12 sticky top-32 h-fit">
          {sidebarNav.map((section, idx) => (
            <div key={idx} className="space-y-5">
              <h5 className="flex items-center gap-2 text-[10px] font-mono font-black text-[#0A0C14]/30 uppercase tracking-[0.3em]">
                <Layers size={10} className="text-indigo-600" />
                {section.title}
              </h5>
              <ul className="space-y-1.5">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <button className={`w-full text-left px-5 py-3 rounded-2xl text-[13px] font-bold transition-all duration-300 flex items-center justify-between group
                      ${link.active 
                        ? 'bg-indigo-600/10 text-indigo-600 shadow-sm' 
                        : 'text-[#0A0C14]/40 hover:text-indigo-600 hover:bg-indigo-50/50'
                      }`}
                    >
                      {link.name}
                      {link.active && <ChevronRight size={14} />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* The Knowledge Layer */}
        <article className="flex-1 min-w-0 space-y-32">
          
          {/* Quick Connection Hub */}
          <section className="space-y-10">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-[#0A0C14] flex items-center justify-center text-white shadow-xl shadow-indigo-500/5">
                 <Zap size={22} strokeWidth={2.5} />
               </div>
               <h2 className="text-3xl font-display font-black text-[#0A0C14] tracking-tight">Platform Initialization</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {techStacks.map((tech, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="p-8 rounded-[2.5rem] border border-indigo-50 bg-white hover:border-indigo-200 transition-all duration-500 group cursor-pointer shadow-sm hover:shadow-2xl"
                >
                  <div 
                    className="w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110"
                    style={{ background: tech.glow }}
                  >
                    <tech.icon size={32} style={{ color: tech.color }} strokeWidth={2} />
                  </div>
                  <h4 className="text-xl font-display font-black text-[#0A0C14] mb-2">{tech.name}</h4>
                  <p className="text-[11px] font-mono font-black text-indigo-400 uppercase tracking-widest">{tech.lang}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Core Integration Narrative */}
          <section className="space-y-16">
            <div className="prose prose-slate max-w-none">
              <h3 className="text-4xl font-display font-black text-[#0A0C14] tracking-tight mb-8">
                Native Performance <br />
                <span className="text-indigo-600/40">Zero Main-Thread Latency.</span>
              </h3>
              <p className="text-xl font-body text-[#0A0C14]/50 leading-relaxed font-medium mb-12">
                Cognera SDK is built on a non-blocking architecture. We utilize the <span className="text-[#0A0C14] font-bold">Signal Isolation Pattern</span> to ensure that even under heavy interaction bursts, your application UI remains fluid and responsive.
              </p>
              
              {/* Code Terminal - Elite Design */}
              <div className="bg-[#02040C] rounded-[3rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.15)] relative group group/terminal border border-white/5">
                <div className="flex items-center justify-between px-10 py-6 border-b border-white/5 bg-white/[0.02] backdrop-blur-xl">
                  <div className="flex gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-[0_0_10px_rgba(255,95,87,0.3)] opacity-40 group-hover/terminal:opacity-100 transition-opacity" />
                    <div className="w-3 h-3 rounded-full bg-[#FEBC2E] shadow-[0_0_10px_rgba(254,188,46,0.3)] opacity-40 group-hover/terminal:opacity-100 transition-opacity" />
                    <div className="w-3 h-3 rounded-full bg-[#28C840] shadow-[0_0_10px_rgba(40,200,64,0.3)] opacity-40 group-hover/terminal:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex items-center gap-3">
                    <Smartphone size={14} className="text-white/20" />
                    <span className="text-[10px] font-mono font-black text-white/40 uppercase tracking-[0.3em]">build.gradle (:app)</span>
                  </div>
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-mono font-black text-white/40 hover:text-white transition-all uppercase tracking-widest border border-white/5"
                  >
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.span key="copied" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Copied!</motion.span>
                      ) : (
                        <motion.div key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                           <Copy size={12} /> Copy SDK
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
                <div className="p-10 md:p-14 font-mono text-[14px] leading-[1.8] overflow-x-auto selection:bg-indigo-500/30">
                   <div className="flex gap-10">
                      <div className="text-white/10 text-right select-none pr-6 border-r border-white/5 hidden sm:block">
                        {Array.from({length: 12}).map((_, i) => <div key={i}>{i+1}</div>)}
                      </div>
                      <div className="space-y-1">
                        <div className="flex gap-3">
                           <span className="text-indigo-400">dependencies</span> {'{'}
                        </div>
                        <div className="pl-6 flex gap-3">
                           <span className="text-[#55EFC4]">implementation</span> 
                           <span className="text-warm-gold">(&quot;com.cognera:sdk:2.4.0&quot;)</span>
                        </div>
                        <div className="text-white">{'}'}</div>
                        <br />
                        <div className="text-white/20">{'// Initialize in Application class'}</div>
                        <div className="flex gap-3">
                           <span className="text-indigo-400">class</span> 
                           <span className="text-[#55EFC4]">CogneraApp</span> : <span className="text-white">Application() {'{'}</span>
                        </div>
                        <div className="pl-6 flex gap-3">
                           <span className="text-indigo-400">override fun</span> 
                           <span className="text-white">onCreate() {'{'}</span>
                        </div>
                        <div className="pl-12 text-white">
                           <span className="text-indigo-400">super</span>.onCreate()
                        </div>
                        <div className="pl-12 space-y-1">
                           <div className="text-white/20">{'// Real-time Intelligence Hub'}</div>
                           <div className="text-white">
                              <span className="text-[#55EFC4]">CogneraSDK</span>.initialize(
                              <span className="text-warm-gold">this</span>, 
                              <span className="text-indigo-400">apiKey</span> = <span className="text-warm-gold">&quot;cg_prod_xxx&quot;</span>)
                           </div>
                        </div>
                        <div className="pl-6 text-white">{'}'}</div>
                        <div className="text-white">{'}'}</div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
               <div className="p-12 rounded-[3.5rem] bg-[#FAFBFF] border border-indigo-50 flex flex-col gap-8 group hover:border-indigo-200 transition-all duration-500">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform duration-500">
                    <CheckCircle2 size={28} />
                  </div>
                  <div>
                    <h5 className="text-2xl font-display font-black text-[#0A0C14] mb-3">Identity Privacy-Hax</h5>
                    <p className="text-sm font-medium font-body text-[#0A0C14]/40 leading-relaxed">
                      Zero PII ever leaves the device. Identities are localized and hashed using our custom DPDP-validated protocol before reaching our ingestion layer.
                    </p>
                  </div>
               </div>
               <div className="p-12 rounded-[3.5rem] bg-[#FAFBFF] border border-indigo-50 flex flex-col gap-8 group hover:border-indigo-200 transition-all duration-500">
                  <div className="w-14 h-14 rounded-2xl bg-[#55EFC4] text-[#0A0C14] flex items-center justify-center shadow-lg shadow-emerald-100 group-hover:scale-110 transition-transform duration-500">
                    <Terminal size={28} />
                  </div>
                  <div>
                    <h5 className="text-2xl font-display font-black text-[#0A0C14] mb-3">Batched Syncing</h5>
                    <p className="text-sm font-medium font-body text-[#0A0C14]/40 leading-relaxed">
                      Optimized for battery and bandwidth. The SDK intelligently waits for network idle and CPU rest periods to synchronize behavioral batches.
                    </p>
                  </div>
               </div>
            </div>
          </section>

          {/* Institutional Note */}
          <section className="p-16 rounded-[4rem] bg-[#0A0C14] text-white relative overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-50" />
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
                <div className="w-24 h-24 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl flex items-center justify-center text-white shrink-0 group-hover:rotate-12 transition-transform duration-700">
                   <Sparkles size={40} />
                </div>
                <div className="space-y-6">
                   <h4 className="text-3xl font-display font-black tracking-tight leading-tight">Institutional Onboarding</h4>
                   <p className="text-lg text-white/40 leading-relaxed font-body font-medium">
                     Need specialized deployment for regulated environments? Our protocol engineers offer targeted integration services for FinTech and Healthcare verticals.
                   </p>
                   <Link href="/contact-sales" className="inline-flex items-center gap-3 text-[11px] font-mono font-black uppercase tracking-[0.3em] bg-[#55EFC4] text-[#0A0C14] px-10 py-5 rounded-2xl hover:scale-105 transition-all shadow-xl shadow-emerald-500/10">
                      Provision Protocol Engineer <ArrowUpRight size={14} />
                   </Link>
                </div>
             </div>
          </section>
        </article>

        {/* Right Sidebar TOC */}
        <aside className="hidden xl:block w-[240px] shrink-0 space-y-10 sticky top-32 h-fit">
           <div className="space-y-6">
              <h5 className="text-[10px] font-mono font-black text-[#0A0C14]/30 uppercase tracking-[0.4em]">Registry</h5>
              <ul className="space-y-4 border-l border-indigo-50 pl-6">
                 {['System Architecture', 'Implementation', 'Initialization', 'Security Validation', 'Battery Strategy'].map((t, i) => (
                   <li key={i} className={`text-[13px] font-bold cursor-pointer transition-colors duration-300 ${i === 0 ? 'text-indigo-600' : 'text-[#0A0C14]/40 hover:text-indigo-600'}`}>
                     {t}
                   </li>
                 ))}
              </ul>
           </div>
           
           <div className="p-8 rounded-[2.5rem] bg-indigo-50/50 border border-indigo-100 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10"><Cpu size={48} className="text-indigo-600" /></div>
              <h6 className="text-[12px] font-mono font-black text-indigo-600 uppercase tracking-widest">Dev Status</h6>
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-[11px] font-bold text-[#0A0C14]">Node 12.A-4 Live</span>
              </div>
              <p className="text-[11px] text-[#0A0C14]/40 leading-relaxed font-body font-medium">
                Our SDK binaries are updated bi-weekly to match security landscape shifts.
              </p>
           </div>
        </aside>
      </div>

      <Footer dark={true} />
    </main>
  )
}
