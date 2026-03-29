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
        <h2 className="text-xs font-black text-cognera-muted uppercase tracking-[0.35em] opacity-80">
           Trusted by over 10,000 teams worldwide
        </h2>
      </div>

      <div className="relative overflow-hidden w-full flex">
        {/* Subtle Edge fade masks to blend the boxes */}
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 z-10 bg-gradient-to-r from-[#F8FAFF] to-transparent pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-y-0 right-0 w-32 md:w-64 z-10 bg-gradient-to-l from-[#F8FAFF] to-transparent pointer-events-none" aria-hidden="true" />

        {/* Carousel Track with tighter gap for "dense" feel */}
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            duration: 50, // Slightly slower for better readability of boxes
            ease: "linear",
            repeat: Infinity 
          }}
          className="flex gap-8 md:gap-10 w-max items-center"
        >
          {/* Companies repeated twice for seamless loop */}
          {[...companies, ...companies].map((company, index) => (
            <div 
              key={`${company.name}-${index}`} 
              className="group flex items-center justify-center transition-all duration-500 cursor-default"
            >
               {/* Premium Box Container */}
               <div className="bg-slate-950 border border-slate-800 rounded-2xl px-6 md:px-10 py-4 md:py-5 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:border-[#4F6EF730] hover:shadow-[0_8px_48px_rgba(79,110,247,0.12)] hover:-translate-y-1 transition-all duration-300">
                  <span className="text-xs md:text-sm font-display font-black text-white tracking-[0.25em] whitespace-nowrap">
                    {company.name}
                  </span>
               </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
