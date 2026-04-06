'use client'

import { motion, useInView, Variants } from 'framer-motion'
import { useRef } from 'react'
import { 
  BarChart, 
  LayoutDashboard,
  Users, 
  Layers, 
  Search,
  Zap,
  ShieldCheck,
  Plus,
  GitBranch,
  LineChart,
  Filter,
  FlaskConical,
  ToggleRight,
  Video,
  Target,
  Share2,
  MoreVertical,
  ArrowDownRight,
  Terminal,
  Send,
  PieChart
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function DashboardPreview({ className = "" }: { className?: string }) {
  const chartRef = useRef(null)
  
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
      className={`py-24 md:py-32 px-6 relative overflow-hidden bg-white ${className}`}
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-brand-violet/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-brand-blue/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-[1320px] mx-auto relative">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-1.5 bg-brand-purple/5 text-brand-purple text-[10px] font-mono font-black uppercase tracking-widest px-4 py-2 rounded-full border border-brand-purple/10 mb-6">
            Product in Action
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-navy tracking-tight leading-tight">
            The Hub for <br />
            <span className="text-gradient-brand">Behavioral Clarity</span>
          </h2>
          <p className="text-[#475569] font-body text-lg md:text-xl max-w-2xl mx-auto leading-relaxed opacity-80">
            A comprehensive, privacy-first platform designed to help you understand user behavior without compromising identity.
          </p>
        </motion.div>

        {/* ─── DASHBOARD CONTAINER ─── */}
        <div className="relative group/dash max-w-6xl mx-auto">
          
          {/* A. LEFT FLOAT: PII ISOLATION GUARD */}
          <motion.div 
            variants={floatingVariants(1.5)}
            animate="animate"
            className="absolute -left-16 top-10 hidden xl:flex z-40 w-44 bg-white border border-brand-violet/20 rounded-2xl shadow-premium p-4 items-center gap-3 backdrop-blur-md"
          >
             <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500">
                <ShieldCheck size={20} />
             </div>
             <div>
                <p className="text-[10px] font-mono font-black text-brand-slate/50 uppercase tracking-widest leading-none mb-1">Status</p>
                <div className="flex items-center gap-1.5">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-[11px] font-bold text-brand-navy">PII Isolated</span>
                </div>
             </div>
          </motion.div>

          {/* B. LEFT FLOAT: LIVE SIGNALS TICKER */}
          <motion.div 
            variants={floatingVariants(0.5)}
            animate="animate"
            className="absolute -left-20 top-1/2 -translate-y-1/2 hidden xl:block z-40 w-52 bg-white border border-brand-violet/20 rounded-2xl shadow-premium overflow-hidden backdrop-blur-md"
          >
             <div className="p-3 border-b border-light-border bg-light-bg/50">
                <div className="flex items-center gap-2">
                   <Zap size={12} className="text-brand-violet" />
                   <span className="text-[10px] font-mono font-black text-brand-navy uppercase tracking-widest">Live Signals</span>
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
                     "Feature Hover", "Rapid Scroll", "Menu Depth", "Identity Clear"
                   ].concat(["Intent Detection", "Hesitation Seen", "Focus Switch", "App Transition"]).map((signal, i) => (
                     <div key={i} className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-brand-slate">{signal}</span>
                        <span className="text-[9px] font-mono text-brand-slate/50">{(i % 9) + 1}ms</span>
                     </div>
                   ))}
                </motion.div>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white via-transparent to-white opacity-50" />
             </div>
          </motion.div>

          {/* 1. FLOATING SHARE MODAL (Top Right) */}
          <motion.div 
            variants={floatingVariants(1)}
            animate="animate"
            className="absolute -right-16 -top-10 hidden xl:block z-40 w-72 bg-white border border-brand-violet/20 rounded-[1.5rem] shadow-premium p-6 backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-6">
               <h4 className="text-[11px] font-mono font-black text-brand-navy uppercase tracking-widest">Share Board</h4>
               <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full"><MoreVertical size={14} /></Button>
            </div>
            
            <div className="space-y-5">
               <div className="space-y-3">
                  {[
                    { name: 'Admin', role: 'Owner', color: '#270F59' },
                    { name: 'Product', role: 'View', color: '#7B6CD9' }
                  ].map((p, i) => (
                    <div key={i} className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style={{ background: p.color }}>{p.name[0]}</div>
                       <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-bold text-brand-navy truncate leading-none mb-1">{p.name} Team</p>
                          <p className="text-[9px] text-brand-slate/60 truncate leading-none">Shared Access</p>
                       </div>
                       <span className="text-[9px] font-mono font-bold text-brand-slate/40 uppercase">{p.role}</span>
                    </div>
                  ))}
               </div>
               
               <div className="pt-4 border-t border-light-border flex items-center justify-between">
                  <Button variant="ghost" className="h-7 text-[10px] font-mono font-bold text-brand-violet p-0 hover:bg-transparent"><Share2 size={12} className="mr-1.5" /> Copy Link</Button>
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-brand-slate/10" />)}
                  </div>
               </div>
            </div>
          </motion.div>

          {/* 2. FLOATING ASSISTANT (Bottom Right) */}
          <motion.div 
            variants={floatingVariants(2.5)}
            animate="animate"
            className="absolute -right-20 bottom-10 hidden xl:block z-40 w-64 bg-brand-navy border border-brand-violet/30 rounded-[1.5rem] shadow-brand-glow2 p-6"
          >
            <div className="flex items-center gap-2 mb-4">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-mono font-black text-white/70 uppercase tracking-widest">AI Insights</span>
            </div>
            <p className="text-[12px] font-body text-white/50 leading-relaxed mb-6">
              "Detected a 15% drop in focus during the checkout transition. Suggesting flow optimization."
            </p>
            <Button className="w-full h-10 bg-brand-violet hover:bg-brand-purple text-white font-mono font-black text-[11px] uppercase tracking-widest rounded-xl transition-all">
               View Analysis
            </Button>
          </motion.div>
          
          {/* 3. MAIN DASHBOARD UI */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeInScale}
            className="w-full bg-white border border-brand-violet/10 rounded-[2.5rem] overflow-hidden shadow-premium flex flex-col md:flex-row min-h-[600px] lg:min-h-[700px] relative"
          >
            {/* Sidebar */}
            <aside className="hidden md:flex flex-col w-56 bg-brand-navy p-6 shrink-0 border-r border-brand-violet/10">
               <div className="flex items-center gap-2.5 mb-10">
                  <div className="w-8 h-8 bg-brand-violet rounded-lg flex items-center justify-center text-white"><Terminal size={16} /></div>
                  <span className="font-display font-black text-sm text-white uppercase tracking-wider">Cognera</span>
               </div>
               
               <nav className="space-y-1 mb-8">
                  {[
                    { label: 'Dashboard', icon: LayoutDashboard, active: true },
                    { label: 'Metric Tree', icon: GitBranch },
                    { label: 'Insights', icon: LineChart },
                    { label: 'Conversations', icon: Send },
                    { label: 'Experiments', icon: FlaskConical },
                    { label: 'Session Replay', icon: Video },
                  ].map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${item.active ? 'bg-brand-violet/20 text-brand-violet' : 'text-white/40 hover:text-white/70 hover:bg-white/5'}`}
                    >
                      <item.icon size={16} className={item.active ? 'text-brand-violet' : ''} />
                      <span className="text-[12px] font-mono font-bold tracking-tight">{item.label}</span>
                    </div>
                  ))}
               </nav>

               <div className="mt-auto space-y-4">
                  <div className="p-4 bg-brand-violet/10 rounded-2xl border border-brand-violet/20">
                    <p className="text-[10px] font-mono font-black text-brand-violet uppercase mb-2">Usage</p>
                    <div className="h-1 bg-brand-violet/20 rounded-full mb-2">
                       <div className="h-full bg-brand-violet rounded-full w-2/3" />
                    </div>
                    <p className="text-[9px] font-mono text-white/40">82% of limits used</p>
                  </div>
               </div>
            </aside>

            {/* Main Area */}
            <main className="flex-1 bg-light-bg flex flex-col min-w-0">
               <header className="h-16 flex items-center justify-between px-8 border-b border-light-border bg-white shrink-0">
                  <div className="flex items-center gap-2">
                     <Target size={14} className="text-brand-pink" />
                     <span className="text-[12px] font-mono font-black text-brand-navy uppercase tracking-widest">Active Retention Board</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-slate/40" />
                      <input className="bg-light-bg border border-light-border rounded-lg h-9 w-40 pl-9 text-[11px] outline-none focus:border-brand-violet/50" placeholder="Filter..." />
                    </div>
                    <Button size="sm" className="bg-brand-navy h-9 px-4 rounded-lg font-mono text-[11px] font-black uppercase tracking-widest">Deploy</Button>
                  </div>
               </header>
               
               <div className="p-8 space-y-6 overflow-hidden flex-1">
                  {/* Stats Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Focus Score', val: '92.4', delta: '+2.1%', color: 'text-brand-violet' },
                      { label: 'Retention', val: '48%', delta: '-0.5%', color: 'text-brand-pink' },
                      { label: 'App Switches', val: '12', delta: '-15%', color: 'text-emerald-500' },
                      { label: 'Avg Latency', val: '1.4ms', delta: 'stable', color: 'text-brand-blue' },
                    ].map((s, i) => (
                      <div key={i} className="bg-white p-5 rounded-2xl border border-light-border">
                        <p className="text-[9px] font-mono font-black text-brand-slate/40 uppercase tracking-widest mb-2">{s.label}</p>
                        <div className="flex items-end justify-between">
                          <p className={`text-2xl font-display font-bold text-brand-navy`}>{s.val}</p>
                          <span className={`text-[10px] font-mono font-bold ${s.delta.includes('+') ? 'text-emerald-500' : 'text-brand-slate/60'}`}>{s.delta}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Main Charts */}
                  <div className="grid lg:grid-cols-2 gap-6 h-[280px]">
                     <div className="bg-white border border-light-border rounded-[2rem] p-6 flex flex-col">
                        <div className="flex justify-between items-start mb-6">
                           <div>
                              <h4 className="text-[12px] font-mono font-black text-brand-navy uppercase tracking-widest mb-1">Behavioral Volume</h4>
                              <p className="text-[10px] text-brand-slate/50">Real-time signal stream</p>
                           </div>
                           <div className="flex gap-2">
                             <div className="w-2 h-2 rounded-full bg-brand-violet" />
                             <div className="w-2 h-2 rounded-full bg-brand-blue/30" />
                           </div>
                        </div>
                        <div className="flex-1 flex items-end gap-1.5 px-2">
                           {[40, 65, 45, 80, 50, 70, 90, 60, 40, 55, 75, 45, 60, 85].map((h, i) => (
                             <motion.div 
                               key={i}
                               initial={{ height: 0 }}
                               whileInView={{ height: `${h}%` }}
                               transition={{ delay: i * 0.05, duration: 0.8 }}
                               className="flex-1 bg-brand-violet/20 rounded-t-lg relative group cursor-pointer hover:bg-brand-violet/40 transition-colors"
                             >
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-brand-navy text-white text-[8px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                  {h}k
                                </div>
                             </motion.div>
                           ))}
                        </div>
                     </div>
                     
                     <div className="bg-white border border-light-border rounded-[2rem] p-6 flex flex-col">
                        <div className="flex justify-between items-start mb-6">
                           <div>
                              <h4 className="text-[12px] font-mono font-black text-brand-navy uppercase tracking-widest mb-1">Category Insights</h4>
                              <p className="text-[10px] text-brand-slate/50">Engagement by vertical</p>
                           </div>
                           <PieChart size={14} className="text-brand-pink" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center gap-4">
                           {[
                             { label: 'FinTech', val: 65, color: '#270F59' },
                             { label: 'Gaming', val: 45, color: '#7B6CD9' },
                             { label: 'Ecommerce', val: 30, color: '#D288F2' },
                           ].map((c, i) => (
                             <div key={i} className="space-y-1.5">
                                <div className="flex justify-between items-center text-[10px] font-mono font-bold">
                                  <span className="text-brand-navy">{c.label}</span>
                                  <span className="text-brand-slate/60">{c.val}%</span>
                                </div>
                                <div className="h-1.5 bg-light-bg rounded-full overflow-hidden">
                                   <motion.div 
                                      initial={{ width: 0 }}
                                      whileInView={{ width: `${c.val}%` }}
                                      transition={{ duration: 1, delay: i * 0.2 }}
                                      className="h-full rounded-full" 
                                      style={{ background: c.color }} 
                                   />
                                </div>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center gap-4 pt-4">
                    <Button variant="outline" className="flex-1 h-12 rounded-xl border-light-border font-mono text-[11px] font-black uppercase tracking-widest hover:bg-white hover:border-brand-violet">Extract SDK Logs</Button>
                    <Button className="flex-1 h-12 rounded-xl bg-brand-violet hover:bg-brand-purple text-white font-mono text-[11px] font-black uppercase tracking-widest transition-all">Generate PDF Report</Button>
                  </div>
               </div>
            </main>
          </motion.div>
        </div>
    </div>
  </section>
  )
}
