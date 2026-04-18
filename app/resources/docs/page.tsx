'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import {
  BookOpen, Code2, Layers, Smartphone, CheckCircle2,
  ChevronRight, Search, Copy, Terminal, Cpu, Zap,
  ArrowUpRight, Sparkles, ShieldCheck, GitBranch,
  Database, Activity, Check,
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

  const handleCopy = async () => {
    await navigator.clipboard.writeText(codeSnippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen" style={{ background: '#06111E', fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      {/* ─── HEADER ─── */}
      <section className="relative overflow-hidden pt-36 pb-16" style={{ background: 'linear-gradient(180deg, #081828 0%, #06111E 100%)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.12) 0%, transparent 70%)' }} />

        <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
              <div>
                <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.24em] px-4 py-1.5 rounded-full mb-7"
                  style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#10B981' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse inline-block" />
                  Docs v2.4.2 · Updated April 2026
                </span>
                <h1 className="text-white font-bold leading-none mb-5"
                  style={{ fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '-0.036em' }}>
                  The Engineering{' '}
                  <span style={{
                    background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>
                    Manifesto.
                  </span>
                </h1>
                <p className="text-[15px] leading-relaxed max-w-xl" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  Implementation architecture for high-resolution behavioral intelligence. Designed for mobile-first teams building for India.
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full max-w-sm">
                <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'rgba(255,255,255,0.3)' }} />
                <input type="text" value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search protocols & APIs…"
                  className="w-full pl-11 pr-16 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#fff',
                  }}
                  onFocus={e => { e.currentTarget.style.borderColor = 'rgba(16,185,129,0.4)' }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-mono px-2 py-0.5 rounded"
                  style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.3)' }}>⌘K</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 3-COLUMN LAYOUT ─── */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-16 flex gap-12">

        {/* LEFT SIDEBAR */}
        <aside className="hidden lg:block w-[220px] shrink-0 sticky top-24 h-fit">
          <div className="space-y-8">
            {sidebarNav.map((section, idx) => (
              <div key={idx}>
                <p className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] mb-3"
                  style={{ color: 'rgba(255,255,255,0.28)' }}>
                  {section.title}
                </p>
                <ul className="space-y-0.5">
                  {section.links.map((link, i) => {
                    const isActive = activeSection === link.href.replace('#', '')
                    return (
                      <li key={i}>
                        <button
                          onClick={() => setActiveSection(link.href.replace('#', ''))}
                          className="w-full text-left px-3 py-2 rounded-lg text-[13px] transition-all duration-200 flex items-center justify-between group"
                          style={{
                            background: isActive ? 'rgba(16,185,129,0.1)' : 'transparent',
                            color: isActive ? '#10B981' : 'rgba(255,255,255,0.45)',
                            fontWeight: isActive ? 600 : 400,
                          }}
                        >
                          {link.name}
                          {isActive && <ChevronRight size={12} />}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <article className="flex-1 min-w-0 space-y-20">

          {/* QUICK START */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <Zap size={18} style={{ color: '#10B981' }} />
              </div>
              <div>
                <h2 className="text-white font-bold text-[22px]" style={{ letterSpacing: '-0.015em' }}>
                  Quick Start
                </h2>
                <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  Get behavioral signals flowing in under 5 minutes
                </p>
              </div>
            </div>

            {/* SDK Cards */}
            <div className="grid md:grid-cols-3 gap-4 mb-10">
              {sdks.map((sdk, i) => (
                <motion.div key={i} whileHover={{ y: -4, scale: 1.01 }} transition={{ duration: 0.25 }}
                  className="p-6 rounded-2xl cursor-pointer transition-all duration-300 group"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${sdk.accentColor}18` }}>
                    <sdk.icon size={18} style={{ color: sdk.accentColor }} />
                  </div>
                  <h4 className="text-white font-bold text-[15px] mb-1">{sdk.name}</h4>
                  <p className="text-[10px] font-mono mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>{sdk.lang}</p>
                  <code className="text-[11px] font-mono block px-3 py-2 rounded-lg"
                    style={{ background: 'rgba(0,0,0,0.3)', color: sdk.accentColor, wordBreak: 'break-all' }}>
                    {sdk.cmd}
                  </code>
                </motion.div>
              ))}
            </div>
          </section>

          {/* CODE TERMINAL */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(170,255,0,0.1)', border: '1px solid rgba(170,255,0,0.18)' }}>
                <Terminal size={18} style={{ color: '#AAFF00' }} />
              </div>
              <div>
                <h2 className="text-white font-bold text-[22px]" style={{ letterSpacing: '-0.015em' }}>
                  SDK Initialization
                </h2>
                <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  Android (Kotlin) — 3 lines of production code
                </p>
              </div>
            </div>

            {/* Code block */}
            <div className="rounded-2xl overflow-hidden group/term"
              style={{ background: '#020A14', border: '1px solid rgba(255,255,255,0.08)' }}>
              {/* Terminal chrome */}
              <div className="flex items-center justify-between px-6 py-4"
                style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => (
                      <div key={i} className="w-3 h-3 rounded-full opacity-50 group-hover/term:opacity-100 transition-opacity"
                        style={{ background: c }} />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    build.gradle (:app) &amp; Application.kt
                  </span>
                </div>
                <button onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono transition-all"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#fff' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.5)' }}
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="flex items-center gap-1.5" style={{ color: '#10B981' }}>
                        <Check size={11} /> Copied!
                      </motion.span>
                    ) : (
                      <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="flex items-center gap-1.5">
                        <Copy size={11} /> Copy
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <pre className="p-8 overflow-x-auto text-[13px] leading-7 font-mono">
                <code>
                  <span style={{ color: 'rgba(255,255,255,0.25)' }}>{'// build.gradle (:app)\n'}</span>
                  <span style={{ color: '#A78BFA' }}>{'dependencies {'}</span>{'\n'}
                  {'    '}<span style={{ color: '#10B981' }}>{'implementation'}</span>{' '}
                  <span style={{ color: '#AAFF00' }}>{'"com.cognera:sdk:2.4.0"'}</span>{'\n'}
                  <span style={{ color: '#A78BFA' }}>{'}'}</span>{'\n\n'}
                  <span style={{ color: 'rgba(255,255,255,0.25)' }}>{'// Application class\n'}</span>
                  <span style={{ color: '#A78BFA' }}>{'class '}</span>
                  <span style={{ color: '#10B981' }}>{'CogneraApp'}</span>
                  <span style={{ color: '#fff' }}>{' : Application() {'}</span>{'\n'}
                  {'    '}<span style={{ color: '#A78BFA' }}>{'override fun '}</span>
                  <span style={{ color: '#fff' }}>{'onCreate() {'}</span>{'\n'}
                  {'        '}<span style={{ color: '#A78BFA' }}>{'super'}</span>
                  <span style={{ color: '#fff' }}>{'.onCreate()'}</span>{'\n\n'}
                  {'        '}<span style={{ color: 'rgba(255,255,255,0.25)' }}>{'// Initialize behavioral intelligence\n'}</span>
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
          </section>

          {/* ARCHITECTURE */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(167,139,250,0.12)', border: '1px solid rgba(167,139,250,0.2)' }}>
                <GitBranch size={18} style={{ color: '#A78BFA' }} />
              </div>
              <div>
                <h2 className="text-white font-bold text-[22px]" style={{ letterSpacing: '-0.015em' }}>
                  Architecture
                </h2>
                <p className="text-[13px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  Zero main-thread impact. Battery and bandwidth optimized.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Edge Privacy Layer',
                  desc: 'PII is stripped at the device edge before any byte leaves the app. We receive only anonymised behavioral events — your users\' identities never reach our servers.',
                  color: '#10B981',
                },
                {
                  icon: Activity,
                  title: 'Non-Blocking Signal Capture',
                  desc: 'The SDK runs on a dedicated background thread with its own Looper. Behavioral capture never touches the main thread — zero UI jank guaranteed.',
                  color: '#A78BFA',
                },
                {
                  icon: Database,
                  title: 'Intelligent Batch Sync',
                  desc: 'The SDK batches signals locally and syncs during network idle + CPU rest periods. Optimized for battery life and low-bandwidth environments common in India.',
                  color: '#06B6D4',
                },
                {
                  icon: Cpu,
                  title: 'In-Process Flag Evaluation',
                  desc: 'Feature flags are evaluated client-side using a cached rule set — no network round trip required. Latency is under 50ms, including on 2G connections.',
                  color: '#AAFF00',
                },
              ].map((item, i) => (
                <motion.div key={i} whileHover={{ y: -3 }} transition={{ duration: 0.25 }}
                  className="group p-7 rounded-2xl transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-[1.08] transition-transform duration-300"
                    style={{ background: `${item.color}14`, border: `1px solid ${item.color}22` }}>
                    <item.icon size={17} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-white font-bold text-[16px] mb-2.5" style={{ letterSpacing: '-0.01em' }}>
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.46)' }}>
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ENTERPRISE CTA */}
          <section>
            <div className="rounded-2xl p-10 md:p-14 relative overflow-hidden"
              style={{ background: '#081828', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[100px]"
                style={{ background: 'rgba(16,185,129,0.15)' }} />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <Sparkles size={24} style={{ color: '#AAFF00' }} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-[20px] mb-2" style={{ letterSpacing: '-0.015em' }}>
                      Enterprise Onboarding
                    </h3>
                    <p className="text-[14px] leading-relaxed max-w-lg" style={{ color: 'rgba(255,255,255,0.42)' }}>
                      Regulated environment? Our protocol engineers deliver targeted integration services for FinTech, Healthcare, and EdTech verticals.
                    </p>
                  </div>
                </div>
                <Link href="/contact-sales"
                  className="inline-flex items-center gap-2 font-bold text-[12px] tracking-[0.1em] uppercase px-8 py-4 rounded-xl transition-all hover:opacity-90 shrink-0"
                  style={{ background: '#AAFF00', color: '#06111E' }}>
                  Talk to Engineers <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </section>
        </article>

        {/* RIGHT TOC */}
        <aside className="hidden xl:block w-[200px] shrink-0 sticky top-24 h-fit">
          <p className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] mb-5"
            style={{ color: 'rgba(255,255,255,0.25)' }}>On this page</p>
          <ul className="space-y-3 border-l" style={{ borderColor: 'rgba(255,255,255,0.06)', paddingLeft: '16px' }}>
            {[
              { label: 'Quick Start', active: true },
              { label: 'SDK Initialization' },
              { label: 'Architecture' },
              { label: 'Edge Privacy' },
              { label: 'Enterprise' },
            ].map((t, i) => (
              <li key={i} className="text-[13px] cursor-pointer transition-colors duration-200"
                style={{ color: t.active ? '#10B981' : 'rgba(255,255,255,0.38)', fontWeight: t.active ? 600 : 400 }}>
                {t.label}
              </li>
            ))}
          </ul>

          {/* Status widget */}
          <div className="mt-8 p-5 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] mb-3"
              style={{ color: '#10B981' }}>System Status</p>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-[12px] text-white font-medium">All systems live</span>
            </div>
            <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.32)' }}>
              SDK Node 12.A-4 operational. Updated bi-weekly.
            </p>
          </div>
        </aside>
      </div>

      <Footer />
    </main>
  )
}
