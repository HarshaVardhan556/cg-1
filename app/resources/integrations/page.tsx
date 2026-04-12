'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Plus, 
  ArrowRight, 
  Layers, 
  Zap, 
  Puzzle, 
  Globe, 
  ShieldCheck, 
  Search,
  CheckCircle2,
  Cpu,
  ArrowUpRight
} from 'lucide-react'

const integrations = [
  {
    category: 'Data Pipelines',
    items: [
      { name: 'Apache Kafka', desc: 'Real-time distributed signal streaming.', icon: Globe, status: 'Production-ready' },
      { name: 'Segment', desc: 'Sync behavioral signals to 200+ destinations.', icon: Layers, status: 'Verified' },
      { name: 'Google BigQuery', desc: 'Deep analytical warehousing for signals.', icon: Zap, status: 'High Volume' }
    ]
  },
  {
    category: 'Engagement Platforms',
    items: [
      { name: 'Braze', desc: 'Personalize campaigns using session momentum.', icon: Cpu, status: 'Verified' },
      { name: 'CleverTap', desc: 'Real-time retention loops via behavioral data.', icon: Puzzle, status: 'Certified' },
      { name: 'MoEngage', desc: 'Cross-channel insights for mobile behavior.', icon: ShieldCheck, status: 'Alpha' }
    ]
  }
]

export default function IntegrationsPage() {
  return (
    <main className="min-h-screen bg-white text-[#1B3A57] selection:bg-indigo-100 overflow-hidden">
      <Navbar dark={false} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden bg-[#FDFCFB]">
        <div className="absolute inset-0 z-0 opacity-10 light-grid" />
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-[800px] h-[800px] bg-indigo-500/5 blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-indigo-100 bg-white text-indigo-600 shadow-sm shadow-indigo-500/5"
          >
             <Puzzle size={16} />
             <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em]">Ecosystem & Plugins</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-12"
          >
            Connect your <br />
            <span className="text-indigo-600">Intelligence Layers.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-body font-medium leading-relaxed text-[#3A6D8C]/60 mb-12 max-w-2xl"
          >
            Move behavioral signals seamlessly across your stack. No silos. No custom plumbing. Just instant data accessibility.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center bg-white border border-indigo-50 rounded-[2rem] p-2 pl-8 shadow-2xl w-full max-w-xl group focus-within:ring-4 focus:ring-indigo-500/5 transition-all"
          >
             <Search size={20} className="text-indigo-200" />
             <input type="text" placeholder="Search 200+ Integrations..." className="flex-1 bg-transparent border-none text-sm font-medium px-4 outline-none placeholder:text-indigo-200 text-[#1B3A57]" />
             <button className="px-8 py-4 rounded-2xl bg-indigo-600 text-white font-display font-black text-xs uppercase tracking-widest hover:bg-indigo-500 transition-all">Filter</button>
          </motion.div>
        </div>
      </section>

      {/* Integration Display */}
      <section className="py-24 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto space-y-32">
          
          {integrations.map((group, idx) => (
            <div key={idx} className="space-y-12">
               <div className="flex items-center gap-6">
                <h3 className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-indigo-200/60 whitespace-nowrap">
                  {group.category}
                </h3>
                <div className="h-px w-full bg-indigo-50" />
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {group.items.map((item, i) => (
                   <motion.div
                    key={i}
                    whileHover={{ y: -8 }}
                    className="p-10 rounded-[2.5rem] bg-[#FDFCFB] border border-indigo-50 hover:border-indigo-200 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden"
                   >
                     <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight size={24} className="text-indigo-600" />
                     </div>
                     
                     <div className="flex flex-col h-full">
                        <div className="w-16 h-16 rounded-2xl bg-white shadow-xl border border-indigo-50 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500">
                           <item.icon size={28} className="text-indigo-600" />
                        </div>
                        
                        <div className="space-y-4 mb-10 min-h-[100px]">
                           <h4 className="text-2xl font-display font-black text-[#1B3A57] tracking-tight">{item.name}</h4>
                           <p className="text-sm font-body text-[#3A6D8C]/60 leading-relaxed font-medium">{item.desc}</p>
                        </div>
                        
                        <div className="flex items-center justify-between pt-8 border-t border-indigo-50 mt-auto">
                           <div className="flex items-center gap-2">
                             <CheckCircle2 size={14} className="text-emerald-500" />
                             <span className="text-[10px] font-mono font-black text-[#1B3A57]/40 uppercase tracking-widest">{item.status}</span>
                           </div>
                           <button className="text-[10px] font-mono font-black text-indigo-600 uppercase tracking-widest hover:underline">Configuration</button>
                        </div>
                     </div>
                   </motion.div>
                 ))}
                 
                 {/* Empty / Add custom card */}
                 <div className="p-10 rounded-[2.5rem] border border-dashed border-indigo-100 flex flex-col items-center justify-center text-center gap-6 group hover:bg-indigo-50/10 transition-colors">
                    <div className="w-16 h-16 rounded-full border border-dashed border-indigo-200 flex items-center justify-center text-indigo-300">
                       <Plus size={32} />
                    </div>
                    <div className="space-y-2">
                       <h5 className="text-lg font-display font-black text-[#1B3A57]">Build Custom Adapter</h5>
                       <p className="text-xs font-body text-[#3A6D8C]/40">Use our SDK hooks to pipe signals anywhere.</p>
                    </div>
                 </div>
              </div>
            </div>
          ))}

          {/* Institutional CTA */}
          <div className="p-12 md:p-20 rounded-[4rem] bg-[#1B3A57] text-white relative overflow-hidden shadow-3xl">
             <div className="absolute inset-0 dark-grid opacity-[0.05]" />
             <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
                <div className="space-y-8">
                   <h3 className="text-4xl md:text-5xl font-display font-black tracking-tight leading-tight">Unified Signal <br /> Orchestration.</h3>
                   <p className="text-lg text-white/50 leading-relaxed font-body">
                      Our enterprise bridge architecture allows for real-time synchronization across hundreds of nodes with sub-millisecond overhead. Join the elite product teams optimizing their behavioral stacks.
                   </p>
                   <div className="flex gap-4">
                      <div className="flex -space-x-3">
                         {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-[#1B3A57] bg-slate-800" />)}
                      </div>
                      <div className="text-[10px] font-mono font-black uppercase tracking-[0.2em] self-center opacity-40 italic">200+ Verified Adapters</div>
                   </div>
                </div>
                <div className="flex flex-col gap-6">
                   <button className="w-full py-6 rounded-2xl bg-luminous-emerald text-midnight-navy font-display font-black text-xs uppercase tracking-[0.3em] hover:scale-105 transition-all shadow-xl">
                      Request Custom Node Implementation
                   </button>
                   <Link href="/resources/api" className="w-full py-6 rounded-2xl border border-white/10 text-center text-white font-mono font-black text-[10px] uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                      Browse Full API Namespace
                   </Link>
                </div>
             </div>
          </div>
        </div>
      </section>

      <Footer dark={false} />
    </main>
  )
}
