'use client'

import { motion, Variants } from 'framer-motion'
import { useRef } from 'react'
import {
  LayoutDashboard,
  Users,
  Layers,
  Search,
  ShieldCheck,
  LineChart,
  Target,
  Send,
  PieChart,
  Activity,
  Terminal,
  ArrowUpRight,
} from 'lucide-react'

export default function DashboardPreview({ className = '', dark = true }: { className?: string; dark?: boolean }) {

  const fadeInScale: Variants = {
    hidden: { opacity: 0, scale: 0.98, y: 16 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
  }

  const barHeights = [35, 58, 42, 75, 48, 65, 82, 55, 38, 50, 70, 42, 58, 80]

  return (
    <section
      className={`relative overflow-hidden ${className}`}
      style={{ background: '#081220' }}
    >
      {/* Background glows */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.12) 0%, rgba(170,255,0,0.04) 50%, transparent 70%)' }}
      />

      <div className="max-w-[1320px] mx-auto px-8 md:px-16 pt-20 pb-28 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span
            className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.28em] px-4 py-2 rounded-full mb-7"
            style={{
              background: 'rgba(16,185,129,0.08)',
              border: '1px solid rgba(16,185,129,0.2)',
              color: '#10B981',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse inline-block" />
            Live Platform Preview
          </span>
          <h2
            className="font-bold text-white mb-4"
            style={{ fontSize: 'clamp(28px, 4.5vw, 52px)', letterSpacing: '-0.03em', lineHeight: 1.08 }}
          >
            Every Metric.{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Every Insight.
            </span>
          </h2>
          <p className="text-white/40 text-sm max-w-xl mx-auto leading-relaxed">
            Your command center for user behavior. From a live Home Screen pulse-check to granular per-user activity — all in one place, all privacy-safe.
          </p>
        </motion.div>

        {/* ─── MAIN DASHBOARD ─── */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInScale}
          className="w-full rounded-[2rem] overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #0C1828 0%, #091420 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 60px 120px rgba(0,0,0,0.5), 0 0 0 1px rgba(16,185,129,0.06)',
          }}
        >
          <div className="flex min-h-[640px]">

            {/* ─── SIDEBAR ─── */}
            <aside
              className="hidden md:flex flex-col w-60 shrink-0"
              style={{
                background: '#080E1A',
                borderRight: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 px-6 py-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #10B981, #065F46)' }}
                >
                  <Terminal size={14} strokeWidth={2.5} className="text-white" />
                </div>
                <span className="font-bold text-white text-[14px] tracking-tight">COGNERA</span>
              </div>

              {/* Nav — real platform sections from documentation */}
              <nav className="flex-1 px-3 py-4 space-y-0.5">
                {[
                  { label: 'Home Screen',     icon: LayoutDashboard, active: true },
                  { label: 'Biz Objectives',  icon: LineChart },
                  { label: 'E-Commerce',      icon: Target },
                  { label: 'User Intel',      icon: Users },
                  { label: 'Cohort Builder',  icon: Layers },
                  { label: 'Library',         icon: Send },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all"
                    style={
                      item.active
                        ? { background: '#10B981', color: '#080E1A' }
                        : { color: 'rgba(255,255,255,0.38)' }
                    }
                  >
                    <item.icon size={15} strokeWidth={item.active ? 2.5 : 1.8} />
                    <span className="text-[12px] font-mono font-bold uppercase tracking-wider">{item.label}</span>
                  </div>
                ))}
              </nav>

              {/* Session counter */}
              <div className="px-4 pb-5 pt-2">
                <div
                  className="rounded-xl p-4"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <p className="text-[10px] font-mono font-bold text-[#10B981] uppercase tracking-widest mb-2.5">Live Sessions</p>
                  <div className="h-1 rounded-full mb-2" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <div className="h-full rounded-full w-4/5" style={{ background: 'linear-gradient(90deg, #10B981, #AAFF00)' }} />
                  </div>
                  <p className="text-[10px] font-mono text-white/35">4,291 active now</p>
                </div>
              </div>
            </aside>

            {/* ─── MAIN CONTENT ─── */}
            <main className="flex-1 flex flex-col min-w-0">

              {/* Top bar */}
              <header
                className="h-[58px] flex items-center justify-between px-8 shrink-0"
                style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div className="flex items-center gap-2.5">
                  <Target size={14} className="text-[#AAFF00]" />
                  <span className="text-[11px] font-mono font-bold text-white/70 uppercase tracking-[0.18em]">
                    Home Screen — Executive View
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
                    <input
                      className="border rounded-lg h-8 w-40 pl-8 text-[11px] font-mono outline-none"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.6)',
                      }}
                      placeholder="Search metrics..."
                    />
                  </div>
                  <button
                    className="h-8 px-4 rounded-lg font-mono text-[11px] font-bold uppercase tracking-widest"
                    style={{ background: '#10B981', color: '#080E1A' }}
                  >
                    Export
                  </button>
                </div>
              </header>

              {/* Dashboard body */}
              <div className="flex-1 p-6 space-y-5 overflow-hidden">

                {/* KPI Stats Row — from documentation metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Stickiness Ratio', val: '68%',  delta: '+4.2%',  up: true },
                    { label: 'Avg Session Depth', val: '4.8', delta: '+0.6',   up: true },
                    { label: 'Fatigue Risk',       val: '12%',  delta: '-3.1%', up: false },
                    { label: 'App Switches/hr',    val: '9.2', delta: '-18%',  up: false },
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl cursor-default hover:scale-[1.02] transition-all duration-300"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      <p className="text-[10px] font-mono text-white/35 uppercase tracking-wider mb-3">{s.label}</p>
                      <div className="flex items-end justify-between">
                        <p className="text-2xl font-bold text-white" style={{ letterSpacing: '-0.02em' }}>{s.val}</p>
                        <span
                          className="flex items-center gap-0.5 text-[10px] font-mono font-bold"
                          style={{ color: s.up ? '#10B981' : 'rgba(255,255,255,0.3)' }}
                        >
                          {s.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Charts Row */}
                <div className="grid lg:grid-cols-2 gap-4" style={{ height: 240 }}>

                  {/* Engagement Bar Chart */}
                  <div
                    className="rounded-2xl p-5 flex flex-col"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-[11px] font-mono font-bold text-white/80 uppercase tracking-wider mb-0.5">Daily Engagement Rhythm</h4>
                        <p className="text-[10px] text-white/28">Peak hours · sessions per day</p>
                      </div>
                      <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-[#10B981]" style={{ boxShadow: '0 0 6px rgba(16,185,129,0.6)' }} />
                        <div className="w-2 h-2 rounded-full bg-white/15" />
                      </div>
                    </div>
                    <div className="flex-1 flex items-end gap-1 px-1">
                      {barHeights.map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${h}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.04, duration: 0.6 }}
                          className="flex-1 rounded-t-md cursor-pointer group relative"
                          style={{ background: 'linear-gradient(to top, rgba(16,185,129,0.5), rgba(170,255,0,0.8))' }}
                        >
                          <div
                            className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity text-white pointer-events-none"
                            style={{ background: '#081220', border: '1px solid rgba(255,255,255,0.1)' }}
                          >
                            {h}k
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Audience Segments — from User Intelligence section */}
                  <div
                    className="rounded-2xl p-5 flex flex-col"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-[11px] font-mono font-bold text-white/80 uppercase tracking-wider mb-0.5">Screen Time Buckets</h4>
                        <p className="text-[10px] text-white/28">User distribution by usage level</p>
                      </div>
                      <PieChart size={14} className="text-[#AAFF00]/60" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center space-y-4">
                      {[
                        { label: 'Heavy Users (60+ min/day)',    val: 38, color: '#10B981' },
                        { label: 'Moderate (20–60 min/day)',     val: 47, color: '#AAFF00' },
                        { label: 'Light Users (<20 min/day)',    val: 15, color: 'rgba(255,255,255,0.4)' },
                      ].map((c, i) => (
                        <div key={i}>
                          <div className="flex justify-between items-center mb-1.5">
                            <span className="text-[11px] font-mono text-white/65">{c.label}</span>
                            <span className="text-[10px] font-mono text-white/38">{c.val}%</span>
                          </div>
                          <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${c.val}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: i * 0.15 }}
                              className="h-full rounded-full"
                              style={{ background: c.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex items-center gap-4">
                  <button
                    className="flex-1 h-12 rounded-xl font-mono text-[11px] font-bold uppercase tracking-widest transition-all hover:bg-white/[0.07]"
                    style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(170,255,0,0.75)' }}
                  >
                    View User Intelligence
                  </button>
                  <button
                    className="flex-1 h-12 rounded-xl font-mono text-[11px] font-bold uppercase tracking-widest transition-all hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #10B981, #065F46)', color: '#fff' }}
                  >
                    Open Business Objectives
                  </button>
                  <button
                    className="flex-1 h-12 rounded-xl font-mono text-[11px] font-bold uppercase tracking-widest transition-all hover:opacity-90"
                    style={{ background: '#AAFF00', color: '#080E1A' }}
                  >
                    Run Report
                  </button>
                </div>
              </div>
            </main>
          </div>
        </motion.div>

        {/* Trust strip below dashboard */}
        <div className="flex flex-wrap justify-center items-center gap-8 mt-10">
          {[
            { icon: ShieldCheck, label: 'DPDP Validated' },
            { icon: Activity,    label: 'SOC2 Type II' },
            { icon: Layers,      label: 'ISO 27001' },
          ].map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <Icon size={14} className="text-[#10B981]/60" strokeWidth={1.5} />
              <span className="text-[11px] font-mono text-white/28 uppercase tracking-[0.16em]">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
