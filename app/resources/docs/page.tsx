'use client'

import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import {
  BookOpen, Code2, Layers, Smartphone, CheckCircle2,
  ChevronRight, Search, Copy, Terminal, Cpu, Zap,
  ArrowUpRight, Sparkles, ShieldCheck, GitBranch,
  Database, Activity, Check, Code,
} from 'lucide-react'

const sidebarNav = [
  {
    title: 'Getting Started',
    links: [
      { name: 'Quick Start Guide', href: '#quickstart', active: true },
      { name: 'Architecture Overview', href: '#architecture' },
      { name: 'Environment Setup', href: '#setup' },
    ],
  },
  {
    title: 'SDK Installation',
    links: [
      { name: 'Android Native', href: '#android' },
      { name: 'React Native Bridge', href: '#react-native' },
      { name: 'Flutter Plugin', href: '#flutter' },
      { name: 'Unity Engine', href: '#unity' },
    ],
  },
  {
    title: 'Core Engine',
    links: [
      { name: 'Signal Processing', href: '#signals' },
      { name: 'Behavioral Clusters', href: '#clusters' },
      { name: 'Intent Mapping', href: '#intent' },
      { name: 'Focus Score API', href: '#focus-score' },
    ],
  },
  {
    title: 'Advanced',
    links: [
      { name: 'Webhooks & Events', href: '#webhooks' },
      { name: 'Warehouse Export', href: '#warehouse' },
      { name: 'Custom Logic Nodes', href: '#custom' },
    ],
  },
]

const sdks = [
  { icon: Smartphone, name: 'Android', lang: 'Kotlin / Java', cmd: 'implementation "com.cognera:sdk:2.4.0"', accentColor: '#10B981' },
  { icon: Code2, name: 'React Native', lang: 'TypeScript / JS', cmd: 'npm install @cognera-labs/sdk', accentColor: '#A78BFA' },
  { icon: Layers, name: 'Flutter', lang: 'Dart', cmd: 'flutter pub add cognera_sdk', accentColor: '#06B6D4' },
]

const codeSnippet = `// build.gradle (:app)
dependencies {
    implementation "com.cognera:sdk:2.4.0"
}

// Application class
class CogneraApp : Application() {
    override fun onCreate() {
        super.onCreate()

        // Initialize behavioral intelligence
        CogneraSDK.initialize(
            context = this,
            apiKey = "cg_prod_your_key_here"
        )
    }
}`

