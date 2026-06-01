'use client'

import { motion } from 'framer-motion'
import {
  Activity,
  ShieldCheck,
  Clock,
  Layers,
  Zap,
  Users,
  TrendingUp,
  BarChart2
} from 'lucide-react'

export function ScreenTimeMockup() {
  const sessions = [
    { label: 'Deep Focus', val: 85, color: '#2563EB', time: '124m' },
    { label: 'Technical', val: 45, color: '#60A5FA', time: '42m' },
    { label: 'Collaborative', val: 95, color: '#94A3B8', time: '188m' },
  ]

  return (
    <div className="w-full h-full flex flex-col p-8 bg-white rounded-2xl border border-[#E2E8F0] relative overflow-hidden shadow-xl text-[#475569]">
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="flex flex-col gap-1">
          <h4 className="text-[#0F172A] font-bold text-base tracking-tight">Active Usage</h4>
          <span className="text-[11px] text-[#475569]/70">Daily session metrics</span>
        </div>
        <div className="px-3 py-1.5 rounded bg-slate-50 border border-[#E2E8F0] text-[10px] font-bold text-[#475569] flex items-center gap-2">
          LIVE <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-6 relative z-10 justify-center">
        {sessions.map((s, i) => (
          <div key={i}>
            <div className="flex justify-between items-end mb-2">
              <span className="text-[10px] font-mono font-black text-[#475569]/40 uppercase tracking-widest">{s.label}</span>
              <span className="text-[10px] font-mono font-bold text-[#475569]/75">{s.val}% Efficiency</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${s.val}%` }}
                transition={{ duration: 1.2, delay: i * 0.1 }}
                className="h-full rounded-full"
                style={{ backgroundColor: s.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] border border-[#2563EB]/10">
            <Activity size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-[#0F172A] font-bold leading-none">8.4h</span>
            <span className="text-[9px] text-[#475569]/60 uppercase font-black mt-1.5">Active</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#2563EB] border border-blue-100">
            <TrendingUp size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-[#0F172A] font-bold leading-none">+12%</span>
            <span className="text-[9px] text-[#475569]/60 uppercase font-black mt-1.5">Growth</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AppSwitchingMockup() {
  return (
    <div className="w-full h-full flex flex-col p-8 bg-white rounded-2xl border border-[#E2E8F0] relative overflow-hidden shadow-xl">
      <div className="flex flex-col gap-1 mb-8 relative z-10">
        <h4 className="text-[#0F172A] font-bold text-base tracking-tight">Context Transitions</h4>
        <span className="text-[11px] text-[#475569]/70">App & task switching analytics</span>
      </div>

      <div className="relative flex-1 flex items-center justify-center">
        {/* Simple connecting line */}
        <div className="absolute h-px w-64 bg-slate-200" />
        
        <div className="flex gap-10 items-center relative z-10">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm">
            <Layers size={32} className="text-[#2563EB]" />
          </div>
          
          <motion.div 
            animate={{ x: [-30, 30, -30] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center border border-[#E2E8F0]"
          >
            <Activity size={20} className="text-[#475569]/40" />
          </motion.div>

          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 opacity-40">
            <Clock size={32} className="text-[#475569]/60" />
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-between items-center text-[10px] font-mono font-black text-[#475569]/40 uppercase tracking-[0.2em] relative z-10">
        <span>Transition Lag</span>
        <span className="text-[#2563EB]">1.2s avg latency</span>
      </div>
    </div>
  )
}

export function FlowStateMockup() {
  return (
    <div className="w-full flex flex-col p-8 bg-white rounded-2xl border border-[#E2E8F0] relative overflow-hidden shadow-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex flex-col gap-1">
          <h4 className="text-[#0F172A] font-bold text-base tracking-tight">Flow Analysis</h4>
          <span className="text-[11px] text-[#475569]/70">Cognitive state persistence</span>
        </div>
        <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] border border-[#2563EB]/20">
          <Zap size={16} />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-6 relative z-10">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(15,23,42,0.03)" strokeWidth="8" />
            <motion.circle
              cx="50" cy="50" r="42" fill="none" stroke="url(#flowGradient)" strokeWidth="8"
              strokeDasharray="264"
              initial={{ strokeDashoffset: 264 }}
              animate={{ strokeDashoffset: 264 - (264 * 0.88) }}
              transition={{ duration: 2, ease: "circOut" }}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 }}
              className="text-4xl font-display font-black text-[#0F172A] tracking-tighter"
            >
              88%
            </motion.span>
            <span className="text-[9px] font-mono font-black text-[#2563EB] uppercase tracking-widest mt-1">Flow Depth</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 relative z-10">
        <div className="p-4 rounded-xl bg-slate-50 border border-[#E2E8F0] flex flex-col items-center gap-1">
          <span className="text-[#0F172A] text-base font-bold tracking-tight">42m</span>
          <span className="text-[8px] text-[#475569]/50 uppercase font-black tracking-[0.2em]">Current Streak</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-[#E2E8F0] flex flex-col items-center gap-1">
          <span className="text-[#10B981] text-base font-bold tracking-tight">Optimal</span>
          <span className="text-[8px] text-[#475569]/50 uppercase font-black tracking-[0.2em]">Condition</span>
        </div>
      </div>
    </div>
  )
}

export function BehaviorCohortsMockup() {
  return (
    <div className="w-full h-full p-8 flex flex-col gap-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-xl">
      <h4 className="font-display font-black text-[#0F172A] text-lg">Behavioral Clusters</h4>
      <div className="space-y-4">
        {[
          { label: 'Hyper-engaged', val: 84, color: '#1E3A8A' },
          { label: 'Transitioning', val: 42, color: '#2563EB' },
          { label: 'Passive Growth', val: 28, color: '#60A5FA' },
        ].map((s, i) => (
          <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-[#E2E8F0]">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[11px] font-mono font-bold text-[#0F172A] uppercase tracking-widest">{s.label}</span>
              <span className="text-[11px] font-mono font-black text-[#2563EB]">{s.val}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#E2E8F0] rounded-full">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${s.val}%` }}
                className="h-full rounded-full"
                style={{ background: s.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DistractionMockup() {
  return (
    <div className="w-full h-full p-8 flex flex-col gap-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-xl">
      <div className="flex items-center justify-between">
        <h4 className="font-display font-black text-[#0F172A] text-lg">Attention Maps</h4>
        <div className="w-8 h-8 rounded-full bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]"><Clock size={16} /></div>
      </div>
      <div className="flex-1 grid grid-cols-8 gap-2">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.01 }}
            className={`rounded-md h-full min-h-[20px] ${i % 7 === 0 ? 'bg-[#2563EB]' :
              i % 4 === 0 ? 'bg-[#60A5FA]' :
                i % 2 === 0 ? 'bg-[#94A3B8]/40' : 'bg-slate-100'
              }`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-[9px] font-mono font-black text-[#475569]/60 uppercase tracking-widest">Low Impact</span>
        <span className="text-[9px] font-mono font-black text-[#475569]/60 uppercase tracking-widest">Critical Friction</span>
      </div>
    </div>
  )
}

export function PrivacySafeMockup() {
  return (
    <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center relative overflow-hidden bg-white rounded-2xl border border-[#E2E8F0] shadow-xl">
      {/* Background technical grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0F172A 1px, transparent 0)', backgroundSize: '24px 24px' }} />
      </div>
      
      {/* Central Shield Graphic */}
      <div className="relative mb-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-8 border border-dashed border-blue-500/25 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-28 h-28 rounded-full bg-[#2563EB]/5 flex items-center justify-center relative z-10 border border-blue-500/20 shadow-[0_0_40px_rgba(37,99,235,0.06)]"
        >
          <ShieldCheck size={56} className="text-[#2563EB]" />
        </motion.div>
      </div>

      <div className="space-y-4 relative z-10 max-w-[280px]">
        <h4 className="font-display font-black text-[#0F172A] text-2xl tracking-tight uppercase tracking-widest">Zero PII Native</h4>
        <p className="text-[#475569] text-sm leading-relaxed">
          Signals are anonymized at the edge. No personal identities ever leave the client.
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-10 relative z-10">
        <div className="flex gap-2 justify-center">
          <div className="px-4 py-1.5 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-lg text-[9px] font-mono font-black text-[#2563EB] uppercase tracking-widest">DPDP Validated</div>
          <div className="px-4 py-1.5 bg-[#10B981]/10 border border-[#10B981]/20 rounded-lg text-[9px] font-mono font-black text-[#10B981] uppercase tracking-widest">Edge-Ready</div>
        </div>
        <span className="text-[10px] font-mono text-[#475569]/40 uppercase tracking-[0.3em]">Compliance Tier 1</span>
      </div>
    </div>
  )
}

export function TemporalPieMockup() {
  const segments = [
    { label: 'night', range: '0-5', val: 7.1, duration: '10%', color: '#94A3B8' },
    { label: 'morning', range: '6-11', val: 25.8, duration: '23.5%', color: '#10B981' },
    { label: 'afternoon', range: '12-17', val: 31.8, duration: '30.2%', color: '#2563EB' },
    { label: 'evening', range: '18-20', val: 18.1, duration: '17%', color: '#60A5FA' },
    { label: 'late-night', range: '21-23', val: 17.2, duration: '19.3%', color: '#3B82F6' },
  ]

  // Helper to calculate path for a pie slice
  const getPathData = (startPercent: number, endPercent: number) => {
    const radius = 85
    const startAngle = (startPercent / 100) * 360 - 90
    const endAngle = (endPercent / 100) * 360 - 90
    
    const x1 = 100 + radius * Math.cos((startAngle * Math.PI) / 180)
    const y1 = 100 + radius * Math.sin((startAngle * Math.PI) / 180)
    const x2 = 100 + radius * Math.cos((endAngle * Math.PI) / 180)
    const y2 = 100 + radius * Math.sin((endAngle * Math.PI) / 180)
    
    const largeArcFlag = endPercent - startPercent > 50 ? 1 : 0
    
    return `M 100 100 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`
  }

  let currentPercent = 0

  return (
    <div className="w-full h-full flex flex-col p-8 bg-white rounded-2xl border border-[#E2E8F0] relative overflow-hidden shadow-xl">
      {/* Background Radar Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.08]">
        {[100, 160, 220].map((size, i) => (
          <div 
            key={i} 
            className="absolute border border-[#0F172A] rounded-full" 
            style={{ width: size, height: size }} 
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-between h-full w-full">
        <h4 className="text-[#475569]/70 text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-4">
          Session share by time slot
        </h4>
        
        <div className="relative w-64 h-64 mb-10">
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_20px_40px_rgba(15,23,42,0.06)]">
            <defs>
              {segments.map((s, i) => (
                <linearGradient key={`live-pie-${i}`} id={`live-pie-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={s.color} stopOpacity="0.85" />
                  <stop offset="100%" stopColor={s.color} stopOpacity="0.4" />
                </linearGradient>
              ))}
            </defs>
            
            {segments.map((s, i) => {
              const start = currentPercent
              const end = currentPercent + s.val
              const d = getPathData(start, end)
              currentPercent += s.val
              
              const midAngle = ((start + end) / 2 / 100) * 360 - 90
              const labelX = 100 + 55 * Math.cos((midAngle * Math.PI) / 180)
              const labelY = 100 + 55 * Math.sin((midAngle * Math.PI) / 180)

              return (
                <g key={i}>
                  <motion.path
                    d={d}
                    fill={`url(#live-pie-${i})`}
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.02, strokeWidth: 2 }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="cursor-pointer"
                  />
                  <motion.text
                    x={labelX}
                    y={labelY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-[#0F172A] font-mono font-black text-[9px] pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    {s.val}%
                  </motion.text>
                </g>
              )
            })}

            {/* Inner decorative node */}
            <circle cx="100" cy="100" r="3" fill="rgba(15,23,42,0.2)" />
          </svg>
        </div>

        <div className="grid grid-cols-5 gap-1.5 w-full">
          {segments.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex flex-col items-center p-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-50 transition-colors relative group/item overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />
              <span className="text-[16px] font-black leading-tight mb-1 relative z-10" style={{ color: s.color }}>{s.val}%</span>
              <span className="text-[9px] font-bold text-[#475569]/70 uppercase tracking-wider mb-1 relative z-10">{s.label}</span>
              <span className="text-[7px] text-[#475569]/55 font-mono text-center leading-tight relative z-10">
                {s.range} | duration<br/>{s.duration}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function EngagementTrendMockup() {
  const chartData = [
    { month: 'DEC', st: 340, au: 35 },
    { month: 'JAN', st: 430, au: 65 },
    { month: 'FEB', st: 480, au: 110 },
    { month: 'MAR', st: 410, au: 75 },
    { month: 'APR', st: 390, au: 32 },
  ]

  const maxST = 600
  const maxAU = 120
  const width = 360
  const height = 150
  const barWidth = 28

  return (
    <div className="w-full flex flex-col p-6 bg-white rounded-2xl border border-[#E2E8F0] relative overflow-hidden shadow-xl">
      {/* 1. Header Row */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex flex-col gap-0.5">
          <h4 className="text-[#0F172A] font-bold text-sm tracking-tight flex items-center gap-2">
            Engagement Trend
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
          </h4>
          <span className="text-[10px] text-[#475569]/70">Real-time behavior analytics</span>
        </div>
        <div className="px-2 py-1 rounded bg-slate-50 border border-[#E2E8F0] text-[8px] font-bold text-[#475569] flex items-center gap-1.5">
          LIVE FEED <span className="text-[7px] opacity-40">▼</span>
        </div>
      </div>

      {/* 2. Main Dashboard Content */}
      <div className="flex gap-6 items-start relative z-10">
        {/* Left: Chart Column */}
        <div className="flex-[1.6] flex flex-col">
          <div className="flex gap-4 mb-6">
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#475569]/60">
              <div className="w-2 h-2 rounded-full bg-[#2563EB]" /> Screen Time
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#475569]/60">
              <div className="w-2 h-2 rounded-full bg-[#60A5FA]" /> Active Users
            </div>
          </div>

          <div className="relative h-[180px] ml-8">
            <svg viewBox={`0 0 ${width} ${height + 40}`} className="w-full h-full overflow-visible">
              {/* Y-Axis & Grid */}
              {[0, 1, 2, 3, 4].map((i) => {
                const y = (i * height) / 4
                const val = 600 - i * 150
                return (
                  <g key={i}>
                    <text x="-32" y={y + 4} className="fill-[#475569]/40 font-mono font-bold text-[10px]">{val}</text>
                    <line x1="0" y1={y} x2={width} y2={y} stroke="rgba(15,23,42,0.06)" strokeDasharray="3 3" />
                  </g>
                )
              })}

              {/* Bars (Avg Screen Time) */}
              {chartData.map((d, i) => {
                const x = (i * (width - barWidth)) / (chartData.length - 1)
                const barH = (d.st / maxST) * height
                return (
                  <g key={`bar-${i}`}>
                    <motion.rect
                      x={x}
                      y={height - barH}
                      width={barWidth}
                      height={barH}
                      fill="#2563EB"
                      rx="2"
                      initial={{ scaleY: 0, originY: 1 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                    />
                    <text 
                      x={x + barWidth / 2} 
                      y={height + 25} 
                      textAnchor="middle" 
                      className="fill-[#475569]/55 font-mono font-black text-[10px] uppercase tracking-widest"
                    >
                      {d.month}
                    </text>
                  </g>
                )
              })}

              {/* Line Chart (Active Users) */}
              <motion.path
                d={`M ${chartData.map((d, i) => {
                  const x = (i * (width - barWidth)) / (chartData.length - 1) + barWidth / 2
                  const y = (1 - d.au / maxAU) * height
                  return `${x} ${y}`
                }).join(' L ')}`}
                fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 0.5 }}
              />
              {chartData.map((d, i) => {
                const x = (i * (width - barWidth)) / (chartData.length - 1) + barWidth / 2
                const y = (1 - d.au / maxAU) * height
                return (
                  <g key={`dot-group-${i}`}>
                    <circle cx={x} cy={y} r="3.5" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="1.5" />
                    <motion.circle 
                      cx={x} cy={y} r="6" 
                      fill="rgba(96,165,250,0.2)" 
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    />
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Right: Side Panel */}
        <div className="flex-1 flex flex-col gap-4 pt-1">
          <span className="text-[9px] font-mono font-black text-[#475569]/30 uppercase tracking-widest mb-1">Live Distribution</span>
          
          {[
            { label: 'passive-browser', val: '37', pct: '88.1%', color: 'text-[#10B981]', bg: 'bg-[#10B981]/5', meta: 'avg 371 min' },
            { label: 'social-heavy', val: '5', pct: '11.9%', color: 'text-[#2563EB]', bg: 'bg-[#2563EB]/5', meta: 'avg 342 min' }
          ].map((item, i) => (
            <div key={i} className={`p-4 rounded-xl ${item.bg} border border-[#E2E8F0] flex flex-col gap-1.5`}>
              <div className="flex justify-between items-center">
                <span className={`${item.color} text-[10px] font-bold tracking-tight`}>{item.label}</span>
                <span className="text-[#0F172A] text-base font-bold leading-none tracking-tighter">{item.val}</span>
              </div>
              <div className="flex justify-between items-center text-[8px] font-medium text-[#475569]/55">
                <span>{item.meta}</span>
                <span className={item.color}>{item.pct}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Footer Row */}
      <div className="grid grid-cols-4 gap-4 mt-10 pt-6 border-t border-[#E2E8F0] relative z-10">
        {[
          { val: '42', label: 'Users', icon: Users, color: '#10B981' },
          { val: '365m', label: 'Screen', icon: Clock, color: '#2563EB' },
          { val: '15', label: 'Alerts', icon: TrendingUp, color: '#60A5FA' },
          { val: '0%', label: 'Prod.', icon: BarChart2, color: '#94A3B8' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 group/stat">
            <div 
              className="w-10 h-10 rounded-xl bg-slate-50 border border-[#E2E8F0] flex items-center justify-center shrink-0 transition-all group-hover/stat:bg-slate-100" 
              style={{ color: item.color }}
            >
              <item.icon size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-[#0F172A] font-bold leading-none">{item.val}</span>
              <span className="text-[9px] text-[#475569]/55 uppercase font-bold tracking-wider leading-none mt-1.5">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
