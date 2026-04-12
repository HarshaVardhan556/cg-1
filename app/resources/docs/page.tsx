'use client'

import { motion } from 'framer-motion'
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
  ArrowUpRight
} from 'lucide-react'
import Link from 'next/link'

const sidebarNav = [
  {
    title: 'Getting Started',
    links: ['Architecture Overview', 'Quick Start Guide', 'Authentication Logic', 'Environment Setup']
  },
  {
    title: 'Integrations',
    links: ['Android Native (Kotlin)', 'React Native Library', 'Flutter Plugin', 'Unity Behavioral Hub']
  },
  {
    title: 'Core Concepts',
    links: ['Signal Processing', 'Session Integrity', 'Behavioral Clustering', 'DPDP Compliance']
  },
  {
    title: 'Advanced',
    links: ['Webhook Architecture', 'Custom Event Nodes', 'Exporting Raw Signals', 'Rate Limiting']
  }
]

const techStacks = [
  { icon: Smartphone, name: 'Android', lang: 'Kotlin / Java', cmd: 'implementation "com.cognera:sdk:2.4.0"', color: '#7B6CD9' },
  { icon: Code2, name: 'React Native', lang: 'TS / JS', cmd: 'npm install @cognera-labs/sdk', color: '#D288F2' },
  { icon: Layers, name: 'Flutter', lang: 'Dart', cmd: 'flutter pub add cognera_sdk', color: '#55EFC4' },
]

