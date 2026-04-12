'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Headphones, 
  MessageSquare, 
  Mail, 
  Phone, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Calendar,
  Globe,
  Clock,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-white text-[#1B3A57] selection:bg-indigo-100 overflow-hidden">
      <Navbar dark={false} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden bg-[#FDFCFB]">
        <div className="absolute inset-0 z-0 opacity-10 light-grid" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-indigo-100 bg-white text-indigo-600 shadow-sm"
          >
             <Headphones size={16} />
             <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em]">Engineering Response Center</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-12"
          >
            Direct access to <br />
            <span className="text-indigo-600">Expertise.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-body font-medium leading-relaxed text-[#3A6D8C]/60 mb-12 max-w-2xl mx-auto"
          >
            No generic ticket systems. No bots. Talk directly to the engineers building the behavioral intelligence layer.
          </motion.p>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_0.8fr] gap-20 items-start">
             
             {/* Main Channels */}
             <div className="space-y-10">
                <div className="grid md:grid-cols-2 gap-8">
                   {[
                     { title: "Priority Email", desc: "For technical integration queries and SDK auditing.", icon: Mail, val: "support@cognera.io", cta: "Draft Email" },
                     { title: "Live Chat Hub", desc: "Real-time sync for dashboard and reporting issues.", icon: MessageSquare, val: "Available 24/7", cta: "Open Chat" },
                     { title: "Enterprise Line", desc: "Dedicated support for institutional and DPDP audit nodes.", icon: Phone, val: "+1 (888) COGNERA", cta: "Call Desk" },
                     { title: "Scheduling", desc: "Book a deep-dive session with an integration architect.", icon: Calendar, val: "15/30/60 min", cta: "View Calendar" }
                   ].map((item, i) => (
                     <div key={i} className="p-10 rounded-[2.5rem] bg-[#FDFCFB] border border-indigo-50 hover:border-indigo-200 hover:shadow-2xl transition-all duration-500 group">
                        <div className="w-14 h-14 rounded-2xl bg-white shadow-xl border border-indigo-50 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                           <item.icon size={24} className="text-indigo-600" />
                        </div>
                        <h4 className="text-xl font-display font-black text-[#1B3A57] mb-2">{item.title}</h4>
                        <p className="text-xs font-mono font-black text-indigo-400 uppercase tracking-widest mb-6">{item.val}</p>
                        <p className="text-sm font-body text-[#3A6D8C]/70 leading-relaxed mb-10 font-medium">{item.desc}</p>
                        <button className="text-[10px] font-mono font-black uppercase tracking-[0.2em] text-[#1B3A57] flex items-center gap-3 transition-all hover:gap-5">
                           {item.cta} <ArrowRight size={14} className="text-indigo-600" />
                        </button>
                     </div>
                   ))}
                </div>
             </div>

             {/* Sidebar Info */}
             <aside className="space-y-8 sticky top-32">
                <div className="p-12 rounded-[3.5rem] bg-[#1B3A57] text-white relative overflow-hidden shadow-3xl">
                   <div className="absolute top-0 right-0 p-8 opacity-10"><ShieldCheck size={48} /></div>
                   <h3 className="text-2xl font-display font-black mb-6 leading-tight">Service Level <br /> Agreement (SLA)</h3>
                   <div className="space-y-8 relative z-10">
                      {[
                        { label: "Critical Response", val: "Sub 30 Min" },
                        { label: "Technical Sync", val: "4 Hours" },
                        { label: "Environment Uptime", val: "99.99%" },
                        { label: "Support Coverage", val: "Global / 24x7" }
                      ].map((s, i) => (
                        <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4">
                           <span className="text-[10px] font-mono font-black text-white/40 uppercase tracking-widest">{s.label}</span>
                           <span className="text-sm font-display font-black text-white">{s.val}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="p-12 rounded-[3.5rem] bg-indigo-50 border border-indigo-100 flex flex-col gap-8">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                         <Globe size={18} />
                      </div>
                      <h5 className="text-lg font-display font-black text-[#1B3A57]">Global Presence</h5>
                   </div>
                   <p className="text-sm font-body text-[#3A6D8C]/60 leading-relaxed font-medium">
                      Our support nodes are distributed across Bengaluru, San Francisco, and London to ensure localized engineering response.
                   </p>
                </div>
             </aside>
          </div>
        </div>
      </section>

      {/* Self-Service Section */}
      <section className="py-24 px-6 bg-[#FDFCFB] border-t border-indigo-50">
        <div className="max-w-7xl mx-auto text-center space-y-20">
           <div className="space-y-4">
              <h2 className="text-4xl font-display font-black text-[#1B3A57] tracking-tight">Solve it instantly.</h2>
              <p className="text-lg text-[#3A6D8C]/60 font-body">Browse our self-service libraries for immediate clarity.</p>
           </div>
           
           <div className="grid md:grid-cols-3 gap-12">
              {[
                { title: "Documentation", icon: Clock, desc: "Step-by-step implementation logs and logic flows.", href: "/resources/docs" },
                { title: "API Stats", icon: Zap, desc: "Real-time health monitoring of all intelligence nodes.", href: "/resources/api" },
                { title: "Updates", icon: Sparkles, desc: "Follow our latest patching and security iterations.", href: "/resources/whats-new" }
              ].map((card, i) => (
                <Link key={i} href={card.href} className="group">
                   <div className="flex flex-col items-center gap-6">
                      <div className="w-20 h-20 rounded-full border border-indigo-100 bg-white shadow-xl flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                         <card.icon size={28} />
                      </div>
                      <h4 className="text-xl font-display font-black text-[#1B3A57] group-hover:text-indigo-600 transition-colors">{card.title}</h4>
                      <p className="text-sm font-medium font-body text-[#3A6D8C]/40 leading-relaxed max-w-xs">{card.desc}</p>
                   </div>
                </Link>
              ))}
           </div>
        </div>
      </section>

      <Footer dark={true} />
    </main>
  )
}
