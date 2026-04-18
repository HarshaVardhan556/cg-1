'use client'

import { motion } from 'framer-motion'

const companies = [
  { name: 'Pinterest' },
  { name: 'LG' },
  { name: 'Wix' },
  { name: 'Joyn' },
  { name: 'Rakuten Viber' },
  { name: 'Noom' },
  { name: 'Xero' },
  { name: 'Mixpanel' },
  { name: 'Segment' },
  { name: 'Amplitude' },
]

export default function LogoCarousel({ className = '' }: { className?: string }) {
  const tripled = [...companies, ...companies, ...companies]

  return (
    <section
      aria-label="Trusted by leading teams"
      className={`relative overflow-hidden ${className}`}
      style={{
        // Semi-transparent dark layer that sits OVER the hero→ blends but still shows
        background: 'rgba(6, 8, 22, 0.72)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '22px',
        paddingBottom: '22px',
      }}
    >
      {/* Left + Right fade masks */}
      <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(6,8,22,0.85) 30%, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, rgba(6,8,22,0.85) 30%, transparent)' }} />

      {/* Label */}
      <p className="text-center text-[10px] font-mono font-bold uppercase tracking-[0.28em] mb-5"
        style={{ color: 'rgba(255, 255, 255, 1)' }}>
        Trusted by teams at
      </p>

      {/* Scrolling rail */}
      <div className="overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-33.333%'] }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
          className="flex items-center w-max gap-x-16"
        >
          {tripled.map(({ name }, idx) => (
            <div
              key={`${name}-${idx}`}
              className="flex items-center flex-shrink-0 select-none"
            >
              <span
                className="text-[15px] font-bold tracking-tight transition-opacity duration-300 hover:opacity-100"
                style={{
                  color: 'rgba(240, 240, 240, 0.99)',
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: '-0.01em',
                }}
              >
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}