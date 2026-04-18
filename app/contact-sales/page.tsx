'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import {
  Mail, User, Building2, Phone, Globe2, MessageSquare,
  Check, ChevronRight, Shield, Zap, BarChart3, Users,
  ArrowUpRight, Clock, Star, Sparkles, MoveRight
} from 'lucide-react'

type FormState = {
  firstName: string
  lastName: string
  email: string
  company: string
  phone: string
  country: string
  teamSize: string
  useCase: string
  message: string
  consent: boolean
  updates: boolean
}

const valueProps = [
  {
    icon: BarChart3,
    title: 'Behavioral Clarity',
    desc: 'Session-level insights across 15+ app categories. Track engagement beyond clicks.',
    color: '#10B981',
  },
  {
    icon: Users,
    title: 'Predictive Churn',
    desc: 'Discover friction windows and focus state duration before users switch to competitors.',
    color: '#7B6CD9',
  },
  {
    icon: Shield,
    title: 'Zero-PII Compliance',
    desc: 'Fully DPDP and GDPR compliant. Capture signals without storing a single identifier.',
    color: '#06B6D4',
  },
]

const teamSizes = ['1–50', '51–200', '201–1000', '1000+']
const useCases = [
  'Mobile App Optimization',
  'Retention & Churn Analysis',
  'Product-Led Growth',
  'Compliance & Governance',
]

const countries = ['India', 'United States', 'Singapore', 'UAE', 'United Kingdom', 'Other']

const testimonials = [
  {
    quote: "Cognera's focus score changed how we think about retention. It's the most granular look at behavior we've ever seen.",
    author: "Product Lead at Top 5 FinTech",
  }
]

