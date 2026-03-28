import Link from 'next/link'

export default function PrivacyPolicy() {
  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <article className="max-w-[800px] mx-auto px-6 py-24 pt-48">
      <Link href="/" className="text-cognera-primary font-bold flex items-center gap-2 mb-12 hover:underline transition-all">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        Back to home
      </Link>

      <h1 className="text-5xl font-extrabold text-cognera-text tracking-tight mb-4">Privacy Policy</h1>
      <p className="text-cognera-text-sec mb-16 flex items-center gap-2 font-bold opacity-60">
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        Last updated: {currentDate}
      </p>

      <section className="space-y-12 prose prose-slate max-w-none">
        <div className="bg-white p-10 rounded-3xl border border-cognera-border/40 shadow-sm space-y-4">
          <h2 className="text-2xl font-bold text-cognera-text">1. Information We Collect</h2>
          <p className="text-cognera-text-sec leading-relaxed font-medium">
            At Cognera Data Labs, we operate on a <strong>Zero PII (Personally Identifiable Information)</strong> principle. 
            We do not collect names, email addresses, phone numbers, or any other data that can be used to identify a specific 
            individual. Our platform focuses entirely on anonymous behavioral patterns across applications.
          </p>
          <ul className="list-disc pl-6 text-cognera-text-sec space-y-3 mt-4 font-medium">
            <li>Application usage frequency and duration</li>
            <li>Sequence of application switching (SSR patterns)</li>
            <li>Aggregated screen time metrics</li>
            <li>Device-level behavioral signals (non-identifiable)</li>
          </ul>
        </div>

        <div className="space-y-4 px-4">
          <h2 className="text-2xl font-bold text-cognera-text">2. How We Use Information</h2>
          <p className="text-cognera-text-sec leading-relaxed font-medium">
            The data collected is used solely to provide behavioral intelligence to our clients. This includes analyzing 
            cross-app engagement and identifying user journey patterns for the purpose of improving digital experiences.
          </p>
        </div>

        <div className="space-y-4 px-4">
          <h2 className="text-2xl font-bold text-cognera-text">3. Data Storage & Security</h2>
          <p className="text-cognera-text-sec leading-relaxed font-medium">
            All data is encrypted both at rest and in transit. As we do not store PII, the risk of identity-related 
            data breaches is inherently mitigated. Our servers are located in secure facilities with strict access controls.
          </p>
        </div>

        <div className="bg-cognera-primary/5 p-10 rounded-3xl border border-cognera-primary/10 space-y-4">
          <h2 className="text-2xl font-bold text-cognera-primary">4. No PII Policy</h2>
          <p className="text-cognera-text-sec leading-relaxed font-medium">
            Cognera's architecture is built from the ground up to be PII-blind. Our software does not have access 
            to your contacts, messages, emails, or personal files. We believe that deep insights don't require 
            deep surveillance.
          </p>
        </div>

        <div className="space-y-4 px-4">
          <h2 className="text-2xl font-bold text-cognera-text">5. DPDP Act Compliance</h2>
          <p className="text-cognera-text-sec leading-relaxed font-medium">
            We are fully compliant with the <strong>Digital Personal Data Protection (DPDP) Act 2023</strong> of India. 
            By processing only non-personal data, we ensure our clients exceed the compliance standards set by the Act 
            while respecting the right to privacy of the data principals.
          </p>
        </div>

        <div className="space-y-4 px-4">
          <h2 className="text-2xl font-bold text-cognera-text">6. User Rights</h2>
          <p className="text-cognera-text-sec leading-relaxed font-medium">
            In accordance with GDPR and DPDP Act, users may have the right to request information about the data patterns 
            we analyze. However, since we do not link data to individuals, we cannot fulfill requests for personal data 
            access as such data does not exist in our systems.
          </p>
        </div>

        <div className="space-y-4 px-4">
          <h2 className="text-2xl font-bold text-cognera-text">7. Cookie Policy</h2>
          <p className="text-cognera-text-sec leading-relaxed font-medium">
            We use minimal cookies for essential website functionality and for our own anonymous analytics to understand 
            how visitors interact with our landing page. We do not use advertising or tracking cookies.
          </p>
        </div>

        <div className="px-4">
          <h2 className="text-2xl font-bold text-cognera-text mb-6">8. Contact Information</h2>
          <div className="p-10 border border-cognera-border/40 rounded-3xl bg-white shadow-sm flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <p className="font-extrabold text-xl text-cognera-text mb-1">Cognera Data Labs</p>
              <p className="text-cognera-text-sec font-bold opacity-60">Bengaluru, India</p>
            </div>
            <a href="mailto:hello@cognera.ai" className="bg-cognera-bg-soft text-cognera-primary font-bold px-8 py-4 rounded-2xl hover:bg-cognera-primary hover:text-white transition-all">
              hello@cognera.ai
            </a>
          </div>
        </div>

        <div className="space-y-4 px-4">
          <h2 className="text-2xl font-bold text-cognera-text">9. Updates to This Policy</h2>
          <p className="text-cognera-text-sec leading-relaxed font-medium">
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new 
            Privacy Policy on this page and updating the "last updated" date.
          </p>
        </div>
      </section>
      
      <footer className="mt-32 pt-12 border-t border-cognera-border/40 text-xs font-bold text-cognera-muted uppercase tracking-[0.2em] opacity-40 text-center">
        © {new Date().getFullYear()} Cognera Data Labs. All rights reserved.
      </footer>
    </article>
  )
}
