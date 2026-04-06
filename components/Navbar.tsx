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

function HexLogo() {
  return (
    <div
      className="w-7 h-7 flex items-center justify-center flex-shrink-0"
      style={{
        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        background: 'linear-gradient(135deg, #270F59 0%, #7B6CD9 100%)',
      }}
    >
      <span className="text-white font-mono font-black text-[9px] leading-none">C</span>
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
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500 pointer-events-auto"
        style={{
          background: scrolled
            ? 'rgba(1, 13, 38, 0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(123, 108, 217, 0.2)'
            : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <HexLogo />
            <span className="font-display font-bold text-xl text-white tracking-tight">
              Cognera
            </span>
          </Link>

          {/* Center Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-white/60 hover:text-white text-sm font-medium transition-colors"
            >
              Login
            </Link>
            <Link
              href="/login"
              className="text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 hover:brightness-125"
              style={{
                background: 'linear-gradient(135deg, #270F59 0%, #7B6CD9 100%)',
                boxShadow: '0 0 0 1px rgba(123,108,217,0.4)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px rgba(123,108,217,0.5), 0 0 0 1px rgba(123,108,217,0.6)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 1px rgba(123,108,217,0.4)'
              }}
            >
              Request Pilot
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[101] md:hidden pointer-events-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#010D26]/90 backdrop-blur-xl"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-[280px] bg-[#010D26] border-l border-[#7B6CD9]/20 px-8 pt-8 pb-12 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2.5">
                  <HexLogo />
                  <span className="font-display font-bold text-xl text-white">Cognera</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-semibold text-white/70 hover:text-white py-3 border-b border-white/5 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-3">
                <Link
                  href="/login"
                  className="text-center text-white/60 hover:text-white text-sm font-medium transition-colors py-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/login"
                  className="text-center text-white font-semibold text-sm px-5 py-3 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #270F59 0%, #7B6CD9 100%)' }}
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
