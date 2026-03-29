'use client'

import { motion } from 'framer-motion'

const companies = [
  { name: 'NOTION',    id: 1 },
  { name: 'FIGMA',     id: 2 },
  { name: 'LINEAR',    id: 3 },
  { name: 'VERCEL',    id: 4 },
  { name: 'STRIPE',    id: 5 },
  { name: 'RAZORPAY',  id: 6 },
  { name: 'ZERODHA',   id: 7 },
  { name: 'CRED',      id: 8 },
  { name: 'SWIGGY',    id: 9 },
  { name: 'PHONEPE',   id: 10 },
]

export default function LogoCarousel() {
  return (
    <section 
      aria-label="Trusted companies carousel"
      className="py-16 md:py-24 overflow-hidden relative border-y border-[#E2E8F0]"
      style={{ background: '#F8FAFF' }}
    >
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h2 className="text-xs font-bold text-cognera-muted uppercase tracking-[0.25em] opacity-80">Trusted by over 10,000 teams worldwide</h2>
      </div>

      <div className="relative overflow-hidden w-full flex">
        {/* Edge fade masks */}
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-y-0 right-0 w-32 md:w-64 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" aria-hidden="true" />

        {/* Carousel Track */}
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            duration: 40,
            ease: "linear",
            repeat: Infinity 
          }}
          className="flex gap-20 md:gap-32 w-max items-center"
        >
          {/* Companies repeated twice for seamless loop */}
          {[...companies, ...companies].map((company, index) => (
            <div 
              key={`${company.name}-${index}`} 
              className="group flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default"
            >
              <span className="text-lg md:text-2xl font-display font-black text-cognera-text tracking-[0.15em]">
                {company.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
