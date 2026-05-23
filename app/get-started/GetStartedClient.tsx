'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff, Check, Building2, ChevronRight, Shield, Zap } from 'lucide-react'
import { auth, db } from '@/lib/firebase'
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { useRouter } from 'next/navigation'
import { getGoogleSignInErrorMessage } from '@/lib/firebaseAuthErrors'

type FormState = {
  name: string
  email: string
  company: string
  password: string
}

export default function GetStartedPage() {
  const router = useRouter()
  const [form, setForm] = useState<FormState>({ name: '', email: '', company: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validate = () => {
    if (!form.name.trim()) return 'Full name is required'
    if (!form.email) return 'Work email is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid email address'
    if (!form.password || form.password.length < 8) return 'Password must be at least 8 characters'
    return null
  }

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true)
    setError(null)

    try {
      const provider = new GoogleAuthProvider()
      const userCredential = await signInWithPopup(auth, provider)
      const user = userCredential.user

      await setDoc(
        doc(db, 'users', user.uid),
        {
          uid: user.uid,
          name: user.displayName ?? '',
          email: user.email ?? '',
          company: '',
          provider: 'google',
          createdAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      )

      const userDocRef = doc(db, 'users', user.uid)
      const userDocSnap = await getDoc(userDocRef)
      const company = userDocSnap.exists() ? userDocSnap.data().company : ''
      const hasCompany = typeof company === 'string' && company.trim().length > 0

      router.push(hasCompany ? '/' : '/complete-profile')
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string }
      console.error('Google signup error:', err)
      setError(getGoogleSignInErrorMessage(error))
    } finally {
      setGoogleLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const err = validate()
    if (err) { setError(err); return }
    setLoading(true)
    setError(null)
    
    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password)
      const user = userCredential.user

      // 2. Store additional details in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        name: form.name,
        email: form.email,
        company: form.company,
        createdAt: serverTimestamp(),
      })

      setSuccess(true)
    } catch (err: unknown) {
      console.error('Signup error:', err)
      const error = err as { code?: string; message?: string }
      if (error.code === 'auth/email-already-in-use') {
        setError('This email is already in use.')
      } else {
        setError(error.message || 'An error occurred during signup.')
      }
    } finally {
      setLoading(false)
    }
  }

  const ssoProviders = [
    {
      label: 'Google',
      svg: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      ),
    },
    {
      label: 'Microsoft',
      svg: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24">
          <rect x="1" y="1" width="10.5" height="10.5" fill="#F25022"/>
          <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00"/>
          <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF"/>
          <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900"/>
        </svg>
      ),
    },
    {
      label: 'Apple',
      svg: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
      ),
    },
  ]

  return (
    <main
      suppressHydrationWarning
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: '#060E1A', fontFamily: "'Inter', sans-serif" }}
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.1) 0%, rgba(170,255,0,0.05) 40%, transparent 70%)' }} />
        <div className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />
      </div>

      {/* Top nav */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-7 z-10">
        <Link href="/" className="flex items-center gap-2 text-[12px] font-mono"
          style={{ color: 'rgba(255,255,255,0.35)' }}>
          <ArrowLeft size={14} /> Back to Home
        </Link>
        <p className="text-[12px] font-mono" style={{ color: 'rgba(255,255,255,0.32)' }}>
          Already have an account?{' '}
          <Link href="/login" className="font-semibold hover:opacity-80 transition-opacity"
            style={{ color: '#AAFF00' }}>
            Sign in
          </Link>
        </p>
      </div>

      <div className="relative z-10 w-full max-w-[460px] px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-10">
            <img src="/logo.png" alt="Cognera" className="w-8 h-8 object-contain" />
            <span className="text-white font-bold text-[16px] tracking-tight">Cognera</span>
          </div>

          {!success ? (
            <>
              <h1 className="text-white font-bold mb-1.5" style={{ fontSize: '26px', letterSpacing: '-0.022em' }}>
                Create your account
              </h1>
              <p className="text-[14px] mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Start your 14-day free trial. No credit card needed.
              </p>

              {/* SSO Buttons — 3 providers */}
              <div className="flex flex-col sm:grid sm:grid-cols-3 gap-2.5 mb-7">
                {ssoProviders.map(({ label, svg }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={label === 'Google' ? handleGoogleSignIn : undefined}
                    disabled={label !== 'Google' || googleLoading || loading}
                    className="flex flex-row sm:flex-col items-center justify-center gap-3 sm:gap-1.5 py-3.5 sm:py-3 rounded-xl font-medium text-[12px] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'rgba(255,255,255,0.7)',
                    }}
                  >
                    {svg}
                    <div className="flex flex-col items-center sm:items-center">
                      <span>{label}</span>
                      <span className="text-[9px] font-mono opacity-40 uppercase tracking-tighter">
                        {label === 'Google' ? (googleLoading ? 'Loading' : 'Enabled') : 'Soon'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
                <span className="text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.25)' }}>or with email</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.16em] mb-2"
                    style={{ color: 'rgba(255,255,255,0.4)' }}>Full Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: 'rgba(255,255,255,0.25)' }} />
                    <input type="text" value={form.name}
                      onChange={e => { setForm(s => ({ ...s, name: e.target.value })); setError(null) }}
                      placeholder="Jane Smith"
                      name="name"
                      autoComplete="name"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'rgba(170,255,0,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                    />
                  </div>
                </div>

                {/* Work Email */}
                <div>
                  <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.16em] mb-2"
                    style={{ color: 'rgba(255,255,255,0.4)' }}>Work Email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: 'rgba(255,255,255,0.25)' }} />
                    <input type="email" value={form.email}
                      onChange={e => { setForm(s => ({ ...s, email: e.target.value })); setError(null) }}
                      placeholder="you@company.com"
                      name="email"
                      autoComplete="email"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'rgba(170,255,0,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                    />
                  </div>
                </div>

                {/* Company (optional) */}
                <div>
                  <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.16em] mb-2"
                    style={{ color: 'rgba(255,255,255,0.4)' }}>
                    Company <span style={{ color: 'rgba(255,255,255,0.2)', textTransform: 'none', letterSpacing: 0, fontFamily: 'sans-serif' }}>(optional)</span>
                  </label>
                  <div className="relative">
                    <Building2 size={15} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: 'rgba(255,255,255,0.25)' }} />
                    <input type="text" value={form.company}
                      onChange={e => setForm(s => ({ ...s, company: e.target.value }))}
                      placeholder="Acme Corp"
                      name="organization"
                      autoComplete="organization"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'rgba(170,255,0,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.16em] mb-2"
                    style={{ color: 'rgba(255,255,255,0.4)' }}>Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: 'rgba(255,255,255,0.25)' }} />
                    <input type={showPassword ? 'text' : 'password'} value={form.password}
                      onChange={e => { setForm(s => ({ ...s, password: e.target.value })); setError(null) }}
                      placeholder="Min. 8 characters"
                      name="password"
                      autoComplete="new-password"
                      className="w-full pl-11 pr-12 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'rgba(170,255,0,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                      style={{ color: 'rgba(255,255,255,0.3)' }}>
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="text-[12px] font-medium" style={{ color: '#F87171' }}>
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <button type="submit" disabled={loading}
                  className="w-full py-3.5 rounded-xl font-bold text-[13px] tracking-[0.08em] uppercase transition-all duration-200 hover:opacity-90 active:scale-[0.99] disabled:opacity-60 mt-1 flex items-center justify-center gap-2"
                  style={{ background: '#AAFF00', color: '#060E1A' }}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Creating account…
                    </span>
                  ) : (
                    <>Create Free Account <ChevronRight size={15} /></>
                  )}
                </button>

                <p className="text-[11px] text-center" style={{ color: 'rgba(255,255,255,0.25)' }}>
                  By creating an account you agree to our{' '}
                  <Link href="/terms" className="underline underline-offset-2" style={{ color: 'rgba(255,255,255,0.45)' }}>Terms</Link>
                  {' '}and{' '}
                  <Link href="/privacy-policy" className="underline underline-offset-2" style={{ color: 'rgba(255,255,255,0.45)' }}>Privacy Policy</Link>
                </p>
              </form>

              {/* Trust badge */}
              <div className="flex items-center justify-center gap-6 mt-8 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                {[
                  { icon: Shield, text: 'Zero PII' },
                  { icon: Zap, text: '<2ms Latency' },
                  { icon: Check, text: 'DPDP Ready' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-1.5">
                    <Icon size={12} style={{ color: '#10B981' }} />
                    <span className="text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.28)' }}>{text}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
              className="text-center py-8">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'rgba(170,255,0,0.12)', border: '2px solid rgba(170,255,0,0.3)' }}>
                <Check size={28} style={{ color: '#AAFF00' }} />
              </div>
              <h2 className="text-white font-bold text-[24px] mb-3" style={{ letterSpacing: '-0.02em' }}>
                Welcome to Cognera!
              </h2>
              <p className="text-[14px] mb-8" style={{ color: 'rgba(255,255,255,0.45)' }}>
                Your account is ready. Check your email to verify, then start exploring your dashboard.
              </p>
              <Link href="/"
                className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.08em] uppercase px-8 py-3.5 rounded-xl transition-all hover:opacity-90"
                style={{ background: '#AAFF00', color: '#060E1A' }}>
                Go to Dashboard
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
    </main>
  )
}
