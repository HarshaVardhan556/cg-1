'use client'

import { motion } from 'framer-motion'

const companies = [
  { name: 'Notion',    id: 1, color: '#000000' },
  { name: 'Figma',     id: 2, color: '#F24E1E' },
  { name: 'Linear',    id: 3, color: '#5E6AD2' },
  { name: 'Vercel',    id: 4, color: '#000000' },
  { name: 'Stripe',    id: 5, color: '#635BFF' },
  { name: 'Razorpay',  id: 6, color: '#02042B' },
  { name: 'Zerodha',   id: 7, color: '#387ED1' },
  { name: 'Cred',      id: 8, color: '#000000' },
  { name: 'Swiggy',    id: 9, color: '#FC8019' },
  { name: 'PhonePe',   id: 10, color: '#5F259F' },
]

export default function LogoCarousel({ className = "", bgFade = "from-white" }: { className?: string, bgFade?: string }) {
  return (
    <section 
      aria-label="Trusted companies carousel"
      className={`py-8 md:py-12 overflow-hidden relative border-y border-[#E2E8F0]/60 ${className}`}
    >
      <div className="relative overflow-hidden w-full flex">
        {/* Edge fade masks */}
        <div className={`absolute inset-y-0 left-0 w-32 md:w-64 z-10 bg-gradient-to-r ${bgFade} to-transparent pointer-events-none`} aria-hidden="true" />
        <div className={`absolute inset-y-0 right-0 w-32 md:w-64 z-10 bg-gradient-to-l ${bgFade} to-transparent pointer-events-none`} aria-hidden="true" />

        {/* Carousel Track */}
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            duration: 40,
            ease: "linear",
            repeat: Infinity 
          }}
          className="flex gap-4 w-max items-center px-4"
        >
          {/* Companies repeated twice for seamless loop */}
          {[...companies, ...companies].map((company, index) => (
            <div 
              key={`${company.id}-${index}`} 
              className="bg-white border border-[#E2E8F0] rounded-xl px-5 py-3 shadow-sm flex items-center gap-2.5 whitespace-nowrap"
            >
              <div 
                className="w-2.5 h-2.5 rounded-full shrink-0" 
                style={{ backgroundColor: company.color }}
              />
              <span className="text-[#0F172A] font-medium text-sm tracking-tight capitalize">
                {company.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
