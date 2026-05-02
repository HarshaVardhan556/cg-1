import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#030A14] text-slate-100 font-body">
      <Navbar />
      <section className="pt-32 pb-20 px-6 relative border-b border-white/[0.06]">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(170,255,0,0.1) 0%, transparent 70%)" }} />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#AAFF00]/30 bg-[#AAFF00]/10 text-[#AAFF00] text-xs font-mono font-bold tracking-widest uppercase mb-6">
            Legal
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">Terms of Service</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Clear guidelines for using the Cognera platform, data pipelines, and analytics tooling. Last updated: May 2026.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-3xl mx-auto space-y-12">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
          <p className="text-slate-400 leading-relaxed">
            By accessing and using the Cognera platform, APIs, or SDKs, you agree to comply with and be bound by these Terms of Service. These terms govern your access to the behavioural analytics infrastructure and data pipeline tools provided by Cognera. If you do not agree with these terms, you must not use our services.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-4">2. Privacy-First Data Architecture</h2>
          <p className="text-slate-400 leading-relaxed mb-4">
            Cognera provides analytics software built on the principle of absolute data sovereignty. You agree that:
          </p>
          <ul className="list-disc list-inside text-slate-400 space-y-2 ml-4">
            <li>You will not attempt to send Personally Identifiable Information (PII) to Cognera systems.</li>
            <li>You will adhere to all local, regional, and international privacy laws when integrating our SDKs.</li>
            <li>Cognera's zero-PII architecture requires strict anonymization before payload transmission.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-4">3. Security and API Usage</h2>
          <p className="text-slate-400 leading-relaxed">
            You are responsible for securing your API keys, platform credentials, and project configurations. Cognera maintains robust edge-level security, but your team must adhere to best practices when managing deployment environments and access controls. You agree not to reverse engineer, decompile, or maliciously disrupt the platform's service flow or infrastructure.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-4">4. Compliance and Audit</h2>
          <p className="text-slate-400 leading-relaxed">
            While Cognera is engineered for compliance with GDPR, DPDP, and HIPAA standards through architectural constraints, you remain solely responsible for the legality of your data collection methodologies. Cognera is not liable for data gathered outside the bounds of user consent or deployed in violation of regional regulations.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-4">5. Modifications to Service</h2>
          <p className="text-slate-400 leading-relaxed">
            We continuously refine our platform to deliver sub-millisecond latencies and sharper behavioral insights. Cognera reserves the right to modify, suspend, or discontinue aspects of the service at any time. We will provide reasonable notice of significant API deprecations or structural changes that impact active integrations.
          </p>
        </div>

        <div className="pt-8 border-t border-white/[0.06]">
          <p className="text-sm text-slate-500 text-center">
            If you have questions regarding these terms or compliance integration, please contact our legal team at contact@cogneradatalabs.com.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
