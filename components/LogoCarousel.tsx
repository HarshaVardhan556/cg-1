'use client'

import { motion } from 'framer-motion'

const modules = [
  { name: 'Buyer Journey Classification' },
  { name: 'Micro-Abandonment Detection' },
  { name: 'Cross-App Intelligence' },
  { name: 'Behavioral Profiling' },
  { name: 'Cognitive Load Index' },
  { name: 'Daily Rhythm Heatmaps' },
  { name: 'Fatigue Risk Scoring' },
  { name: 'Engagement Scorecards' },
  { name: 'Temporal & Rhythm Patterns' },
  { name: 'Anomaly & Surge Detection' },
]

export default function LogoCarousel({ className = '' }: { className?: string }) {
  const tripled = [...modules, ...modules, ...modules]

  return (
    <section
      aria-label="Core Analytical Modules"
      className={`relative overflow-hidden ${className}`}
      style={{
        background: 'rgba(6, 8, 22, 0.72)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '32px',
        paddingBottom: '32px',
      }}
    >
      {/* Left + Right fade masks */}
      <div className="absolute inset-y-0 left-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(6,8,22,0.95) 10%, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, rgba(6,8,22,0.95) 10%, transparent)' }} />

      {/* Label */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#AAFF00]/50" />
        <p className="text-center text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#AAFF00]">
          POWERING BEHAVIORAL INTELLIGENCE
        </p>
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#AAFF00]/50" />
      </div>

      {/* Scrolling rail */}
      <div className="overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-33.333%'] }}
          transition={{ duration: 55, ease: 'linear', repeat: Infinity }}
          className="flex items-center w-max gap-x-6 px-6"
        >
          {tripled.map(({ name }, idx) => (
            <div
              key={`${name}-${idx}`}
              className="flex items-center flex-shrink-0 select-none group"
            >
              <div 
                className="px-6 py-3 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 group-hover:bg-white/[0.08] group-hover:border-[#AAFF00]/30 group-hover:shadow-[0_0_20px_rgba(170,255,0,0.1)] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span
                  className="text-[13px] font-bold tracking-[0.05em] text-white uppercase relative z-10 group-hover:text-[#AAFF00] transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {name}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
