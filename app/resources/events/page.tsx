'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Calendar, 
  PlayCircle, 
  Users, 
  ArrowRight, 
  Video, 
  Clock, 
  ChevronRight,
  Activity,
  Lock,
  Target
} from 'lucide-react'
import Link from 'next/link'

const pastEvents = [
  {
    title: 'Behavioral Protocols v2.4 Rollout',
    date: 'March 14, 2026',
    duration: '47 min',
    category: 'Engineering',
    speaker: 'Dr. Aris Chen, CTO',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Privacy-First Architecture in DPDP',
    date: 'February 22, 2026',
    duration: '32 min',
    category: 'Compliance',
    speaker: 'Sarah Jenkins, Legal Lead',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Mapping Intent vs. Interaction',
    date: 'January 10, 2026',
    duration: '58 min',
    category: 'Data Science',
    speaker: 'Marcus Thorne, Chief Scientist',
    image: 'https://images.unsplash.com/photo-1551288049-bbda48336ad1?auto=format&fit=crop&q=80&w=800'
  },
]

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-white text-[#0A0C14] selection:bg-indigo-100/50">
      <Navbar dark={false} />

      {/* ─── ELITE HUB HEADER ─── */}
      <section className="pt-40 pb-20 relative overflow-hidden bg-[#FAFBFF]">
        <div className="absolute inset-0 z-0 opacity-[0.03] dot-matrix" />
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-indigo-500/5 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="space-y-6">
               <div className="flex items-center gap-3">
                  <div className="px-3 py-1.5 rounded-lg bg-[#55EFC4]/10 border border-[#55EFC4]/20 text-emerald-600 text-[10px] font-mono font-black uppercase tracking-[0.3em] shadow-sm">
                    Intelligence Hub
                  </div>
                  <div className="h-px w-8 bg-indigo-100" />
                  <span className="text-[10px] font-mono font-black text-indigo-300 uppercase tracking-widest">Knowledge Transfer</span>
               </div>
               <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter text-[#0A0C14] leading-[0.9]">
                 Learning <br />
                 <span className="text-indigo-600 opacity-40 italic">&</span> Protocols.
               </h1>
            </div>
            <p className="text-lg font-body text-[#0A0C14]/40 max-w-sm font-medium leading-relaxed">
              Live briefings and deep-dive sessions on the future of behavioral intelligence. 
              Led by the architects of the Cognera engine.
            </p>
        </div>
      </section>

      {/* ─── FEATURED SESSION ─── */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-[3.5rem] overflow-hidden bg-[#0A0C14] text-white p-12 md:p-20 shadow-3xl flex flex-col lg:grid lg:grid-cols-[1fr_400px] gap-16 items-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-1000" />
            
            <div className="relative z-10 space-y-10">
               <div className="flex items-center gap-4">
                  <div className="px-4 py-2 rounded-full bg-[#55EFC4] text-[#0A0C14] text-[10px] font-mono font-black uppercase tracking-[0.25em] animate-pulse">
                     Live Briefing
                  </div>
                  <span className="text-[11px] font-mono font-black text-white/40 uppercase tracking-widest">April 24, 2026 • 10:00 AM EST</span>
               </div>
               
               <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-none">
                 Zero to Production: <br />
                 <span className="text-indigo-400">The Implementation Masterclass</span>
               </h2>
               
               <p className="text-xl text-white/50 font-body max-w-xl leading-relaxed font-medium">
                 A high-velocity walkthrough of integrating Cognera SDK into large-scale enterprise environments. 
                 From node authorization to behavioral clustering.
               </p>
               
               <div className="flex flex-wrap gap-8 items-center pt-6">
                  <button className="px-10 py-5 bg-white text-black rounded-2xl font-display font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all">
                    Register Interest
                  </button>
                  <div className="flex items-center gap-4">
                     <Users size={18} className="text-indigo-400" />
                     <span className="text-[11px] font-mono font-black text-white uppercase tracking-widest">840+ Investigators Registered</span>
                  </div>
               </div>
            </div>

            <div className="relative z-10 w-full group-hover:scale-[1.02] transition-transform duration-1000">
               <div className="aspect-square rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1550745613-228cf9b48f93?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center" />
                  <div className="relative z-10 w-24 h-24 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover:bg-[#55EFC4] transition-colors duration-500 cursor-pointer">
                     <PlayCircle size={48} strokeWidth={1.5} />
                  </div>
                  <span className="relative z-10 mt-6 text-[10px] font-mono font-black text-white/60 uppercase tracking-[0.3em]">Trailer Available</span>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── KNOWLEDGE REPOSITORY (PAST) ─── */}
      <section className="py-24 px-8 bg-[#FAFBFF]">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
             <div className="space-y-4">
                <h3 className="text-4xl font-display font-black tracking-tight text-[#0A0C14]">On-Demand Library</h3>
                <p className="text-[#0A0C14]/30 font-body font-bold text-lg">Revisit foundational briefings anytime.</p>
             </div>
             <button className="flex items-center gap-3 text-[11px] font-mono font-black uppercase tracking-widest text-indigo-600 hover:gap-5 transition-all">
                Full Repository <ArrowRight size={14} />
             </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative flex flex-col rounded-[2.5rem] bg-white border border-indigo-50 overflow-hidden hover:shadow-3xl transition-all duration-500 cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                   <img src={event.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-transparent transition-colors duration-500" />
                   <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[9px] font-mono font-black text-white uppercase tracking-widest flex items-center gap-2">
                     <Clock size={10} className="text-[#55EFC4]" /> {event.duration}
                   </div>
                </div>
                
                <div className="p-8 space-y-6">
                   <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono font-black text-indigo-400 uppercase tracking-widest">{event.category}</span>
                      <div className="w-1 h-1 rounded-full bg-indigo-100" />
                      <span className="text-[10px] font-mono font-black text-[#0A0C14]/30 uppercase tracking-widest">{event.date}</span>
                   </div>
                   <h4 className="text-xl md:text-2xl font-display font-black text-[#0A0C14] group-hover:text-indigo-600 transition-colors leading-tight">
                     {event.title}
                   </h4>
                   <div className="pt-4 border-t border-indigo-50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-400">
                           <Activity size={14} />
                        </div>
                        <span className="text-[11px] font-bold text-[#0A0C14]/60">{event.speaker}</span>
                      </div>
                      <PlayCircle size={20} className="text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INSIGHTS BAR ─── */}
      <section className="py-20 px-8 border-t border-indigo-50">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 bg-[#0A0C14] rounded-[2.5rem] p-12 md:p-16 relative overflow-hidden">
            <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-indigo-500/10 to-transparent" />
            <div className="relative z-10 space-y-4">
               <h4 className="text-3xl font-display font-black text-white tracking-tight">Need a custom briefing?</h4>
               <p className="text-white/40 font-body font-medium text-lg leading-relaxed">
                 Institutional teams can request dedicated workshops on DPDP <br className="hidden md:block" />
                 compliance and behavioral signal auditing.
               </p>
            </div>
            <Link href="/contact-sales" className="relative z-10 px-8 py-4 bg-white text-black rounded-xl font-display font-black text-xs uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shrink-0">
               Inquire Details
            </Link>
         </div>
      </section>

      <Footer dark={true} />
    </main>
  )
}
