'use client'

import { motion, AnimatePresence, Variants } from 'framer-motion'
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
  PieChart,
  Activity
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function DashboardPreview({ className = "", dark = true }: { className?: string; dark?: boolean }) {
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

  // Theme Constants
  const bg = dark ? 'bg-midnight-navy' : 'bg-iridescent-pearl'
  const textPrimary = dark ? 'text-white' : 'text-midnight-navy'
  const textMuted = dark ? 'text-soft-slate' : 'text-soft-slate'
  const cardBg = dark ? 'glass-premium' : 'glass-light-premium shadow-xl'
  const headerBg = dark ? 'bg-white/5 border-white/5' : 'bg-white border-light-border'
  const inputBg = dark ? 'bg-white/5 border-white/10 text-white placeholder-white/20' : 'bg-white border-light-border text-midnight-navy placeholder-soft-slate'

  return (
    <section 
      className={`pt-16 pb-24 md:pt-20 md:pb-32 px-6 relative overflow-hidden ${bg} ${className}`}
    >
      {/* Liquid Metal Glows */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-luminous-emerald/5 blur-[120px] rounded-full -z-10 animate-pulse-glow" />
      <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-warm-gold/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-[1320px] mx-auto relative">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center mb-10 md:mb-14`}
        >
          <span className="inline-flex items-center gap-2 bg-luminous-emerald/10 text-luminous-emerald text-[11px] font-mono font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border border-luminous-emerald/20 mb-8">
            Precision Console
          </span>
          <h2 className={`text-4xl md:text-6xl font-display font-black tracking-tighter leading-tight mb-6 ${textPrimary}`}>
            Luxury <br />
            <span className="text-gradient-brand">Behavioral Intelligence</span>
          </h2>
          <p className={`font-body text-lg md:text-xl max-w-2xl mx-auto leading-relaxed opacity-60 ${textMuted}`}>
            The industry standard for privacy-first behavioral analysis. 
            Designed for clarity, built for enterprise scale.
          </p>
        </motion.div>

        {/* ─── DASHBOARD CONTAINER ─── */}
        <div className="relative group/dash max-w-6xl mx-auto">
          
          {/* A. LEFT FLOAT: PII ISOLATION GUARD */}
          <motion.div 
            variants={floatingVariants(1.5)}
            animate="animate"
            className="absolute -left-16 top-10 hidden xl:flex z-40 w-48 glass-premium rounded-2xl p-5 items-center gap-4"
          >
             <div className="w-10 h-10 rounded-xl bg-luminous-emerald/10 border border-luminous-emerald/20 flex items-center justify-center text-luminous-emerald">
                <ShieldCheck size={22} />
             </div>
             <div>
                <p className={`text-[10px] font-mono font-black uppercase tracking-widest leading-none mb-1.5 ${textMuted}`}>Signal Safety</p>
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-luminous-emerald animate-pulse" />
                   <span className={`text-[11px] font-bold ${textPrimary}`}>PII Isolated</span>
                </div>
             </div>
          </motion.div>

          {/* B. LEFT FLOAT: LIVE SIGNALS TICKER */}
          <motion.div 
            variants={floatingVariants(0.5)}
            animate="animate"
            className="absolute -left-20 top-1/2 -translate-y-1/2 hidden xl:block z-40 w-56 glass-premium rounded-2xl overflow-hidden"
          >
             <div className={`p-4 border-b ${headerBg}`}>
                <div className="flex items-center gap-2">
                   <Zap size={14} className="text-luminous-emerald" />
                   <span className={`text-[10px] font-mono font-black uppercase tracking-widest ${textPrimary}`}>Real-time Flow</span>
                </div>
             </div>
             <div className="h-32 relative overflow-hidden group/ticker">
                <motion.div 
                  initial={{ y: 0 }}
                  animate={{ y: [0, -280] }}
                  transition={{ 
                    duration: 15, 
                    repeat: Infinity, 
                    ease: "linear",
                  }}
                  className="p-4 space-y-4 group-hover/ticker:[animation-play-state:paused]"
                >
                   {[
                     "Intent Detection", "Hesitation Seen", "Focus Switch", "App Transition",
                     "Feature Hover", "Rapid Scroll", "Menu Depth", "Identity Clear",
                     "Intent Detection", "Hesitation Seen", "Focus Switch", "App Transition",
                     "Feature Hover", "Rapid Scroll", "Menu Depth", "Identity Clear"
                   ].map((signal, i) => (
                     <div key={i} className="flex items-center justify-between">
                        <span className={`text-[11px] font-bold ${textPrimary}`}>{signal}</span>
                        <span className={`text-[9px] font-mono text-warm-gold/60 tracking-wider`}>{(i % 8) + 1}ms</span>
                     </div>
                   ))}
                </motion.div>
                <div className={`absolute inset-0 pointer-events-none bg-gradient-to-b from-midnight-navy via-transparent to-midnight-navy opacity-60`} />
             </div>
          </motion.div>

          {/* 1. FLOATING SHARE MODAL (Top Right) */}
          <motion.div 
            variants={floatingVariants(1)}
            animate="animate"
            className="absolute -right-16 -top-10 hidden xl:block z-40 w-72 glass-premium rounded-[2rem] p-7 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
               <h4 className="text-[11px] font-mono font-black text-white uppercase tracking-[0.3em]">Collaborators</h4>
               <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-white/5 text-white/40"><MoreVertical size={14} /></Button>
            </div>
            
            <div className="space-y-6">
               <div className="space-y-4">
                  {[
                    { name: 'Admin', role: 'Owner', color: '#10B981' },
                    { name: 'Product', role: 'View', color: '#F59E0B' }
                  ].map((p, i) => (
                    <div key={i} className="flex items-center gap-4">
                       <div className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-black text-midnight-navy" style={{ background: p.color }}>{p.name[0]}</div>
                       <div className="flex-1 min-w-0">
                          <p className="text-[12px] font-bold text-white truncate leading-none mb-1.5">{p.name} Team</p>
                          <p className="text-[10px] text-soft-slate truncate leading-none">Access Granted</p>
                       </div>
                       <span className="text-[9px] font-mono font-black text-white/30 uppercase tracking-widest">{p.role}</span>
                    </div>
                  ))}
               </div>
               
               <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <Button variant="ghost" className="h-8 text-[11px] font-mono font-black text-luminous-emerald p-0 hover:bg-transparent uppercase tracking-widest">
                    <Share2 size={12} className="mr-2" /> Share
                  </Button>
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => <div key={i} className="w-7 h-7 rounded-full border-2 border-midnight-navy bg-white/10" />)}
                  </div>
               </div>
            </div>
          </motion.div>

          {/* 2. FLOATING ASSISTANT (Bottom Right) */}
          <motion.div 
            variants={floatingVariants(2.5)}
            animate="animate"
            className="absolute -right-20 bottom-10 hidden xl:block z-40 w-64 glass-premium rounded-[2rem] p-7 border-luminous-emerald/30"
          >
            <div className="flex items-center gap-2 mb-5">
               <div className="w-2 h-2 bg-luminous-emerald rounded-full animate-pulse" />
               <span className="text-[10px] font-mono font-black text-luminous-emerald uppercase tracking-[0.2em]">AI Intelligence</span>
            </div>
            <p className="text-[13px] font-body text-white/60 leading-relaxed mb-8">
              "Anomalous drop detected in checkout conversion for FinTech vertical. Investigating latency."
            </p>
            <Button className="group relative w-full h-12 bg-luminous-emerald hover:bg-emerald-400 text-midnight-navy font-display font-black text-[12px] uppercase tracking-widest rounded-xl transition-all overflow-hidden">
               <span className="relative z-10">Run Analysis</span>
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </Button>
          </motion.div>
          
          {/* 3. MAIN DASHBOARD UI */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeInScale}
            className={`w-full border rounded-[3rem] overflow-hidden shadow-hero-ui flex flex-col md:flex-row min-h-[600px] lg:min-h-[750px] relative ${dark ? 'glass-premium border-white/5' : 'bg-white border-light-border'}`}
          >
            {/* Sidebar */}
            <aside className="hidden md:flex flex-col w-64 bg-midnight-navy p-8 shrink-0 border-r border-white/5">
               <div className="flex items-center gap-3 mb-12">
                  <div className="w-10 h-10 bg-gradient-to-br from-luminous-emerald to-emerald-800 rounded-xl flex items-center justify-center text-midnight-navy shadow-lg shadow-luminous-emerald/20">
                    <Terminal size={18} strokeWidth={3} />
                  </div>
                  <span className="font-display font-black text-lg text-white uppercase tracking-tighter">Cognera</span>
               </div>
               
               <nav className="space-y-2 mb-10">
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
                      className={`flex items-center gap-4 px-4 py-3 rounded-2xl cursor-pointer transition-all ${item.active ? 'bg-luminous-emerald text-midnight-navy shadow-lg shadow-luminous-emerald/10' : 'text-soft-slate hover:text-white hover:bg-white/5'}`}
                    >
                      <item.icon size={18} strokeWidth={item.active ? 3 : 2} />
                      <span className="text-[13px] font-mono font-black uppercase tracking-widest">{item.label}</span>
                    </div>
                  ))}
               </nav>

               <div className="mt-auto">
                  <div className="p-5 bg-white/5 rounded-[1.5rem] border border-white/5">
                    <p className="text-[10px] font-mono font-black text-luminous-emerald uppercase tracking-widest mb-3">API Limit</p>
                    <div className="h-1.5 bg-white/5 rounded-full mb-3">
                       <div className="h-full bg-luminous-emerald rounded-full w-4/5 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    </div>
                    <p className="text-[10px] font-mono text-soft-slate font-bold">82% Processed</p>
                  </div>
               </div>
            </aside>

            {/* Main Area */}
            <main className={`flex-1 flex flex-col min-w-0 ${dark ? 'bg-white/[0.02]' : 'bg-iridescent-pearl'}`}>
               <header className={`h-20 flex items-center justify-between px-10 border-b shrink-0 ${headerBg}`}>
                  <div className="flex items-center gap-3">
                     <Target size={16} className="text-warm-gold" />
                     <span className={`text-[13px] font-mono font-black uppercase tracking-[0.2em] ${textPrimary}`}>Active Signal Board</span>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="relative group">
                      <Search size={14} className={`absolute left-3 top-1/2 -translate-y-1/2 ${textMuted} transition-colors group-hover:text-luminous-emerald`} />
                      <input className={`border rounded-xl h-10 w-48 pl-10 text-[11px] font-mono outline-none focus:border-luminous-emerald/50 transition-all ${inputBg}`} placeholder="Search Signal..." />
                    </div>
                    <Button size="sm" className="bg-luminous-emerald hover:bg-emerald-400 h-10 px-6 rounded-xl font-mono text-[11px] font-black uppercase tracking-widest text-midnight-navy shadow-lg shadow-luminous-emerald/20 transition-all hover:scale-105 active:scale-95">Deploy</Button>
                  </div>
               </header>
               
               <div className="p-10 space-y-8 overflow-hidden flex-1">
                  {/* Stats Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      { label: 'Focus Score', val: '92.4', delta: '+2.1%', color: 'text-luminous-emerald' },
                      { label: 'Retention', val: '48%', delta: '-0.5%', color: 'text-warm-gold' },
                      { label: 'App Switches', val: '12', delta: '-15%', color: 'text-emerald-400' },
                      { label: 'Avg Latency', val: '1.4ms', delta: 'stable', color: 'text-white' },
                    ].map((s, i) => (
                      <div key={i} className={`${cardBg} p-6 rounded-[1.5rem] border border-white/5 transition-all duration-300 hover:scale-[1.02] hover:border-luminous-emerald/20 cursor-default`}>
                        <p className={`text-[10px] font-mono font-black uppercase tracking-wider mb-3 ${textMuted}`}>{s.label}</p>
                        <div className="flex items-end justify-between">
                          <p className={`text-3xl font-display font-black ${textPrimary}`}>{s.val}</p>
                          <span className={`text-[10px] font-mono font-black ${s.delta.includes('+') ? 'text-luminous-emerald' : 'text-soft-slate/60'}`}>{s.delta}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Main Charts */}
                  <div className="grid lg:grid-cols-2 gap-8 h-[300px]">
                     <div className={`${cardBg} border-white/5 rounded-[2.5rem] p-8 flex flex-col transition-all duration-300 hover:border-luminous-emerald/10`}>
                        <div className="flex justify-between items-start mb-8">
                           <div>
                              <h4 className={`text-[13px] font-mono font-black uppercase tracking-widest mb-1.5 ${textPrimary}`}>Behavioral Density</h4>
                              <p className={`text-[11px] font-body opacity-40 ${textMuted}`}>Global signal telemetry</p>
                           </div>
                           <div className="flex gap-2">
                             <div className="w-2 h-2 rounded-full bg-luminous-emerald shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                             <div className="w-2 h-2 rounded-full bg-white/10" />
                           </div>
                        </div>
                        <div className="flex-1 flex items-end gap-2 px-2">
                           {[40, 65, 45, 80, 50, 70, 90, 60, 40, 55, 75, 45, 60, 85].map((h, i) => (
                             <motion.div 
                                key={i}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${h}%` }}
                                transition={{ delay: i * 0.05, duration: 0.8 }}
                                className="flex-1 bg-gradient-to-t from-luminous-emerald/40 to-luminous-emerald bg-opacity-20 rounded-t-xl relative group cursor-pointer hover:from-warm-gold hover:to-gold-400 transition-all"
                             >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-midnight-navy text-[10px] font-black px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-1 shadow-xl">
                                  {h}k
                                </div>
                             </motion.div>
                           ))}
                        </div>
                     </div>
                     
                     <div className={`${cardBg} border-white/5 rounded-[2.5rem] p-8 flex flex-col transition-all duration-300 hover:border-warm-gold/10`}>
                        <div className="flex justify-between items-start mb-8">
                           <div>
                              <h4 className={`text-[13px] font-mono font-black uppercase tracking-widest mb-1.5 ${textPrimary}`}>Metric Cluster</h4>
                              <p className={`text-[11px] font-body opacity-40 ${textMuted}`}>Performance distribution</p>
                           </div>
                           <PieChart size={16} className="text-warm-gold" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center gap-5">
                           {[
                             { label: 'Enterprise', val: 65, color: '#10B981' },
                             { label: 'Institutional', val: 45, color: '#F59E0B' },
                             { label: 'Startup', val: 30, color: '#F8FAFB' },
                           ].map((c, i) => (
                             <div key={i} className="space-y-2">
                                <div className="flex justify-between items-center text-[11px] font-mono font-black uppercase tracking-widest">
                                  <span className={textPrimary}>{c.label}</span>
                                  <span className="text-white/40">{c.val}%</span>
                                </div>
                                <div className={`h-2 rounded-full overflow-hidden bg-white/5`}>
                                   <motion.div 
                                      initial={{ width: 0 }}
                                      whileInView={{ width: `${c.val}%` }}
                                      transition={{ duration: 1, delay: i * 0.2 }}
                                      className="h-full rounded-full shadow-[0_0_8px_rgba(255,255,255,0.1)]" 
                                      style={{ background: c.color }} 
                                   />
                                </div>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center gap-6 pt-6">
                    <Button variant="outline" className="flex-1 h-16 rounded-[1.5rem] border-white/10 font-mono text-[11px] font-black uppercase tracking-widest hover:bg-white/5 transition-all text-warm-gold hover:text-white">Export Audit Logs</Button>
                    <Button className="group relative flex-1 h-16 rounded-[1.5rem] bg-gradient-to-r from-luminous-emerald to-emerald-600 text-midnight-navy font-display font-black text-[12px] uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 overflow-hidden shadow-xl shadow-luminous-emerald/10">
                       <span className="relative z-10">Generate Dossier</span>
                       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
                    </Button>
                  </div>
               </div>
            </main>
          </motion.div>
        </div>
    </div>
  </section>
  )
}

