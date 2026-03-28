'use client'

import { motion } from 'framer-motion'
import { 
  BarChart, 
  Activity, 
  Target, 
  Users, 
  Zap, 
  ShieldCheck, 
  Clock, 
  Layers,
  ArrowRight
} from 'lucide-react'

export function ScreenTimeMockup() {
  return (
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-cognera-border/40 shadow-sm flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h4 className="font-display font-black text-cognera-text text-lg">Focus Duration</h4>
        <div className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-display font-black rounded-full uppercase">Optimal</div>
      </div>
      <div className="flex-1 flex flex-col gap-6 justify-center">
        {[70, 45, 90, 60].map((w, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between text-[10px] font-display font-bold text-cognera-muted uppercase tracking-widest">
              <span>Session {i + 1}</span>
              <span>{w}% Focus</span>
            </div>
            <div className="h-2 w-full bg-cognera-bg-soft rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: `${w}%` }} 
                transition={{ duration: 1, delay: i * 0.1 }}
                className="h-full bg-cognera-primary rounded-full transition-all" 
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
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-cognera-border/40 shadow-sm flex flex-col gap-6">
      <h4 className="font-display font-black text-cognera-text text-lg mb-2">Context Transitions</h4>
      <div className="relative flex-1 flex items-center justify-center">
        <div className="absolute inset-0 border-2 border-dashed border-cognera-border/40 rounded-full animate-[spin_20s_linear_infinite]" />
        <div className="relative z-10 flex flex-col items-center gap-4">
           <div className="w-16 h-16 bg-cognera-primary rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Layers size={32} className="text-white" />
           </div>
           <p className="text-xs font-display font-bold text-cognera-text uppercase tracking-widest">Main App</p>
        </div>
        {[0, 60, 120, 180, 240, 300].map((deg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="absolute shrink-0 w-10 h-10 bg-white border border-cognera-border/60 rounded-xl flex items-center justify-center shadow-sm"
            style={{ 
              transform: `rotate(${deg}deg) translate(100px) rotate(-${deg}deg)` 
            }}
          >
            <Activity size={18} className="text-cognera-muted" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export function FlowStateMockup() {
  return (
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-cognera-border/40 shadow-sm flex flex-col items-center justify-center gap-8">
      <div className="relative">
        <svg className="w-48 h-48" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#F3F7FF" strokeWidth="8" />
          <motion.circle 
            cx="50" cy="50" r="45" fill="none" stroke="#4F46E5" strokeWidth="8" 
            strokeDasharray="283"
            initial={{ strokeDashoffset: 283 }}
            animate={{ strokeDashoffset: 283 - (283 * 0.85) }}
            transition={{ duration: 2, ease: "easeInOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Zap size={32} className="text-cognera-primary animate-pulse mb-1" />
          <span className="text-2xl font-display font-black text-cognera-text">85%</span>
          <span className="text-[10px] font-display font-black text-cognera-muted uppercase tracking-widest">In Flow</span>
        </div>
      </div>
      <p className="text-xs font-body text-cognera-text-sec text-center leading-relaxed">
        Deep focus detected across CRM <br /> and Analysis workflows.
      </p>
    </div>
  )
}

export function BehaviorCohortsMockup() {
  return (
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-cognera-border/40 shadow-sm flex flex-col gap-6">
      <h4 className="font-display font-black text-cognera-text text-lg">Behavioral Segments</h4>
      <div className="space-y-4">
        {[
          { label: 'Power Users', count: '1,248', color: 'bg-indigo-500', w: '75%' },
          { label: 'Occasional', count: '4,520', color: 'bg-blue-400', w: '40%' },
          { label: 'At Risk', count: '892', color: 'bg-rose-400', w: '20%' },
        ].map((s, i) => (
          <div key={i} className="p-4 bg-cognera-bg-soft/50 rounded-2xl border border-cognera-border/20">
            <div className="flex justify-between items-center mb-3">
               <span className="text-xs font-display font-bold text-cognera-text">{s.label}</span>
               <span className="text-xs font-display font-black text-cognera-primary">{s.count}</span>
            </div>
            <div className="h-1.5 w-full bg-white rounded-full">
               <motion.div initial={{ width: 0 }} animate={{ width: s.w }} className={`h-full ${s.color} rounded-full`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DistractionMockup() {
  return (
    <div className="w-full h-full bg-white rounded-3xl p-8 border border-cognera-border/40 shadow-sm flex flex-col gap-6">
       <div className="flex items-center justify-between">
          <h4 className="font-display font-black text-cognera-text text-lg">Distraction Mapping</h4>
          <Clock size={18} className="text-cognera-muted" />
       </div>
       <div className="flex-1 grid grid-cols-7 grid-rows-5 gap-2">
          {Array.from({ length: 35 }).map((_, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.01 }}
              className={`rounded-md ${i % 7 === 2 || i % 5 === 1 ? 'bg-indigo-500/60' : i % 3 === 0 ? 'bg-indigo-200' : 'bg-cognera-bg-soft'}`}
            />
          ))}
       </div>
       <div className="flex items-center justify-center gap-4 text-[10px] font-display font-black text-cognera-muted uppercase tracking-widest">
         <span className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-cognera-bg-soft" /> Low</span>
         <span className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-indigo-500" /> High Activity</span>
       </div>
    </div>
  )
}

export function PrivacySafeMockup() {
  return (
    <div className="w-full h-full bg-indigo-600 rounded-3xl p-10 flex flex-col items-center justify-center text-center gap-8 relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }} 
        transition={{ duration: 4, repeat: Infinity }}
        className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center relative z-10"
      >
        <ShieldCheck size={48} className="text-white" />
      </motion.div>
      <div className="space-y-3 relative z-10">
        <h4 className="font-display font-black text-white text-2xl tracking-tighter">Zero PII Architecture</h4>
        <p className="font-body text-indigo-100 text-sm max-w-[200px] leading-relaxed mx-auto">
          Behavioural insights served without tracking personal identity.
        </p>
      </div>
      <div className="flex gap-2 relative z-10">
        <div className="px-4 py-1.5 bg-white/20 border border-white/20 rounded-full text-[10px] font-display font-black text-white uppercase tracking-widest">DPDP Validated</div>
      </div>
    </div>
  )
}
