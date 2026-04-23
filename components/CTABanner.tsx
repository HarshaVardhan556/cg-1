import Link from 'next/link'

export default function CTABanner() {
  return (
    <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #EEF3FF 0%, #F8FAFF 60%, #EAF0FF 100%)' }}>
      <div className="max-w-7xl mx-auto rounded-3xl p-8 md:p-12 border" style={{ borderColor: 'rgba(255,255,255,0.2)', background: 'rgba(1,13,38,0.35)' }}>
        <div className="flex flex-col lg:flex-row gap-8 lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-3">Start tracking in minutes</h2>
            <p className="text-base text-white/70">Two lines of code. Real-time insights. No PII.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/get-started"
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white text-center"
              style={{ background: 'linear-gradient(135deg, #7B6CD9, #D288F2)' }}
            >
              Get Started Free
            </Link>
            <Link
              href="/company/contact"
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white text-center border"
              style={{ borderColor: 'rgba(255,255,255,0.35)', background: 'rgba(1,13,38,0.35)' }}
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