export default function DocumentationPage() {
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('quickstart')
  const [searchQuery, setSearchQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 200], [1, 0.4])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(codeSnippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-[#080A12] selection:bg-[#AAFF00]/20 selection:text-[#080A12]" ref={containerRef}>
      <Navbar />

      {/* ─── WORLD CLASS HEADER ─── */}
      <section className="relative pt-44 pb-20 overflow-hidden border-b border-white/[0.03]">
        <motion.div style={{ opacity: headerOpacity }} className="absolute inset-0 z-0">
          <div className="ambient-glow top-0 right-0 bg-[#10B981]/15" />
          <div className="absolute inset-0 dark-grid opacity-[0.15]" />
          <div className="absolute inset-0 noise-overlay opacity-[0.03]" />
        </motion.div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-16 lg:px-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-3 text-[10px] font-mono font-black uppercase tracking-[0.4em] px-5 py-2 rounded-full border border-white/10 bg-white/5 text-white/40 mb-10">
                  <Terminal size={12} className="text-[#AAFF00]" />
                  Protocol Documentation v2.4.2
                </span>
                <h1 className="text-white font-bold leading-[0.9] mb-8 animate-reveal"
                  style={{ fontSize: 'clamp(40px, 6vw, 76px)', letterSpacing: '-0.045em' }}>
                  The Engineering <br />
                  <span className="text-gradient-brand italic">Manifesto.</span>
                </h1>
                <p className="text-white/40 text-lg md:text-xl leading-relaxed max-w-2xl font-medium">
                  High-fidelity behavioral capture for mobile-first growth teams. Low-latency, privacy-native, and battery-optimized.
                </p>
              </div>

              <div className="w-full max-w-sm">
                <div className="relative group">
                  <div className="absolute inset-0 bg-[#AAFF00]/5 blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
                  <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#AAFF00] transition-colors" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search protocols & APIs…"
                    className="w-full h-16 bg-white/[0.02] border border-white/10 rounded-2xl pl-14 pr-16 text-white text-sm font-medium focus:outline-none focus:border-[#AAFF00]/40 focus:bg-white/[0.04] transition-all relative z-10"
                  />
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 flex gap-1 z-10">
                    <kbd className="bg-white/5 border border-white/10 px-2 py-1 rounded text-[10px] font-mono text-white/30 tracking-tight">⌘K</kbd>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── TECHNICAL WORKSPACE ─── */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 lg:px-20 py-20 flex flex-col lg:flex-row gap-16">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="w-full lg:w-72 shrink-0 space-y-12 lg:sticky lg:top-28 lg:h-fit">
          <div className="surface-elevated rounded-[2rem] p-8 border-white/[0.03]">
            {sidebarNav.map((section, idx) => (
              <div key={idx} className={idx !== 0 ? 'mt-10' : ''}>
                <h4 className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-white/20 mb-6 pl-2">
                  {section.title}
                </h4>
                <ul className="space-y-1.5">
                  {section.links.map((link, i) => {
                    const isActive = activeSection === link.href.replace('#', '')
                    return (
                      <li key={i}>
                        <button
                          onClick={() => setActiveSection(link.href.replace('#', ''))}
                          className={`w-full group flex items-center justify-between px-4 py-3 rounded-xl text-[13px] font-bold tracking-tight transition-all duration-300 ${
                            isActive 
                              ? 'bg-[#AAFF00]/5 text-[#AAFF00] border border-[#AAFF00]/20' 
                              : 'text-white/30 hover:text-white/60 hover:bg-white/[0.03]'
                          }`}
                        >
                          {link.name}
                          {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] shadow-[0_0_10px_#AAFF00]" />}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* System Status Widget */}
          <div className="surface-elevated p-8 rounded-[2rem] border-white/[0.03] bg-gradient-to-br from-white/[0.02] to-transparent">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981] animate-pulse" />
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-white/40">Network Status</span>
            </div>
            <p className="text-white font-bold text-sm mb-2">US-East Primary Live</p>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-[#10B981] w-[98%]" />
            </div>
            <p className="text-white/20 text-[10px] font-mono mt-3 uppercase tracking-widest font-bold">Sync latency: 14ms</p>
          </div>
        </aside>

        {/* DOCUMENTATION VIEWPORT */}
        <article className="flex-1 min-w-0 space-y-32">
          
          {/* QUICKSTART SECTION */}
          <section id="quickstart">
            <div className="flex items-center gap-6 mb-16">
              <div className="w-16 h-16 rounded-[1.25rem] bg-[#AAFF00]/10 border border-[#AAFF00]/20 flex items-center justify-center shadow-2xl">
                <Zap size={24} className="text-[#AAFF00]" />
              </div>
              <div>
                <h2 className="text-white font-bold text-4xl tracking-tight leading-loose">Platform Activation</h2>
                <p className="text-white/30 text-lg font-medium">Capture behavioral signals in under 300 seconds.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {sdks.map((sdk, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -6 }}
                  className="surface-elevated p-10 rounded-[2rem] group cursor-pointer hover:bg-white/[0.04] transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                    <sdk.icon size={24} style={{ color: sdk.accentColor }} />
                  </div>
                  <h4 className="text-white font-bold text-2xl tracking-tight mb-3">{sdk.name}</h4>
                  <div className="inline-flex px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-mono font-black text-white/20 uppercase tracking-[0.2em] mb-8">
                    {sdk.lang}
                  </div>
                  <div className="bg-[#020A14] rounded-2xl p-6 border border-white/[0.03] group-hover:border-[#AAFF00]/20 transition-all">
                    <code className="text-[12px] font-mono text-[#10B981] break-all leading-relaxed font-bold">
                      {sdk.cmd}
                    </code>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* CINEMATIC CODE TERMINAL */}
          <section id="initialization">
            <div className="flex items-center gap-6 mb-16">
              <div className="w-16 h-16 rounded-[1.25rem] bg-white/5 border border-white/10 flex items-center justify-center">
                <Code size={24} className="text-white/40" />
              </div>
              <div>
                <h2 className="text-white font-bold text-4xl tracking-tight leading-loose">SDK Entry Protocol</h2>
                <p className="text-white/30 text-lg font-medium">Standard Android initialization snippet.</p>
              </div>
            </div>

            <div className="glass-premium rounded-[2.5rem] overflow-hidden shadow-2xl border-white/[0.04] bg-[#020A14]">
              <div className="flex items-center justify-between px-10 py-6 border-b border-white/5 bg-white/[0.01]">
                <div className="flex items-center gap-6">
                  <div className="flex gap-2.5">
                    {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
                      <div key={i} className="w-4 h-4 rounded-full opacity-60" style={{ background: c }} />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono font-black tracking-[0.3em] text-white/20 uppercase flex items-center gap-3">
                    <Smartphone size={14} /> Android / Application.kt
                  </span>
                </div>
                <button 
                  onClick={handleCopy}
                  className="flex items-center gap-3 px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-mono font-black text-white/40 hover:text-[#AAFF00] hover:border-[#AAFF00]/30 transition-all uppercase tracking-widest"
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 text-[#10B981]">
                        <Check size={16} /> Verified
                      </motion.span>
                    ) : (
                      <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
                        <Copy size={16} /> Copy Protocol
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <div className="relative p-12 overflow-x-auto selection:bg-[#AAFF00]/30 selection:text-white">
                <pre className="text-[15px] leading-8 font-mono font-bold">
                  <code>
                    <span style={{ color: 'rgba(255,255,255,0.2)' }}>{'// build.gradle (:app)\n'}</span>
                    <span style={{ color: '#A78BFA' }}>{'dependencies {'}</span>{'\n'}
                    {'    '}<span style={{ color: '#10B981' }}>{'implementation'}</span>{' '}
                    <span style={{ color: '#AAFF00' }}>{'"com.cognera:sdk:2.4.0"'}</span>{'\n'}
                    <span style={{ color: '#A78BFA' }}>{'}'}</span>{'\n\n'}
                    <span style={{ color: 'rgba(255,255,255,0.2)' }}>{'// Application class\n'}</span>
                    <span style={{ color: '#A78BFA' }}>{'class '}</span>
                    <span style={{ color: '#10B981' }}>{'CogneraApp'}</span>
                    <span style={{ color: '#fff' }}>{' : Application() {'}</span>{'\n'}
                    {'    '}<span style={{ color: '#A78BFA' }}>{'override fun '}</span>
                    <span style={{ color: '#fff' }}>{'onCreate() {'}</span>{'\n'}
                    {'        '}<span style={{ color: '#A78BFA' }}>{'super'}</span>
                    <span style={{ color: '#fff' }}>{'.onCreate()'}</span>{'\n\n'}
                    {'        '}<span style={{ color: 'rgba(255,255,255,0.2)' }}>{'// Initialize behavioral intelligence\n'}</span>
                    {'        '}<span style={{ color: '#10B981' }}>{'CogneraSDK'}</span>
                    <span style={{ color: '#fff' }}>{'.initialize('}</span>{'\n'}
                    {'            '}<span style={{ color: '#A78BFA' }}>{'context'}</span>
                    <span style={{ color: '#fff' }}>{' = '}</span>
                    <span style={{ color: '#AAFF00' }}>{'this'}</span>
                    <span style={{ color: '#fff' }}>{','}</span>{'\n'}
                    {'            '}<span style={{ color: '#A78BFA' }}>{'apiKey'}</span>
                    <span style={{ color: '#fff' }}>{' = '}</span>
                    <span style={{ color: '#AAFF00' }}>{'"cg_prod_your_key_here"'}</span>{'\n'}
                    {'        '}<span style={{ color: '#fff' }}>{')'}</span>{'\n'}
                    {'    '}<span style={{ color: '#fff' }}>{'}'}</span>{'\n'}
                    <span style={{ color: '#fff' }}>{'}'}</span>
                  </code>
                </pre>
              </div>
            </div>
          </section>

          {/* BENTO ARCHITECTURE CARDS */}
          <section id="architecture">
            <div className="flex items-center gap-6 mb-16">
              <div className="w-16 h-16 rounded-[1.25rem] bg-white/5 border border-white/10 flex items-center justify-center">
                <GitBranch size={24} className="text-white/40" />
              </div>
              <div>
                <h2 className="text-white font-bold text-4xl tracking-tight leading-loose">Systems Architecture</h2>
                <p className="text-white/30 text-lg font-medium">Asynchronous, non-blocking, and multi-tenant safe.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Edge Privacy Logic',
                  desc: 'Behavioral signatures are hashed and anonymized directly within the client sandbox. Sensitive identifiers never transit the networking layer.',
                  color: '#10B981',
                },
                {
                  icon: Activity,
                  title: 'Off-Thread Pipelines',
                  desc: 'All capture logic occurs on a dedicated background Looper. We guarantee &lt;0.01% impact on frame render times across all device tiers.',
                  color: '#A78BFA',
                },
                {
                  icon: Database,
                  title: 'Adaptive Syncing',
                  desc: 'Telemetry batches are synced using intelligent backoff strategies. 2G/3G optimized with zero data-usage spikes during high-signal periods.',
                  color: '#06B6D4',
                },
                {
                  icon: Cpu,
                  title: 'Embedded Flag Engine',
                  desc: 'Rules are cached locally and evaluated in-process. Toggle features based on real-time behavior without waiting for a server round-trip.',
                  color: '#AAFF00',
                },
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -6 }}
                  className="surface-elevated p-12 group relative overflow-hidden rounded-[2.5rem] border-white/[0.04] hover:bg-white/[0.04] transition-all duration-500"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-10 group-hover:bg-[#AAFF00]/10 group-hover:border-[#AAFF00]/20 transition-all duration-500">
                    <item.icon size={26} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-white font-bold text-2xl mb-5 tracking-tight group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="text-white/35 text-[17px] leading-relaxed mb-0 group-hover:text-white/50 transition-colors">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ENGINEER ACTION SECTION */}
          <section>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="surface-elevated rounded-[3rem] p-16 md:p-24 border-white/[0.04] bg-gradient-to-br from-white/[0.03] to-transparent relative overflow-hidden shadow-2xl"
            >
              <div className="ambient-glow top-0 right-0 bg-[#AAFF00]/10" />
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
                <div className="max-w-xl text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-4 text-[#AAFF00] font-mono text-[11px] font-black uppercase tracking-[0.4em] mb-8">
                    <Cpu size={16} /> Scale Protocol
                  </div>
                  <h2 className="text-white font-bold text-4xl md:text-5xl tracking-tighter mb-8 leading-[1.1]">Enterprise Integration Hub</h2>
                  <p className="text-white/40 text-xl leading-relaxed mb-0 font-medium">
                    Deploy Cognera across complex multicore environments with 1-on-1 guidance from our implementation engineers.
                  </p>
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/company/contact"
                    className="btn-terminal-green h-20 px-14 rounded-2xl flex items-center justify-center gap-5 text-xl shadow-[0_0_50px_rgba(170,255,0,0.2)] group shrink-0"
                  >
                    Talk to Engineers
                    <ArrowUpRight size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </section>
        </article>
      </div>

      <Footer />
    </main>
  )
}
