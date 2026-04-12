'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Users, 
  MessageCircle, 
  Terminal, 
  MessageSquare, 
  Globe, 
  Zap, 
  Heart,
  Network,
  ArrowRight,
  ShieldCheck,
  Star
} from 'lucide-react'

const communityChannels = [
  {
    title: 'Developer Slack',
    description: 'Join 2,400+ engineers building next-gen analytics. Real-time debugging and signal logic discussions.',
    icon: MessageCircle,
    cta: 'Connect on Slack',
    href: '#',
    color: '#E01E5A',
    stats: '2.4k+ Online'
  },
  {
    title: 'GitHub Core',
    description: 'Contribute to our open-source edge adapters. View roadmaps, report issues, and influence the RFCs.',
    icon: Terminal,
    cta: 'View Repositories',
    href: 'https://github.com/cognera',
    color: '#333',
    stats: '1.2k Stars'
  },
  {
    title: 'Developer Forum',
    description: 'Deep-dive into implementation patterns, performance audits, and category mapping schemas.',
    icon: MessageSquare,
    cta: 'Browse Discussions',
    href: '#',
    color: '#10B981',
    stats: '15k Threads'
  }
]

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-[#010D26] text-white selection:bg-indigo-500/30 overflow-hidden">
      <Navbar dark={true} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Connection Background Visual */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[radial-gradient(circle,_rgba(123,108,217,0.05)_1px,_transparent_1px)] bg-[length:40px_40px]" />
           <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 mb-8 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl"
            >
               <Users size={16} className="text-luminous-emerald" />
               <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-white">Global Network</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] mb-12"
            >
              The Heart of <br />
              <span className="text-gradient-brand">Privacy Engineering.</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl font-body font-medium leading-relaxed text-white/40 mb-12 max-w-2xl mx-auto"
            >
              Connect with 10k+ innovators building the future of ethical digital intelligence. No silos. No secrets. Just code.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-8"
            >
               <div className="flex items-center gap-4 px-8 py-4 rounded-2xl bg-white text-midnight-navy font-display font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl">
                  Get Commmunity Access
               </div>
               <div className="flex items-center gap-6 text-white/40 font-mono text-xs">
                  <div className="flex -space-x-3">
                     {[1,2,3,4].map(i => (
                       <div key={i} className="w-8 h-8 rounded-full border-2 border-[#010D26] bg-slate-800" />
                     ))}
                  </div>
                  <span className="uppercase tracking-widest font-black">120+ Active Contributors</span>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Grid */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {communityChannels.map((channel, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-full flex flex-col bg-white/05 backdrop-blur-xl border border-white/5 rounded-[3rem] p-12 overflow-hidden hover:border-white/20 transition-all duration-500 shadow-3xl"
              >
                {/* Visual Accent */}
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 transition-all duration-500 opacity-0 group-hover:opacity-100" 
                  style={{ background: `linear-gradient(90deg, transparent, ${channel.color}, transparent)` }}
                />
                
                <div className="relative z-10 flex flex-col h-full text-center items-center">
                  <div 
                    className="w-20 h-20 rounded-[2rem] flex items-center justify-center mb-10 transition-transform group-hover:scale-110 group-hover:rotate-6 duration-500 shadow-2xl"
                    style={{ background: `linear-gradient(135deg, ${channel.color}20, ${channel.color}40)`, border: `1px solid ${channel.color}30` }}
                  >
                     <channel.icon size={36} style={{ color: channel.color }} />
                  </div>
                  
                  <h3 className="text-2xl font-display font-black text-white mb-4 tracking-tight">
                    {channel.title}
                  </h3>
                  <p className="text-sm font-body text-white/40 leading-relaxed mb-10 flex-grow font-medium">
                    {channel.description}
                  </p>
                  
                  <div className="space-y-6 w-full mt-auto">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group-hover:border-white/10 transition-all">
                       <span className="text-[10px] font-mono font-black text-white/30 uppercase tracking-[0.2em]">Live Status</span>
                       <span className="text-[10px] font-mono font-black text-luminous-emerald uppercase tracking-widest">{channel.stats}</span>
                    </div>
                    <Link 
                      href={channel.href}
                      className="inline-flex w-full items-center justify-center gap-3 py-5 rounded-2xl border border-white/10 text-white font-display font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/5 transition-all"
                    >
                      {channel.cta}
                      <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
                    </Link>
                  </div>
                </div>

                {/* Decorative Background Icon */}
                <channel.icon size={200} className="absolute -top-10 -right-10 text-white/[0.01] pointer-events-none" />
              </motion.div>
            ))}
          </div>

          {/* Social Proof Bar */}
          <div className="mt-32 p-12 rounded-[4rem] bg-gradient-to-br from-indigo-500/10 to-transparent border border-white/5 relative overflow-hidden group">
             <div className="absolute inset-0 bg-holographic opacity-0 group-hover:opacity-10 transition-opacity duration-1000" />
             <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left relative z-10">
                <div className="space-y-4">
                   <div className="flex justify-center md:justify-start gap-4 mb-6">
                      <div className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                        <ShieldCheck size={12} /> Privacy Guaranteed
                      </div>
                      <div className="px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                        <Star size={12} fill="currentColor" /> Open Governance
                      </div>
                   </div>
                   <h4 className="text-3xl font-display font-black text-white">Shaping the roadmap, together.</h4>
                   <p className="text-white/40 font-body text-base max-w-sm">
                      Our product roadmap is entirely public. Join the contributors making the internet more private.
                   </p>
                </div>
                <div className="flex flex-col items-center gap-6">
                   <div className="text-[10px] font-mono font-black text-white/20 uppercase tracking-[0.4em]">Current Momentum</div>
                   <div className="text-6xl md:text-7xl font-display font-black text-white transition-transform group-hover:scale-110 duration-700">99.2%</div>
                   <div className="text-[10px] font-mono font-black text-white/50 uppercase tracking-widest">Community Trust Rating</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      <Footer dark={true} />
    </main>
  )
}
