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

export default function DashboardPreview({ className = '', dark = true }: { className?: string; dark?: boolean }) {

  const fadeInScale: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section
      className={`relative overflow-hidden ${className}`}
      style={{ background: '#090D16', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '80px' }}
    >

      {/* Ambient background glow orbs */}
      <div
        className="absolute top-24 left-1/4 w-[600px] h-[400px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,124,255,0.06) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-24 right-1/4 w-[500px] h-[350px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1360px] mx-auto px-6 md:px-12 pt-40 pb-20 relative z-20">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[10px] font-mono font-bold tracking-widest uppercase mb-6"
            style={{
              background: 'rgba(79,124,255,0.06)',
              borderColor: 'rgba(79,124,255,0.2)',
              color: '#F5F7FF',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F7CFF] animate-pulse inline-block" />
            Production Environment
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-[#F5F7FF]" style={{ letterSpacing: '-0.025em' }}>
            Institutional-Grade Analytics.
          </h2>
          <p className="text-[#9CA3AF] text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            No vanity metrics. Just high-fidelity behavioral signals, algorithmic intent scoring, and zero-PII user state monitoring in a unified command center.
          </p>
        </motion.div>

        {/* ENTERPRISE DASHBOARD UI */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInScale}
          className="w-full rounded-3xl overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.4),_0_0_50px_rgba(79,124,255,0.03)] relative"
          style={{
            background: '#151821',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Window chrome bar */}
          <div
            className="h-12 w-full flex items-center justify-between px-5"
            style={{
              background: '#11141C',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57] opacity-80" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E] opacity-80" />
              <div className="w-3 h-3 rounded-full bg-[#28C840] opacity-80" />
            </div>
            <div className="text-[10px] font-mono text-[#6B7280]">analytics.cognera.io / overview</div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4F7CFF] animate-pulse" />
              <span className="text-[10px] font-mono text-[#9CA3AF]">Active</span>
            </div>
          </div>

          <div className="flex min-h-[580px]">
            {/* SIDEBAR */}
            <aside
              className="hidden md:flex flex-col w-[230px] shrink-0"
              style={{
                background: '#11141C',
                borderRight: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 px-6 py-6">
                <div className="w-7 h-7 rounded bg-[#4F7CFF]/10 border border-[#4F7CFF]/25 flex items-center justify-center">
                  <Terminal size={14} className="text-[#4F7CFF]" />
                </div>
                <span className="font-semibold text-[#F5F7FF] text-sm tracking-wide">Cognera</span>
              </div>

              {/* Nav */}
              <div className="px-4 mb-6">
                <p className="px-3 text-[10px] font-mono font-bold text-[#6B7280] uppercase tracking-widest mb-2.5">Core</p>
                <nav className="space-y-1">
                  {[
                    { label: 'Overview', icon: LayoutDashboard, active: true },
                    { label: 'Intent Models', icon: Target },
                    { label: 'Cohorts', icon: Layers },
                    { label: 'Activity Streams', icon: Activity },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${item.active
                        ? 'text-[#F5F7FF] shadow-[0_0_12px_rgba(79,124,255,0.08)]'
                        : 'text-[#9CA3AF] hover:text-[#F5F7FF] hover:bg-white/[0.02]'
                        }`}
                      style={item.active ? {
                        background: 'rgba(79,124,255,0.12)',
                        border: '1px solid rgba(79,124,255,0.22)',
                      } : {
                        border: '1px solid transparent'
                      }}
                    >
                      <item.icon size={14} className={item.active ? 'text-[#4F7CFF]' : 'text-[#6B7280]'} strokeWidth={2} />
                      <span className="text-[13px] font-medium">{item.label}</span>
                      {item.active && <div className="ml-auto w-1 h-1 rounded-full bg-[#4F7CFF] shadow-[0_0_8px_#4F7CFF]" />}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="px-4">
                <p className="px-3 text-[10px] font-mono font-bold text-[#6B7280] uppercase tracking-widest mb-2.5">Settings</p>
                <nav className="space-y-1">
                  <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-[#9CA3AF] hover:text-[#F5F7FF] hover:bg-white/[0.02] transition-all border border-transparent">
                    <Users size={14} className="text-[#6B7280]" />
                    <span className="text-[13px] font-medium">Team Access</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-[#9CA3AF] hover:text-[#F5F7FF] hover:bg-white/[0.02] transition-all border border-transparent">
                    <ShieldCheck size={14} className="text-[#6B7280]" />
                    <span className="text-[13px] font-medium">Compliance Logs</span>
                  </div>
                </nav>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#151821]">
              {/* Top bar */}
              <header
                className="h-16 flex items-center justify-between px-6 md:px-8"
                style={{
                  background: 'rgba(17,20,28,0.85)',
                  backdropFilter: 'blur(16px)',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <h1 className="text-sm md:text-base font-semibold text-[#F5F7FF]">Platform Overview</h1>
                  <div className="hidden md:block h-4 w-px bg-white/5" />
                  <span className="hidden md:flex text-[11px] font-mono text-[#9CA3AF] items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F7CFF] shadow-[0_0_6px_#4F7CFF]" />
                    Real-time connection active
                  </span>
                </div>
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="relative hidden sm:block">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                    <input
                      suppressHydrationWarning
                      className="rounded-lg h-8 w-32 md:w-48 pl-9 pr-3 text-[12px] text-[#F5F7FF] placeholder:text-[#6B7280] outline-none focus:border-[#4F7CFF]/30 transition-colors"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.05)',
                      }}
                      placeholder="Search signals or IDs..."
                    />
                  </div>
                  <button
                    suppressHydrationWarning
                    className="relative w-8 h-8 flex items-center justify-center text-[#9CA3AF] hover:text-[#F5F7FF] transition-colors">
                    <Bell size={16} />
                    <span className="absolute top-1.5 right-2.5 w-1.5 h-1.5 rounded-full bg-[#4F7CFF] shadow-[0_0_6px_#4F7CFF]" />
                  </button>
                </div>
              </header>

              {/* Dashboard Canvas */}
              <div className="flex-1 p-6 md:p-8 overflow-y-auto overflow-x-hidden">

                {/* Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                  {[
                    { label: 'Active Sessions', val: '24,192', delta: '+12.5%', up: true },
                    { label: 'Avg Intent Score', val: '86.4', delta: '+2.1%', up: true },
                    { label: 'Fatigue Drop-offs', val: '1.2%', delta: '-0.4%', up: false },
                    { label: 'Compliance Score', val: '100%', delta: '0.0%', up: true, static: true },
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="transition-all duration-300 hover:border-[#4F7CFF]/30 hover:shadow-[0_15px_40px_rgba(0,0,0,0.22),_0_0_15px_rgba(79,124,255,0.04)] hover:-translate-y-0.5 group"
                      style={{
                        background: 'rgba(28, 33, 45, 0.9)',
                        backdropFilter: 'blur(18px)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '20px',
                        padding: '24px 20px',
                      }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-[10px] font-mono text-[#6B7280] uppercase tracking-wider">{s.label}</span>
                        {s.delta && !s.static && (
                          <span className={`flex items-center text-[10px] font-bold ${s.up ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                            {s.up ? <ArrowUpRight size={10} className="mr-0.5" /> : <ArrowDownRight size={10} className="mr-0.5" />}
                            {s.delta}
                          </span>
                        )}
                        {s.static && <ShieldCheck size={12} className="text-[#22C55E]" />}
                      </div>
                      <p className="text-2xl font-bold text-[#F5F7FF] tracking-tight group-hover:text-[#4F7CFF] transition-colors">{s.val}</p>
                    </div>
                  ))}
                </div>

                {/* Main Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

                  {/* Large Chart Area */}
                  <div
                    className="lg:col-span-2 relative overflow-hidden transition-all duration-300 hover:border-[#4F7CFF]/20"
                    style={{
                      background: 'rgba(28, 33, 45, 0.9)',
                      backdropFilter: 'blur(18px)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '20px',
                      padding: '24px',
                    }}
                  >
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="text-sm font-semibold text-[#F5F7FF] mb-1">Cohort Signal Strength</h3>
                        <p className="text-xs text-[#9CA3AF]">Real-time session velocity vs. behavioral intent index</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          suppressHydrationWarning
                          className="px-3 py-1.5 rounded border border-white/5 text-xs text-[#9CA3AF] hover:bg-white/[0.02] transition-colors">7D</button>
                        <button
                          suppressHydrationWarning
                          className="px-3 py-1.5 rounded bg-[#4F7CFF]/15 text-xs text-[#F5F7FF] border border-[#4F7CFF]/25 shadow-[0_0_10px_rgba(79,124,255,0.1)] font-semibold">24H</button>
                      </div>
                    </div>

                    <div className="h-48 w-full relative flex items-end px-2 overflow-x-auto scrollbar-hide">
                      <div className="flex-shrink-0 flex items-end h-full min-w-[400px] w-full relative">
                        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[8px] font-mono text-[#6B7280] py-1">
                          <span>100%</span>
                          <span>75%</span>
                          <span>50%</span>
                          <span>25%</span>
                          <span>0%</span>
                        </div>

                        <div className="absolute inset-0 left-8 flex flex-col justify-between pointer-events-none py-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="w-full h-px bg-white/[0.04]" />
                          ))}
                        </div>

                        <div className="flex-1 ml-8 h-full relative flex items-end justify-between gap-1.5">
                          {[35, 45, 30, 55, 65, 40, 50, 75, 60, 45, 55, 85, 70, 40, 50, 65, 80, 55, 45, 60].map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              whileInView={{ height: `${h}%` }}
                              transition={{ duration: 0.8, delay: i * 0.02 }}
                              className="flex-1 min-w-[2px] bg-white/[0.04] rounded-t-sm hover:bg-[#4F7CFF]/20 transition-colors"
                            />
                          ))}

                          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 100" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#4F7CFF" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#4F7CFF" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            {/* Glowing line shadow */}
                            <motion.path
                              initial={{ pathLength: 0, opacity: 0 }}
                              whileInView={{ pathLength: 1, opacity: 0.15 }}
                              transition={{ duration: 2, ease: "linear" }}
                              d="M0,70 L20,65 L40,75 L60,50 L80,45 L100,55 L120,40 L140,30 L160,50 L180,55 L200,35 L220,25 L240,45 L260,50 L280,30 L300,15 L320,35 L340,40 L360,20 L380,25 L400,10"
                              fill="none"
                              stroke="#4F7CFF"
                              strokeWidth="4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            {/* Main line path */}
                            <motion.path
                              initial={{ pathLength: 0, opacity: 0 }}
                              whileInView={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 2, ease: "linear" }}
                              d="M0,70 L20,65 L40,75 L60,50 L80,45 L100,55 L120,40 L140,30 L160,50 L180,55 L200,35 L220,25 L240,45 L260,50 L280,30 L300,15 L320,35 L340,40 L360,20 L380,25 L400,10"
                              fill="none"
                              stroke="#4F7CFF"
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
                                fill="#4F7CFF"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 2 }}
                              >
                                <animate attributeName="r" values="2;4;2" dur="2.5s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="1;0.2;1" dur="2.5s" repeatCount="indefinite" />
                              </motion.circle>
                            ))}
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-5 text-[9px] font-mono uppercase tracking-widest text-[#9CA3AF] ml-8 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm bg-white/[0.04]" />
                        <span>Session Density</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-0.5 bg-[#4F7CFF]" />
                        <span>Behavioral Intent Index</span>
                      </div>
                    </div>
                  </div>

                  {/* Segment Distribution */}
                  <div
                    className="flex flex-col justify-between transition-all duration-300 hover:border-[#4F7CFF]/20"
                    style={{
                      background: 'rgba(28, 33, 45, 0.9)',
                      backdropFilter: 'blur(18px)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '20px',
                      padding: '24px',
                    }}
                  >
                    <h3 className="text-sm font-semibold text-[#F5F7FF] mb-6">Active State Distribution</h3>
                    <div className="space-y-5 flex-1 flex flex-col justify-center">
                      {[
                        { label: 'Deep Engagement', pct: 45, color: '#4F7CFF' },
                        { label: 'Exploration', pct: 32, color: '#8B5CF6' },
                        { label: 'Passive/Distracted', pct: 18, color: 'rgba(255,255,255,0.12)' },
                        { label: 'Friction Detected', pct: 5, color: '#EF4444' },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-xs mb-2">
                            <span className="text-[#9CA3AF]">{item.label}</span>
                            <span className="text-[#F5F7FF] font-mono font-semibold">{item.pct}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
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
        <div className="flex flex-wrap justify-center items-center gap-8 mt-20 opacity-80">
          {[
            { icon: ShieldCheck, label: 'Zero-PII Architecture' },
            { icon: Activity, label: 'Sub-10ms Latency' },
            { icon: LineChart, label: 'Enterprise Grade' },
          ].map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-2">
              <Icon size={14} className="text-[#4F7CFF]" />
              <span className="text-[10px] font-mono text-[#9CA3AF] uppercase tracking-widest font-bold">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
