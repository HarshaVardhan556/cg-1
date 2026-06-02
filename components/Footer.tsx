'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden text-[#F5F4EC]"
      style={{
        background: '#0B4FFF',
      }}
    >
      {/* Global dot-matrix pattern overlay for background design */}
      <div
        className="absolute inset-0 pointer-events-none opacity-85"
        style={{
          backgroundImage: 'radial-gradient(rgba(245, 244, 236, 0.15) 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Subtle radial spotlight overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(245, 244, 236, 0.08) 0%, transparent 60%)',
        }}
      />

      {/* 1. Dotted grid pattern header container */}
      <div className="h-24 border-b border-[#F5F4EC]/15 relative z-10" />

      {/* 2. Massive Brand Watermark container */}
      <div className="w-full relative select-none overflow-visible py-16 text-center border-b border-[#F5F4EC]/10 z-10">
        <div className="max-w-[1320px] mx-auto px-8 md:px-16 overflow-visible relative z-10">
          <h2
            className="font-display font-bold tracking-tighter text-[#F5F4EC] inline-flex items-center justify-center overflow-visible"
            style={{
              fontSize: 'clamp(70px, 18.5vw, 270px)',
              letterSpacing: '-0.055em',
              lineHeight: '1.05',
            }}
          >
            <span className="inline-block">c</span>
            <span className="inline-block">o</span>
            <span className="inline-block">g</span>
            <span className="inline-block">n</span>
            <motion.span
              initial={{ y: -160, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: 'spring', bounce: 0.42, duration: 1.1, delay: 0.1 }}
              className="inline-block origin-bottom"
            >
              e
            </motion.span>
            <motion.span
              initial={{ y: -160, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: 'spring', bounce: 0.42, duration: 1.1, delay: 0.22 }}
              className="inline-block origin-bottom"
            >
              r
            </motion.span>
            <motion.span
              initial={{ y: -160, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ type: 'spring', bounce: 0.42, duration: 1.1, delay: 0.34 }}
              className="inline-block origin-bottom"
            >
              a
            </motion.span>
          </h2>
        </div>
      </div>

      {/* 3. Links Grid */}
      <div className="max-w-[1320px] mx-auto px-8 md:px-16 pb-20 pt-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">

          {/* Left Column: Branding, Tagline, Copyright, Terms */}
          <div className="flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <img src="/logo.png" alt="Cognera" className="w-6 h-6 object-contain brightness-0 invert" />
                <span className="font-display font-bold text-[19px] tracking-tight text-white">
                  Cognera™
                </span>
              </div>
              <p className="text-[14px] text-white/80 max-w-[280px] leading-relaxed">
                Privacy-first behavioral intelligence for modern mobile product teams. Zero PII. Built for India.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/70 font-semibold">
                © {new Date().getFullYear()} COGNERA DATA LABS. ALL RIGHTS RESERVED.
              </p>
              <div className="flex items-center gap-4 text-[14px] font-medium text-white/90">
                <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                <span className="opacity-40">·</span>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              </div>
            </div>
          </div>

          {/* Right Columns: Clean link columns */}
          <div className="flex flex-wrap gap-16 md:gap-24">
            {/* COMPANY Column */}
            <div className="flex flex-col gap-3 min-w-[100px]">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-white/60">
                COMPANY
              </span>
              <a
                href="https://www.linkedin.com/company/cognera-data-labs/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[16px] font-display font-semibold text-white hover:text-white hover:underline transition-all duration-200"
              >
                Linkedin
              </a>
            </div>

            {/* PRODUCT Column */}
            <div className="flex flex-col gap-3 min-w-[100px]">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-white/60">
                PRODUCT
              </span>
              <Link
                href="/docs"
                className="text-[16px] font-display font-semibold text-white hover:text-white hover:underline transition-all duration-200"
              >
                Documentation
              </Link>
            </div>

            {/* RESOURCES Column */}
            <div className="flex flex-col gap-3 min-w-[120px]">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-white/60">
                RESOURCES
              </span>
              <div className="flex flex-col gap-2">
                <Link
                  href="/resources/blog"
                  className="text-[16px] font-display font-semibold text-white hover:text-white hover:underline transition-all duration-200"
                >
                  Blog
                </Link>
                <a
                  href="mailto:contact@cogneradatalabs.com"
                  className="text-[16px] font-display font-semibold text-white hover:text-white hover:underline transition-all duration-200"
                >
                  contact@cogneradatalabs.com
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}
