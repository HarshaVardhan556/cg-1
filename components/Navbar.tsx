'use client'

import type React from 'react'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  Database,
  Flag,
  Headphones,
  Layers,
  Menu,
  Search,
  Sparkles,
  Users,
  X,
  Phone,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

type DropdownItem = {
  name: string
  href: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

type DropdownSection = {
  header: string
  items: DropdownItem[]
}

type DropdownConfig = {
  label: string
  sections: DropdownSection[]
  featured?: {
    title: string
    description: string
    ctaLabel: string
    ctaHref: string
  }
}

const dropdowns: DropdownConfig[] = [
  {
    label: 'Platform',
    sections: [
      {
        header: 'Product',
        items: [
          { name: 'Web Analytics', href: '/platform/web-analytics', description: 'Zero-PII web observability', icon: BarChart3 },
          { name: 'Mobile Analytics', href: '/platform/mobile-analytics', description: 'Native app intelligence', icon: Layers },
          { name: 'Warehouse Connectors', href: '/platform/warehouse', description: 'Sync to your data stack', icon: Database },
          { name: 'Session Replay', href: '/platform/session-replay', description: 'Privacy-safe reconstructions', icon: Users },
          { name: 'Security & Privacy', href: '/platform/security', description: 'Compliance by architecture', icon: Flag },
        ],
      },
      {
        header: 'Use Cases',
        items: [
          { name: 'Acquire New Users', href: '/platform/acquire', description: 'Optimize conversion funnels', icon: Sparkles },
          { name: 'Engage Your Users', href: '/platform/engage', description: 'Advanced Behavioral Retention', icon: Users },
          { name: 'Grow User Base', href: '/platform/grow', description: 'Scale with Intelligence', icon: BarChart3 },
        ],
      },
    ],
    featured: {
      title: 'Simple SDK, Powerful Results',
      description: 'Get started in minutes with our lightweight, native SDKs.',
      ctaLabel: 'Start building ->',
      ctaHref: '/platform',
    },
  },
  {
    label: 'Solutions',
    sections: [
      {
        header: 'Consumer & Retail',
        items: [
          { name: 'EdTech', href: '/solutions/edtech', description: 'Improve learner engagement', icon: BookOpen },
          { name: 'E-commerce', href: '/solutions/ecommerce', description: 'Reduce cart abandonment', icon: BarChart3 },
          { name: 'Gaming', href: '/solutions/gaming', description: 'Retain players longer', icon: Sparkles },
        ],
      },
      {
        header: 'Scale & Services',
        items: [
          { name: 'FinTech', href: '/solutions/fintech', description: 'Understand financial behaviour', icon: Database },
          { name: 'Healthcare', href: '/solutions/healthcare', description: 'Improve patient engagement', icon: Headphones },
          { name: 'Enterprise', href: '/solutions/enterprise', description: 'Scale globally', icon: Layers },
        ],
      },
    ],
    featured: {
      title: 'Industry-Specific Insights',
      description: 'Pre-built behavioral frameworks for your vertical.',
      ctaLabel: 'Explore solutions ->',
      ctaHref: '/solutions',
    },
  },
  {
    label: 'Resources',
    sections: [
      {
        header: 'Learn',
        items: [
          { name: "Product Changelog", href: '/resources/whats-new', description: 'Latest product updates', icon: Sparkles },
          { name: 'Blog', href: '/resources/blog', description: 'Insights & best practices', icon: BarChart3 },
        ],
      },
      {
        header: 'Community',
        items: [
          { name: 'Community Forum', href: '/resources/community', description: 'Join the discussion', icon: Users },
          { name: 'Support', href: '/resources/support', description: 'Get help from our team', icon: Headphones },
        ],
      },
    ],
    featured: {
      title: 'Developer Hub',
      description: 'Everything you need to implement and scale Cognera.',
      ctaLabel: 'Start learning ->',
      ctaHref: '/resources',
    },
  },
]

const mobileSimpleLinks = [{ name: 'About', href: '/company/about' }]

function Logo() {
  return (
    <div className="relative group">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[#AAFF00]/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <img src="/logo.png" alt="Cognera Logo" className="w-8 h-8 object-contain drop-shadow-[0_0_8px_rgba(170,255,0,0.3)]" />
      </motion.div>
    </div>
  )
}

function DropdownPanel({
  config,
  onNavigate,
  mobile = false,
  searchTerm = '',
  onSearchChange,
}: {
  config: DropdownConfig
  onNavigate?: () => void
  mobile?: boolean
  searchTerm?: string
  onSearchChange?: (value: string) => void
}) {
  const normalizedSearch = searchTerm.trim().toLowerCase()
  const filteredSections = normalizedSearch
    ? config.sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          const haystack = `${item.name} ${item.description}`.toLowerCase()
          return haystack.includes(normalizedSearch)
        }),
      }))
      .filter((section) => section.items.length > 0)
    : config.sections

  const allItems = filteredSections.flatMap((s) => s.items)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={mobile ? 'p-2 rounded-xl' : 'rounded-2xl'}
      style={{
        background: mobile ? undefined : 'rgba(8, 18, 40, 0.98)',
        backdropFilter: mobile ? undefined : 'blur(24px)',
        border: mobile ? undefined : '1px solid rgba(255,255,255,0.08)',
        boxShadow: mobile ? undefined : '0 24px 64px rgba(0,0,0,0.5)',
        width: mobile ? 'auto' : '100%',
        overflow: 'hidden',
      }}
    >
      <div className={`${!mobile && 'p-6'} ${config.featured && !mobile ? 'grid grid-cols-[1fr_260px] gap-6' : ''}`}>
        <div>
          {!mobile ? (
            <div className="relative mb-4">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                value={searchTerm}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder={`Search ${config.label.toLowerCase()}...`}
                className="w-full h-9 pl-9 pr-3 rounded-lg bg-white/5 border border-white/8 text-sm text-white/80 placeholder:text-white/25 outline-none focus:border-[#AAFF00]/40 transition-colors"
              />
            </div>
          ) : null}

          {allItems.length === 0 ? (
            <div className="rounded-lg border border-white/8 bg-white/3 p-5 text-center text-sm text-white/40">
              No results found.
            </div>
          ) : (
            <div className={`grid ${mobile ? 'grid-cols-1 gap-4' : 'grid-cols-2 gap-8'}`}>
              {filteredSections.map((section) => (
                <div key={section.header}>
                  <p className="text-[11px] font-mono text-white/40 uppercase tracking-[0.15em] font-semibold mb-3 pl-2">{section.header}</p>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="group flex flex-col px-3 py-2 rounded-lg hover:bg-white/5 transition-all duration-200 relative overflow-hidden"
                          onClick={onNavigate}
                        >
                          <div className="absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-[#AAFF00] opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-r-full" />
                          <span className="block text-[14px] font-semibold text-white group-hover:text-[#AAFF00] transition-colors duration-200 pl-2">{item.name}</span>
                          <span className="block text-[13px] text-white/50 mt-0.5 leading-snug pl-2 group-hover:text-white/70 transition-colors duration-200">{item.description}</span>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {config.featured && !mobile && (
          <div
            className="rounded-xl p-4 h-fit flex flex-col justify-start"
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(170,255,0,0.12)',
            }}
          >
            <div className="w-7 h-7 rounded-md bg-[#AAFF00]/10 flex items-center justify-center mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#AAFF00]" />
            </div>
            <p className="text-sm font-semibold text-white/90 mb-1.5">{config.featured.title}</p>
            <p className="text-xs text-white/35 leading-relaxed mb-4 flex-1">{config.featured.description}</p>
            <Link href={config.featured.ctaHref} onClick={onNavigate} className="text-sm text-[#AAFF00] font-semibold hover:text-[#CCFF00] transition-colors duration-200 inline-flex items-center gap-1">
              {config.featured.ctaLabel}
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  )
}

import { auth } from '@/lib/firebase'
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth'

export default function Navbar({ theme = 'dark' }: { dark?: boolean; theme?: 'dark' | 'light' }) {
  const [user, setUser] = useState<FirebaseUser | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState<string | null>(null)
  const [desktopSearch, setDesktopSearch] = useState('')
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const openMenu = (label: string) => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null }
    setDesktopOpen(label)
  }
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => { setDesktopOpen(null); setDesktopSearch('') }, 150)
  }
  const cancelClose = () => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        role="navigation"
        suppressHydrationWarning
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500"
        style={{
          width: 'min(95vw, 960px)',
          height: '56px',
          borderRadius: '14px',
          border: scrolled
            ? (theme === 'dark' ? '1px solid rgba(255,255,255,0.18)' : '1px solid rgba(0,0,0,0.12)')
            : (theme === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0,0,0,0.05)'),
          background: scrolled
            ? (theme === 'dark' ? 'rgba(8, 12, 24, 0.99)' : 'rgba(255, 255, 255, 0.99)')
            : (theme === 'dark' ? 'rgba(20, 25, 40, 0.75)' : 'rgba(255, 255, 255, 0.75)'),
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          boxShadow: scrolled
            ? '0 12px 48px rgba(0,0,0,0.6)'
            : '0 4px 20px rgba(0,0,0,0.25)',
        }}
      >
        <div className="h-full px-5 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <Logo />
            <span className={`font-bold text-[15px] tracking-tight group-hover:opacity-80 transition-opacity ${theme === 'dark' ? 'text-white/90' : 'text-slate-900'}`}>
              Cognera™
            </span>
          </Link>

          {/* Desktop Nav */}
          {/* Single shared dropdown anchored to center of nav group — Mixpanel style */}
          <div
            className="hidden lg:flex items-center gap-1 h-full relative"
            onMouseLeave={scheduleClose}
          >
            {/* Shared dropdown panel — one instance, fixed width, centered under nav group */}
            <AnimatePresence>
              {desktopOpen !== null && (() => {
                const activeMenu = dropdowns.find(m => m.label === desktopOpen)
                return activeMenu ? (
                  <motion.div
                    key="shared-dropdown"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 rounded-2xl z-[120]"
                    style={{
                      width: '860px',
                      background: 'rgba(8, 18, 40, 0.98)',
                      backdropFilter: 'blur(24px)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
                    }}
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                  >
                    <DropdownPanel config={activeMenu} searchTerm={desktopSearch} onSearchChange={setDesktopSearch} />
                  </motion.div>
                ) : null
              })()}
            </AnimatePresence>

            {dropdowns.map((menu) => (
              <div
                key={menu.label}
                className="relative h-full flex items-center"
                onMouseEnter={() => openMenu(menu.label)}
              >
                <button
                  suppressHydrationWarning
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-semibold transition-all duration-200 relative group/navbtn"
                  style={{
                    color: desktopOpen === menu.label
                      ? (theme === 'dark' ? '#ffffff' : '#000000')
                      : (theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'),
                  }}
                >
                  {menu.label}
                  <ChevronDown
                    className="w-3 h-3 transition-transform duration-200"
                    style={{
                      opacity: 0.5,
                      transform: desktopOpen === menu.label ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  />
                  <span
                    className="absolute bottom-0 left-3 right-3 h-[1.5px] rounded-full transition-all duration-200"
                    style={{
                      background: '#AAFF00',
                      transform: desktopOpen === menu.label ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left',
                      opacity: desktopOpen === menu.label ? 1 : 0,
                    }}
                  />
                </button>
              </div>
            ))}

            <Link
              href="/company/about"
              className={`px-3 py-1.5 text-[13px] font-semibold transition-colors duration-200 relative group/aboutlink ${theme === 'dark' ? 'text-white/58 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
            >
              About
              <span className="absolute bottom-0 left-3 right-3 h-[1.5px] rounded-full bg-[#AAFF00] scale-x-0 group-hover/aboutlink:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Phone icon — Terminal Industries style */}
            <Link
              href="/company/contact"
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ${theme === 'dark' ? 'border-white/12 text-white/50 hover:text-white/80 hover:bg-white/5 hover:border-white/20' : 'border-slate-200 text-slate-400 hover:text-slate-900 hover:bg-slate-50 hover:border-slate-300'}`}
              aria-label="Contact Sales"
            >
              <Phone className="w-4 h-4" />
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="px-5 h-9 rounded-lg font-bold text-[12px] tracking-[0.1em] uppercase flex items-center transition-all duration-200 hover:opacity-90 active:scale-95 cursor-pointer"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: theme === 'dark' ? 'white' : 'black',
                  letterSpacing: '0.08em',
                }}
              >
                Logout
              </button>
            ) : (
              <Link
                href="/get-started"
                className="px-5 h-9 rounded-lg font-bold text-[12px] tracking-[0.1em] uppercase flex items-center transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  background: '#AAFF00',
                  color: '#0A0F1E',
                  letterSpacing: '0.08em',
                }}
              >
                Get Started
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            suppressHydrationWarning
            className="lg:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 border border-white/10 transition-colors"
            aria-label="Open mobile navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[101] lg:hidden pointer-events-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="absolute top-0 left-0 bottom-0 w-full max-w-[340px] px-5 pt-6 pb-8 flex flex-col"
              style={{
                background: 'rgba(8, 14, 30, 0.98)',
                backdropFilter: 'blur(20px)',
                borderRight: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div className="flex justify-between items-center mb-7">
                <div className="flex items-center gap-2.5">
                  <Logo />
                  <span className="font-bold text-base text-white tracking-tight">Cognera™</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  suppressHydrationWarning
                  className="p-1.5 text-white/35 hover:text-white hover:bg-white/5 rounded-lg transition-colors border border-white/8"
                  aria-label="Close mobile navigation menu"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-1.5 overflow-y-auto flex-1">
                {dropdowns.map((menu) => (
                  <div key={menu.label} className="rounded-xl border border-white/6 bg-white/[0.02]">
                    <button
                      onClick={() => setMobileOpen((prev) => (prev === menu.label ? null : menu.label))}
                      suppressHydrationWarning
                      className="w-full px-4 py-3 flex items-center justify-between text-sm font-medium text-white/80"
                    >
                      {menu.label}
                      <ChevronDown className={`w-4 h-4 transition-transform text-white/30 ${mobileOpen === menu.label ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {mobileOpen === menu.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="px-3 pb-3 overflow-hidden"
                        >
                          <DropdownPanel config={menu} mobile onNavigate={() => setIsMobileMenuOpen(false)} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {mobileSimpleLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl border border-white/6 bg-white/[0.02] text-sm font-medium text-white/80"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                {user ? (
                  <button
                    onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                    className="text-center text-white/70 border border-white/10 rounded-xl py-3 text-sm font-medium w-full"
                  >
                    Log Out
                  </button>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-center text-white/70 border border-white/10 rounded-xl py-3 text-sm font-medium"
                    >
                      Log In
                    </Link>
                    <Link
                      href="/get-started"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-center font-bold text-[12px] py-3 rounded-xl tracking-[0.08em] uppercase"
                      style={{ background: '#AAFF00', color: '#0A0F1E' }}
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
