'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { name: 'Features',     href: '#' },
  { name: 'Solutions',    href: '#' },
  { name: 'Case Studies', href: '#' },
  { name: 'Pricing',      href: '#' },
]

function Logo() {
  return (
    <img 
      src="/logo.png" 
      alt="Cognera Logo" 
      className="w-10 h-10 object-contain"
    />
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
        className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-[100] transition-all duration-500 h-16 rounded-2xl"
        style={{
          border: scrolled
            ? '1px solid rgba(123,108,217,0.5)'
            : '1px solid rgba(255,255,255,0.2)',
          background: scrolled
            ? 'rgba(39, 15, 89, 0.95)'
            : 'rgba(255, 255, 255, 0.12)',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(12px)',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'blur(12px)',
          boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : '0 4px 12px rgba(0,0,0,0.1)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <Logo />
            <span className="text-white font-bold text-lg tracking-tight group-hover:text-white/90 transition-colors">
              Cognera
            </span>
          </Link>

          {/* Center Nav Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-white/70 hover:text-white text-[11px] font-mono font-semibold uppercase tracking-[0.15em] transition-all duration-300 group after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#7B6CD9] after:transition-all hover:after:w-full"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-6">
            <Link
              href="/login"
              className="text-white/60 hover:text-white text-[11px] font-mono font-semibold uppercase tracking-[0.15em] transition-all"
            >
              Login
            </Link>
            <Link
              href="/login"
              className="transition-all duration-200 hover:scale-[1.03] active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #270F59, #7B6CD9)',
                border: '1px solid rgba(123,108,217,0.5)',
                color: 'white',
                fontWeight: 600,
                fontSize: 13,
                padding: '8px 20px',
                borderRadius: 8,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  '0 0 20px rgba(123,108,217,0.5), inset 0 0 20px rgba(123,108,217,0.1)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none'
              }}
            >
              Request Pilot
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors border border-white/10"
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} />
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
              className="absolute inset-0 bg-[#010D26]/95 backdrop-blur-2xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-[360px] border-l px-8 pt-8 pb-10 flex flex-col"
              style={{
                background: 'rgba(1, 13, 38, 0.97)',
                backdropFilter: 'blur(20px)',
                borderColor: 'rgba(123,108,217,0.2)',
              }}
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-3">
                  <Logo />
                  <span className="font-bold text-xl text-white tracking-tight">Cognera</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-colors border border-white/10"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-5">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-xl font-semibold text-white/60 hover:text-white transition-colors block"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-4">
                <Link
                  href="/login"
                  className="text-center text-white/50 hover:text-white text-sm font-mono font-semibold uppercase tracking-widest transition-all py-3 border-t border-white/5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/login"
                  className="text-center text-white font-semibold text-sm py-4 rounded-lg"
                  style={{
                    background: 'linear-gradient(135deg, #270F59, #7B6CD9)',
                    border: '1px solid rgba(123,108,217,0.4)',
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Request Pilot
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
