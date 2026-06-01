'use client'

import { motion, Variants } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  Layers,
  Search,
  ShieldCheck,
  LineChart,
  Target,
  Activity,
  Terminal,
  Bell,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

export default function DashboardPreview({ className = '', dark = false }: { className?: string; dark?: boolean }) {

  const fadeInScale: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section
      className={`relative overflow-hidden ${className}`}
      style={{ background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}
    >
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.03) 0%, transparent 60%)' }}
      />

      <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-16 pb-20 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600 text-xs font-mono font-bold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse inline-block" />
            Production Environment
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Institutional-Grade Analytics.
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            No vanity metrics. Just high-fidelity behavioral signals, algorithmic intent scoring, and zero-PII user state monitoring in a unified command center.
          </p>
        </motion.div>

        {/* ENTERPRISE DASHBOARD UI */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInScale}
          className="w-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.08)] relative"
          style={{
            background: '#FFFFFF',
            border: '1px solid #E2E8F0',
          }}
        >
          {/* Window chrome bar */}
          <div className="h-10 w-full bg-slate-50 border-b border-slate-200/60 flex items-center justify-between px-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="text-[10px] font-mono text-slate-400">analytics.cognera.io / overview</div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
              <span className="text-[10px] font-mono text-slate-500">Active</span>
            </div>
          </div>

          <div className="flex min-h-[540px]">
            {/* SIDEBAR */}
            <aside className="hidden md:flex flex-col w-[220px] shrink-0 bg-slate-50 border-r border-slate-200/60">
              {/* Logo */}
              <div className="flex items-center gap-3 px-5 py-6">
                <div className="w-7 h-7 rounded bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center">
                  <Terminal size={14} className="text-[#2563EB]" />
                </div>
                <span className="font-semibold text-slate-800 text-sm tracking-wide">Cognera</span>
              </div>

              {/* Nav */}
              <div className="px-3 mb-6">
                <p className="px-3 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">Core</p>
                <nav className="space-y-0.5">
                  {[
                    { label: 'Overview', icon: LayoutDashboard, active: true },
                    { label: 'Intent Models', icon: Target },
                    { label: 'Cohorts', icon: Layers },
                    { label: 'Activity Streams', icon: Activity },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors ${item.active
                          ? 'bg-slate-200/60 text-[#2563EB]'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
                        }`}
                    >
                      <item.icon size={14} className={item.active ? 'text-[#2563EB]' : 'text-slate-400'} strokeWidth={2} />
                      <span className="text-[13px] font-medium">{item.label}</span>
                      {item.active && <div className="ml-auto w-1 h-1 rounded-full bg-[#2563EB]" />}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="px-3">
                <p className="px-3 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">Settings</p>
                <nav className="space-y-0.5">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer text-slate-600 hover:text-slate-900 hover:bg-slate-100/50">
                    <Users size={14} className="text-slate-400" />
                    <span className="text-[13px] font-medium">Team Access</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer text-slate-600 hover:text-slate-900 hover:bg-slate-100/50">
                    <ShieldCheck size={14} className="text-slate-400" />
                    <span className="text-[13px] font-medium">Compliance Logs</span>
                  </div>
                </nav>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col min-w-0 bg-white">
              {/* Top bar */}
              <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-slate-150 bg-white">
                <div className="flex items-center gap-3 md:gap-4">
                  <h1 className="text-sm md:text-base font-semibold text-slate-800">Platform Overview</h1>
                  <div className="hidden md:block h-4 w-px bg-slate-200" />
                  <span className="hidden md:flex text-[11px] font-mono text-slate-500 items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                    Real-time connection active
                  </span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="relative hidden sm:block">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      suppressHydrationWarning
                      className="bg-slate-50 border border-slate-200 rounded-md h-8 w-32 md:w-48 pl-9 pr-3 text-[12px] text-slate-700 outline-none focus:border-[#2563EB]/40 transition-colors"
                      placeholder="Search signals or IDs..."
                    />
                  </div>
                  <button
                    suppressHydrationWarning
                    className="relative w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-800 transition-colors">
                    <Bell size={16} />
                    <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                  </button>
                </div>
              </header>

              {/* Dashboard Canvas */}
              <div className="flex-1 p-4 md:p-8 overflow-y-auto overflow-x-hidden">

                {/* Metrics Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
                  {[
                    { label: 'Active Sessions', val: '24,192', delta: '+12.5%', up: true },
                    { label: 'Avg Intent Score', val: '86.4', delta: '+2.1%', up: true },
                    { label: 'Fatigue Drop-offs', val: '1.2%', delta: '-0.4%', up: false },
                    { label: 'Compliance Score', val: '100%', delta: '0.0%', up: true, static: true },
                  ].map((s, i) => (
                    <div key={i} className="bg-white border border-slate-200/80 rounded-xl p-4 transition-all duration-300 hover:border-[#2563EB]/30 hover:shadow-[0_4px_16px_rgba(15,23,42,0.04)] group">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-mono text-slate-450 uppercase tracking-wider">{s.label}</span>
                        {s.delta && (
                          <span className={`flex items-center text-[10px] font-bold ${s.up ? 'text-[#10B981]' : 'text-rose-500'}`}>
                            {s.up ? <ArrowUpRight size={10} className="mr-0.5" /> : <ArrowDownRight size={10} className="mr-0.5" />}
                            {s.delta}
                          </span>
                        )}
                        {s.static && <ShieldCheck size={12} className="text-[#10B981]/80" />}
                      </div>
                      <p className="text-xl font-bold text-slate-800 tracking-tight group-hover:text-[#2563EB] transition-colors">{s.val}</p>
                    </div>
                  ))}
                </div>

                {/* Main Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">

                  {/* Large Chart Area */}
                  <div className="lg:col-span-2 bg-slate-50/50 border border-slate-200/60 rounded-xl p-6 relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-800 mb-1">Cohort Signal Strength</h3>
                        <p className="text-xs text-slate-455">Real-time session velocity vs. behavioral intent index</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          suppressHydrationWarning
                          className="px-3 py-1.5 rounded border border-slate-200 text-xs text-slate-600 hover:bg-slate-100 transition-colors">7D</button>
                        <button
                          suppressHydrationWarning
                          className="px-3 py-1.5 rounded bg-white text-xs text-slate-850 border border-slate-200 shadow-sm font-semibold">24H</button>
                      </div>
                    </div>

                    <div className="h-48 w-full relative flex items-end px-2 overflow-x-auto scrollbar-hide">
                      <div className="flex-shrink-0 flex items-end h-full min-w-[400px] w-full relative">
                        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[8px] font-mono text-slate-400 py-1">
                          <span>100%</span>
                          <span>75%</span>
                          <span>50%</span>
                          <span>25%</span>
                          <span>0%</span>
                        </div>

                        <div className="absolute inset-0 left-8 flex flex-col justify-between pointer-events-none py-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="w-full h-px bg-slate-200/40" />
                          ))}
                        </div>

                        <div className="flex-1 ml-8 h-full relative flex items-end justify-between gap-1">
                          {[35, 45, 30, 55, 65, 40, 50, 75, 60, 45, 55, 85, 70, 40, 50, 65, 80, 55, 45, 60].map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              whileInView={{ height: `${h}%` }}
                              transition={{ duration: 0.8, delay: i * 0.02 }}
                              className="flex-1 min-w-[2px] bg-slate-200/60 rounded-t-sm"
                            />
                          ))}

                          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 100" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
                                <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <motion.path
                              initial={{ pathLength: 0, opacity: 0 }}
                              whileInView={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 2, ease: "linear" }}
                              d="M0,70 L20,65 L40,75 L60,50 L80,45 L100,55 L120,40 L140,30 L160,50 L180,55 L200,35 L220,25 L240,45 L260,50 L280,30 L300,15 L320,35 L340,40 L360,20 L380,25 L400,10"
                              fill="none"
                              stroke="#2563EB"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            {[140, 300, 400].map((x, i) => (
                              <motion.circle
                                key={i}
                                cx={x}
                                cy={x === 140 ? 30 : x === 300 ? 15 : 10}
                                r="2"
                                fill="#2563EB"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 2 }}
                              >
                                <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
                              </motion.circle>
                            ))}
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-4 text-[9px] font-mono uppercase tracking-widest text-slate-400 ml-8">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm bg-slate-200" />
                        <span>Session Density</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-0.5 bg-[#2563EB]" />
                        <span>Behavioral Intent Index</span>
                      </div>
                    </div>
                  </div>

                  {/* Segment Distribution */}
                  <div className="bg-slate-50/50 border border-slate-200/60 rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-slate-800 mb-6">Active State Distribution</h3>
                    <div className="space-y-5">
                      {[
                        { label: 'Deep Engagement', pct: 45, color: '#2563EB' },
                        { label: 'Exploration', pct: 32, color: '#60A5FA' },
                        { label: 'Passive/Distracted', pct: 18, color: '#E2E8F0' },
                        { label: 'Friction Detected', pct: 5, color: '#EF4444' },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-xs mb-2">
                            <span className="text-slate-600">{item.label}</span>
                            <span className="text-slate-500 font-mono">{item.pct}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${item.pct}%` }}
                              transition={{ duration: 1, delay: i * 0.1 }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </motion.div>

        {/* Trust strip */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-12 opacity-80">
          {[
            { icon: ShieldCheck, label: 'Zero-PII Architecture' },
            { icon: Activity, label: 'Sub-10ms Latency' },
            { icon: LineChart, label: 'Enterprise Grade' },
          ].map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-2">
              <Icon size={14} className="text-slate-400" />
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
