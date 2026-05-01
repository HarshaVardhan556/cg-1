'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function TrustSecuritySection() {
  return (
    <section className="relative overflow-hidden bg-[#030A14] py-12">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative overflow-hidden rounded-[2rem] min-h-[340px] flex items-center p-8 md:p-12 lg:p-14 border border-white/5">
          {/* Background Image with Professional Overlay */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/cognera_security_banner_bg_1777313072508.png" 
              alt="Security Infrastructure" 
              fill
              className="object-cover opacity-50 scale-100"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030A14] via-[#030A14]/90 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030A14] via-transparent to-[#030A14] opacity-30" />
          </div>

          {/* Content Block */}
          <div className="relative z-10 max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#AAFF00] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
                Enterprise Security
              </span>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-[1.1] tracking-tight">
                Privacy-First Intelligence <br />
                <span className="text-[#AAFF00]">at Scale.</span>
              </h2>
              
              <p className="text-[14px] md:text-[15px] text-slate-400 mb-8 max-w-md leading-relaxed opacity-80">
                Experience the future of behavioral analytics with Cognera™. Seamlessly integrate zero-PII observability into your workflow while ensuring total DPDP Act and GDPR compliance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="mailto:contact@cogneradatalabs.com"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-xl bg-[#AAFF00] text-black font-bold text-xs uppercase tracking-wider transition-all hover:bg-[#baff33] active:scale-95 shadow-[0_0_20px_rgba(170,255,0,0.1)] text-center"
                >
                  Contact Our Team <Mail size={16} />
                </a>
                <Link 
                  href="/company/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-xl bg-white/5 text-white font-semibold text-xs uppercase tracking-wider border border-white/10 backdrop-blur-md transition-all hover:bg-white/10 active:scale-95 text-center"
                >
                  Book a Demo <ArrowRight size={16} />
                </Link>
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
