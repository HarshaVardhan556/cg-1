'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
        </svg>
      </div>
      <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Something went wrong!</h2>
      <p className="text-[#475569] mb-8 max-w-md">
        We encountered an error while processing your request. Please try again or contact support if the problem persists.
      </p>
      <button
        onClick={() => reset()}
        className="bg-[#4F6EF7] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#3B5BF6] transition-all cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
      >
        Try again
      </button>
    </div>
  )
}
