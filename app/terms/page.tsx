import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="TERMS"
        title="Platform"
        titleGradient="Terms of Use"
        subtitle="Clear terms for using Cognera products, APIs, and dashboard tooling."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-4xl mx-auto rounded-2xl p-7 border" style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}>
          <h2 className="text-2xl font-semibold mb-4">Summary Terms</h2>
          <ul className="space-y-3 text-base text-slate-600 leading-relaxed">
            <li>Use of Cognera services must comply with applicable data regulations.</li>
            <li>API keys and dashboard access must be kept confidential by each customer team.</li>
            <li>Platform usage is governed by subscription terms and fair usage controls.</li>
            <li>All analytics outputs are for product intelligence and operational decision support.</li>
          </ul>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}
