'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { name: 'Features',     href: '#' },
  { name: 'Solutions',    href: '#' },
  { name: 'Case Studies', href: '#' },
  { name: 'Pricing',      href: '#' },
]

function Logo() {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center shrink-0 group">
      <motion.div 
        initial={{ rotate: 0 }}
        whileHover={{ rotate: 360 }}
        transition={{ duration: 12, ease: "linear", repeat: Infinity }}
        className="absolute inset-0 bg-gradient-to-tr from-luminous-emerald/20 to-warm-gold/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
      />
      <img 
        src="/images/cognera-logo-v2.png" 
        alt="Cognera Logo" 
        className="relative z-10 w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110" 
      />
    </div>
  )
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        role="navigation"
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 px-6 py-6`}
      >
        <div 
          className={`max-w-6xl mx-auto px-8 py-4 flex items-center justify-between transition-all duration-700 rounded-[2rem] border shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl overflow-hidden ${
            scrolled 
              ? 'bg-midnight-navy/80 border-luminous-emerald/20 scale-[0.98] py-3' 
              : 'bg-midnight-navy/40 border-white/10'
          }`}
        >
          {/* Animated Background Pulse */}
          <div className="absolute inset-0 bg-gradient-to-r from-luminous-emerald/5 via-transparent to-warm-gold/5 pointer-events-none" />
          
          {/* Accent Line (Gold) */}
          <AnimatePresence>
            {scrolled && (
              <motion.div 
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                exit={{ scaleX: 0, opacity: 0 }}
                className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-luminous-emerald/40 to-transparent"
              />
            )}
          </AnimatePresence>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-5 shrink-0 group relative z-10">
            <Logo />
            <span className="font-display font-black text-3xl text-white tracking-tighter group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-luminous-emerald group-hover:to-warm-gold transition-all duration-500">
              Cognera
            </span>
          </Link>

          {/* Center Nav Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-12 relative z-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-white/50 hover:text-white text-[11px] font-mono font-black uppercase tracking-[0.2em] transition-all duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-luminous-emerald to-warm-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-8 relative z-10">
            <Link
              href="/login"
              className="text-white/40 hover:text-white text-[11px] font-mono font-black uppercase tracking-[0.2em] transition-all"
            >
              Login
            </Link>
            <Link
              href="/login"
              className="group relative overflow-hidden px-10 py-4 rounded-2xl bg-white text-midnight-navy font-display font-black text-[12px] uppercase tracking-widest transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
            >
              <span className="relative z-10">Request Pilot</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-luminous-emerald/20 via-warm-gold/20 to-luminous-emerald/20 -translate-x-full group-hover:animate-shimmer" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-3 text-white hover:bg-white/5 rounded-2xl transition-colors border border-white/10"
            aria-label="Toggle navigation menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[101] lg:hidden pointer-events-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-midnight-navy/95 backdrop-blur-2xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-[400px] glass-premium border-l border-luminous-emerald/10 px-10 pt-10 pb-12 flex flex-col"
            >
              <div className="flex justify-between items-center mb-16">
                <div className="flex items-center gap-4">
                  <Logo />
                  <span className="font-display font-black text-2xl text-white tracking-tighter">Cognera</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 text-white/40 hover:text-white hover:bg-white/5 rounded-2xl transition-colors border border-white/5"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-3xl font-display font-black text-white/50 hover:text-luminous-emerald transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-6">
                <Link
                  href="/login"
                  className="text-center text-soft-slate hover:text-white text-sm font-mono font-bold uppercase tracking-widest transition-all py-4 border-t border-white/5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/login"
                  className="group relative overflow-hidden text-center text-midnight-navy font-display font-black text-sm uppercase tracking-widest py-6 rounded-2xl bg-gradient-to-r from-luminous-emerald to-emerald-600 shadow-xl shadow-luminous-emerald/10"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Request Pilot
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-warm-gold/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}

