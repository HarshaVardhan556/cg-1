'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Zap, Target, Gauge, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function CTASection() {
  return (
    <section className="py-10 md:py-16 px-6 relative overflow-hidden bg-white">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4F6EF7]/5 blur-[120px] rounded-full -z-0" />

      <div className="max-w-[1248px] mx-auto relative z-10">
        <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] rounded-[3rem] px-8 py-16 md:py-24 text-center border border-white/5 relative overflow-hidden shadow-2xl">
           
           {/* Abstract Orbs */}
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4F6EF7]/10 blur-[130px] rounded-full -z-0" />
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#06B6D4]/10 blur-[120px] rounded-full -z-0" />

           <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md text-[#4F6EF7] text-[10px] font-display font-black uppercase tracking-widest px-5 py-2.5 rounded-full border border-white/10 mb-10"
              >
                 <Zap size={14} className="fill-[#4F6EF7]" />
                 Transform Behavioral Clarity
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white tracking-tight mb-8 leading-tight"
              >
                Ready for <br />
                <span style={{
                  background: 'linear-gradient(135deg, #4F6EF7, #06B6D4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  display: 'inline'
                }}>
                  Behavioral Clarity?
                </span>
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-[#94A3B8] font-body text-lg md:text-xl max-w-2xl mb-12 opacity-80 leading-relaxed"
              >
                Join the next generation of data-driven teams. Understand every interaction, respect every identity, and build products users actually love.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center gap-6"
              >
                <Button size="xl" className="w-[200px] h-14 bg-gradient-to-r from-[#4F6EF7] to-[#6366F1] hover:scale-105 transition-transform shadow-xl shadow-[#4F6EF720]">
                   Book a Demo
                </Button>
                <Link href="/login">
                   <Button variant="outline" size="xl" className="w-[200px] h-14 border-white/10 text-white hover:bg-white/5 bg-transparent">
                      Get Started <ArrowRight size={18} className="ml-2" />
                   </Button>
                </Link>
              </motion.div>

              {/* Trust signals */}
              <div className="mt-16 pt-16 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 opacity-40">
                 {[
                   { icon: Shield, label: 'PII Protected' },
                   { icon: Target, label: 'High Intent' },
                   { icon: Gauge, label: '2ms Latency' },
                   { icon: Zap, label: 'Zero Bloat' },
                 ].map((signal, idx) => (
                   <div key={idx} className="flex flex-col items-center gap-3">
                      <signal.icon className="text-white" size={24} />
                      <span className="text-[10px] font-display font-black text-white uppercase tracking-widest leading-none">{signal.label}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}
