'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ArrowRight, Calendar, Clock, User, Share2, Bookmark } from 'lucide-react'

const posts = [
  {
    category: 'Product',
    title: 'Behavioral Cohorts: The Next Generation of Segmentation',
    excerpt: 'Traditional demographics are dead. Discover how Cognera uses session momentum to group users by intent.',
    meta: 'March 12, 2026',
    time: '6 min read',
    author: 'Elena Vance',
    image: '#7B6CD9'
  },
  {
    category: 'Privacy',
    title: 'The Blueprint for Ethical Edge Processing',
    excerpt: 'How we shifted our entire signal processing layer to the client device, keeping data locally private.',
    meta: 'February 28, 2026',
    time: '12 min read',
    author: 'Mark Scout',
    image: '#10B981'
  },
  {
    category: 'Engineering',
    title: 'Scaling Kafka for 1 Billion Behavioral Events',
    excerpt: 'A technical deep-dive into our ingestion pipeline and how we achieved sub-millisecond persistence.',
    meta: 'February 15, 2026',
    time: '9 min read',
    author: 'Helly R.',
    image: '#F59E0B'
  },
  {
    category: 'Strategy',
    title: 'Digital Health and Cognitive Load Analytics',
    excerpt: 'Understanding the impact of screen-time on user fatigue and how to optimize for wellness.',
    meta: 'February 01, 2026',
    time: '7 min read',
    author: 'Irving B.',
    image: '#06B6D4'
  },
  {
    category: 'Compliance',
    title: 'Navigating India DPDP Act 2023 for Product Teams',
    excerpt: 'A practical guide to staying compliant while maintaining deep analytical clarity.',
    meta: 'January 22, 2026',
    time: '11 min read',
    author: 'Dylan G.',
    image: '#6366F1'
  },
  {
    category: 'Product',
    title: 'Introducing the Flow State SDK for Games',
    excerpt: 'Measure immersion and deep focus in gaming environments without invasive telemetry.',
    meta: 'January 10, 2026',
    time: '5 min read',
    author: 'Burt G.',
    image: '#F472B6'
  }
]

export default function ResourcesBlogPage() {
  return (
    <main className="min-h-screen bg-[#010D26] text-white selection:bg-indigo-500/30 overflow-hidden">
      <Navbar dark={true} />

      {/* Hero / Featured Article */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 dark-grid" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] rounded-full" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
          >
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-white">Latest Insights</span>
          </motion.div>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.1 }}
             >
                <p className="text-indigo-400 font-mono text-sm font-bold uppercase tracking-widest mb-6">Featured / SDK 2.4 Edition</p>
                <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight leading-[0.95] mb-8">
                  The Science of <span className="text-gradient-brand">Momentum.</span>
                </h1>
                <p className="text-xl md:text-2xl font-body font-medium leading-relaxed text-white/50 mb-10 max-w-xl">
                  How we built the first behavioral engine that predicts user fatigue before the first click.
                </p>
                <div className="flex items-center gap-10">
                   <Link href="#" className="px-12 py-5 rounded-2xl bg-indigo-600 text-white font-display font-black text-xs uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20">
                      Read Full Story
                   </Link>
                   <div className="flex items-center gap-4 text-white/30 font-mono text-xs">
                      <Clock size={16} />
                      <span>15 Min Deep Dive</span>
                   </div>
                </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.2 }}
               className="relative aspect-square lg:aspect-auto h-full min-h-[400px] rounded-[3rem] overflow-hidden border border-white/10 glass-dark group"
             >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 opacity-40 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="relative w-48 h-48">
                      <div className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full animate-spin [animation-duration:20s]" />
                      <div className="absolute inset-4 border border-white/10 rounded-full animate-spin [animation-duration:10s] [animation-direction:reverse]" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Share2 size={48} className="text-white opacity-40" />
                      </div>
                   </div>
                </div>
                <div className="absolute bottom-10 left-10 p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 max-w-xs">
                   <p className="text-xs font-mono font-black text-warm-gold mb-2 uppercase tracking-widest">SDK Analytics</p>
                   <h4 className="text-lg font-display font-bold text-white leading-tight">Quantifying focus cycles in mobile environments.</h4>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
             <div>
                <h2 className="text-4xl font-display font-black tracking-tight mb-4">Latest Journals</h2>
                <p className="text-white/40 font-body text-lg">Deep dives into behavioral architecture and privacy engineering.</p>
             </div>
             <div className="flex gap-4">
                {['All', 'Product', 'Privacy', 'Engineering'].map((cat, i) => (
                  <button key={i} className={`px-6 py-2 rounded-full border text-xs font-mono font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-white text-midnight-navy border-white shadow-xl' : 'bg-transparent text-white/40 border-white/10 hover:border-white/30 hover:text-white'}`}>
                    {cat}
                  </button>
                ))}
             </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <motion.article
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative h-full flex flex-col bg-white/05 backdrop-blur-sm border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-white/20 transition-all duration-500"
              >
                <div className="h-48 relative overflow-hidden">
                   <div className="absolute inset-0 opacity-40 group-hover:scale-110 transition-transform duration-700" style={{ backgroundColor: post.image }} />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#070418] to-transparent" />
                   <div className="absolute bottom-6 left-8 flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_white]" />
                      <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em] text-white">{post.category}</span>
                   </div>
                </div>

                <div className="p-10 flex flex-col flex-grow">
                   <p className="text-xs font-mono text-white/30 mb-6 flex items-center gap-3">
                      <Calendar size={14} /> {post.meta}
                   </p>
                   <h3 className="text-2xl font-display font-black text-white mb-6 leading-tight group-hover:text-indigo-400 transition-colors">
                      {post.title}
                   </h3>
                   <p className="text-sm font-body text-white/40 leading-relaxed mb-10 flex-grow font-medium">
                      {post.excerpt}
                   </p>
                   
                   <div className="flex items-center justify-between pt-8 border-t border-white/5">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 border border-white/10 group-hover:border-indigo-500/30 transition-colors">
                            <User size={18} />
                         </div>
                         <div className="flex flex-col">
                            <span className="text-[11px] font-display font-black text-white">{post.author}</span>
                            <span className="text-[9px] font-mono font-bold text-white/20 uppercase tracking-widest">{post.time}</span>
                         </div>
                      </div>
                      <div className="flex gap-4">
                         <button className="p-2 text-white/20 hover:text-white transition-colors"><Bookmark size={18} /></button>
                         <button className="p-2 text-white/20 hover:text-white transition-colors"><ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" /></button>
                      </div>
                   </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-24 text-center">
             <button className="px-14 py-6 rounded-2xl border border-white/10 text-white font-display font-black text-xs uppercase tracking-[0.3em] hover:bg-white/5 transition-all active:scale-95 shadow-2xl">
                Discover More Journals
             </button>
          </div>
        </div>
      </section>

      <Footer dark={true} />
    </main>
  )
}
