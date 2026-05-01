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
  ArrowDownRight,
  Filter
} from 'lucide-react'

export default function DashboardPreview({ className = '', dark = true }: { className?: string; dark?: boolean }) {

  const fadeInScale: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section
      className={`relative overflow-hidden ${className}`}
      style={{ background: '#030A14' }}
    >
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(170,255,0,0.06) 0%, transparent 60%)' }}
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
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#AAFF00]/30 bg-[#AAFF00]/10 text-[#AAFF00] text-xs font-mono font-bold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse inline-block" />
            Production Environment
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Institutional-Grade Analytics.
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            No vanity metrics. Just high-fidelity behavioral signals, algorithmic intent scoring, and zero-PII user state tracking in a unified command center.
          </p>
        </motion.div>

        {/* ─── ENTERPRISE DASHBOARD UI ─── */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInScale}
          className="w-full rounded-2xl overflow-hidden shadow-2xl relative"
          style={{
            background: '#0B121C',
            border: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 40px 100px -20px rgba(0,0,0,0.8), 0 0 0 1px rgba(170,255,0,0.08)',
          }}
        >
          {/* Window chrome bar */}
          <div className="h-10 w-full bg-[#060D14] border-b border-white/[0.04] flex items-center justify-between px-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="text-[10px] font-mono text-slate-500">analytics.cognera.io / overview</div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
              <span className="text-[10px] font-mono text-slate-500">Active</span>
            </div>
          </div>

          <div className="flex min-h-[540px]">
            {/* ─── SIDEBAR ─── */}
            <aside className="hidden md:flex flex-col w-[220px] shrink-0 bg-[#060D14] border-r border-white/[0.04]">
              {/* Logo */}
              <div className="flex items-center gap-3 px-5 py-6">
                <div className="w-7 h-7 rounded bg-[#AAFF00]/10 border border-[#AAFF00]/20 flex items-center justify-center">
                  <Terminal size={14} className="text-[#AAFF00]" />
                </div>
                <span className="font-semibold text-white text-sm tracking-wide">Cognera</span>
              </div>

              {/* Nav */}
              <div className="px-3 mb-6">
                <p className="px-3 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2">Core</p>
                <nav className="space-y-0.5">
                  {[
                    { label: 'Overview', icon: LayoutDashboard, active: true },
                    { label: 'Intent Models', icon: Target },
                    { label: 'Cohorts', icon: Layers },
                    { label: 'Activity Streams', icon: Activity },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors ${
                        item.active 
                          ? 'bg-white/5 text-white' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
                      }`}
                    >
                      <item.icon size={14} className={item.active ? 'text-[#AAFF00]' : 'text-slate-500'} strokeWidth={2} />
                      <span className="text-[13px] font-medium">{item.label}</span>
                      {item.active && <div className="ml-auto w-1 h-1 rounded-full bg-[#AAFF00]" />}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="px-3">
                <p className="px-3 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2">Settings</p>
                <nav className="space-y-0.5">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer text-slate-400 hover:text-slate-200">
                    <Users size={14} className="text-slate-500" />
                    <span className="text-[13px] font-medium">Team Access</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer text-slate-400 hover:text-slate-200">
                    <ShieldCheck size={14} className="text-slate-500" />
                    <span className="text-[13px] font-medium">Compliance Logs</span>
                  </div>
                </nav>
              </div>
            </aside>

            {/* ─── MAIN CONTENT ─── */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#0B121C]">
              {/* Top bar */}
              <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-white/[0.04] bg-[#0B121C]">
                <div className="flex items-center gap-3 md:gap-4">
                  <h1 className="text-sm md:text-base font-semibold text-white">Platform Overview</h1>
                  <div className="hidden md:block h-4 w-px bg-white/10" />
                  <span className="hidden md:flex text-[11px] font-mono text-slate-400 items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00]" />
                    Real-time connection active
                  </span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="relative hidden sm:block">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      suppressHydrationWarning
                      className="bg-black/20 border border-white/10 rounded-md h-8 w-32 md:w-48 pl-9 pr-3 text-[12px] text-slate-300 outline-none focus:border-[#AAFF00]/50 transition-colors"
                      placeholder="Search signals or IDs..."
                    />
                  </div>
                  <button
                    suppressHydrationWarning
                    className="relative w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                    <Bell size={16} />
                    <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-[#AAFF00]" />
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
                        <div key={i} className="glass-dark border border-white/[0.04] rounded-xl p-4 transition-all duration-300 hover:border-[#AAFF00]/20 group">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{s.label}</span>
                            {s.delta && (
                              <span className={`flex items-center text-[10px] font-bold ${s.up ? 'text-[#AAFF00]' : 'text-rose-400'}`}>
                                {s.up ? <ArrowUpRight size={10} className="mr-0.5" /> : <ArrowDownRight size={10} className="mr-0.5" />}
                                {s.delta}
                              </span>
                            )}
                            {s.static && <ShieldCheck size={12} className="text-[#AAFF00]/60" />}
                          </div>
                          <p className="text-xl font-bold text-white tracking-tight group-hover:text-[#AAFF00] transition-colors">{s.val}</p>
                        </div>
                  ))}
                </div>

                {/* Main Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
                  
                  {/* Large Chart Area */}
                  <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.04] rounded-xl p-6 relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="text-sm font-semibold text-white mb-1">Cohort Signal Strength</h3>
                        <p className="text-xs text-slate-400">Real-time session velocity vs. behavioral intent index</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          suppressHydrationWarning
                          className="px-3 py-1.5 rounded border border-white/10 text-xs text-slate-300 hover:bg-white/5 transition-colors">7D</button>
                        <button
                          suppressHydrationWarning
                          className="px-3 py-1.5 rounded bg-white/10 text-xs text-white border border-white/5">24H</button>
                      </div>
                    </div>
                    
                    {/* Simulated Professional Chart */}
                    <div className="h-48 w-full relative flex items-end px-2">
                      {/* Y-Axis Labels */}
                      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[8px] font-mono text-slate-600 py-1">
                        <span>100%</span>
                        <span>75%</span>
                        <span>50%</span>
                        <span>25%</span>
                        <span>0%</span>
                      </div>

                      {/* Grid lines */}
                      <div className="absolute inset-0 left-8 flex flex-col justify-between pointer-events-none py-1">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div key={i} className="w-full h-px bg-white/[0.02]" />
                        ))}
                      </div>

                      {/* Bars & Line Container */}
                      <div className="flex-1 ml-8 h-full relative flex items-end justify-between gap-1">
                        {/* Background Bars (Session Volume) */}
                        {[35, 45, 30, 55, 65, 40, 50, 75, 60, 45, 55, 85, 70, 40, 50, 65, 80, 55, 45, 60].map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            whileInView={{ height: `${h}%` }}
                            transition={{ duration: 0.8, delay: i * 0.02 }}
                            className="flex-1 min-w-[2px] bg-white/[0.03] rounded-t-sm"
                          />
                        ))}

                        {/* Foreground Line (Intent Index) */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 100" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#AAFF00" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="#AAFF00" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <motion.path
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 2, ease: "linear" }}
                            d="M0,70 L20,65 L40,75 L60,50 L80,45 L100,55 L120,40 L140,30 L160,50 L180,55 L200,35 L220,25 L240,45 L260,50 L280,30 L300,15 L320,35 L340,40 L360,20 L380,25 L400,10"
                            fill="none"
                            stroke="#AAFF00"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Pulsing Dots for Milestones */}
                          {[140, 300, 400].map((x, i) => (
                            <motion.circle
                              key={i}
                              cx={x}
                              cy={x === 140 ? 30 : x === 300 ? 15 : 10}
                              r="2"
                              fill="#AAFF00"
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
                    {/* Legend */}
                    <div className="mt-4 flex items-center gap-4 text-[9px] font-mono uppercase tracking-widest text-slate-500 ml-8">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-sm bg-white/10" />
                        <span>Session Density</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-0.5 bg-[#AAFF00]" />
                        <span>Behavioral Intent Index</span>
                      </div>
                    </div>
                  </div>

                  {/* Segment Distribution */}
                  <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-white mb-6">Active State Distribution</h3>
                    <div className="space-y-5">
                      {[
                        { label: 'Deep Engagement', pct: 45, color: '#AAFF00' },
                        { label: 'Exploration', pct: 32, color: 'rgba(170,255,0,0.5)' },
                        { label: 'Passive/Distracted', pct: 18, color: 'rgba(255,255,255,0.3)' },
                        { label: 'Friction Detected', pct: 5, color: '#F43F5E' },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-xs mb-2">
                            <span className="text-slate-300">{item.label}</span>
                            <span className="text-slate-400 font-mono">{item.pct}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/[0.04] rounded-full overflow-hidden">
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

                {/* Data Table
                <div className="glass-dark border border-white/[0.04] rounded-xl overflow-hidden shadow-2xl">
                  <div className="px-4 md:px-6 py-4 border-b border-white/[0.04] flex justify-between items-center bg-white/[0.01]">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#AAFF00] animate-pulse" />
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">Real-time Behavioral Streams</h3>
                    </div>
                    <button className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
                      <Filter size={10} />
                      Filter Stream
                    </button>
                  </div>
                  <div className="w-full overflow-x-auto pb-2">
                    <div className="min-w-[500px]">
                      <div className="grid grid-cols-12 px-4 md:px-6 py-3 border-b border-white/[0.02] text-[9px] font-mono text-slate-600 uppercase tracking-[0.2em]">
                        <div className="col-span-3">Session Hash</div>
                        <div className="col-span-3">Platform</div>
                        <div className="col-span-3">Intent Index</div>
                        <div className="col-span-3 text-right">State</div>
                      </div>
                      {[
                        { id: 'usr_8f92a...4b1', plat: 'Web · Chromium', score: '92', stat: 'Flow State', color: '#AAFF00' },
                        { id: 'usr_3a21c...9d2', plat: 'iOS · Native', score: '88', stat: 'Active', color: '#AAFF00' },
                        { id: 'usr_7b66e...1f8', plat: 'Web · Safari', score: '41', stat: 'Passive', color: '#94A3B8' },
                        { id: 'usr_9c44d...2a5', plat: 'Android · Native', score: '12', stat: 'Friction', color: '#F43F5E' },
                      ].map((row, i) => (
                        <div key={i} className="grid grid-cols-12 px-4 md:px-6 py-3.5 border-b border-white/[0.01] text-[11px] hover:bg-white/[0.02] transition-all duration-200 items-center group">
                          <div className="col-span-3 font-mono text-slate-500 group-hover:text-slate-300 transition-colors">{row.id}</div>
                          <div className="col-span-3 text-slate-400 font-medium group-hover:text-slate-200 transition-colors">{row.plat}</div>
                          <div className="col-span-3 flex items-center gap-3">
                            <div className="w-16 h-1 bg-white/[0.05] rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${row.score}%` }}
                                className="h-full rounded-full" 
                                style={{ backgroundColor: row.color }} 
                              />
                            </div>
                            <span className="font-mono text-slate-500 text-[10px]">{row.score}</span>
                          </div>
                          <div className="col-span-3 text-right flex justify-end">
                            <span className="px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider" style={{ backgroundColor: `${row.color}15`, color: row.color, border: `1px solid ${row.color}20` }}>
                              {row.stat}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div> */}

              </div>
            </main>
          </div>
        </motion.div>

        {/* Trust strip */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-12 opacity-60">
          {[
            { icon: ShieldCheck, label: 'Zero-PII Architecture' },
            { icon: Activity, label: 'Sub-10ms Latency' },
            { icon: LineChart, label: 'Enterprise Grade' },
          ].map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-2">
              <Icon size={14} className="text-slate-400" />
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
