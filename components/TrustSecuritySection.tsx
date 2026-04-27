'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import Image from 'next/image'

export default function TrustSecuritySection() {
  return (
    <section className="relative overflow-hidden bg-[#030A14] py-12">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] min-h-[380px] flex items-center p-8 md:p-16 lg:p-20 border border-white/5">
          {/* Background Image with Professional Overlay */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/cognera_security_banner_bg_1777313072508.png" 
              alt="Security Infrastructure" 
              fill
              className="object-cover opacity-60 scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030A14] via-[#030A14]/85 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030A14] via-transparent to-[#030A14] opacity-40" />
          </div>

          {/* Content Block */}
          <div className="relative z-10 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#AAFF00] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
                Enterprise Security
              </span>
              
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.05] tracking-tight">
                Privacy-First Intelligence <br />
                <span className="text-[#AAFF00]">at Scale.</span>
              </h2>
              
              <p className="text-sm md:text-base text-slate-400 mb-10 max-w-lg leading-relaxed">
                Experience the future of behavioral analytics with Cognera™. Seamlessly integrate zero-PII tracking into your workflow while ensuring total DPDP Act and GDPR compliance.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="mailto:contact@cogneradatalabs.com"
                  className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#AAFF00] text-black font-bold text-xs uppercase tracking-wider transition-all hover:bg-[#baff33] active:scale-95 shadow-[0_0_20px_rgba(170,255,0,0.1)]"
                >
                  Contact Our Team <Mail size={16} />
                </a>
                <a 
                  href="/company/contact"
                  className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-white/5 text-white font-semibold text-xs uppercase tracking-wider border border-white/10 backdrop-blur-md transition-all hover:bg-white/10 active:scale-95"
                >
                  Book a Demo <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Decorative Corner Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#AAFF00]/5 blur-[120px] rounded-full pointer-events-none translate-x-1/4 -translate-y-1/4" />
        </div>
      </div>
    </section>
  )
}
