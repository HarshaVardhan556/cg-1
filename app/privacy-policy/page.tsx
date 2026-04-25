'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ChevronRight, Shield, ScrollText, ChevronLeft, Menu, X } from 'lucide-react'

const sections = [
  { id: 'roles', title: '1. Roles and Definitions' },
  { id: 'applicability', title: '2. Applicability & Contractual Relationship' },
  { id: 'purpose-sdk', title: '3. Purpose and Nature of the Cognera SDK' },
  { id: 'data-categories', title: '4. Categories of Data Collected' },
  { id: 'data-processing', title: '5. Purpose of Data Processing' },
  { id: 'legal-basis', title: '6. Legal Basis for Processing' },
  { id: 'retention', title: '7. Data Retention' },
  { id: 'user-rights', title: '8. User Rights' },
  { id: 'consent', title: '9. Consent Management' },
  { id: 'sharing', title: '10. Data Sharing and Disclosure' },
  { id: 'security', title: '11. Data Security' },
  { id: 'transfers', title: '12. International Data Transfers' },
  { id: 'children', title: '13. Children\'s Privacy' },
  { id: 'measures', title: '14. Security Measures' },
  { id: 'cross-border', title: '15. Cross-Border Data Transfer' },
  { id: 'disabled', title: '16. Special Provisions' },
  { id: 'liability', title: '17. Liability and Indemnification' },
  { id: 'amendments', title: '18. Amendments' },
  { id: 'governing-law', title: '19. Governing Law' },
  { id: 'acknowledgement', title: '20. Acknowledgement' },
  { id: 'contact', title: '21. Contact Information' },
]

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState('roles')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(section.id)
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 90,
        behavior: 'smooth'
      })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <main className="min-h-screen selection:bg-[#AAFF00]/30" style={{ background: '#050B14' }}>
      <Navbar />

      {/* Header */}
      <section className="relative pt-32 pb-12 overflow-hidden px-6 md:px-12">
        <div className="absolute top-0 right-0 w-[600px] h-[500px] bg-[#10B981]/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="max-w-[1320px] mx-auto relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-[11px] font-mono text-white/30 hover:text-[#AAFF00] transition-colors mb-6 uppercase tracking-widest">
            <ChevronLeft size={14} /> Back to Hub
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-white font-bold leading-none mb-3" style={{ fontSize: 'clamp(32px, 5vw, 64px)', letterSpacing: '-0.02em' }}>
                Privacy <span className="text-white/40">Policy</span>
              </h1>
              <p className="text-white/40 font-mono text-xs uppercase tracking-[0.2em]">
                Last Updated: 2nd January 2026
              </p>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 text-xs font-mono uppercase tracking-widest"
            >
              <Menu size={14} /> Sections
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid lg:grid-cols-[280px_1fr] gap-16 pb-32">
        
        {/* Sticky TOC (Desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-1 pr-4 max-h-[calc(100vh-140px)] overflow-y-auto custom-scrollbar">
            <p className="text-[10px] font-mono font-bold text-white/20 uppercase tracking-[0.25em] mb-4">Table of Contents</p>
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 border-l-2 ${
                  activeSection === section.id 
                  ? 'bg-[#AAFF00]/5 text-[#AAFF00] border-[#AAFF00]' 
                  : 'text-white/40 border-transparent hover:text-white/70 hover:bg-white/3'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
        </aside>

        {/* Content Area */}
        <article className="prose prose-invert prose-sm max-w-none text-white/60 leading-relaxed font-sans">
          <div className="space-y-16">
            
            <section className="bg-white/[0.02] border border-white/[0.05] p-8 rounded-2xl">
              <p className="not-prose text-white/80 text-[15px] leading-relaxed mb-0">
                This Privacy Policy (&quot;Policy&quot;) is published by <strong>COGNERA DATA LABS PRIVATE LIMITED</strong>, a company incorporated under the Companies Act, 2013, bearing CIN U62091TS2025PTC206136, and having its registered office at Kutbullapur, Hyderabad (&quot;Company&quot;). This Policy governs the manner in which our Company collects, receives, processes, stores, transmits, protects, uses, discloses, and retains data through its software development kits, applications, AI/ML products, cloud platforms, websites, and related technology solutions, including but not limited to our software development kit (&quot;SDK&quot; or &quot;Services&quot;).
              </p>
            </section>

            <div id="roles" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">01</span> Roles and Definitions
              </h2>
              <div className="space-y-4">
                <p>For the purposes of this Policy:</p>
                <ul className="list-none p-0 space-y-4">
                  {[
                    { term: "Data Principal / User", def: "An individual to whom personal data relates, including children or persons with disabilities acting through their lawful guardian, as defined under the Digital Personal Data Protection Act, 2023 (\"DPDP Act\")." },
                    { term: "Data Fiduciary / Client App", def: "Any person or entity who alone or jointly determines the purposes and means of processing personal data, as understood under the DPDP Act." },
                    { term: "Data Processor / Company", def: "The Company, which processes personal data on behalf of a Data Fiduciary." },
                    { term: "Personal Data / Digital Personal Data", def: "Any information relating to an individual who is identifiable, directly or indirectly, by or in connection with such data." },
                    { term: "Processing", def: "Includes, wholly or partly, any operation or set of operations performed on personal data, including collection, recording, organization, storage, adaptation, retrieval, use, alignment, combination, indexing, sharing, transmission, restriction, erasure, or destruction." }
                  ].map((item, i) => (
                    <li key={i} className="bg-white/[0.03] border border-white/[0.05] p-5 rounded-xl">
                      <strong className="block text-white mb-1.5 text-sm">{item.term}</strong>
                      <span className="text-[13px] text-white/45">{item.def}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div id="applicability" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">02</span> Applicability & Contractual Relationship
              </h2>
              <p>2.1. This Policy applies to all Client Apps and Users accessing or using the Services.</p>
              <p>2.2. The Client App, acting as the Data Fiduciary, bears full and exclusive responsibility for:</p>
              <ul className="list-disc pl-5 space-y-2 mt-4 text-[13px]">
                <li>Obtaining valid, informed, and lawful consent from Users;</li>
                <li>Issuing all required notices to Users;</li>
                <li>Verifying parental or guardian consent where applicable; and</li>
                <li>Complying with all other obligations imposed on a Data Fiduciary under applicable laws, including the Digital Personal Data Protection Act, 2023 ("DPDP Act").</li>
              </ul>
              <div className="mt-8 bg-[#AAFF00]/5 border border-[#AAFF00]/10 p-6 rounded-xl relative overflow-hidden">
                <Shield size={60} className="absolute -right-4 -bottom-4 text-[#AAFF00]/5" />
                <p className="text-[13px] text-white/80 relative z-10">
                  The Company acts solely as a Data Processor and processes digital personal data strictly in accordance with documented instructions from the Client App. The Client App is solely responsible for consent management and SDK configuration.
                </p>
              </div>
            </div>

            <div id="purpose-sdk" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">03</span> Purpose and Nature of the Cognera SDK
              </h2>
              <p>3.1. The Company's SDK is a proprietary software component designed to capture device-level usage patterns solely for the legitimate purpose of providing behavioural analytics, screen time metrics, and usage insights to Client Apps.</p>
              <p>3.2. The SDK operates in a non-invasive manner, measuring only aggregated and anonymised usage data. It expressly avoids the collection or processing of sensitive personal data.</p>
              <p>3.3. The SDK is developed and functions in accordance with privacy-by-design, data minimization, and purpose limitation principles.</p>
            </div>

            <div id="data-categories" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">04</span> Categories of Data Collected
              </h2>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-white/[0.03] border border-white/10 p-6 rounded-2xl">
                  <h4 className="text-[#AAFF00] font-bold text-sm mb-4 uppercase tracking-widest font-mono">On-Device Events</h4>
                  <ul className="list-none p-0 space-y-2 text-[13px] text-white/50">
                    <li>• Application package names</li>
                    <li>• Session start/end times</li>
                    <li>• Screen ON/OFF timestamps</li>
                    <li>• App switching events</li>
                    <li>• Device uptime</li>
                  </ul>
                </div>
                <div className="bg-white/[0.03] border border-white/10 p-6 rounded-2xl">
                  <h4 className="text-[#AAFF00] font-bold text-sm mb-4 uppercase tracking-widest font-mono">Computed Data</h4>
                  <ul className="list-none p-0 space-y-2 text-[13px] text-white/50">
                    <li>• Category screen time</li>
                    <li>• Total usage sessions</li>
                    <li>• Anonymised trends</li>
                    <li>• OS version & Model</li>
                    <li>• Network type</li>
                  </ul>
                </div>
              </div>
            </div>

            <div id="data-processing" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">05</span> Purpose of Data Processing
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Providing Analytics Services", "Product Improvement", 
                  "Compliance and Legal", "Security and Fraud Prevention", 
                  "Business Operations"
                ].map(item => (
                  <div key={item} className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#AAFF00]/40" />
                    <span className="text-xs text-white/70 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div id="legal-basis" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">06</span> Legal Basis for Processing
              </h2>
              <p>6.1. The Company processes data under the legal basis of legitimate interests, contractual necessity, and compliance with legal obligations, as applicable under the DPDP Act and other relevant Indian laws.</p>
              <p>6.2. The Client App, acting as Data Fiduciary, is responsible for maintaining a valid legal basis for processing User data.</p>
            </div>

            <div id="retention" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">07</span> Data Retention
              </h2>
              <p>7.1. We retain SDK-related data only for as long as necessary to fulfill the purposes outlined, resolve disputes, and enforce agreements.</p>
              <p>7.2. Aggregated and anonymised data may be retained for longer periods for analytical research, provided identity cannot be recovered.</p>
            </div>

            <div id="user-rights" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">08</span> User Rights (DPDP Act)
              </h2>
              <div className="grid gap-3">
                {[
                  "Right to Access", "Right to Correction", 
                  "Right to Erasure", "Right to Grievance Redressal", "Right to Nominate"
                ].map((right, i) => (
                  <div key={right} className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                    <span className="text-sm font-bold text-white/80">{right}</span>
                    <span className="text-[10px] font-mono text-white/20">SECTION 8.{i+1}</span>
                  </div>
                ))}
              </div>
              <p className="mt-8 italic text-white/40 text-[13px]">
                * All requests to exercise these rights must be directed through the Client App, which acts as the Data Fiduciary.
              </p>
            </div>

            <div id="consent" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">09</span> Consent Management
              </h2>
              <p>9.1. The Client App is solely responsible for obtaining valid, informed, specific, and unambiguous consent from Users.</p>
              <p>9.2. Users may withdraw consent at any time through the Client App, and the Client App is responsible for ensuring that withdrawal is communicated to the Company.</p>
            </div>

            <div id="sharing" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">10</span> Data Sharing and Disclosure
              </h2>
              <p>10.1. We do NOT sell, rent, or trade your data to third parties for marketing purposes.</p>
              <p>10.2. Data may be shared with sub-processors, legal authorities, or business partners during mergers, strictly under data protection safeguards.</p>
            </div>

            <div id="security" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">11</span> Data Security
              </h2>
              <div className="bg-[#AAFF00]/5 border border-[#AAFF00]/10 p-8 rounded-3xl text-center">
                <Shield size={32} className="mx-auto mb-4 text-[#AAFF00]" />
                <h4 className="text-white font-bold mb-3 uppercase tracking-[0.2em] text-xs">Security Standards</h4>
                <p className="text-[13px] text-white/50 max-w-lg mx-auto leading-relaxed">
                  We implement encryption, access controls, and regular security assessments to protect against unauthorized access or destruction.
                </p>
              </div>
            </div>

            <div id="transfers" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">12</span> International Data Transfers
              </h2>
              <p>12.1. SDK-related data may be stored on servers located in India or in jurisdictions that lawfully permit data transfers with appropriate safeguards.</p>
            </div>

            <div id="children" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">13</span> Children's Privacy
              </h2>
              <p>The SDK will not be used for any form of tracking or profiling prohibited for children under the DPDP Act. The Client App is responsible for obtaining verifiable parental consent.</p>
            </div>

            <div id="measures" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">14</span> Security Measures
              </h2>
              <div className="space-y-4">
                <div className="p-5 bg-white/[0.04] rounded-xl border border-white/10">
                  <h4 className="text-white text-sm font-bold mb-2">Encryption at Rest & Transit</h4>
                  <p className="text-xs text-white/40">All data channels utilize industry-standard TLS 1.3 and AES-256 encryption.</p>
                </div>
                <div className="p-5 bg-white/[0.04] rounded-xl border border-white/10">
                  <h4 className="text-white text-sm font-bold mb-2">Continuous Monitoring</h4>
                  <p className="text-xs text-white/40">System logs are maintained for a minimum of 1 year for diagnostic and security audits.</p>
                </div>
              </div>
            </div>

            <div id="cross-border" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">15</span> Cross-Border Data Transfer
              </h2>
              <p>15.1. Personal data may be transferred to and processed in countries other than India, strictly in accordance with the provisions of the DPDP Act and any other applicable data protection laws.</p>
              <p>15.2. Such transfers will only occur where the central government has not restricted such transfer to a specific country or territory.</p>
            </div>

            <div id="disabled" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">16</span> Special Provisions
              </h2>
              <p>16.1. Special care is taken for the processing of data related to persons with disabilities or children, ensuring that processing is not detrimental to their well-being.</p>
            </div>

            <div id="liability" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">17</span> Liability and Indemnification
              </h2>
              <p>17.1. The Company shall not be liable for any act, omission, or failure attributable to the Client App in its capacity as Data Fiduciary.</p>
              <p>17.2. Liability is limited to the fees actually paid by the Client App during the 12 months preceding the event, or actual proven direct loss.</p>
            </div>

            <div id="amendments" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">18</span> Amendments
              </h2>
              <p>18.1. The Company reserves the right to amend this Policy at any time. Changes will be effective immediately upon posting to the website or within the application.</p>
            </div>

            <div id="governing-law" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">19</span> Governing Law
              </h2>
              <p>19.1. This Policy shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with this Policy shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.</p>
            </div>

            <div id="acknowledgement" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">20</span> Acknowledgement
              </h2>
              <p>20.1. By using the Services, the User or Client App acknowledges that they have read, understood, and agree to be bound by this Privacy Policy.</p>
            </div>

            <div id="contact" className="scroll-mt-28">
              <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-3">
                <span className="text-[#AAFF00]/30 font-mono text-sm leading-none">21</span> Contact Information
              </h2>
              <div className="bg-white/[0.03] border border-white/10 p-10 rounded-3xl">
                <div className="grid sm:grid-cols-2 gap-12">
                  <div>
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                       <Shield size={16} className="text-[#AAFF00]" /> Legal Entity
                    </h4>
                    <p className="text-sm font-bold text-white/90">Cognera Data Labs Private Limited</p>
                    <p className="text-sm text-white/40 mt-1">CIN: U62091TS2025PTC206136</p>
                    <p className="text-sm text-white/40 mt-4 leading-relaxed">
                      Kutbullapur, Hyderabad<br />
                      Telangana, India
                    </p>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                      <ScrollText size={16} className="text-[#AAFF00]" /> Reach Out
                    </h4>
                    <p className="text-sm text-white/40 mb-2">Queries, grievances, or reports:</p>
                    <a href="mailto:privacy@cognera.ai" className="text-lg font-bold text-[#AAFF00] hover:underline transition-all">
                      privacy@cognera.ai
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </article>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[110] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute right-0 top-0 bottom-0 w-[80vw] bg-[#0A101C] border-l border-white/10 p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-10">
                <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">Navigation</p>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white/5 rounded-lg">
                  <X size={16} className="text-white/40" />
                </button>
              </div>
              <div className="space-y-2 overflow-y-auto flex-1 custom-scrollbar">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="w-full text-left py-3 border-b border-white/5 text-sm font-medium text-white/60 hover:text-[#AAFF00]"
                  >
                    {section.title}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
