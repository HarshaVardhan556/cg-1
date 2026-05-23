'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Mail, Lock, Eye, EyeOff, Check, ShieldCheck, Zap, Globe } from 'lucide-react'
import { auth, db } from '@/lib/firebase'
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { useRouter } from 'next/navigation'
import { getGoogleSignInErrorMessage } from '@/lib/firebaseAuthErrors'

type FormState = { email: string; password: string }

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState<FormState>({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  const validate = () => {
    if (!form.email) return 'Email is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid email address'
    if (!form.password) return 'Password is required'
    if (form.password.length < 6) return 'Password must be at least 6 characters'
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const err = validate()
    if (err) { setError(err); return }
    setLoading(true)
    setError(null)
    
    try {
      await signInWithEmailAndPassword(auth, form.email, form.password)
      router.push('/')
    } catch (err: unknown) {
      console.error('Login error:', err)
      const error = err as { code?: string; message?: string }
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        setError('Invalid email or password.')
      } else {
        setError(error.message || 'An error occurred during sign in.')
      }
    } finally {
      setLoading(false)
    }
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
      console.error('Google login error:', err)
      setError(getGoogleSignInErrorMessage(error))
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <main
      suppressHydrationWarning
      className="min-h-screen flex overflow-hidden"
      style={{ background: '#060E1A', fontFamily: "'Inter', sans-serif" }}
    >
      {/* ─── LEFT PANEL: Branding ─── */}
      <div
        className="hidden lg:flex flex-col justify-between w-[42%] shrink-0 relative overflow-hidden p-14"
        style={{ background: 'linear-gradient(145deg, #081828 0%, #040C16 100%)', borderRight: '1px solid rgba(255,255,255,0.06)' }}
      >
        {/* BG glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.14) 0%, transparent 70%)' }} />
        {/* Grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />

        {/* Top: Logo */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="relative z-10 flex items-center gap-3">
          <img src="/logo.png" alt="Cognera" className="w-9 h-9 object-contain" />
          <span className="text-white font-bold text-[16px] tracking-tight">Cognera</span>
        </motion.div>

        {/* Middle: Headline */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="relative z-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] mb-6"
            style={{ color: '#10B981' }}>
            Behavioral Intelligence Platform
          </p>
          <h1 className="text-white font-bold leading-none mb-6"
            style={{ fontSize: 'clamp(36px, 4vw, 52px)', letterSpacing: '-0.03em', lineHeight: 1.0 }}>
            Welcome back{' '}
            <span style={{
              background: 'linear-gradient(135deg, #10B981 0%, #AAFF00 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              to Cognera.
            </span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.42)', fontSize: '15px', lineHeight: 1.7, maxWidth: 380 }}>
            Institutional-grade behavioral analytics for privacy-first product teams. Sign in to access your signal dashboard.
          </p>
        </motion.div>

        {/* Bottom: Trust indicators */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
          className="relative z-10 grid grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, label: 'SOC2 Type II', sub: 'Certified' },
            { icon: Globe, label: 'DPDP', sub: 'Compliant' },
            { icon: Zap, label: '<2ms', sub: 'Signal Latency' },
          ].map(({ icon: Icon, label, sub }, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <Icon size={16} style={{ color: '#10B981' }} strokeWidth={1.5} />
              <p className="text-white font-semibold text-[14px]" style={{ letterSpacing: '-0.01em' }}>{label}</p>
              <p className="text-[10px] font-mono uppercase tracking-[0.16em]" style={{ color: 'rgba(255,255,255,0.28)' }}>{sub}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ─── RIGHT PANEL: Form ─── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 relative">
        {/* Top nav */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-7">
          <Link href="/" className="flex items-center gap-2 text-[12px] font-mono"
            style={{ color: 'rgba(255,255,255,0.35)' }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <p className="text-[12px] font-mono" style={{ color: 'rgba(255,255,255,0.32)' }}>
            No account?{' '}
            <Link href="/get-started" className="font-semibold transition-colors hover:opacity-80"
              style={{ color: '#AAFF00' }}>
              Sign up free
            </Link>
          </p>
        </div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="w-full max-w-[420px]"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <img src="/logo.png" alt="Cognera" className="w-8 h-8" />
            <span className="text-white font-bold text-[15px]">Cognera</span>
          </div>

          <h2 className="text-white font-bold mb-2"
            style={{ fontSize: '26px', letterSpacing: '-0.022em' }}>
            Sign in to your account
          </h2>
          <p className="text-[14px] mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Enter your credentials below to continue
          </p>

          {/* Social SSO */}
          <div className="grid grid-cols-3 gap-2.5 mb-8">
            {[
              {
                label: 'Google', 
                svg: (
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                )
              },
              {
                label: 'Microsoft',
                svg: (
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <rect x="1" y="1" width="10.5" height="10.5" fill="#F25022"/>
                    <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00"/>
                    <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF"/>
                    <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900"/>
                  </svg>
                )
              },
              {
                label: 'Apple',
                svg: (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                )
              },
            ].map(({ label, svg }) => (
              <button
                key={label}
                type="button"
                onClick={label === 'Google' ? handleGoogleSignIn : undefined}
                disabled={label !== 'Google' || googleLoading || loading}
                className="flex flex-col items-center justify-center gap-1.5 py-3 rounded-xl font-medium text-[11px] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.7)',
                }}
              >
                {svg}
                <div className="flex flex-col items-center">
                  <span>{label}</span>
                  <span className="text-[8px] font-mono opacity-50 uppercase tracking-tighter">
                    {label === 'Google' ? (googleLoading ? 'Loading' : 'Enabled') : 'Soon'}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-7">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
            <span className="text-[11px] font-mono" style={{ color: 'rgba(255,255,255,0.25)' }}>or with email</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.16em] mb-2"
                style={{ color: 'rgba(255,255,255,0.4)' }}>
                Work Email
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'rgba(255,255,255,0.25)' }} />
                <input type="email" value={form.email}
                  onChange={e => { setForm(s => ({ ...s, email: e.target.value })); setError(null) }}
                  placeholder="you@company.com"
                  name="email"
                  autoComplete="email"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#fff',
                  }}
                  onFocus={e => { e.currentTarget.style.borderColor = 'rgba(16,185,129,0.5)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                  onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em]"
                  style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Password
                </label>
                <Link href="/company/contact" className="text-[11px] font-mono transition-colors hover:opacity-80"
                  style={{ color: '#10B981' }}>
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'rgba(255,255,255,0.25)' }} />
                <input type={showPassword ? 'text' : 'password'} value={form.password}
                  onChange={e => { setForm(s => ({ ...s, password: e.target.value })); setError(null) }}
                  placeholder="••••••••••"
                  name="password"
                  autoComplete="current-password"
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl text-[14px] outline-none transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#fff',
                  }}
                  onFocus={e => { e.currentTarget.style.borderColor = 'rgba(16,185,129,0.5)'; e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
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

            {/* Submit */}
            <button type="submit" disabled={loading || success}
              className="w-full py-3.5 rounded-xl font-bold text-[13px] tracking-[0.08em] uppercase transition-all duration-200 hover:opacity-90 active:scale-[0.99] disabled:opacity-60 mt-2 flex items-center justify-center gap-2"
              style={{ background: success ? '#10B981' : '#AAFF00', color: '#060E1A' }}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in…
                </span>
              ) : success ? (
                <span className="flex items-center gap-2"><Check size={16} /> Signed In!</span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="text-center text-[13px] mt-7" style={{ color: 'rgba(255,255,255,0.32)' }}>
            Don&apos;t have an account?{' '}
            <Link href="/get-started" className="font-semibold transition-opacity hover:opacity-80"
              style={{ color: '#AAFF00' }}>
              Create one free
            </Link>
          </p>
        </motion.div>
      </div>
    </main>
  )
}
