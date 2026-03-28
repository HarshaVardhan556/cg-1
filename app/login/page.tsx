'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CogneraLogo } from '@/components/ui/CogneraLogo'
import { ArrowLeft, Mail, Lock, Search, LucideIcon } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white relative flex items-center justify-center p-6 overflow-hidden">
      {/* Dynamic Background Mesh */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cognera-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cognera-secondary/5 rounded-full blur-[120px]" />
      </div>

      <Link 
        href="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-cognera-text-sec hover:text-cognera-primary font-bold text-sm transition-colors group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-[440px] relative z-10"
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-16 h-16 bg-cognera-bg-soft rounded-2xl flex items-center justify-center mb-6 shadow-sm">
            <CogneraLogo className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-display font-black text-cognera-text tracking-tighter mb-2">
            Welcome to Cognera
          </h1>
          <p className="text-cognera-text-sec font-medium opacity-80">
            Privacy-first behavioral intelligence platform.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white border border-cognera-border/60 rounded-3xl p-8 md:p-10 shadow-premium">
          <div className="space-y-6">
            <SocialButton icon={Search} text="Continue with Google" />
            
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-cognera-border/50"></div>
              <span className="flex-shrink mx-4 text-xs font-bold text-cognera-muted uppercase tracking-widest">or email</span>
              <div className="flex-grow border-t border-cognera-border/50"></div>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <InputField 
                label="Email Address" 
                type="email" 
                placeholder="you@company.com" 
                icon={Mail} 
              />
              <InputField 
                label="Password" 
                type="password" 
                placeholder="••••••••" 
                icon={Lock} 
              />
              
              <div className="flex justify-end">
                <button className="text-xs font-bold text-cognera-primary hover:underline">
                  Forgot Password?
                </button>
              </div>

              <button 
                type="submit"
                className="w-full bg-cognera-primary text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-indigo-500/20 active:scale-[0.98] transition-all duration-200"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-sm font-medium text-cognera-text-sec">
          Don't have an account?{' '}
          <button className="text-cognera-primary font-bold hover:underline">
            Get started for free
          </button>
        </p>
      </motion.div>
    </div>
  )
}

function InputField({ label, type, placeholder, icon: Icon }: { label: string, type: string, placeholder: string, icon: LucideIcon }) {
  return (
    <div className="space-y-2">
      <label className="text-[11px] font-bold text-cognera-muted uppercase tracking-widest pl-1">
        {label}
      </label>
      <div className="relative group">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-cognera-muted group-focus-within:text-cognera-primary transition-colors" size={18} />
        <input 
          type={type} 
          placeholder={placeholder}
          className="w-full bg-cognera-bg-soft/50 border border-cognera-border/40 rounded-xl pl-12 pr-4 py-3.5 text-cognera-text font-medium focus:bg-white focus:border-cognera-primary/30 focus:ring-4 focus:ring-cognera-primary/5 outline-none transition-all"
        />
      </div>
    </div>
  )
}

function SocialButton({ icon: Icon, text }: { icon: LucideIcon, text: string }) {
  return (
    <button className="w-full flex items-center justify-center gap-3 bg-white border border-cognera-border/60 py-3.5 rounded-xl font-bold text-cognera-text hover:bg-cognera-bg-soft hover:shadow-sm transition-all duration-200 active:scale-[0.98]">
      <Icon size={20} className="text-cognera-text" />
      {text}
    </button>
  )
}
