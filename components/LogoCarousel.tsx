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
  { name: 'Linear',   icon: Layers },
  { name: 'Vercel',   icon: Hexagon },
  { name: 'Stripe',   icon: Zap },
  { name: 'Notion',   icon: Database },
  { name: 'Figma',    icon: Frame },
  { name: 'GitHub',   icon: Terminal },
  { name: 'Anthropic', icon: Activity },
  { name: 'OpenAI',   icon: Cpu },
  { name: 'Databricks', icon: Shield },
  { name: 'Snowflake', icon: Globe },
]

export default function LogoCarousel({ className = "" }: { className?: string }) {
  // Use 3 sets to ensure absolutely seamless looping on any screen size
  const tripledCompanies = [...companies, ...companies, ...companies]

  return (
    <section
      aria-label="Trusted companies carousel"
      className={`py-8 md:py-10 overflow-hidden relative bg-midnight-navy border-y border-white/5 ${className}`}
    >
      {/* ─── PREMIUM AURORA GLOW ─── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-luminous-emerald/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-luminous-emerald/[0.03] via-transparent to-warm-gold/[0.03]" />
      </div>
      
      <div className="relative z-10 px-6">
        <div className="flex overflow-hidden">
          {/* Elite Fade Masks */}
          <div className="absolute inset-y-0 left-0 w-32 md:w-64 z-20 pointer-events-none bg-gradient-to-r from-midnight-navy via-midnight-navy/90 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-32 md:w-64 z-20 pointer-events-none bg-gradient-to-l from-midnight-navy via-midnight-navy/90 to-transparent" />

          <motion.div
            animate={{ x: ['0%', '-33.33%'] }}
            transition={{ duration: 35, ease: 'linear', repeat: Infinity }}
            className="flex gap-16 md:gap-32 w-max items-center py-4"
          >
            {tripledCompanies.map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="flex items-center gap-5 transition-all duration-700 cursor-pointer group/logo"
              >
                <div className="relative p-3.5 rounded-2xl transition-all duration-700 border border-white/10 bg-white/5 group-hover/logo:border-luminous-emerald/40 group-hover/logo:bg-luminous-emerald/10 group-hover/logo:scale-110">
                   <div className="absolute inset-0 bg-luminous-emerald/20 blur-xl rounded-full opacity-0 group-hover/logo:opacity-100 transition-opacity" />
                  <company.icon size={24} className="relative z-10 text-white/50 transition-all duration-700 group-hover/logo:text-luminous-emerald" strokeWidth={1.5} />
                </div>
                <span className="text-white/20 font-display font-black text-lg md:text-2xl tracking-tighter uppercase transition-all duration-700 group-hover/logo:text-white group-hover/logo:opacity-100">
                  {company.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}


