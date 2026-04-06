'use client'

import { motion } from 'framer-motion'

const companies = [
  { name: 'Notion',   color: '#000000' },
  { name: 'Figma',    color: '#F24E1E' },
  { name: 'Linear',   color: '#5E6AD2' },
  { name: 'Vercel',   color: '#000000' },
  { name: 'Stripe',   color: '#635BFF' },
  { name: 'Razorpay', color: '#02042B' },
  { name: 'Zerodha',  color: '#387ED1' },
  { name: 'Cred',     color: '#3D0D7F' },
  { name: 'Swiggy',   color: '#FC8019' },
  { name: 'PhonePe',  color: '#5F259F' },
]

export default function LogoCarousel({ className = "" }: { className?: string }) {
  return (
    <section
      aria-label="Trusted companies carousel"
      className={`py-12 md:py-16 overflow-hidden relative bg-white ${className}`}
      style={{
        borderTop:    '1px solid #E8E8F0',
        borderBottom: '1px solid #E8E8F0',
      }}
    >
      <p className="text-center font-mono text-xs uppercase tracking-[0.3em] text-[#9CA3AF] mb-8">
        Trusted by product teams at
      </p>

      <div className="relative overflow-hidden w-full flex">
        {/* Fade masks */}
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 md:w-64 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
          className="flex gap-4 w-max items-center px-4"
        >
          {[...companies, ...companies].map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="flex items-center gap-2.5 whitespace-nowrap px-5 py-3 rounded-xl border transition-all duration-200 cursor-default hover:-translate-y-0.5"
              style={{
                background:   '#F5F5F8',
                borderColor:  '#E8E8F0',
                boxShadow:    '0 1px 4px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(123,108,217,0.4)'
                el.style.color       = '#270F59'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = '#E8E8F0'
                el.style.color       = '#374151'
              }}
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: company.color }}
              />
              <span className="text-[#374151] font-medium text-sm tracking-tight">
                {company.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
