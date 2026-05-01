'use client'
import Link from 'next/link'

const footerLinks = {
  Platform: [
    { label: 'Web Analytics', href: '/platform/web-analytics' },
    { label: 'Mobile Analytics', href: '/platform/mobile-analytics' },
    { label: 'Warehouse Connectors', href: '/platform/warehouse' },
    { label: 'Session Replay', href: '/platform/session-replay' },
    { label: 'Security & Privacy', href: '/platform/security' },
    { label: 'Acquire New Users', href: '/platform/acquire' },
    { label: 'Engage Your Users', href: '/platform/engage' },
    { label: 'Grow User Base', href: '/platform/grow' },
  ],
  Solutions: [
    { label: 'EdTech', href: '/solutions/edtech' },
    { label: 'E-commerce', href: '/solutions/ecommerce' },
    { label: 'Gaming', href: '/solutions/gaming' },
    { label: 'FinTech', href: '/solutions/fintech' },
    { label: 'Healthcare', href: '/solutions/healthcare' },
    { label: 'Enterprise', href: '/solutions/enterprise' },
  ],
  Resources: [
    { label: "What's New", href: '/resources/whats-new' },
    { label: 'Blog', href: '/resources/blog' },
    { label: 'Community', href: '/resources/community' },
    { label: 'Events', href: '/resources/events' },
    { label: 'Support', href: '/resources/support' },
  ],
  Company: [
    { label: 'About', href: '/company/about' },
    { label: 'Manifesto', href: '/company/manifesto' },
    { label: 'Contact Sales', href: '/company/contact' },
    { label: 'Careers', href: '/company/careers' },
  ],
}

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/cognera-data-labs/',
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: '#',
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.47a2.78 2.78 0 0 0-1.95 1.95C1 8.12 1 12 1 12s0 3.88.46 5.58a2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95C23 15.88 23 12 23 12s0-3.88-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/cogneradatalabs/?utm_source=ig_web_button_share_sheet',
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #081220 0%, #050C16 100%)',
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.4) 35%, rgba(170,255,0,0.25) 65%, transparent 100%)',
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">

        {/* Main grid */}
        <div
          className="pt-20 pb-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        >
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5 group w-fit">
              <div className="relative">
                <div className="absolute inset-0 bg-[#AAFF00]/10 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img src="/logo.png" alt="Cognera" className="w-9 h-9 object-contain relative z-10 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
              </div>
              <span className="font-bold text-[18px] text-white group-hover:text-white/90 transition-colors tracking-tight">
                Cognera™
              </span>
            </Link>

            <p className="text-white/55 text-[13px] leading-relaxed max-w-[240px] mb-8">
              Privacy-first behavioral intelligence for modern mobile product teams. Zero PII. Built for India.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 mb-10">
              {socials.map(({ href, label, svg }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-white/[0.1]"
                  style={{
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.55)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.9)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >
                  {svg}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div>
              <p className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-2 font-bold">
                Contact
              </p>
              <a
                href="mailto:contact@cogneradatalabs.com"
                className="text-[13px] font-medium transition-colors duration-200"
                style={{ color: '#AAFF00' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                contact@cogneradatalabs.com
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4
                className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] mb-5"
                style={{ color: 'rgba(255,255,255,0.45)' }}
              >
                {section}
              </h4>
              <div className="space-y-3.5">
                {links.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="block text-[13px] font-medium transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.58)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.9)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.58)')}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            className="text-[12px] font-mono tracking-wide"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            Copyright Cognera™ Data Labs © {new Date().getFullYear()} · All Rights Reserved
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: 'Privacy Policy', href: '/privacy-policy' },
              { label: 'Terms of Service', href: '/terms' },
            ].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-[12px] font-mono tracking-wide transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.38)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.72)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.38)')}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
