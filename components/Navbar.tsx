'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { CogneraLogo } from './ui/CogneraLogo'

const navLinks = [
  { name: 'Features', href: '#' },
  { name: 'Solutions', href: '#' },
  { name: 'Case Studies', href: '#' },
  { name: 'Pricing', href: '#' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      role="navigation"
      className="fixed top-0 left-0 w-full z-[100] transition-all duration-300 pointer-events-none"
    >
      <div className="max-w-[1248px] mx-auto px-6 mt-4 md:mt-6">
        <div className={`
          flex items-center justify-between
          px-6 py-3 md:py-4
          rounded-2xl
          bg-white/75 backdrop-blur-xl
          border border-white/40
          shadow-[0_10px_30px_rgba(0,0,0,0.06)]
          pointer-events-auto
          transition-all duration-300
          ${isScrolled ? 'md:py-3 shadow-premium' : ''}
        `}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3.5 group shrink-0">
            <CogneraLogo className="w-9 h-9 md:w-11 md:h-11" />
            <span className="font-display font-black text-2xl md:text-3xl text-cognera-text tracking-tighter shrink-0">Cognera</span>
          </Link>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-display font-semibold text-cognera-text-sec hover:text-cognera-primary transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <Link 
              href="/login"
              className="text-sm font-semibold text-cognera-text hover:text-cognera-primary px-3 py-2 transition-colors duration-200"
            >
              Log In
            </Link>
            <Link 
              href="/login"
              className="bg-gradient-to-r from-[#4F46E5] to-[#3B82F6] text-white text-sm font-bold px-6 py-3 rounded-xl hover:shadow-[0_8px_20px_rgba(79,70,229,0.3)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Request Pilot
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-cognera-text hover:bg-cognera-bg-soft rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 top-0 left-0 bottom-0 z-[101] md:hidden pointer-events-auto">
            <div 
              className="absolute inset-0 bg-black/10 backdrop-blur-sm" 
              onClick={() => setIsMobileMenuOpen(false)} 
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-[320px] bg-white shadow-2xl p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-10">
                <CogneraLogo className="w-10 h-10" />
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 transition-colors hover:bg-cognera-bg-soft rounded-full"><X size={24} /></button>
              </div>
              <div className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xl font-bold text-cognera-text hover:text-cognera-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="h-px bg-cognera-border w-full my-2" />
                <div className="flex flex-col gap-4">
                  <Link 
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center text-lg font-bold text-cognera-text py-4 rounded-xl border border-cognera-border hover:bg-cognera-bg-soft transition-colors"
                  >
                    Log In
                  </Link>
                  <Link 
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full text-center bg-cognera-primary text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-indigo-500/20"
                  >
                    Request Pilot
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  )
}
