import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

type PageHeroProps = {
  tag: string
  title: string
  titleGradient: string
  subtitle: string
  children?: React.ReactNode
}

export default function PageHero({ tag, title, titleGradient, subtitle, children }: PageHeroProps) {
  return (
    <section
      className="pt-32 pb-20 px-6 relative overflow-hidden"
      style={{
        background: '#F1F5F9',
      }}
    >
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(37,99,235,0.15) 1px, transparent 0)', backgroundSize: '20px 20px' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at top, rgba(37,99,235,0.08), transparent 60%)' }} />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="flex justify-start mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs md:text-sm text-[#475569] hover:text-[#0F172A] transition-colors font-mono tracking-wider uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
        <p className="font-mono text-xs text-[#2563EB] uppercase tracking-widest mb-6">{tag}</p>
        <h1 className="font-display font-bold text-4xl md:text-5xl text-[#0F172A] tracking-tight leading-tight mb-6">
          {title} <br />
          <span className="bg-gradient-to-r from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
            {titleGradient}
          </span>
        </h1>
        <p className="text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        {children ? <div className="mt-8 flex justify-center">{children}</div> : null}
      </div>
    </section>
  )
}
