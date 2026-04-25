'use client'

import React, { useState, useEffect, useRef } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail, Phone, Building2, User, MessageSquare,
  ArrowRight, CheckCircle, Shield, Zap, Globe,
  ChevronDown, Star, Clock, Lock
} from 'lucide-react'

const INQUIRY_TYPES = ['Enterprise Sales', 'Product Demo', 'Partnership', 'Technical', 'General']

const STATS = [
  { value: '500M+', label: 'Sessions Analyzed', icon: Zap },
  { value: '<2ms',  label: 'Signal Latency',    icon: Clock },
  { value: 'Zero',  label: 'PII Stored',         icon: Lock },
  { value: '15+',   label: 'Verticals Served',   icon: Globe },
]

const TRUST = [
  { label: 'SOC 2 Type II', sub: 'Certified' },
  { label: 'DPDP',          sub: 'Compliant' },
  { label: 'GDPR',          sub: 'Ready' },
  { label: 'HIPAA',         sub: 'Aligned' },
]

const WHY = [
  { icon: Shield, title: 'Privacy by Design', desc: 'Zero PII collected. Behavioral signals only. Compliance is automatic, not an afterthought.' },
  { icon: Zap,    title: 'Sub-2ms Latency',   desc: 'Edge-native signal processing. Your users never feel the difference.' },
  { icon: Star,   title: 'Enterprise Ready',  desc: 'Private clusters, dedicated SLAs, and white-glove onboarding for scale.' },
  { icon: Globe,  title: 'India-First',       desc: 'DPDP Act 2023 compliant. Built for the Indian regulatory landscape.' },
]

function InputField({
  label, id, type = 'text', placeholder, value, onChange, required = false, autoComplete,
}: {
  label: string; id: string; type?: string; placeholder: string;
  value: string; onChange: (v: string) => void; required?: boolean; autoComplete?: string;
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-white/40">
        {label}{required && <span className="text-[#AAFF00] ml-0.5">*</span>}
      </label>
      <div className="relative">
        <input
          id={id} type={type} placeholder={placeholder}
          value={value} onChange={e => onChange(e.target.value)}
          name={id} autoComplete={autoComplete}
          required={required}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full px-4 py-3 rounded-xl text-[14px] text-white outline-none transition-all duration-200"
          style={{
            background: focused ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${focused ? 'rgba(170,255,0,0.4)' : 'rgba(255,255,255,0.1)'}`,
          }}
        />
      </div>
    </div>
  )
}

function SelectField({
  label, id, value, onChange, options,
}: {
  label: string; id: string; value: string; onChange: (v: string) => void; options: string[];
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-white/40">{label}</label>
      <div className="relative">
        <select
          id={id} name={id} value={value} onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className="w-full px-4 py-3 rounded-xl text-[14px] text-white outline-none appearance-none transition-all duration-200 cursor-pointer"
          style={{
            background: focused ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${focused ? 'rgba(170,255,0,0.4)' : 'rgba(255,255,255,0.1)'}`,
          }}
        >
          {options.map(o => <option key={o} value={o} className="bg-[#0A0F1E]">{o}</option>)}
        </select>
        <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
      </div>
    </div>
  )
}

