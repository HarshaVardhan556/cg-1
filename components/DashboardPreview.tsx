'use client'

import { motion, useInView, Variants } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'
import { 
  BarChart, 
  LayoutDashboard,
  Users, 
  MousePointer2, 
  Layers, 
  MoreHorizontal, 
  Search,
  Bell,
  CheckCircle2,
  Lock,
  Zap,
  Clock,
  ChevronRight
} from 'lucide-react'

const kpiCards = [
  { label: 'Active Users', value: '1,248', growth: '+12%', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: 'Engagement Rate', value: '24.2%', growth: '+4.5%', icon: Zap, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Avg Session', value: '8m 42s', growth: '-2.1%', icon: Clock, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  { label: 'Identity Risk', value: 'Low', growth: '0%', icon: Lock, color: 'text-emerald-600', bg: 'bg-emerald-50' },
]

export default function DashboardPreview() {
  const chartRef = useRef(null)
  const isChartInView = useInView(chartRef, { once: true, amount: 0.2 })

  const fadeInScale: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } }
  }

  return (
    <section 
      className="py-20 md:py-28 px-6"
    >
      <div className="max-w-[1248px] mx-auto flex flex-col items-center">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-1.5 bg-[#EEF2FF] text-[#4F6EF7] text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-[#4F6EF720] mb-6">
            Product in Action
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-[#0F172A] tracking-tight mb-6 leading-tight">
            Everything you need for <br />
            <span style={{
              background: 'linear-gradient(135deg, #4F6EF7, #06B6D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'inline'
            }}>
              behavioral intelligence
            </span>
          </h2>
          <p className="text-[#475569] font-body text-lg md:text-xl max-w-2xl mx-auto leading-relaxed opacity-80">
            A comprehensive, privacy-first platform designed to help you understand user behavior without compromising identity.
          </p>
        </motion.div>

        {/* Realistic Product UI */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInScale}
          className="relative w-full bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden shadow-premium flex flex-col md:flex-row h-[700px] lg:h-[800px] hover:border-[#4F6EF720] hover:shadow-[0_8px_40px_rgba(79,110,247,0.10)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          style={{
            boxShadow: `
              0 0 0 1px rgba(79,110,247,0.08),
              0 4px 6px rgba(79,110,247,0.04),
              0 24px 48px -12px rgba(79,110,247,0.16),
              0 48px 80px -24px rgba(79,110,247,0.08)`
          }}
        >
          {/* Top Glow Line (Fix 6) */}
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: `linear-gradient(90deg,
                transparent, rgba(79,110,247,0.5),
                rgba(6,182,212,0.4), transparent)`
            }}
          />

          {/* Sidebar */}
          <aside className="hidden md:flex flex-col w-64 bg-cognera-bg-soft/40 border-r border-[#E2E8F0] p-6 gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cognera-primary rounded-lg flex items-center justify-center text-white font-bold">C</div>
              <span className="font-display font-extrabold text-lg text-cognera-text">Cognera</span>
            </div>
            
            <nav className="flex flex-col gap-2">
              {[
                { label: 'Overview', icon: LayoutDashboard, active: true },
                { label: 'Behavior Analytics', icon: BarChart },
                { label: 'User Segments', icon: Users },
                { label: 'Events Tracking', icon: MousePointer2 },
                { label: 'Integrations', icon: Layers },
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-default transition-all ${item.active ? 'bg-white shadow-sm border border-[#E2E8F0] text-cognera-primary' : 'text-cognera-text-sec hover:bg-cognera-bg-soft/60'}`}
                >
                  <item.icon size={18} className={item.active ? 'text-cognera-primary' : 'text-cognera-muted'} />
                  <span className="text-sm font-bold tracking-tight">{item.label}</span>
                  {item.active && <div className="ml-auto w-1 h-3 rounded-full bg-cognera-primary" />}
                </div>
              ))}
            </nav>

            <div className="mt-auto p-4 bg-cognera-primary/10 rounded-2xl border border-cognera-primary/10">
              <p className="text-xs font-bold text-cognera-primary uppercase mb-2">Current Plan</p>
              <p className="text-sm font-bold text-cognera-text mb-1">Enterprise Plus</p>
              <div className="flex items-center gap-2 text-xs font-bold text-cognera-primary">
                View Usage <ChevronRight size={14} />
              </div>
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="flex-1 flex flex-col overflow-hidden">
            {/* Top Bar */}
            <header className="h-18 md:h-20 bg-white border-b border-[#E2E8F0] px-8 flex items-center justify-between shrink-0">
              <div className="relative w-64 lg:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cognera-muted" size={16} />
                <input 
                  type="text" 
                  placeholder="Search analytics, segments..." 
                  className="w-full bg-cognera-bg-soft/40 border-none rounded-xl pl-10 pr-4 py-2 text-sm text-cognera-text focus:ring-1 focus:ring-cognera-primary/20"
                />
              </div>
              <div className="flex items-center gap-4">
                <div className="relative p-2 hover:bg-cognera-bg-soft rounded-full transition-colors">
                  <Bell size={20} className="text-cognera-text-sec" />
                  <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </div>
                <div className="h-8 w-px bg-cognera-border/40" />
                <div className="flex items-center gap-3">
                  <div className="shrink-0 w-9 h-9 bg-cognera-bg-soft rounded-full border border-cognera-border/40" />
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-cognera-text">Harsha Vardhan</p>
                    <p className="text-[10px] font-bold text-cognera-muted uppercase tracking-wider">Administrator</p>
                  </div>
                </div>
              </div>
            </header>

            {/* Dashboard Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-white/50 space-y-8 custom-scrollbar">
              {/* KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiCards.map((card, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E2E8F0] flex flex-col gap-4 shadow-sm hover:border-[#4F6EF720] hover:shadow-[0_8px_40px_rgba(79,110,247,0.10)] hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-xl ${card.bg}`}>
                        <card.icon size={18} className={card.color} />
                      </div>
                      <span className={`text-xs font-bold ${card.growth.startsWith('+') ? 'text-emerald-600' : 'text-rose-500'}`}>
                        {card.growth}
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] font-display font-bold text-cognera-muted uppercase tracking-widest">{card.label}</p>
                      <p className="text-2xl font-display font-extrabold text-cognera-text mt-0.5">{card.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Main Chart + Activity */}
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Visual Chart Mock */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E2E8F0] p-8 flex flex-col gap-8 h-96 relative hover:border-[#4F6EF720] hover:shadow-[0_8px_40px_rgba(79,110,247,0.10)] hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-cognera-text">Engagement Over Time</h3>
                    <div className="flex gap-2">
                       <div className="px-3 py-1 bg-cognera-bg-soft/60 border border-[#E2E8F0] rounded-lg text-xs font-bold text-cognera-text-sec">7 Days</div>
                       <div className="px-3 py-1 bg-white border border-[#E2E8F0] rounded-lg text-xs font-bold text-cognera-text-sec">30 Days</div>
                    </div>
                  </div>
                  <div className="flex-1 flex gap-4 items-end" ref={chartRef}>
                    {[40, 60, 45, 90, 75, 55, 80, 65, 95, 40, 70, 85].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-cognera-bg-soft/40 relative h-full rounded-lg overflow-hidden">
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={isChartInView ? { height: `${val}%` } : {}}
                            transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.05 }}
                            className="bg-cognera-primary absolute bottom-0 left-0 w-full rounded-lg shadow-lg shadow-indigo-500/10"
                          />
                        </div>
                        <span className="text-[10px] font-bold text-cognera-muted opacity-50">{idx + 1} PM</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Panel - Behavioral Cycles */}
                <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 flex flex-col gap-6 hover:border-[#4F6EF720] hover:shadow-[0_8px_40px_rgba(79,110,247,0.10)] hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <h3 className="text-lg font-bold text-cognera-text">Privacy Insights</h3>
                  <div className="space-y-6">
                    {[
                      { title: 'SSR Patterns', detail: '24 Successful Cycles', color: 'bg-indigo-500' },
                      { title: 'PII Isolation', detail: '100% Guaranteed', color: 'bg-emerald-500' },
                      { title: 'DPDP Compliance', detail: 'Certified Safe', color: 'bg-blue-500' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className={`shrink-0 w-10 h-10 ${item.color}/10 rounded-xl flex items-center justify-center`}>
                          <CheckCircle2 size={18} className={`text-${item.color.split('-')[1]}-500`} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-cognera-text">{item.title}</p>
                          <p className="text-xs text-cognera-text-sec font-medium">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto pt-6 border-t border-[#E2E8F0]">
                    <Link href="/login" className="block w-full text-center bg-cognera-bg-soft font-bold text-cognera-primary py-3 rounded-xl hover:bg-cognera-primary/5 transition-colors">
                      View Detailed Audit
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </motion.div>
      </div>
    </section>
  )
}
