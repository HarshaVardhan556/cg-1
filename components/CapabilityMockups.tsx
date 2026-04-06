'use client'

import { motion } from 'framer-motion'
import { 
  Activity, 
  ShieldCheck, 
  Clock, 
  Layers,
  Zap,
  Users
} from 'lucide-react'

export function ScreenTimeMockup() {
  return (
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-brand-violet/10 shadow-premium flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h4 className="font-display font-black text-brand-navy text-lg">Focus Duration</h4>
        <div className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-mono font-black rounded-full uppercase tracking-widest">Optimal</div>
      </div>
      <div className="flex-1 flex flex-col gap-6 justify-center">
        {[85, 45, 95, 60].map((w, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between text-[10px] font-mono font-bold text-brand-slate/40 uppercase tracking-widest">
              <span>Session {i + 1}</span>
              <span>{w}% Focus</span>
            </div>
            <div className="h-2 w-full bg-light-bg rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }} 
                whileInView={{ width: `${w}%` }} 
                transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                className="h-full bg-brand-violet rounded-full" 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AppSwitchingMockup() {
  return (
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-brand-violet/10 shadow-premium flex flex-col gap-6">
      <h4 className="font-display font-black text-brand-navy text-lg mb-2">Context Transitions</h4>
      <div className="relative flex-1 flex items-center justify-center">
        {/* Animated Orbits */}
        <div className="absolute inset-0 border border-dashed border-brand-violet/20 rounded-full animate-orbit-spin" />
        <div className="absolute inset-12 border border-dashed border-brand-violet/10 rounded-full animate-orbit-rev" />
        
        <div className="relative z-10 flex flex-col items-center gap-4">
           <div className="w-16 h-16 bg-brand-navy rounded-2xl flex items-center justify-center shadow-brand-glow2">
              <Layers size={32} className="text-white" />
           </div>
           <p className="text-[10px] font-mono font-black text-brand-navy uppercase tracking-widest bg-white border border-brand-violet/20 px-3 py-1 rounded-full">Main Portal</p>
        </div>

        {[0, 90, 180, 270].map((deg, i) => (
          <motion.div 
            key={i}
            className="absolute shrink-0 w-10 h-10 bg-white border border-brand-violet/30 rounded-xl flex items-center justify-center shadow-premium"
            style={{ 
              transform: `rotate(${deg}deg) translate(90px) rotate(-${deg}deg)` 
            }}
          >
            <Activity size={18} className="text-brand-violet" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export function FlowStateMockup() {
  return (
    <div className="w-full h-full bg-brand-navy rounded-3xl p-8 border border-brand-violet/20 flex flex-col items-center justify-center gap-8 relative overflow-hidden">
      <div className="absolute inset-0 dark-grid opacity-20 pointer-events-none" />
      <div className="relative z-10">
        <svg className="w-48 h-48 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(123,108,217,0.1)" strokeWidth="6" />
          <motion.circle 
            cx="50" cy="50" r="42" fill="none" stroke="#D288F2" strokeWidth="6" 
            strokeDasharray="264"
            initial={{ strokeDashoffset: 264 }}
            whileInView={{ strokeDashoffset: 264 - (264 * 0.88) }}
            transition={{ duration: 2, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center rotate-90">
          <Zap size={32} className="text-brand-pink animate-pulse mb-1" />
          <span className="text-3xl font-display font-black text-white tracking-tighter">88%</span>
          <span className="text-[9px] font-mono font-black text-white/40 uppercase tracking-widest mt-1">Flow Score</span>
        </div>
      </div>
      <div className="relative z-10 flex gap-2">
         <div className="w-1.5 h-1.5 rounded-full bg-brand-violet animate-pulse" />
         <span className="text-[10px] font-mono font-bold text-white/60">High-Intensity Session</span>
      </div>
    </div>
  )
}

export function BehaviorCohortsMockup() {
  return (
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-brand-violet/10 shadow-premium flex flex-col gap-6">
      <h4 className="font-display font-black text-brand-navy text-lg">Behavioral Clusters</h4>
      <div className="space-y-4">
        {[
          { label: 'Hyper-engaged', val: 84, color: '#270F59' },
          { label: 'Transitioning', val: 42, color: '#7B6CD9' },
          { label: 'Passive Growth', val: 28, color: '#D288F2' },
        ].map((s, i) => (
          <div key={i} className="p-4 bg-light-bg rounded-2xl border border-light-border">
            <div className="flex justify-between items-center mb-3">
               <span className="text-[11px] font-mono font-bold text-brand-navy uppercase tracking-widest">{s.label}</span>
               <span className="text-[11px] font-mono font-black text-brand-violet">{s.val}%</span>
            </div>
            <div className="h-1.5 w-full bg-white rounded-full">
               <motion.div 
                 initial={{ width: 0 }} 
                 whileInView={{ width: `${s.val}%` }} 
                 className="h-full rounded-full" 
                 style={{ background: s.color }} 
               />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DistractionMockup() {
  return (
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-brand-violet/10 shadow-premium flex flex-col gap-6">
       <div className="flex items-center justify-between">
          <h4 className="font-display font-black text-brand-navy text-lg">Attention Maps</h4>
          <div className="w-8 h-8 rounded-full bg-brand-violet/10 flex items-center justify-center text-brand-violet"><Clock size={16} /></div>
       </div>
       <div className="flex-1 grid grid-cols-8 gap-2">
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.01 }}
              className={`rounded-md h-full min-h-[20px] ${
                i % 7 === 0 ? 'bg-brand-purple' : 
                i % 4 === 0 ? 'bg-brand-pink' : 
                i % 2 === 0 ? 'bg-brand-violet/40' : 'bg-light-bg'
              }`}
            />
          ))}
       </div>
       <div className="flex items-center justify-between mt-2">
          <span className="text-[9px] font-mono font-black text-brand-slate/40 uppercase tracking-widest">Low Impact</span>
          <span className="text-[9px] font-mono font-black text-brand-slate/40 uppercase tracking-widest">Critical Friction</span>
       </div>
    </div>
  )
}

export function PrivacySafeMockup() {
  return (
    <div className="w-full h-full bg-brand-navy rounded-3xl p-10 flex flex-col items-center justify-center text-center gap-8 relative overflow-hidden shadow-brand-glow2">
      <div className="absolute inset-0 dark-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-violet/20 to-transparent pointer-events-none" />
      
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="w-24 h-24 rounded-full bg-brand-violet/10 flex items-center justify-center relative z-10 border border-brand-violet/30"
      >
        <ShieldCheck size={56} className="text-[#D288F2] filter drop-shadow-[0_0_20px_rgba(210,136,242,0.4)]" />
      </motion.div>
      
      <div className="space-y-3 relative z-10">
        <h4 className="font-display font-black text-white text-2xl tracking-tighter uppercase tracking-widest">Zero PII Native</h4>
        <p className="font-body text-white/50 text-sm max-w-[200px] leading-relaxed mx-auto">
          Signals are anonymized at the edge. No identities ever leave the client.
        </p>
      </div>
      
      <div className="flex gap-2 relative z-10">
        <div className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono font-black text-white uppercase tracking-widest">DPDP Validated</div>
      </div>
    </div>
  )
}
