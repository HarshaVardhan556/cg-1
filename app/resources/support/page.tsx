'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Headphones, MessageCircle, BookOpen, Clock, ShieldCheck, ArrowRight, Search, Mail, LifeBuoy } from 'lucide-react'

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#010614] selection:bg-[#06B6D4]/30">
      <Navbar />

      {/* Support Hero - Deep Dark Premium */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden bg-[#010614] border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] bg-[#06B6D4]/5 blur-[120px] rounded-full" />
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'radial-gradient(#050810 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }} />
        </div>

        <div className="max-w-[1000px] mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8"
          >
            <LifeBuoy size={14} className="text-[#06B6D4]" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white/50">
              Cognera Support Hub
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white"
          >
             How can we help <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#3B82F6]">accelerate you?</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative max-w-2xl mx-auto mt-10 shadow-2xl shadow-[#06B6D4]/10 rounded-2xl"
          >
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="text-white/30" size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search documentation, API references, or guides..." 
              className="w-full pl-14 pr-6 py-5 text-lg rounded-2xl bg-[#060B1A] border border-white/10 text-white placeholder-white/30 focus:border-[#06B6D4] focus:ring-4 focus:ring-[#06B6D4]/20 transition-all outline-none"
            />
            <div className="absolute inset-y-0 right-3 flex items-center">
               <button className="bg-[#050810] text-white px-5 py-2.5 rounded-xl font-bold text-sm tracking-wide hover:bg-[#06B6D4] transition-colors">
                 Search
               </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Support Channels Grid */}
      <section className="py-24 px-6 max-w-[1360px] mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: MessageCircle,
              title: 'Live Engineer Chat',
              desc: 'Connect directly with our implementation engineers. Real humans, real solutions.',
              meta: '< 4 hr response time',
              href: '#',
              color: 'text-indigo-400',
              bg: 'bg-indigo-500/10',
            },
            {
              icon: BookOpen,
              title: 'Knowledge Base',
              desc: 'Step-by-step integration guides, architecture docs, and best practices.',
              meta: 'Always up to date',
              href: '/resources/docs',
              color: 'text-emerald-400',
              bg: 'bg-emerald-500/10',
            },
            {
              icon: ShieldCheck,
              title: 'Compliance Reviews',
              desc: 'DPDP or GDPR audit coming up? Request architecture diagrams or BAA signatures.',
              meta: 'Enterprise Service',
              href: '/contact-sales',
              color: 'text-[#06B6D4]',
              bg: 'bg-[#06B6D4]/10',
            },
          ].map((channel, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#050A1A] border border-white/10 rounded-[2rem] p-8 hover:shadow-2xl hover:border-white/20 hover:-translate-y-1 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-5 transition-opacity">
                <channel.icon size={100} />
              </div>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${channel.bg} ${channel.color} mb-6`}>
                <channel.icon size={24} />
              </div>
              <div className="mb-6">
                 <span className="text-[10px] uppercase font-bold tracking-widest text-white/30 mb-2 block">{channel.meta}</span>
                 <h3 className="text-xl font-bold text-white mb-3">{channel.title}</h3>
                 <p className="text-white/50 text-sm leading-relaxed">{channel.desc}</p>
              </div>
              <Link href={channel.href} className={`inline-flex items-center gap-2 text-sm font-bold ${channel.color} group-hover:gap-3 transition-all`}>
                Access Portal <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Enterprise Contact Block */}
      <section className="pb-24 px-6 max-w-[1360px] mx-auto">
        <motion.div
           initial={{ opacity: 0, scale: 0.98 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="bg-[#050810] rounded-[3rem] p-12 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12"
        >
          <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-gradient-to-br from-[#06B6D4]/20 to-[#3B82F6]/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Enterprise Onboarding</h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Enterprise clusters receive a dedicated technical account manager, a private Slack channel, and an SLA guaranteeing responses in under 2 hours.
            </p>
            <ul className="grid sm:grid-cols-2 gap-4 mb-0">
               <li className="flex items-center gap-3 text-white/80 font-medium">
                 <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[#06B6D4]"><Headphones size={12} /></div>
                 Named Support Engineer
               </li>
               <li className="flex items-center gap-3 text-white/80 font-medium">
                 <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[#06B6D4]"><Clock size={12} /></div>
                 2 Hr Response SLA
               </li>
            </ul>
          </div>

          <div className="relative z-10 w-full md:w-auto flex-shrink-0">
             <Link href="/contact-sales" className="block w-full md:w-auto text-center px-10 py-5 bg-[#06B6D4] text-[#050810] font-bold text-sm tracking-wide rounded-2xl hover:bg-[#3B82F6] transition-colors shadow-2xl">
                Contact Sales
             </Link>
             <button className="block w-full md:w-auto text-center mt-4 px-10 py-5 bg-white/5 border border-white/10 text-white font-bold text-sm tracking-wide rounded-2xl hover:bg-white/10 transition-colors">
                Email support@cognera.io
             </button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  )
}
