'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent')
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleConsent = (choice: boolean) => {
    localStorage.setItem('cookieConsent', choice.toString())
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-4 right-4 z-[100] max-w-sm w-full bg-white border border-[#E2E8F0] shadow-2xl rounded-2xl p-6 overflow-hidden"
        >
          <button 
            onClick={() => handleConsent(false)}
            className="absolute top-4 right-4 text-[#94A3B8] hover:text-[#0F172A] p-1 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
          
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-[#0F172A]">Cookie Consent</h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              We use cookies to improve your experience. Our behavior patterns are anonymous. 
              Read our <Link href="/privacy-policy" className="text-[#4F6EF7] underline">Privacy Policy</Link>.
            </p>
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => handleConsent(true)}
                className="flex-1 bg-[#4F6EF7] text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-[#3B5BF6] transition-all"
              >
                Accept
              </button>
              <button
                onClick={() => handleConsent(false)}
                className="flex-1 border border-[#E2E8F0] text-[#475569] py-2.5 rounded-lg text-sm font-medium hover:bg-[#F8FAFC] transition-all"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
