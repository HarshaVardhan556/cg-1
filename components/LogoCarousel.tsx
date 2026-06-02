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
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        background: '#F0EFE3', // Matches the Hero section above
      }}
    >
      {/* Curved Dome SVG Transition */}
      <svg
        viewBox="0 0 1440 64"
        className="w-full h-auto block translate-y-[1px] relative z-10 pointer-events-none"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0,64 C360,16 1080,16 1440,64 L1440,64 L0,64 Z"
          fill="#121620"
        />
      </svg>

      {/* Main dark charcoal section container */}
      <div
        className="relative z-0 overflow-hidden"
        style={{
          background: '#121620',
          paddingTop: '20px',
          paddingBottom: '40px',
        }}
      >
        {/* Left + Right fade masks */}
        <div
          className="absolute inset-y-0 left-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #121620 0%, transparent 100%)' }}
        />
        <div
          className="absolute inset-y-0 right-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #121620 0%, transparent 100%)' }}
        />

        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-6 relative z-10">
          <div className="h-px w-6" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <p
            className="text-center text-[10px] font-mono font-semibold uppercase tracking-[0.3em]"
            style={{ color: 'rgba(255,255,255,0.4)' }}
          >
            Powering Behavioral Intelligence
          </p>
          <div className="h-px w-6" style={{ background: 'rgba(255,255,255,0.08)' }} />
        </div>

        {/* Scrolling rail */}
        <div className="overflow-hidden relative z-10">
          <motion.div
            animate={{ x: ['0%', '-33.333%'] }}
            transition={{ duration: 55, ease: 'linear', repeat: Infinity }}
            className="flex items-center w-max gap-x-3 px-6"
          >
            {tripled.map(({ name }, idx) => (
              <div
                key={`${name}-${idx}`}
                className="flex items-center flex-shrink-0 select-none"
              >
                <div
                  className="px-5 py-2.5 rounded-full border transition-all duration-300 hover:border-[#0B4FFF]/40 hover:bg-white/[0.05]"
                  style={{
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.03)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <span
                    className="text-[12px] font-semibold tracking-[0.03em]"
                    style={{ color: '#E2E8F0', fontFamily: 'Inter, sans-serif' }}
                  >
                    {name}
                  </span>
                </div>
                <span className="mx-3 text-white/10 text-lg">·</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

