'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="relative py-24 px-6 overflow-hidden bg-[#F8FAFC]">
      {/* ─── CINEMATIC BACKGROUND ─── */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 scale-105 mix-blend-multiply"
          style={{ backgroundImage: 'url("/cognera_hero_network_bg_1777320674546.png")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white opacity-90" />
        <div className="absolute inset-0 light-grid opacity-[0.05] pointer-events-none" />
      </div>

      <div className="max-w-[1320px] mx-auto relative z-10">
        <div 
          className="rounded-[2.5rem] p-10 md:p-16 border overflow-hidden relative shadow-xl" 
          style={{ 
            borderColor: 'rgba(255,255,255,0.08)', 
            background: 'linear-gradient(145deg, #2563EB 0%, #1D4ED8 100%)',
            backdropFilter: 'blur(20px)'
          }}
        >
          {/* Subtle accent line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          <div className="grid lg:grid-cols-[1fr_0.4fr] gap-12 items-center">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-bold text-white mb-6 leading-[1.1] tracking-tight"
                style={{ fontSize: 'clamp(32px, 5vw, 64px)', letterSpacing: '-0.03em' }}
              >
                Privacy-First Intelligence <br />
                <span className="text-blue-200">at Scale.</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-white/80 text-base md:text-lg max-w-2xl leading-relaxed"
              >
                Experience the future of behavioral analytics with Cognera™. Seamlessly integrate zero-PII tracking into your workflow while ensuring total DPDP Act and GDPR compliance.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-4"
            >
              <Link
                href="/company/contact"
                className="group flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-[#2563EB] font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-md active:scale-95 cursor-pointer"
              >
                <span>Contact Our Team</span>
                <Mail size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/get-started"
                className="group flex items-center justify-center gap-3 bg-white/10 hover:bg-white/15 text-white font-semibold py-4 px-8 rounded-2xl border border-white/20 hover:border-white/30 transition-all duration-300 backdrop-blur-md"
              >
                <span>Book a Demo</span>
                <ArrowRight size={18} className="text-white/70 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
