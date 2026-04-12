import Link from 'next/link'

export default function Footer({ dark = true }: { dark?: boolean }) {
  return (
    <footer className={`relative pt-20 pb-12 px-6 overflow-hidden ${dark ? 'bg-[#08142F]' : 'bg-[#FDFCFB] border-t border-indigo-50'}`}>
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(123,108,217,0.35) 1px, transparent 0)', backgroundSize: '20px 20px' }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(123,108,217,0.2), transparent)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-14">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Cognera Logo" className="w-10 h-10 object-contain" />
              <span className={`font-display font-bold text-xl ${dark ? 'text-white' : 'text-[#010D26]'}`}>Cognera</span>
            </div>
            <p className={`text-sm max-w-xs leading-relaxed ${dark ? 'text-white/75' : 'text-[#010D26]/60'}`}>Privacy-first behavioral intelligence for modern mobile product teams.</p>
          </div>

          <div>
            <h4 className="font-mono text-xs text-[#7B6CD9] uppercase tracking-widest mb-4 font-bold">Products</h4>
            <div className="space-y-3 text-sm text-white/85">
              <Link href="/products/analytics" className="block hover:text-[#D288F2] transition-colors link-underline">Analytics</Link>
              <Link href="/products/session-replay" className="block hover:text-[#D288F2] transition-colors link-underline">Session Replay</Link>
              <Link href="/products/features" className="block hover:text-[#D288F2] transition-colors link-underline">Feature Flags</Link>
              <Link href="/products/cdp" className="block hover:text-[#D288F2] transition-colors link-underline">Customer Data Platform</Link>
              <Link href="/products/warehouse" className="block hover:text-[#D288F2] transition-colors link-underline">Warehouse Native</Link>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs text-[#7B6CD9] uppercase tracking-widest mb-4 font-bold">Solutions</h4>
            <div className={`space-y-3 text-sm ${dark ? 'text-white/85' : 'text-[#010D26]/70'}`}>
              <Link href="/solutions/edtech" className="block hover:text-[#D288F2] transition-colors link-underline">EdTech</Link>
              <Link href="/solutions/ecommerce" className="block hover:text-[#D288F2] transition-colors link-underline">E-commerce</Link>
              <Link href="/solutions/gaming" className="block hover:text-[#D288F2] transition-colors link-underline">Gaming</Link>
              <Link href="/solutions/social" className="block hover:text-[#D288F2] transition-colors link-underline">Social</Link>
              <Link href="/solutions/fintech" className="block hover:text-[#D288F2] transition-colors link-underline">FinTech</Link>
              <Link href="/solutions/healthcare" className="block hover:text-[#D288F2] transition-colors link-underline">Healthcare</Link>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs text-[#7B6CD9] uppercase tracking-widest mb-4 font-bold">Resources</h4>
            <div className={`space-y-3 text-sm ${dark ? 'text-white/85' : 'text-[#010D26]/70'}`}>
              <Link href="/resources/docs" className="block hover:text-[#D288F2] transition-colors link-underline">Docs & Guides</Link>
              <Link href="/resources/whats-new" className="block hover:text-[#D288F2] transition-colors link-underline">What's New</Link>
              <Link href="/resources/blog" className="block hover:text-[#D288F2] transition-colors link-underline">Blog</Link>
              <Link href="/resources/community" className="block hover:text-[#D288F2] transition-colors link-underline">Community</Link>
              <Link href="/resources/events" className="block hover:text-[#D288F2] transition-colors link-underline">Events & Webinars</Link>
              <Link href="/resources/support" className="block hover:text-[#D288F2] transition-colors link-underline">Support</Link>
            </div>
          </div>
        </div>

        <div className={`pt-7 border-t flex flex-col md:flex-row justify-between items-center gap-4 ${dark ? 'border-white/15' : 'border-[#010D26]/10'}`}>
          <p className={`text-xs font-mono uppercase tracking-wider ${dark ? 'text-white/60' : 'text-[#010D26]/40'}`}>© {new Date().getFullYear()} Cognera Data Labs. All rights reserved.</p>
          <div className={`flex gap-5 text-xs font-mono uppercase tracking-wider ${dark ? 'text-white/75' : 'text-[#010D26]/60'}`}>
            <Link href="/" className="hover:text-[#D288F2] transition-colors link-underline">Home</Link>
            <Link href="/about" className="hover:text-[#D288F2] transition-colors link-underline">About</Link>
            <Link href="/privacy-policy" className="hover:text-[#D288F2] transition-colors link-underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#D288F2] transition-colors link-underline">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
