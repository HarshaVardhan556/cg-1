'use client'

import { motion } from 'framer-motion'
import { 
  Frame, 
  Hexagon, 
  Layers, 
  Zap, 
  Shield, 
  Globe, 
  Cpu, 
  Activity, 
  Terminal,
  Database
} from 'lucide-react'

const companies = [
  { name: 'Linear',      icon: Layers,    color: '#10B981', glowColor: '#10B981' },
  { name: 'Vercel',      icon: Hexagon,   color: '#F59E0B', glowColor: '#F59E0B' },
  { name: 'Stripe',      icon: Zap,       color: '#06B6D4', glowColor: '#06B6D4' },
  { name: 'Notion',      icon: Database,  color: '#10B981', glowColor: '#10B981' },
  { name: 'Figma',       icon: Frame,     color: '#F59E0B', glowColor: '#F59E0B' },
  { name: 'GitHub',      icon: Terminal,  color: '#06B6D4', glowColor: '#06B6D4' },
  { name: 'Anthropic',   icon: Activity,  color: '#10B981', glowColor: '#10B981' },
  { name: 'OpenAI',      icon: Cpu,       color: '#F59E0B', glowColor: '#F59E0B' },
  { name: 'Databricks',  icon: Shield,    color: '#06B6D4', glowColor: '#06B6D4' },
  { name: 'Snowflake',   icon: Globe,     color: '#10B981', glowColor: '#10B981' },
]

export default function LogoCarousel({ className = "" }: { className?: string }) {
  const tripledCompanies = [...companies, ...companies, ...companies]

  return (
    <section
      aria-label="Trusted companies carousel"
      className={`py-16 md:py-20 overflow-hidden relative bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 ${className}`}
    >
      {/* ─── PREMIUM BACKGROUND EFFECTS ─── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Top gradient line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
        
        {/* Aurora glow effect */}
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[length:100%_40px]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[length:40px_100%]" />
      </div>

      {/* ─── SECTION HEADER ─── */}
      <div className="relative z-10 text-center mb-12 md:mb-16 px-6">
        <span className="inline-block px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs md:text-sm font-display font-semibold uppercase tracking-widest mb-4">
          Trusted By Industry Leaders
        </span>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
          Powering Next-Gen Solutions
        </h2>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto">
          Join the companies transforming the future
        </p>
      </div>

      {/* ─── CAROUSEL CONTAINER ─── */}
      <div className="relative z-10 px-6">
        <div className="flex overflow-hidden">
          {/* Elite Fade Masks with gradient */}
          <div className="absolute inset-y-0 left-0 w-32 md:w-64 z-20 pointer-events-none bg-gradient-to-r from-slate-950 via-slate-950/50 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-32 md:w-64 z-20 pointer-events-none bg-gradient-to-l from-slate-950 via-slate-950/50 to-transparent" />

          <motion.div
            animate={{ x: ['0%', '-33.33%'] }}
            transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
            className="flex gap-12 md:gap-24 w-max items-center py-8"
          >
            {tripledCompanies.map((company, index) => (
              <motion.div
                key={`${company.name}-${index}`}
                className="flex flex-col items-center gap-4 group/logo flex-shrink-0"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {/* ─── PREMIUM ICON BOX ─── */}
                <div className="relative p-4 rounded-2xl transition-all duration-500">
                  {/* Animated gradient border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-amber-500/20 opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
                  
                  {/* Background glow */}
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover/logo:opacity-100 blur-xl transition-all duration-500"
                    style={{ backgroundColor: `${company.glowColor}20` }}
                  />
                  
                  {/* Border */}
                  <div className="absolute inset-0 rounded-2xl border border-slate-700/50 group-hover/logo:border-emerald-500/50 transition-all duration-500" />
                  
                  {/* Icon container */}
                  <div className="relative z-10 flex items-center justify-center">
                    {/* Icon with shadow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-amber-500/0 group-hover/logo:from-emerald-500/20 group-hover/logo:to-amber-500/20 rounded-xl blur-md transition-all duration-500" />
                    <company.icon 
                      size={32} 
                      className="relative z-20 transition-all duration-500"
                      style={{
                        color: company.color,
                        filter: 'drop-shadow(0 0 8px rgba(255,255,255,0))',
                      }}
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* ─── COMPANY NAME ─── */}
                <span className="text-slate-300 font-display font-semibold text-xs md:text-sm tracking-wide uppercase transition-all duration-500 group-hover/logo:text-white group-hover/logo:tracking-widest">
                  {company.name}
                </span>

                {/* ─── HOVER ACCENT LINE ─── */}
                <div 
                  className="h-1 w-0 rounded-full transition-all duration-500 group-hover/logo:w-8"
                  style={{ backgroundColor: company.color }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ─── BOTTOM ACCENT ─── */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent z-10" />
    </section>
  )
}