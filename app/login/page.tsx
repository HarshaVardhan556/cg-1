'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CogneraLogo } from '@/components/ui/CogneraLogo'
import { ArrowLeft, Lock, Mail, ShieldCheck, Sparkles, TrendingUp, LucideIcon } from 'lucide-react'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#F6F8FF] relative overflow-hidden px-6 py-8 md:py-12">
      <div className="absolute top-0 left-0 right-0 h-[360px]" style={{ background: 'linear-gradient(135deg, #010D26 0%, #0D0628 60%, #152248 100%)' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(123,108,217,0.18) 1px, transparent 0)', backgroundSize: '24px 24px', opacity: 0.3 }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors font-mono uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mt-8 grid lg:grid-cols-[1fr_480px] gap-6 items-stretch">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl p-8 md:p-10 border text-white hidden lg:block"
            style={{
              background: 'linear-gradient(135deg, rgba(39,15,89,0.92), rgba(1,13,38,0.9))',
              borderColor: 'rgba(123,108,217,0.35)',
              boxShadow: '0 24px 64px rgba(9, 16, 45, 0.35)',
            }}
          >
            <div className="flex items-center gap-3 mb-7">
              <CogneraLogo className="w-10 h-10" />
              <span className="font-display font-bold text-2xl">Cognera</span>
            </div>

            <p className="font-mono text-xs uppercase tracking-widest text-[#D288F2] mb-4">Investor-ready analytics platform</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-5">
              Your behavior data,
              <span
                className="block"
                style={{
                  background: 'linear-gradient(135deg, #7B6CD9, #D288F2)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                made decision-ready
              </span>
            </h1>
            <p className="text-base text-white/75 leading-relaxed max-w-md mb-8">
              Access clean trend signals, category analytics, and retention insights built for product, growth, and investor reporting.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <FeaturePill icon={ShieldCheck} text="DPDP-compliant by design" />
              <FeaturePill icon={Sparkles} text="15 behavioral categories" />
              <FeaturePill icon={TrendingUp} text="Realtime trend dashboards" />
              <FeaturePill icon={Lock} text="Zero PII architecture" />
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-3xl border p-7 md:p-9"
            style={{
              background: 'linear-gradient(165deg, rgba(255,255,255,0.99), rgba(246,250,255,0.96))',
              borderColor: 'rgba(123,108,217,0.25)',
              boxShadow: '0 24px 52px rgba(41, 58, 92, 0.16)',
            }}
          >
            <div className="mb-7 text-center lg:text-left">
              <div className="lg:hidden flex items-center justify-center lg:justify-start gap-2 mb-4">
                <CogneraLogo className="w-9 h-9" />
                <span className="font-display font-bold text-xl text-[#0F172A]">Cognera</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0F172A] mb-2">Welcome back</h2>
              <p className="text-sm text-slate-500">Sign in to continue to your analytics workspace.</p>
            </div>

            <button className="w-full flex items-center justify-center gap-3 border rounded-xl py-3.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 transition-colors" style={{ borderColor: 'rgba(123,108,217,0.24)' }}>
              <Sparkles className="w-4 h-4 text-[#7B6CD9]" />
              Continue with Google
            </button>

            <div className="relative my-6">
              <div className="border-t border-slate-200" />
              <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-[#F8FBFF] px-3 text-xs font-mono text-slate-400 uppercase tracking-widest">or email</span>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <InputField label="Work Email" type="email" placeholder="you@company.com" icon={Mail} />
              <InputField label="Password" type="password" placeholder="Enter your password" icon={Lock} />

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-slate-500">
                  <input type="checkbox" className="rounded border-slate-300" />
                  Keep me signed in
                </label>
                <button type="button" className="text-xs font-medium text-[#7B6CD9] hover:text-[#270F59]">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full text-white text-sm font-semibold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-[#7B6CD9]/25"
                style={{ background: 'linear-gradient(135deg, #270F59, #7B6CD9)' }}
              >
                Sign In
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              New to Cognera?{' '}
              <Link href="/get-started" className="text-[#7B6CD9] font-semibold hover:text-[#270F59] underline-offset-2 hover:underline">
                Get started free
              </Link>
            </p>
          </motion.section>
        </div>
      </div>
    </main>
  )
}

function InputField({ label, type, placeholder, icon: Icon }: { label: string, type: string, placeholder: string, icon: LucideIcon }) {
  return (
    <div className="space-y-2">
      <label className="text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-widest pl-1">
        {label}
      </label>
      <div className="relative group">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#7B6CD9] transition-colors" size={18} />
        <input
          type={type}
          placeholder={placeholder}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3.5 text-[#0F172A] font-medium focus:bg-white focus:border-[#7B6CD9]/45 focus:ring-4 focus:ring-[#7B6CD9]/10 outline-none transition-all"
        />
      </div>
    </div>
  )
}

function FeaturePill({ icon: Icon, text }: { icon: LucideIcon, text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl px-3 py-3 border border-white/15 bg-white/5 text-sm">
      <Icon size={16} className="text-[#55EFC4]" />
      {text}
    </div>
  )
}
