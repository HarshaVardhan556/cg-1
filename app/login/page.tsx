'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, Lock, Sparkles, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#02040A] text-white flex flex-col relative overflow-hidden">
      
      {/* ─── MINIMAL PREMIUM BACKGROUND ─── */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/10 blur-[120px] rounded-full opacity-50" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="absolute inset-0 dark-grid opacity-[0.05]" />
      </div>

      {/* ─── TOP NAVIGATION ─── */}
      <nav className="relative z-10 p-8 flex justify-between items-center max-w-7xl mx-auto w-full">
        <Link 
          href="/" 
          className="group flex items-center gap-2 text-sm text-white/40 hover:text-white transition-all font-mono uppercase tracking-[0.2em]"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono font-bold text-white/60 uppercase tracking-widest">System Operational</span>
        </div>
      </nav>

      {/* ─── MAIN CONTENT ─── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[440px]"
        >
          {/* Header */}
          <div className="text-center space-y-4 mb-10">
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white mb-2 shadow-2xl shadow-indigo-500/20"
            >
              <img src="/logo.png" alt="Cognera" className="w-8 h-8" />
            </motion.div>
            <h1 className="text-3xl font-display font-black tracking-tight">Welcome to Cognera</h1>
            <p className="text-base text-white/40 font-body">Sign in to your behavioral intelligence workspace.</p>
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            <button className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all font-body font-semibold text-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.25.81-.59z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-white/5" />
            <span className="text-[10px] font-mono font-bold text-white/20 uppercase tracking-[0.2em]">or use work email</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>

          {/* Credentials Form */}
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <div className="space-y-2">
              <label className="text-[11px] font-mono font-black text-white/30 uppercase tracking-widest ml-1">Work Email</label>
              <div className="relative group">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full bg-[#0A0C14] border border-white/5 rounded-xl pl-12 pr-4 py-4 text-sm font-medium outline-none focus:border-indigo-500/30 focus:shadow-[0_0_20px_rgba(79,110,247,0.05)] transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[11px] font-mono font-black text-white/30 uppercase tracking-widest">Password</label>
                <button type="button" className="text-[10px] font-mono font-bold text-indigo-400 hover:text-white transition-colors uppercase tracking-widest">Forgot?</button>
              </div>
              <div className="relative group">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  type="password" 
                  placeholder="Enter your password"
                  className="w-full bg-[#0A0C14] border border-white/5 rounded-xl pl-12 pr-4 py-4 text-sm font-medium outline-none focus:border-indigo-500/30 focus:shadow-[0_0_20px_rgba(79,110,247,0.05)] transition-all"
                />
              </div>
            </div>

            <Button className="w-full py-6 rounded-xl bg-white text-black hover:bg-white/90 font-display font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-white/5">
              Enter Workspace
            </Button>
          </form>

          {/* Footer Info */}
          <div className="mt-10 pt-8 border-t border-white/5 flex flex-col items-center gap-6">
            <div className="flex items-center gap-8 text-[10px] font-mono font-bold text-white/20 uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-emerald-500" />
                SOC-2 Compliant
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-amber-500" />
                Privacy Verified
              </div>
            </div>
            <p className="text-sm font-body text-white/40">
              New to Cognera? {' '}
              <Link href="/get-started" className="text-white font-bold hover:text-indigo-400 transition-colors">Start for free</Link>
            </p>
          </div>
        </motion.div>
      </div>

      {/* ─── BOTTOM DECORATION ─── */}
      <footer className="relative z-10 p-8 text-center">
        <p className="text-[10px] font-mono font-bold text-white/10 uppercase tracking-[0.4em]">
          &copy; 2026 Cognera Data Labs. All rights reserved.
        </p>
      </footer>
    </main>
  )
}
