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
  ChevronRight,
  ShieldCheck,
  Plus,
  GitBranch,
  LineChart,
  Filter,
  ArrowUpDown,
  FlaskConical,
  ToggleRight,
  Video,
  Target,
  Share2,
  MoreVertical,
  ArrowDownRight,
  Terminal,
  MessageSquare,
  Send,
  PieChart
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

const kpiCards = [
  { label: 'Total Sessions', value: '32.5K', growth: '+5%' },
  { label: 'Bounce Rate', value: '18.2%', growth: '-2%' },
  { label: 'Avg Duration', value: '4m 12s', growth: '+12%' },
  { label: 'Active Users', value: '1.2K', growth: '+8%' },
]

export default function DashboardPreview({ className = "" }: { className?: string }) {
  const chartRef = useRef(null)
  const isChartInView = useInView(chartRef, { once: true, amount: 0.2 })

  const fadeInScale: Variants = {
    hidden: { opacity: 0, scale: 0.98, y: 10 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  }

  const floatingVariants = (delay: number): Variants => ({
    animate: {
      y: [0, -8, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }
    }
  })

  return (
    <section 
      className="py-20 md:py-28 px-6"
    >
      <div className="max-w-[1248px] mx-auto flex flex-col items-center">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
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
          </motion.div>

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
            
            <div className="p-6">
               <p className="text-[12px] font-body text-[#475569] leading-relaxed mb-6">
                  Hi there! I\'m here to help you explore how Cognera can give your team clear insights into user behavior and speed up your product growth.
               </p>
               
               <Button className="w-full h-11 bg-gradient-to-r from-[#4F6EF7] to-[#6366F1] text-white font-display font-black text-[13px] rounded-xl shadow-[0_8px_20px_rgba(79,110,247,0.3)] mb-4 hover:scale-[1.02] transition-transform">
                  Request a Demo
               </Button>
               
               <div className="relative">
                  <input type="text" placeholder="Ask a question..." className="w-full h-10 pl-4 pr-10 text-[11px] bg-slate-50 border border-[#E2E8F0] rounded-xl focus:ring-1 focus:ring-[#4F6EF7]/20 outline-none" />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white border border-[#E2E8F0] rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-[#4F6EF7] transition-colors cursor-pointer">
                     <Send size={12} />
                  </div>
               </div>
            </div>
          </motion.div>
          
          {/* 3. MAIN DASHBOARD UI */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeInScale}
            className="w-full bg-white border border-[#E2E8F0] rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_rgba(79,110,247,0.12)] flex flex-col md:flex-row min-h-[500px] lg:min-h-[620px] relative origin-top xl:scale-[0.9] xl:mx-auto"
          >
            {/* Sidebar Navigation */}
            <aside className="hidden md:flex flex-col w-56 bg-white border-r border-[#F1F5F9] p-6 shrink-0">
               <div className="flex items-center gap-2 mb-10">
                  <div className="w-7 h-7 bg-gradient-to-br from-[#4F6EF7] to-[#06B6D4] rounded-lg flex items-center justify-center text-white"><Terminal size={14} /></div>
                  <span className="font-display font-black text-sm tracking-tight text-[#0F172A]">Discover</span>
               </div>
               
               <Button className="w-full h-9 bg-white border border-[#E2E8F0] text-[#0F172A] font-bold text-[12px] rounded-lg mb-8 flex items-center justify-start px-3 gap-2 hover:bg-slate-50 shadow-sm transition-all"><Plus size={14} className="text-[#4F6EF7]" /> New Board</Button>
               
               <nav className="space-y-1 mb-8">
                  {[
                    { label: 'Board', icon: LayoutDashboard, active: true },
                    { label: 'Metric Tree', icon: GitBranch },
                    { label: 'Insights', icon: LineChart },
                    { label: 'Funnel', icon: Filter },
                    { label: 'Retention', icon: Target },
                    { label: 'Flows', icon: ArrowUpDown },
                    { label: 'Experiments', icon: FlaskConical },
                    { label: 'Feature Flags', icon: ToggleRight },
                    { label: 'Session Replay', icon: Video },
                  ].map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${item.active ? 'bg-[#EEF2FF] text-[#4F6EF7]' : 'text-[#64748B] hover:bg-slate-50'}`}
                    >
                      <item.icon size={15} className={item.active ? 'text-[#4F6EF7]' : 'text-[#94A3B8]'} />
                      <span className="text-[12px] font-bold tracking-tight">{item.label}</span>
                    </div>
                  ))}
               </nav>
               
               <div className="mt-auto">
                  <span className="text-[10px] font-display font-black text-[#CBD5E1] uppercase tracking-widest block mb-4 px-3">Your Boards</span>
                  <div className="space-y-3 px-3">
                     {[
                       { label: 'Top-level conversion', color: 'bg-orange-400' },
                       { label: 'Website Customer Journey', color: 'bg-[#4F6EF7]' },
                       { label: 'Top campaigns', color: 'bg-[#06B6D4]' },
                     ].map((b, i) => (
                       <div key={i} className="flex items-center gap-2.5 group cursor-pointer">
                          <div className={`w-2 h-2 rounded-[2px] ${b.color} group-hover:scale-125 transition-transform`} />
                          <span className="text-[11px] font-bold text-[#94A3B8] group-hover:text-[#475569] transition-colors">{b.label}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 bg-[#F9FAFB] flex flex-col min-w-0">
               {/* Internal Header */}
               <header className="h-16 flex items-center px-8 border-b border-[#F1F5F9] shrink-0">
                  <div className="flex items-center gap-2 text-[#94A3B8]">
                     <Target size={14} className="text-orange-400" />
                     <span className="text-[12px] font-bold text-[#0F172A] tracking-tight">Core Company KPIs</span>
                  </div>
               </header>
               
               {/* Scrollable Dashboard Body */}
               <div className="p-8 space-y-6 overflow-hidden">
                  {/* Top Row: Two Large Charts */}
                  <div className="grid lg:grid-cols-2 gap-6">
                     <div className="bg-white border border-[#F1F5F9] rounded-[1.5rem] p-6 shadow-sm">
                        <div className="flex justify-between items-start mb-6">
                           <div>
                              <div className="flex items-center gap-2 mb-1">
                                 <Users size={14} className="text-[#4F6EF7]" />
                                 <h4 className="text-[13px] font-display font-black text-[#0F172A]">Active User Growth</h4>
                              </div>
                              <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest leading-none">Total, last 30 days</p>
                           </div>
                           <div className="flex gap-4">
                              <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-[#4F6EF7] rounded-full" /><span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-widest">Daily</span></div>
                              <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-orange-400 rounded-full" /><span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-widest">Weekly</span></div>
                           </div>
                        </div>
                        <div className="h-40 flex items-end gap-1.5 px-2">
                           {/* Simplified Line Chart Mockup */}
                           <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100">
                              <path d="M0,80 Q100,20 200,60 T400,10" fill="none" stroke="#4F6EF7" strokeWidth="3" />
                              <path d="M0,90 Q120,40 240,70 T400,30" fill="none" stroke="#FB923C" strokeWidth="3" opacity="0.6" />
                           </svg>
                        </div>
                        <div className="flex justify-between mt-4 px-2">
                           <span className="text-[9px] font-bold text-[#CBD5E1] uppercase tracking-widest">Nov 1</span>
                           <span className="text-[9px] font-bold text-[#CBD5E1] uppercase tracking-widest">Nov 15</span>
                        </div>
                     </div>
                     
                     <div className="bg-white border border-[#F1F5F9] rounded-[1.5rem] p-6 shadow-sm">
                        <div className="flex justify-between items-start mb-6">
                           <div>
                              <div className="flex items-center gap-2 mb-1">
                                 <LineChart size={14} className="text-[#06B6D4]" />
                                 <h4 className="text-[13px] font-display font-black text-[#0F172A]">Lifecycle Cohort</h4>
                              </div>
                              <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest leading-none">Total, last 30 days</p>
                           </div>
                           <div className="flex gap-3">
                              <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-[#4F6EF7]/80 rounded-full" /><span className="text-[9px] font-bold text-[#94A3B8]">Retained</span></div>
                              <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-orange-400/80 rounded-full" /><span className="text-[9px] font-bold text-[#94A3B8]">New</span></div>
                           </div>
                        </div>
                        <div className="h-40 relative px-2">
                           {/* Stacked Area Mockup */}
                           <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                              <path d="M0,40 Q25,10 50,30 T100,5 L100,40 L0,40 Z" fill="#4F6EF7" opacity="0.6" />
                              <path d="M0,35 Q30,15 60,32 T100,10 L100,35 L0,35 Z" fill="#FB923C" opacity="0.4" />
                           </svg>
                        </div>
                        <div className="flex justify-between mt-4 px-2">
                           <span className="text-[9px] font-bold text-[#CBD5E1] uppercase tracking-widest">Nov 4</span>
                           <span className="text-[9px] font-bold text-[#CBD5E1] uppercase tracking-widest">Nov 28</span>
                        </div>
                     </div>
                  </div>

                  {/* Bottom Row: Funnel, Metrics Grid, and Search Context */}
                  <div className="grid lg:grid-cols-[0.35fr_0.4fr_0.25fr] gap-6 items-start">
                     {/* Conversion Card */}
                     <div className="bg-white border border-[#F1F5F9] rounded-[1.5rem] p-6 shadow-sm min-h-[300px]">
                        <div className="mb-8">
                           <div className="flex items-center gap-2 mb-1">
                              <Filter size={14} className="text-orange-400" />
                              <h4 className="text-[13px] font-display font-black text-[#0F172A]">First Session Conversion</h4>
                           </div>
                           <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">3-step Funnel · Last 30 Days</p>
                        </div>
                        <div className="flex items-end gap-6 h-32 mb-6">
                           <div className="flex-1 flex flex-col items-center gap-3">
                              <div className="w-full bg-[#4F6EF7] rounded-xl h-full relative group">
                                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-black text-[#0F172A]">100%</div>
                              </div>
                              <span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-widest">Start</span>
                           </div>
                           <div className="flex-1 flex flex-col items-center gap-3">
                              <div className="w-full bg-[#4F6EF7]/20 rounded-xl h-[42%] relative border border-[#4F6EF730]">
                                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-black text-[#4F6EF7]">19.2%</div>
                              </div>
                              <span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-widest">Finish</span>
                           </div>
                        </div>
                     </div>

                     {/* Metrics Grid Card */}
                     <div className="bg-white border border-[#F1F5F9] rounded-[1.5rem] p-6 shadow-sm min-h-[300px]">
                        <div className="mb-8">
                           <div className="flex items-center gap-2 mb-1">
                              <Zap size={14} className="text-[#4F6EF7]" />
                              <h4 className="text-[13px] font-display font-black text-[#0F172A]">Session Metrics</h4>
                           </div>
                           <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">Total, last 2 days</p>
                        </div>
                        <div className="grid grid-cols-2 gap-y-10 gap-x-8">
                           {[
                             { label: 'Total Sessions', value: '32.5K', growth: '+5%' },
                             { label: 'Avg Duration', value: '32.5K', growth: '+5%' },
                             { label: 'Bounce Rate', value: '32.5K', growth: '+5%' },
                             { label: 'Avg Sessions per User', value: '32.5K', growth: '+5%' },
                           ].map((m, i) => (
                             <div key={i} className="space-y-1">
                                <span className="text-[9px] font-display font-black text-[#CBD5E1] uppercase tracking-widest leading-tight block">{m.label}</span>
                                <p className="text-2xl font-display font-black text-[#0F172A] tracking-tighter">{m.value}</p>
                                <div className="flex items-center gap-1 text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                                   <ArrowDownRight size={10} className="rotate-180" /> {m.growth}
                                </div>
                             </div>
                           ))}
                        </div>
                     </div>

                     {/* 4. SEARCH / CREATE OVERLAY (Positioned within the main dash) */}
                     <div className="bg-white border border-[#E2E8F0] rounded-[1.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.05)] p-4 relative z-20">
                        <div className="flex items-center gap-2 mb-4 bg-slate-50 border border-[#F1F5F9] rounded-lg h-8 px-2.5">
                           <Search size={12} className="text-[#94A3B8]" />
                           <span className="text-[11px] font-bold text-[#CBD5E1]">Search...</span>
                        </div>
                        
                        <div className="space-y-4">
                           <div className="space-y-2">
                              <div className="flex items-center justify-between text-[10px] font-black text-[#94A3B8] uppercase tracking-widest">
                                 <span>All</span>
                                 <Plus size={10} className="text-[#4F6EF7]" />
                              </div>
                              {[
                                { label: 'Verified', icon: CheckCircle2, color: 'text-emerald-500' },
                                { label: 'Event', icon: Zap, color: 'text-[#4F6EF7]' },
                                { label: 'Simple', icon: PieChart, color: 'text-orange-400' },
                                { label: 'Retention', icon: Target, color: 'text-cyan-500' }
                              ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group">
                                   <item.icon size={13} className={item.color} />
                                   <span className="text-[11px] font-bold text-[#475569] group-hover:text-[#0F172A]">{item.label}</span>
                                </div>
                              ))}
                           </div>
                           
                           <div>
                              <div className="text-[10px] font-black text-[#4F6EF7] uppercase tracking-widest flex items-center gap-2">
                                 <LayoutDashboard size={10} /> Create New
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </main>
          </motion.div>
        </div>
    </div>
  </section>
  )
}