export default function DocumentationPage() {
  return (
    <main className="min-h-screen bg-white text-[#1B3A57] selection:bg-indigo-100">
      <Navbar dark={false} />

      {/* Header / Search */}
      <section className="pt-32 pb-12 border-b border-indigo-50 bg-[#FDFCFB]">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
             <div className="flex items-center gap-2 text-[10px] font-mono font-black text-indigo-600/40 uppercase tracking-[0.3em] mb-4">
               <BookOpen size={14} />
               <span>Documentation v3.0</span>
               <ChevronRight size={10} />
               <span className="text-indigo-600">Quick Start</span>
             </div>
             <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight text-[#1B3A57]">
               Developer <span className="text-indigo-600">Blueprint.</span>
             </h1>
          </div>
          
          <div className="relative w-full max-w-md group">
             <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-indigo-200 group-focus-within:text-indigo-600 transition-colors" />
             <input 
               type="text" 
               placeholder="Search Documentation..." 
               className="w-full bg-white border border-indigo-50 rounded-2xl py-5 pl-16 pr-8 text-sm font-medium focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-600/30 outline-none transition-all shadow-sm"
             />
             <div className="absolute right-6 top-1/2 -translate-y-1/2 px-2 py-1 bg-indigo-50 border border-indigo-100 rounded text-[9px] font-mono font-black text-indigo-400">
               K
             </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-[1440px] mx-auto px-6 py-16 grid lg:grid-cols-[280px_1fr_260px] gap-16">
        
        {/* Left Sidebar */}
        <aside className="hidden lg:block space-y-10 sticky top-32 h-fit">
          {sidebarNav.map((section, idx) => (
            <div key={idx} className="space-y-4">
              <h5 className="text-[10px] font-mono font-black text-[#1B3A57]/30 uppercase tracking-[0.3em]">{section.title}</h5>
              <ul className="space-y-1">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <button className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-[#3A6D8C] hover:bg-indigo-50 hover:text-indigo-600 transition-all group flex items-center justify-between">
                      {link}
                      {idx === 0 && i === 1 && <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* Center Content */}
        <article className="min-w-0 space-y-20">
          
          {/* Quick Start Selection */}
          <section className="space-y-8">
            <h2 className="text-3xl font-display font-black text-[#1B3A57] tracking-tight flex items-center gap-4">
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600"><Zap size={24} /></div>
              Platform Selection
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {techStacks.map((tech, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-3xl border border-indigo-50 bg-[#FDFCFB] hover:border-indigo-200 transition-all group cursor-pointer"
                >
                  <tech.icon size={32} style={{ color: tech.color }} className="mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />
                  <h4 className="text-lg font-display font-black text-[#1B3A57] mb-1">{tech.name}</h4>
                  <p className="text-[10px] font-mono text-[#3A6D8C]/50 uppercase tracking-widest">{tech.lang}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Integration Guide Content */}
          <section className="space-y-12">
            <div className="prose prose-slate max-w-none">
              <h2 className="text-3xl font-display font-black text-[#1B3A57] tracking-tight mb-8">Engineering Integration</h2>
              <p className="text-lg font-body text-[#3A6D8C]/80 leading-relaxed mb-10 font-medium">
                Cognera SDK is designed for zero-impact on your main thread. We ingest raw interaction signals, process them locally at the edge, and synchronize with our intelligence layer during background cycles.
              </p>
              
              <div className="bg-[#0B1D2E] rounded-[2.5rem] overflow-hidden shadow-2xl relative group">
                <div className="flex items-center justify-between px-8 py-4 border-b border-white/5 bg-white/[0.02]">
                  <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 group-hover:bg-red-500 transition-colors" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20 group-hover:bg-amber-500 transition-colors" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500 transition-colors" />
                  </div>
                  <div className="px-3 py-1 bg-white/5 rounded-lg text-[10px] font-mono text-white/40 uppercase tracking-widest">MainActivity.kt</div>
                  <button className="text-white/20 hover:text-white transition-colors"><Copy size={16} /></button>
                </div>
                <div className="p-8 md:p-12 font-mono text-sm leading-relaxed overflow-x-auto">
                   <div className="flex gap-6">
                      <div className="text-white/10 text-right select-none pr-4 border-r border-white/5">
                        {Array.from({length: 12}).map((_, i) => <div key={i}>{i+1}</div>)}
                      </div>
                      <div className="space-y-1">
                        <div className="text-indigo-400">import</div> <div className="inline text-white">com.cognera.sdk.CogneraSDK</div>
                        <div className="text-indigo-400">import</div> <div className="inline text-white">com.cognera.sdk.EdgeConfig</div>
                        <br />
                        <div className="text-white/40">{'// Initialize the intelligence engine'}</div>
                        <div className="text-indigo-400">val</div> <div className="inline text-white">config = EdgeConfig.Builder()</div>
                        <div className="pl-6 text-white">.setApiKey(<span className="text-emerald-400">&quot;cg_prod_8273...&quot;</span>)</div>
                        <div className="pl-6 text-white">.enablePrivacyMode(<span className="text-warm-gold">true</span>)</div>
                        <div className="pl-6 text-white">.build()</div>
                        <br />
                        <div className="text-indigo-400">CogneraSDK</div><div className="text-white">.initialize(<span className="text-indigo-300">this</span>, config)</div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
               <div className="p-10 rounded-[2.5rem] bg-indigo-50/30 border border-indigo-100 flex flex-col gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center">
                    <CheckCircle2 size={24} />
                  </div>
                  <h5 className="text-xl font-display font-black text-[#1B3A57]">Zero PII Capture</h5>
                  <p className="text-sm font-medium font-body text-[#3A6D8C]/70 leading-relaxed">
                    Identity is never sent. Our SDK hashes identification signals locally before they ever touch our network.
                  </p>
               </div>
               <div className="p-10 rounded-[2.5rem] bg-emerald-50/30 border border-emerald-100 flex flex-col gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center">
                    <Terminal size={24} />
                  </div>
                  <h5 className="text-xl font-display font-black text-[#1B3A57]">Battery Optimized</h5>
                  <p className="text-sm font-medium font-body text-[#3A6D8C]/70 leading-relaxed">
                    Intelligence batching happens only when CPU cycles are idle or during charging periods.
                  </p>
               </div>
            </div>
          </section>
        </article>

        {/* Right Sidebar - On this page */}
        <aside className="hidden xl:block space-y-8 sticky top-32 h-fit">
           <h5 className="text-[10px] font-mono font-black text-[#1B3A57]/30 uppercase tracking-[0.3em]">On this page</h5>
           <ul className="space-y-4 border-l-2 border-indigo-50 pl-6">
              {['Architecture', 'Native Android', 'Initialisation', 'Configuration'].map((t, i) => (
                <li key={i} className="text-sm font-medium text-[#3A6D8C] hover:text-indigo-600 cursor-pointer transition-colors">
                  {t}
                </li>
              ))}
           </ul>
           
           <div className="p-8 rounded-[2rem] bg-indigo-600 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10"><Cpu size={64} /></div>
              <h6 className="text-lg font-display font-black mb-2 leading-tight">Need expert deployment?</h6>
              <p className="text-xs text-white/60 mb-6 leading-relaxed">Our implementation engineers can assist with custom nodes.</p>
              <Link href="/contact-sales" className="inline-flex items-center gap-2 text-[10px] font-mono font-black uppercase tracking-widest bg-white text-indigo-600 px-6 py-3 rounded-xl hover:scale-105 transition-all">
                 Request Help <ArrowUpRight size={14} />
              </Link>
           </div>
        </aside>
      </div>

      <Footer dark={true} />
    </main>
  )
}