export default function ContactSalesPage() {
  const [form, setForm] = useState<FormState>({
    firstName: '', lastName: '', email: '', company: '',
    phone: '', country: '', teamSize: '', useCase: '',
    message: '', consent: false, updates: false,
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.email || !form.firstName) {
      setError('Please fill in all required fields.')
      return
    }
    setLoading(true)
    setError(null)
    await new Promise(res => setTimeout(res, 1500))
    setSuccess(true)
    setLoading(false)
  }

  const inputStyle = "w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-[#AAFF00]/40 focus:bg-white/[0.06] transition-all"
  const labelStyle = "block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-white/30 mb-2"

  return (
    <main className="min-h-screen selection:bg-[#AAFF00]/30" style={{ background: '#050B14' }}>
      <Navbar />

      {/* Hero Section with Mesh Gradient */}
      <section className="relative pt-40 pb-20 overflow-hidden px-8 md:px-16">
        <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-[#7B6CD9]/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute top-[20%] left-0 w-[400px] h-[400px] bg-[#10B981]/10 blur-[100px] rounded-full -translate-x-1/2 pointer-events-none" />
        
        <div className="max-w-[1320px] mx-auto relative z-10 grid lg:grid-cols-[1fr_520px] gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Vision & Social Proof */}
          <div className="pt-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full mb-8"
                style={{ background: 'rgba(170,255,0,0.1)', border: '1px solid rgba(170,255,0,0.2)', color: '#AAFF00' }}>
                <Sparkles size={12} /> Institutional Intelligence
              </span>
              <h1 className="text-white font-bold leading-[1.05] mb-8" style={{ fontSize: 'clamp(40px, 5.5vw, 76px)', letterSpacing: '-0.03em' }}>
                Bring Clarity to <br />
                <span className="text-gradient-emerald">Every Interaction.</span>
              </h1>
              <p className="text-white/45 text-lg leading-relaxed max-w-xl mb-12">
                Join the most sophisticated product teams in the world. Request a personalized demo or talk to an implementation expert today.
              </p>

              {/* Value Cards */}
              <div className="grid sm:grid-cols-1 gap-4 mb-12">
                {valueProps.map((prop, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="group flex items-start gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5" 
                      style={{ background: `${prop.color}15`, border: `1px solid ${prop.color}25` }}>
                      <prop.icon size={18} style={{ color: prop.color }} />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm mb-1">{prop.title}</h3>
                      <p className="text-white/35 text-xs leading-relaxed">{prop.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Testimonial Strip */}
              <div className="pt-8 border-t border-white/10">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#AAFF00" stroke="#AAFF00" />)}
                </div>
                <p className="text-white/60 italic text-sm leading-relaxed mb-4 max-w-md">"{testimonials[0].quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7B6CD9] to-[#D288F2]" />
                  <span className="text-white/40 text-xs font-semibold">{testimonials[0].author}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Form Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="sticky top-32"
          >
            <div className="relative p-[1px] rounded-[24px] overflow-hidden group">
              {/* Gradient Border Animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#AAFF00]/30 via-transparent to-[#7B6CD9]/30 opacity-50 transition-opacity group-hover:opacity-100" />
              
              <div className="relative bg-[#0A101C] rounded-[23px] overflow-hidden">
                <div className="p-8 md:p-10">
                  <AnimatePresence mode="wait">
                    {!success ? (
                      <motion.div key="form">
                        <div className="mb-10">
                          <h2 className="text-white font-bold text-2xl mb-2 tracking-tight">Talk to Sales</h2>
                          <p className="text-white/40 text-sm">Response typically within 4 business hours.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className={labelStyle}>First Name *</label>
                              <input type="text" placeholder="Jane" className={inputStyle} value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
                            </div>
                            <div>
                              <label className={labelStyle}>Last Name</label>
                              <input type="text" placeholder="Smith" className={inputStyle} value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
                            </div>
                          </div>

                          <div>
                            <label className={labelStyle}>Work Email *</label>
                            <input type="email" placeholder="jane@company.com" className={inputStyle} value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className={labelStyle}>Team Size</label>
                              <select className={inputStyle} style={{ appearance: 'none' }} onChange={e => setForm({...form, teamSize: e.target.value})}>
                                <option value="" className="bg-[#0A101C]">Select size</option>
                                {teamSizes.map(t => <option key={t} value={t} className="bg-[#0A101C]">{t}</option>)}
                              </select>
                            </div>
                            <div>
                              <label className={labelStyle}>Country</label>
                              <select className={inputStyle} style={{ appearance: 'none' }} onChange={e => setForm({...form, country: e.target.value})}>
                                <option value="" className="bg-[#0A101C]">Select country</option>
                                {countries.map(c => <option key={c} value={c} className="bg-[#0A101C]">{c}</option>)}
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className={labelStyle}>Message</label>
                            <textarea placeholder="How can we help your team?" rows={3} className={`${inputStyle} resize-none`} onChange={e => setForm({...form, message: e.target.value})} />
                          </div>

                          <AnimatePresence>
                            {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-[11px] font-mono">{error}</motion.p>}
                          </AnimatePresence>

                          <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full h-12 rounded-xl bg-[#AAFF00] text-[#050B14] font-bold text-[13px] tracking-[0.1em] uppercase flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                          >
                            {loading ? "Processing..." : <>Connect with Us <MoveRight size={16} /></>}
                          </button>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                      >
                        <div className="w-20 h-20 rounded-full bg-[#AAFF00]/10 flex items-center justify-center mx-auto mb-8 animate-bounce">
                          <Check size={40} className="text-[#AAFF00]" />
                        </div>
                        <h2 className="text-white font-bold text-2xl mb-4">Request Received.</h2>
                        <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-[280px] mx-auto">
                          An implementation expert will reach out to you within 4 hours. Keep an eye on your inbox.
                        </p>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#AAFF00] font-bold text-xs uppercase tracking-[0.2em] hover:gap-4 transition-all">
                          Back to homepage <MoveRight size={14} />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges Strip */}
      <section className="py-12 border-t border-white/[0.05]">
        <div className="max-w-[1320px] mx-auto px-16 flex flex-wrap justify-center gap-x-12 gap-y-6">
          {['ISO 27001', 'SOC2 Type II', 'GDPR Compliant', 'DPDP Ready'].map(badge => (
            <span key={badge} className="text-[10px] font-mono font-bold text-white/20 uppercase tracking-[0.2em]">{badge}</span>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
