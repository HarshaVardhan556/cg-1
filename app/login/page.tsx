'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Mail, Lock, Eye, EyeOff, Check, Sparkles, ShieldCheck, Cpu, Globe, Zap, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

type FormState = {
  email: string
  password: string
}

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState<FormState>({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => {
        router.push('/dashboard')
      }, 1500)
      return () => clearTimeout(t)
    }
  }, [success, router])

  const validate = () => {
    if (!form.email) return 'Identity address is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid institutional email'
    if (!form.password) return 'Secret key required'
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const err = validate()
    if (err) {
      setError(err)
      return
    }
    setLoading(true)
    setError(null)
    
    // Simulate high-fidelity authentication
    await new Promise(res => setTimeout(res, 1200))
    setSuccess(true)
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-[#010D26] text-white flex flex-col relative overflow-hidden font-body selection:bg-indigo-500/30">
      
      {/* ─── ELITE ATMOSPHERIC BACKGROUND ─── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-600/10 blur-[150px] rounded-full opacity-60 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full opacity-40" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[length:40px_40px] opacity-[0.03] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
      </div>

      {/* ─── TOP NAVIGATION ─── */}
      <nav className="relative z-20 w-full p-8 md:p-12 flex justify-between items-center max-w-[1440px] mx-auto">
        <Link 
          href="/" 
          className="group flex items-center gap-3 text-[10px] font-mono font-black text-white/40 hover:text-white transition-all uppercase tracking-[0.4em]"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform duration-500" />
          Exit to Terminal
        </Link>
        <div className="flex items-center gap-4 px-6 py-2.5 rounded-full border border-white/5 bg-white/[0.03] backdrop-blur-3xl shadow-xl">
           <div className="w-2 h-2 rounded-full bg-[#55EFC4] animate-pulse shadow-[0_0_10px_#55EFC4]" />
           <span className="text-[10px] font-mono font-black text-white/50 uppercase tracking-[0.2em]">Quantum Guard Active</span>
        </div>
      </nav>

      {/* ─── MAIN PORTAL CONTENT ─── */}
      <div className="flex-1 relative z-10 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-[1100px] grid lg:grid-cols-[1fr_480px] gap-20 items-center">
          
          {/* LEFT SIDE: BRANDING & MISSION */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="hidden lg:flex flex-col space-y-12"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-5">
                 <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-xl group shrink-0">
                    <img src="/logo.png" alt="Cognera" className="w-10 h-10 group-hover:scale-110 transition-transform duration-700" />
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="h-px w-12 bg-white/20" />
                    <span className="text-[10px] font-mono font-black text-indigo-400 uppercase tracking-[0.5em] mt-0.5">Protocol v4.0</span>
                 </div>
              </div>
              <h1 className="text-4xl xl:text-5xl font-display font-black tracking-tight leading-[1.2] max-w-sm flex flex-col">
                <span className="text-white">The Future of</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-emerald-400 to-indigo-400 animate-gradient-x italic pb-2">Behavioral Identity.</span>
              </h1>
              <p className="text-xl text-white/40 font-body leading-relaxed max-w-lg font-medium">
                Institutional-grade behavioral intelligence, built with zero-PII protocols and sub-millisecond encryption. Secure your workspace now.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
               {[
                 { label: 'Security', val: 'SOC-2 Type II', icon: ShieldCheck },
                 { label: 'Latency', val: '< 2ms Local', icon: Zap },
                 { label: 'Privacy', val: 'Zero PII Capture', icon: Globe },
                 { label: 'Compliance', val: 'DPDP Compliant', icon: Cpu }
               ].map((stat, i) => (
                 <div key={i} className="space-y-2">
                    <div className="flex items-center gap-2 text-indigo-400/50">
                       <stat.icon size={14} />
                       <span className="text-[9px] font-mono font-black uppercase tracking-widest">{stat.label}</span>
                    </div>
                    <p className="text-lg font-display font-black text-white/80">{stat.val}</p>
                 </div>
               ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE: AUTH CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="w-full relative group"
          >
            {/* Card Glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-emerald-500/20 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <div className="relative bg-white/[0.03] border border-white/5 backdrop-blur-3xl rounded-[2.5rem] p-10 md:p-14 shadow-2xl overflow-hidden">
               
               {/* Header Responsive (logo only visible on mobile/tablet) */}
               <div className="lg:hidden text-center mb-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                    <img src="/logo.png" alt="Cognera" className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-display font-black tracking-tight">Secure Access</h2>
               </div>

               <div className="hidden lg:block mb-10">
                  <h2 className="text-3xl font-display font-black tracking-tight mb-2 text-white">Welcome Back</h2>
                  <p className="text-sm text-white/30 font-body font-medium">Verify your institutional credentials.</p>
               </div>

               {/* Social Login Grid */}
               <div className="grid grid-cols-2 gap-4 mb-8">
                  <button className="flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/20 transition-all group">
                    <svg className="w-4 h-4 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.25.81-.59z" />
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest">Google</span>
                  </button>
                  <button className="flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/20 transition-all group">
                    <svg className="w-4 h-4 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                       <path fill="currentColor" d="M17.05 20.28c-.96.95-2.21 1.72-3.72 2.3-.61.23-1.23.36-1.85.36-1.57 0-2.83-.56-3.79-1.68C6.73 20.14 6.25 18 6.25 14.88c0-2.13.43-3.89 1.29-5.26 1.05-1.68 2.65-2.58 4.82-2.7.06 0 .11 0 .17 0 1.28 0 2.45.42 3.51 1.25.75.58 1.34 1.35 1.77 2.3l.11.24-.22.11c-.55.26-1 .61-1.34 1.05-.5.64-.75 1.4-.75 2.27 0 1.13.38 2.06 1.13 2.8 1 1 2.43 1.48 4.26 1.45l.23 0-.05.21c-.13.56-.37 1.14-.73 1.73-.5 1-1.15 1.76-1.95 2.3zM12.03 7.25c-.02 0-.04 0-.06 0-3.17.04-5.83 2.53-5.83 6.33 0 3.23.63 5.4 1.9 6.87 1.2 1.4 2.84 2.1 4.9 2.1.86 0 1.72-.18 2.56-.54 1.54-.66 2.65-1.66 3.33-2.98.37-.73.61-1.47.72-2.2.03-.23.05-.46.05-.7 0-1.84-.71-3.41-2.11-4.7s-3.13-1.93-5.18-2.12c-.1-.01-.19-.06-.28-.06zm3.62-5.75c.02.5.03 1-.36 1.83-.45 1.05-1.28 1.9-2.2 2.13-.1.03-.21.04-.32.04-.84 0-1.61-.43-2.11-1.18-.36-.54-.53-1.17-.53-1.87 0-.58.1-1.14.31-1.66.07-.17.16-.31.25-.45l.13-.18.19.12c.16.1.33.22.5.34.82.59 1.52.89 2.09.89.28 0 .54-.07.78-.2l.14-.08.12.15c.57.73.99 1.44 1 2.12zm-3 1.25c.06 0 .11 0 .17-.01-.36-.06-.67-.21-.92-.45-.48-.46-.86-1.19-.94-1.92-.01-.06-.01-.12-.01-.18 0 .43.08.81.24 1.13a2.03 2.03 0 0 0 1.46 1.43z" />
                    </svg>
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest">Apple</span>
                  </button>
                  <button className="flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/20 transition-all group">
                    <svg className="w-4 h-4 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.89 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                    </svg>
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest">GitHub</span>
                  </button>
                  <button className="flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/20 transition-all group">
                    <svg className="w-4 h-4 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M1 11h11V0H1v11zm12-11v11h11V0H13zM1 24h11V13H1v11zm12 0h11V13H13v11z" />
                    </svg>
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest">Microsoft</span>
                  </button>
               </div>

               <div className="flex items-center gap-4 mb-10 opacity-20">
                  <div className="h-px flex-1 bg-white" />
                  <span className="text-[8px] font-mono font-black uppercase tracking-[0.4em]">Vault Auth</span>
                  <div className="h-px flex-1 bg-white" />
               </div>

               {/* Auth Form */}
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-mono font-black text-white/30 uppercase tracking-[0.2em] ml-2">Identity Address</label>
                    <div className="relative group/input">
                       <Mail size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-indigo-400 transition-colors" />
                       <input 
                         type="email" 
                         value={form.email}
                         onChange={(e) => setForm(s => ({...s, email: e.target.value}))}
                         placeholder="investigator@cognera.io"
                         className="w-full bg-transparent border border-white/10 rounded-2xl pl-14 pr-6 py-4.5 text-sm outline-none focus:border-indigo-500/30 focus:bg-white/5 transition-all placeholder:text-white/10 text-white"
                       />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <div className="flex justify-between items-center px-2">
                       <label className="text-[10px] font-mono font-black text-white/30 uppercase tracking-[0.2em]">Secret Key</label>
                       <button type="button" className="text-[9px] font-mono font-black text-indigo-400 hover:text-white transition-colors uppercase tracking-[0.2em]">Forgot?</button>
                    </div>
                    <div className="relative group/input">
                       <Lock size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-indigo-400 transition-colors" />
                       <input 
                         type={showPassword ? 'text' : 'password'}
                         value={form.password}
                         onChange={(e) => setForm(s => ({...s, password: e.target.value}))}
                         placeholder="••••••••"
                         className="w-full bg-transparent border border-white/10 rounded-2xl pl-14 pr-12 py-4.5 text-sm outline-none focus:border-indigo-500/30 focus:bg-white/5 transition-all placeholder:text-white/10 text-white"
                       />
                       <button 
                         type="button"
                         onClick={() => setShowPassword(!showPassword)}
                         className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                       >
                         {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                       </button>
                    </div>
                 </div>

                 {error && (
                   <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] text-rose-400 font-medium px-2">
                     {error}
                   </motion.p>
                 )}

                 <Button 
                   type="submit"
                   disabled={loading || success}
                   className="w-full py-8 rounded-2xl bg-white text-black hover:bg-white/90 font-display font-black text-[14px] uppercase tracking-[0.2em] transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                 >
                   {loading ? 'Validating...' : success ? <Check size={20} /> : 'Authenticate'}
                 </Button>

                 <p className="text-center text-[12px] text-white/20 font-medium">
                    New Investigator? {' '}
                    <Link href="/get-started" className="text-white hover:text-indigo-400 transition-colors font-black underline underline-offset-8 decoration-white/10 hover:decoration-indigo-400">
                      Request Access
                    </Link>
                 </p>
               </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── INSTITUTIONAL FOOTNOTE ─── */}
      <footer className="relative z-10 p-12 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-8">
           <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <p className="text-[9px] font-mono font-black text-white/10 uppercase tracking-[0.5em]">
                &copy; 2026 Cognera Labs. All Rights Reserved.
              </p>
           </div>
           <div className="flex gap-10">
             <Link href="/terms" className="text-[9px] font-mono font-black text-white/10 uppercase tracking-widest hover:text-white/40 transition-colors">Terms of Ops</Link>
             <Link href="/privacy" className="text-[9px] font-mono font-black text-white/10 uppercase tracking-widest hover:text-white/40 transition-colors">Privacy Node</Link>
           </div>
        </div>
      </footer>
    </main>
  )
}