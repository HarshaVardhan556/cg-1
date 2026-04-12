'use client'

import type React from 'react'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  BarChart3,
  BookOpen,
  Calendar,
  ChevronDown,
  CircleHelp,
  Command,
  Database,
  Flag,
  Headphones,
  Layers,
  Menu,
  Search,
  Sparkles,
  Users,
  X,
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
    label: 'Products',
    sections: [
      {
        header: 'Platform',
        items: [
          { name: 'Analytics', href: '/products/analytics', description: 'Understand user behavior', icon: BarChart3 },
          { name: 'Session Replay', href: '/products/session-replay', description: 'Watch real user sessions', icon: Layers },
          { name: 'Feature Flags', href: '/products/features', description: 'Control feature rollouts', icon: Flag },
        ],
      },
      {
        header: 'Data',
        items: [
          { name: 'Customer Data Platform', href: '/products/cdp', description: 'Unify customer data', icon: Users },
          { name: 'Warehouse Native', href: '/products/warehouse', description: 'Connect to your data warehouse', icon: Database },
        ],
      },
    ],
    featured: {
      title: 'Simple SDK, Powerful Results',
      description: 'Get started in minutes with our lightweight, native SDKs.',
      ctaLabel: 'Start building ->',
      ctaHref: '/products',
    },
  },
  {
    label: 'Solutions',
    sections: [
      {
        header: 'By Use Case',
        items: [
          { name: 'EdTech', href: '/solutions/edtech', description: 'Improve learner engagement', icon: BookOpen },
          { name: 'E-commerce', href: '/solutions/ecommerce', description: 'Reduce cart abandonment', icon: BarChart3 },
          { name: 'Gaming', href: '/solutions/gaming', description: 'Retain players longer', icon: Sparkles },
          { name: 'Social', href: '/solutions/social', description: 'Optimise feed engagement', icon: Users },
          { name: 'FinTech', href: '/solutions/fintech', description: 'Understand financial behaviour', icon: Database },
          { name: 'Healthcare', href: '/solutions/healthcare', description: 'Improve patient engagement', icon: Headphones },
        ],
      },
      {
        header: 'By Scale',
        items: [
          { name: 'Startups', href: '/solutions/startups', description: 'Launch with confidence', icon: Sparkles },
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
          { name: 'Docs & Guides', href: '/resources/docs', description: 'Documentation & tutorials', icon: BookOpen },
          { name: "What's New", href: '/resources/whats-new', description: 'Latest product updates', icon: Sparkles },
          { name: 'Blog', href: '/resources/blog', description: 'Insights & best practices', icon: BarChart3 },
        ],
      },
      {
        header: 'Community',
        items: [
          { name: 'Community Forum', href: '/resources/community', description: 'Join the discussion', icon: Users },
          { name: 'Events & Webinars', href: '/resources/events', description: 'Connect with experts', icon: Calendar },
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

const mobileSimpleLinks = [{ name: 'About', href: '/about' }]

function Logo() {
  return <img src="/logo.png" alt="Cognera Logo" className="w-9 h-9 object-contain" />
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
  const isSolutions = config.label === 'Solutions'
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.95 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={mobile ? 'p-2 rounded-xl' : 'absolute top-full left-1/2 -translate-x-1/2 mt-3 rounded-2xl z-[120]'}
      style={{
        background: 'rgba(1, 13, 38, 0.98)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(123,108,217,0.25)',
        boxShadow: '0 30px 80px rgba(39, 15, 89, 0.3), 0 0 1px rgba(123,108,217,0.1)',
        width: mobile ? 'auto' : config.featured ? '900px' : '720px',
      }}
    >
      <div className={`${!mobile && 'p-8'} ${config.featured && !mobile ? 'grid grid-cols-[1fr_280px] gap-8' : ''}`}>
        {/* Main items grid */}
        <div>
          {!mobile ? (
            <div className="relative mb-5">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#F8FAFB]/45" />
              <input
                value={searchTerm}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder={`Search ${config.label.toLowerCase()}...`}
                className="w-full h-10 pl-9 pr-3 rounded-lg bg-white/5 border border-white/10 text-sm text-[#F8FAFB] placeholder:text-[#F8FAFB]/45 outline-none focus:border-[#7B6CD9]/70"
              />
            </div>
          ) : null}

          {allItems.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center text-sm text-[#F8FAFB]/75">
              No results found. Try a different keyword.
            </div>
          ) : isSolutions ? (
            // Solutions: Show all 8 items in 4-column balanced grid
            <div className="grid grid-cols-4 gap-4">
              {allItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="interactive-card group flex flex-col items-start p-4 rounded-xl hover:bg-[rgba(210,136,242,0.1)] border border-transparent hover:border-[rgba(210,136,242,0.2)] transition-all duration-200"
                    onClick={onNavigate}
                  >
                    <span className="w-10 h-10 rounded-lg bg-[rgba(123,108,217,0.15)] flex items-center justify-center shrink-0 group-hover:bg-[rgba(210,136,242,0.2)] transition-colors duration-200 mb-3">
                      <Icon className="w-5 h-5 text-[#7B6CD9] group-hover:text-[#D288F2] transition-colors duration-200" />
                    </span>
                    <span className="block text-sm font-semibold text-[#F8FAFB] group-hover:text-[#D288F2] transition-colors duration-200">{item.name}</span>
                    <span className="block text-xs text-[#F8FAFB]/55 mt-1 leading-snug">{item.description}</span>
                  </Link>
                )
              })}
            </div>
          ) : filteredSections.length > 1 ? (
            // Multi-section layout with headers (Products, Resources)
            <div className="grid grid-cols-3 gap-6">
              {filteredSections.map((section) => (
                <div key={section.header}>
                  <p className="font-mono text-xs text-[#7B6CD9] uppercase tracking-[0.12em] font-bold mb-4">{section.header}</p>
                  <div className="space-y-2.5">
                    {section.items.map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="interactive-card group flex items-start gap-3 p-2 rounded-lg hover:bg-[rgba(210,136,242,0.08)] transition-all duration-200"
                          onClick={onNavigate}
                        >
                          <span className="w-8 h-8 rounded-lg bg-[rgba(123,108,217,0.12)] flex items-center justify-center shrink-0 group-hover:bg-[rgba(210,136,242,0.15)] transition-colors duration-200 mt-0.5">
                            <Icon className="w-4 h-4 text-[#7B6CD9] group-hover:text-[#D288F2] transition-colors duration-200" />
                          </span>
                          <span className="flex-1">
                            <span className="block text-sm font-semibold text-[#F8FAFB] group-hover:text-[#D288F2] transition-colors duration-200">{item.name}</span>
                            <span className="block text-xs text-[#F8FAFB]/55 mt-0.5 leading-snug">{item.description}</span>
                          </span>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Single section - show all items in 3-column grid
            <div className="grid grid-cols-3 gap-4">
              {filteredSections[0].items.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="interactive-card group flex flex-col items-start p-4 rounded-xl hover:bg-[rgba(210,136,242,0.1)] border border-transparent hover:border-[rgba(210,136,242,0.2)] transition-all duration-200"
                    onClick={onNavigate}
                  >
                    <span className="w-10 h-10 rounded-lg bg-[rgba(123,108,217,0.15)] flex items-center justify-center shrink-0 group-hover:bg-[rgba(210,136,242,0.2)] transition-colors duration-200 mb-3">
                      <Icon className="w-5 h-5 text-[#7B6CD9] group-hover:text-[#D288F2] transition-colors duration-200" />
                    </span>
                    <span className="block text-sm font-semibold text-[#F8FAFB] group-hover:text-[#D288F2] transition-colors duration-200">{item.name}</span>
                    <span className="block text-xs text-[#F8FAFB]/55 mt-1 leading-snug">{item.description}</span>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        {/* Featured section */}
        {config.featured && !mobile && (
          <div
            className="rounded-lg p-5 h-fit flex flex-col justify-start"
            style={{
              background: 'linear-gradient(135deg, rgba(210,136,242,0.1), rgba(123,108,217,0.12))',
              border: '1px solid rgba(210,136,242,0.2)',
            }}
          >
            <div className="w-8 h-8 rounded-lg bg-[rgba(210,136,242,0.15)] flex items-center justify-center mb-3">
              <Sparkles className="w-4 h-4 text-[#D288F2]" />
            </div>
            <p className="text-sm font-bold text-white mb-2">{config.featured.title}</p>
            <p className="text-xs text-[#F8FAFB]/65 leading-relaxed mb-4 flex-1">{config.featured.description}</p>
            <Link href={config.featured.ctaHref} onClick={onNavigate} className="text-sm text-[#D288F2] font-semibold hover:text-[#E396F0] transition-colors duration-200 inline-flex items-center gap-1 link-underline">
              {config.featured.ctaLabel}
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState<string | null>(null)
  const [desktopSearch, setDesktopSearch] = useState('')
  const [isShortcutHelpOpen, setIsShortcutHelpOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const inInput = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable
      if (inInput) return

      if (event.key === '?') {
        event.preventDefault()
        setIsShortcutHelpOpen((prev) => !prev)
      }

      if (event.key === 'Escape') {
        setIsShortcutHelpOpen(false)
        setDesktopOpen(null)
        setDesktopSearch('')
        setIsMobileMenuOpen(false)
      }

      if (event.key.toLowerCase() === 'p') {
        setDesktopOpen('Products')
      }
      if (event.key.toLowerCase() === 's') {
        setDesktopOpen('Solutions')
      }
      if (event.key.toLowerCase() === 'r') {
        setDesktopOpen('Resources')
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <nav
        role="navigation"
        className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-[100] transition-all duration-500 h-16 rounded-2xl"
        style={{
          border: scrolled ? '1px solid rgba(123,108,217,0.5)' : '1px solid rgba(255,255,255,0.2)',
          background: scrolled ? 'rgba(39, 15, 89, 0.95)' : 'rgba(255, 255, 255, 0.12)',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(12px)',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'blur(12px)',
          boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : '0 4px 12px rgba(0,0,0,0.1)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <Logo />
            <span className="text-[#F8FAFB] font-bold text-lg tracking-tight group-hover:text-[#F8FAFB]/90 transition-colors">Cognera</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8 h-full">
            {dropdowns.map((menu) => (
              <div
                key={menu.label}
                className="relative h-full flex items-center"
                onMouseEnter={() => {
                  setDesktopOpen(menu.label)
                  setDesktopSearch('')
                }}
                onMouseLeave={() => {
                  setDesktopOpen((prev) => (prev === menu.label ? null : prev))
                  setDesktopSearch('')
                }}
              >
                <button className="flex items-center gap-1 text-[#F8FAFB]/75 hover:text-[#F8FAFB] text-[11px] font-mono font-semibold uppercase tracking-[0.15em] transition-all duration-300">
                  {menu.label}
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <AnimatePresence>
                  {desktopOpen === menu.label && <DropdownPanel config={menu} searchTerm={desktopSearch} onSearchChange={setDesktopSearch} />}
                </AnimatePresence>
              </div>
            ))}

            <Link href="/about" className="link-underline text-[#F8FAFB]/75 hover:text-[#F8FAFB] text-[11px] font-mono font-semibold uppercase tracking-[0.15em] transition-all duration-300">
              About
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => setIsShortcutHelpOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#F8FAFB]/65 hover:text-[#F8FAFB] text-[11px] font-mono font-semibold uppercase tracking-[0.15em] transition-all"
              aria-label="Open keyboard shortcuts"
            >
              <CircleHelp className="w-3.5 h-3.5" />
              ? Help
            </button>
            <Link href="/login" className="link-underline text-[#F8FAFB]/65 hover:text-[#F8FAFB] text-[11px] font-mono font-semibold uppercase tracking-[0.15em] transition-all">
              Log In
            </Link>
            <Link
              href="/get-started"
              className="text-white font-semibold text-sm px-5 py-2 rounded-lg"
              style={{
                background: 'linear-gradient(135deg, #270F59, #7B6CD9)',
                border: '1px solid rgba(123,108,217,0.5)',
              }}
            >
              Get Started {'->'}
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors border border-white/10"
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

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
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="absolute top-0 left-0 bottom-0 w-full max-w-[360px] border-r px-6 pt-8 pb-10 flex flex-col"
              style={{
                background: 'rgba(1, 13, 38, 0.97)',
                backdropFilter: 'blur(20px)',
                borderColor: 'rgba(123,108,217,0.2)',
              }}
            >
              <div className="flex justify-between items-center mb-8">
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

              <div className="space-y-2 overflow-y-auto">
                {dropdowns.map((menu) => (
                  <div key={menu.label} className="rounded-xl border border-white/10 bg-white/[0.02]">
                    <button
                      onClick={() => setMobileOpen((prev) => (prev === menu.label ? null : menu.label))}
                      className="w-full px-4 py-3 flex items-center justify-between text-sm font-semibold text-white"
                    >
                      {menu.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileOpen === menu.label ? 'rotate-180' : ''}`} />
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
                    className="block px-4 py-3 rounded-xl border border-white/10 bg-white/[0.02] text-sm font-semibold text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-center text-white/80 border border-white/15 rounded-lg py-3 text-sm font-medium"
                >
                  Log In
                </Link>
                <Link
                  href="/get-started"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-center text-white font-semibold text-sm py-3 rounded-lg"
                  style={{
                    background: 'linear-gradient(135deg, #270F59, #7B6CD9)',
                    border: '1px solid rgba(123,108,217,0.4)',
                  }}
                >
                  Get Started {'->'}
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isShortcutHelpOpen && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsShortcutHelpOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl rounded-2xl border p-6 md:p-7"
              style={{
                background: 'rgba(1, 13, 38, 0.96)',
                borderColor: 'rgba(123,108,217,0.3)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-[#F8FAFB] font-display font-bold text-xl">Keyboard Shortcuts</h3>
                <button
                  onClick={() => setIsShortcutHelpOpen(false)}
                  className="p-2 rounded-lg text-[#F8FAFB]/60 hover:text-[#F8FAFB] hover:bg-white/5"
                  aria-label="Close keyboard shortcuts"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between border border-white/10 rounded-lg px-4 py-3">
                  <span className="text-[#F8FAFB]/85">Open help overlay</span>
                  <kbd className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white/10 text-[#F8FAFB] font-mono text-xs"><Command className="w-3 h-3" /> ?</kbd>
                </div>
                <div className="flex items-center justify-between border border-white/10 rounded-lg px-4 py-3">
                  <span className="text-[#F8FAFB]/85">Open Products dropdown</span>
                  <kbd className="px-2 py-1 rounded bg-white/10 text-[#F8FAFB] font-mono text-xs">P</kbd>
                </div>
                <div className="flex items-center justify-between border border-white/10 rounded-lg px-4 py-3">
                  <span className="text-[#F8FAFB]/85">Open Solutions dropdown</span>
                  <kbd className="px-2 py-1 rounded bg-white/10 text-[#F8FAFB] font-mono text-xs">S</kbd>
                </div>
                <div className="flex items-center justify-between border border-white/10 rounded-lg px-4 py-3">
                  <span className="text-[#F8FAFB]/85">Open Resources dropdown</span>
                  <kbd className="px-2 py-1 rounded bg-white/10 text-[#F8FAFB] font-mono text-xs">R</kbd>
                </div>
                <div className="flex items-center justify-between border border-white/10 rounded-lg px-4 py-3">
                  <span className="text-[#F8FAFB]/85">Close panels / help</span>
                  <kbd className="px-2 py-1 rounded bg-white/10 text-[#F8FAFB] font-mono text-xs">Esc</kbd>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
