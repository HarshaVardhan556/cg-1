'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function TrustSecuritySection() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-12">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="relative overflow-hidden rounded-[2rem] min-h-[340px] flex items-center p-8 md:p-12 lg:p-14 border border-[#E2E8F0] bg-white shadow-xl">
          {/* Background Image with Professional Overlay */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/cognera_security_banner_bg_1777313072508.png" 
              alt="Security Infrastructure" 
              fill
              className="object-cover opacity-20 scale-100 mix-blend-multiply"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white opacity-30" />
          </div>

          {/* Content Block */}
          <div className="relative z-10 max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#2563EB] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                Enterprise Security
              </span>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-5 leading-[1.1] tracking-tight">
                Privacy-First Intelligence <br />
                <span className="text-[#2563EB]">at Scale.</span>
              </h2>
              
              <p className="text-[14px] md:text-[15px] text-[#475569] mb-8 max-w-md leading-relaxed">
                Experience the future of behavioral analytics with Cognera™. Seamlessly integrate zero-PII observability into your workflow while ensuring total DPDP Act and GDPR compliance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="mailto:contact@cogneradatalabs.com"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-xl bg-[#2563EB] text-white font-bold text-xs uppercase tracking-wider transition-all hover:bg-[#1D4ED8] active:scale-95 shadow-[0_4px_12px_rgba(37,99,235,0.2)] text-center cursor-pointer"
                >
                  Contact Our Team <Mail size={16} />
                </a>
                <Link 
                  href="/company/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-xl bg-slate-50 text-[#475569] font-semibold text-xs uppercase tracking-wider border border-[#E2E8F0] backdrop-blur-md transition-all hover:bg-slate-100 hover:text-[#0F172A] active:scale-95 text-center"
                >
                  Book a Demo <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Decorative Corner Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2563EB]/4 blur-[120px] rounded-full pointer-events-none translate-x-1/4 -translate-y-1/4" />
        </div>
      </div>
    </section>
  )
}
