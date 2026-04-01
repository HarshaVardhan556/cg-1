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
      className={`py-8 md:py-12 px-6 relative overflow-hidden ${className}`}
    >
      {/* Dynamic Background Blurs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4F6EF7]/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#06B6D4]/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-[1320px] mx-auto relative">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 bg-[#EEF2FF] text-[#4F6EF7] text-[10px] font-display font-black uppercase tracking-widest px-4 py-2 rounded-full border border-[#4F6EF720] mb-5">
            Product in Action
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#0F172A] tracking-tight leading-tight">
            The Hub for <br />
            <span style={{
              background: 'linear-gradient(135deg, #4F6EF7, #06B6D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'inline'
            }}>
              Behavioral Clarity
            </span>
          </h2>
        </motion.div>

        {/* ─── DASHBOARD CONTAINER ─── */}
        <div className="relative group/dash">
          
          {/* A. LEFT FLOAT: PII ISOLATION GUARD (Top Left) */}
          <motion.div 
            variants={floatingVariants(1.5)}
            animate="animate"
            className="absolute -left-12 top-0 hidden xl:flex z-40 w-44 bg-white/90 backdrop-blur-xl border border-[#E2E8F0] rounded-2xl shadow-[0_15px_35px_rgba(16,185,129,0.1)] p-4 items-center gap-3"
          >
             <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500">
                <ShieldCheck size={20} />
             </div>
             <div>
                <p className="text-[10px] font-display font-black text-[#94A3B8] uppercase tracking-widest leading-none mb-1">Status</p>
                <div className="flex items-center gap-1.5">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-[11px] font-bold text-[#0F172A]">PII Isolated</span>
                </div>
             </div>
          </motion.div>

          {/* B. LEFT FLOAT: LIVE SIGNALS TICKER (Middle Left) */}
          <motion.div 
            variants={floatingVariants(0.5)}
            animate="animate"
            className="absolute -left-16 top-1/2 -translate-y-1/2 hidden xl:block z-40 w-52 bg-white/90 backdrop-blur-xl border border-[#E2E8F0] rounded-2xl shadow-[0_20px_50px_rgba(79,110,247,0.1)] overflow-hidden"
          >
             <div className="p-3 border-b border-[#F1F5F9] bg-slate-50/50">
                <div className="flex items-center gap-2">
                   <Zap size={12} className="text-[#4F6EF7]" />
                   <span className="text-[10px] font-display font-black text-[#0F172A] uppercase tracking-widest">Live Signals</span>
                </div>
             </div>
             <div className="h-32 relative overflow-hidden">
                <motion.div 
                  animate={{ y: [0, -160] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="p-3 space-y-3"
                >
                   {[
                     "Intent Detection", "Hesitation Seen", "Focus Switch", "App Transition",
                     "Feature Hover", "Rapid Scroll", "Menu Depth", "Identity Clear",
                     "Intent Detection", "Hesitation Seen", "Focus Switch", "App Transition" // Duplicate for seamless scroll
                   ].map((signal, i) => (
                     <div key={i} className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#475569]">{signal}</span>
                        <span className="text-[9px] font-mono text-[#94A3B8]">{Math.floor(Math.random() * 9)}ms</span>
                     </div>
                   ))}
                </motion.div>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/20 via-transparent to-white/20" />
             </div>
          </motion.div>

          {/* C. LEFT FLOAT: BEHAVIORAL PULSE (Bottom Left) */}
          <motion.div 
            variants={floatingVariants(2)}
            animate="animate"
            className="absolute -left-10 bottom-8 hidden xl:block z-40 w-40 bg-white/90 backdrop-blur-xl border border-[#E2E8F0] rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.05)] p-4"
          >
             <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] font-display font-black text-[#94A3B8] uppercase tracking-widest">Pulse</span>
                <span className="text-[10px] font-bold text-emerald-500">Active</span>
             </div>
             <div className="h-8 flex items-end gap-0.5">
                {[4, 7, 3, 5, 8, 4, 6, 9, 5, 3, 7, 5].map((h, i) => (
                   <div 
                    key={i} 
                    className="flex-1 bg-[#4F6EF7]/20 rounded-full" 
                    style={{ height: `${h * 10}%` }} 
                   />
                ))}
             </div>
             <p className="text-[10px] font-bold text-[#0F172A] mt-2 tracking-tight">System Integrity: 100%</p>
          </motion.div>

          {/* 1. FLOATING SHARE MODAL (Top Right Overlay) */}
          <motion.div 
            variants={floatingVariants(1)}
            animate="animate"
            className="absolute -right-8 -top-8 hidden xl:block z-40 w-72 bg-white/95 backdrop-blur-xl border border-[#E2E8F0] rounded-[1.5rem] shadow-[0_20px_50px_rgba(79,110,247,0.15)] p-5"
          >
            <div className="flex items-center justify-between mb-5">
               <h4 className="text-[13px] font-display font-black text-[#0F172A] uppercase tracking-tighter">Share this board</h4>
               <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full"><MoreVertical size={14} /></Button>
            </div>
            
            <div className="space-y-4">
               <div>
                  <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest block mb-2">Invite Teammates</label>
                  <div className="flex gap-2">
                     <div className="relative flex-1">
                        <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#CBD5E1]" />
                        <input type="text" placeholder="Enter name or email..." className="w-full h-8 pl-8 pr-3 text-[11px] bg-slate-50 border border-[#E2E8F0] rounded-lg focus:ring-1 focus:ring-[#4F6EF7]/20 outline-none" />
                     </div>
                     <Button size="sm" className="h-8 bg-[#4F6EF7] text-white text-[11px] font-bold px-3">Share</Button>
                  </div>
               </div>
               
               <div className="space-y-2.5">
                  <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest block">People</span>
                  {[
                    { name: 'Harsha Vardhan', role: 'Creator', email: 'harsha@cognera.ai' },
                    { name: 'Sara Chen', role: 'Viewer', email: 'sara@cognera.ai' }
                  ].map((p, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                       <div className="w-7 h-7 rounded-full bg-[#EEF2FF] border border-[#4F6EF710] flex items-center justify-center text-[10px] font-bold text-[#4F6EF7]">{p.name[0]}</div>
                       <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-bold text-[#0F172A] truncate leading-none mb-0.5">{p.name}</p>
                          <p className="text-[9px] text-[#94A3B8] truncate leading-none">{p.email}</p>
                       </div>
                       <span className="text-[9px] font-bold text-[#CBD5E1] uppercase">{p.role}</span>
                    </div>
                  ))}
               </div>
               
               <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                  <Button variant="ghost" className="h-7 text-[10px] font-bold text-[#4F6EF7] p-0"><Share2 size={12} className="mr-1.5" /> Copy URL</Button>
                  <Button variant="ghost" className="h-7 text-[10px] font-bold text-[#94A3B8] p-0">Public Board Details</Button>
               </div>
            </div>
          </motion.div>

          {/* 2. FLOATING ASSISTANT BOT (Bottom Right Overlay) */}
          <motion.div 
            variants={floatingVariants(2.5)}
            animate="animate"
            className="absolute -right-12 -bottom-4 hidden xl:block z-40 w-72 bg-white/98 backdrop-blur-xl border border-[#E2E8F0] rounded-[2rem] shadow-[0_20px_50px_rgba(79,110,247,0.2)]"
          >
            <div className="absolute -top-3 left-6 px-3 py-1 bg-white border border-[#E2E8F0] rounded-full shadow-sm flex items-center gap-1.5">
               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
               <span className="text-[9px] font-display font-black text-[#0F172A] uppercase tracking-widest">Cognera Assistant</span>
               <span className="text-[9px] text-[#94A3B8] font-bold">AI Agent</span>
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
