import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FF] text-[#0F172A]">
      <PageHero
        tag="ABOUT"
        title="Building the future of"
        titleGradient="privacy-first intelligence"
        subtitle="Cognera helps teams understand behavioral patterns without collecting personal identity data."
      />

      <section className="py-20 md:py-24 px-6" style={{ background: 'linear-gradient(135deg, #F4F7FF, #EEF2FF)' }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          <article className="rounded-2xl p-7 border" style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}>
            <h2 className="text-xl font-semibold mb-3">Our Mission</h2>
            <p className="text-base text-slate-600 leading-relaxed">Make high-quality behavioral analytics accessible, ethical, and compliant by default.</p>
          </article>
          <article className="rounded-2xl p-7 border" style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}>
            <h2 className="text-xl font-semibold mb-3">Our Principles</h2>
            <p className="text-base text-slate-600 leading-relaxed">No PII storage, transparent data handling, and product decisions grounded in real engagement context.</p>
          </article>
          <article className="rounded-2xl p-7 border" style={{ background: 'rgba(255,255,255,0.92)', borderColor: 'rgba(123,108,217,0.2)' }}>
            <h2 className="text-xl font-semibold mb-3">Our Focus</h2>
            <p className="text-base text-slate-600 leading-relaxed">Investor-ready dashboards and category-based signal quality for scalable growth teams.</p>
          </article>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}