export default function ContactSalesPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', inquiryType: INQUIRY_TYPES[0], message: '', agreed: false })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validate = () => {
    if (!form.name.trim()) return 'Full name is required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) return 'A valid work email is required'
    if (!form.message.trim()) return 'Please tell us about your needs'
    if (!form.agreed) return 'Please agree to our Privacy Policy'
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const err = validate()
    if (err) { setError(err); return }
    setLoading(true); setError(null)
    await new Promise(r => setTimeout(r, 1200))
    setSubmitted(true); setLoading(false)
  }

  return (
    <main className="min-h-screen bg-[#050B14] text-white" style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}>
      <Navbar />

      {/* ── HERO BAND ── */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[700px] h-[500px] rounded-full blur-[160px]"
            style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.12) 0%, rgba(170,255,0,0.04) 50%, transparent 70%)' }} />
          <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full blur-[120px]"
            style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 70%)' }} />
          <div className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.28em] text-[#10B981]">Contact Sales</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: Headline + Info */}
            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: [0.23,1,0.32,1] }}>
              <h1 className="font-bold leading-none tracking-tighter mb-6"
                style={{ fontSize: 'clamp(42px, 5.5vw, 74px)', letterSpacing: '-0.035em', lineHeight: 0.95 }}>
                Let&apos;s build<br />
                <span style={{ background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  something great.
                </span>
              </h1>
              <p className="text-white/50 text-[16px] leading-relaxed mb-10 max-w-md">
                Cognera helps product teams understand their users without storing a single byte of PII. Talk to our team about your use case — no sales pitch, just honest answers.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden mb-10"
                style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.07)' }}>
                {STATS.map(({ value, label, icon: Icon }) => (
                  <div key={label} className="flex flex-col gap-2 p-5"
                    style={{ background: '#050B14' }}>
                    <Icon size={16} className="text-[#10B981]" strokeWidth={1.5} />
                    <span className="text-white font-bold text-xl tracking-tight">{value}</span>
                    <span className="text-[10px] font-mono text-white/35 uppercase tracking-[0.14em]">{label}</span>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-2 mb-10">
                {TRUST.map(t => (
                  <div key={t.label} className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)' }}>
                    <Shield size={11} className="text-[#AAFF00]" />
                    <span className="text-[11px] font-mono text-white/55">{t.label}</span>
                    <span className="text-[10px] font-mono text-white/25">{t.sub}</span>
                  </div>
                ))}
              </div>

              {/* Why Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {WHY.map(({ icon: Icon, title, desc }) => (
                  <motion.div key={title}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="p-5 rounded-2xl transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                      <Icon size={16} className="text-[#10B981]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1">{title}</h3>
                    <p className="text-[12px] text-white/40 leading-relaxed">{desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Direct contact */}
              <div className="mt-10 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/25 mb-4">Or reach us directly</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="mailto:sales@cognera.in"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-[13px] font-medium transition-all duration-200 hover:bg-white/8"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>
                    <Mail size={14} className="text-[#10B981]" />
                    sales@cognera.in
                  </a>
                  <a href="mailto:hello@cogneradatalabs.com"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-[13px] font-medium transition-all duration-200 hover:bg-white/8"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}>
                    <Mail size={14} className="text-[#AAFF00]" />
                    hello@cogneradatalabs.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.23,1,0.32,1] }}>
              <div className="rounded-3xl overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 40px 100px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
                }}>
                {/* Top accent bar */}
                <div className="h-[3px]" style={{ background: 'linear-gradient(90deg, #10B981, #AAFF00, #10B981)' }} />

                <div className="p-8 md:p-10">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div key="success"
                        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }} className="py-16 flex flex-col items-center text-center">
                        <motion.div
                          initial={{ scale: 0 }} animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
                          style={{ background: 'rgba(170,255,0,0.1)', border: '2px solid rgba(170,255,0,0.3)' }}>
                          <CheckCircle size={36} style={{ color: '#AAFF00' }} />
                        </motion.div>
                        <h2 className="text-white font-bold text-2xl mb-3" style={{ letterSpacing: '-0.02em' }}>Message sent!</h2>
                        <p className="text-white/45 text-[14px] max-w-xs leading-relaxed mb-8">
                          Our team will be in touch within 24 hours. We look forward to connecting.
                        </p>
                        <button onClick={() => setSubmitted(false)}
                          className="inline-flex items-center gap-2 text-[12px] font-mono font-bold uppercase tracking-[0.12em] text-[#10B981] hover:text-[#AAFF00] transition-colors">
                          Send another message <ArrowRight size={12} />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <div className="mb-8">
                          <h2 className="text-white font-bold text-2xl mb-2" style={{ letterSpacing: '-0.022em' }}>Tell us what you need</h2>
                          <p className="text-white/40 text-[13px]">We respond to every inquiry within one business day.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                          <div className="grid sm:grid-cols-2 gap-4">
                            <InputField label="Full Name" id="name" placeholder="Jane Smith"
                              value={form.name} onChange={v => setForm(s => ({ ...s, name: v }))}
                              required autoComplete="name" />
                            <InputField label="Work Email" id="email" type="email" placeholder="jane@company.com"
                              value={form.email} onChange={v => setForm(s => ({ ...s, email: v }))}
                              required autoComplete="email" />
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <InputField label="Company" id="company" placeholder="Acme Corp"
                              value={form.company} onChange={v => setForm(s => ({ ...s, company: v }))}
                              autoComplete="organization" />
                            <InputField label="Phone (optional)" id="phone" type="tel" placeholder="+91 00000 00000"
                              value={form.phone} onChange={v => setForm(s => ({ ...s, phone: v }))}
                              autoComplete="tel" />
                          </div>

                          <SelectField label="Type of Inquiry" id="inquiryType"
                            value={form.inquiryType} onChange={v => setForm(s => ({ ...s, inquiryType: v }))}
                            options={INQUIRY_TYPES} />

                          <div className="flex flex-col gap-1.5">
                            <label htmlFor="message" className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-white/40">
                              Message<span className="text-[#AAFF00] ml-0.5">*</span>
                            </label>
                            <textarea id="message" name="message" rows={4}
                              placeholder="Tell us about your use case, team size, and goals…"
                              value={form.message}
                              onChange={e => setForm(s => ({ ...s, message: e.target.value }))}
                              className="w-full px-4 py-3 rounded-xl text-[14px] text-white outline-none resize-none transition-all duration-200"
                              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}
                              onFocus={e => { e.currentTarget.style.borderColor = 'rgba(170,255,0,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                              onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
                            />
                          </div>

                          <label className="flex items-start gap-3 cursor-pointer group">
                            <div className="relative mt-0.5 flex-shrink-0">
                              <input type="checkbox" checked={form.agreed}
                                onChange={e => setForm(s => ({ ...s, agreed: e.target.checked }))}
                                className="sr-only" />
                              <div className="w-5 h-5 rounded-md flex items-center justify-center transition-all duration-200"
                                style={{
                                  background: form.agreed ? 'rgba(170,255,0,0.2)' : 'rgba(255,255,255,0.04)',
                                  border: `1.5px solid ${form.agreed ? '#AAFF00' : 'rgba(255,255,255,0.15)'}`,
                                }}>
                                {form.agreed && <CheckCircle size={12} style={{ color: '#AAFF00' }} />}
                              </div>
                            </div>
                            <span className="text-[13px] text-white/45 leading-relaxed group-hover:text-white/60 transition-colors">
                              I agree to the{' '}
                              <Link href="/privacy-policy" className="text-[#AAFF00] hover:underline font-medium">Privacy Policy</Link>
                              {' '}and{' '}
                              <Link href="/terms" className="text-[#AAFF00] hover:underline font-medium">Terms of Service</Link>.
                            </span>
                          </label>

                          <AnimatePresence>
                            {error && (
                              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="text-[12px] font-medium" style={{ color: '#F87171' }}>
                                ⚠ {error}
                              </motion.p>
                            )}
                          </AnimatePresence>

                          <button type="submit" disabled={loading}
                            className="w-full py-4 rounded-xl font-bold text-[14px] tracking-[0.06em] uppercase transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2.5"
                            style={{ background: '#AAFF00', color: '#050B14' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.88' }}
                            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}>
                            {loading ? (
                              <span className="flex items-center gap-2">
                                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Sending…
                              </span>
                            ) : (
                              <>Send Message <ArrowRight size={16} /></>
                            )}
                          </button>

                          <p className="text-center text-[11px] font-mono text-white/25">
                            No spam · Zero PII stored · Response within 24 hrs
                          </p>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF STRIP ── */}
      <section className="py-16 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-[10px] font-mono uppercase tracking-[0.3em] text-white/20 mb-10">Trusted by teams building with behavioral intelligence</p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { q: '"Cognera gave us conversion signals we never had before. Zero setup friction."', author: 'Head of Growth, EdTech Startup' },
              { q: '"The privacy-first approach made our legal team actually happy with analytics."', author: 'CTO, FinTech Platform' },
              { q: '"Under 2ms latency is not marketing copy. We verified it ourselves."', author: 'Principal Engineer, Gaming Co.' },
            ].map(({ q, author }) => (
              <div key={author} className="p-6 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-[#AAFF00] fill-[#AAFF00]" />)}
                </div>
                <p className="text-white/60 text-[13px] leading-relaxed mb-4 italic">{q}</p>
                <p className="text-[11px] font-mono text-white/30 uppercase tracking-widest">{author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
