import PageHero from '@/components/PageHero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import { motion } from 'framer-motion'
import { ShieldCheck, Heart, Target, Cpu } from 'lucide-react'

const principles = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'Make high-quality behavioral analytics accessible, ethical, and compliant by default for the next generation of mobile-first economies.',
    color: '#AAFF00'
  },
  {
    icon: Heart,
    title: 'Our Principles',
    desc: 'Zero PII storage. We believe that privacy is not a feature, but a fundamental protocol design requirement for digital human interactions.',
    color: '#10B981'
  },
  {
    icon: Cpu,
    title: 'Our Focus',
    desc: 'Empowering product teams with institutional-grade intelligence that translates complex signals into actionable growth levers.',
    color: '#A78BFA'
  }
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080E1A] selection:bg-[#AAFF00]/20">
      <Navbar />
      
      <div className="relative pt-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-[#10B981]/5 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#AAFF00]/5 blur-[100px] rounded-full" />
        
        <PageHero
          tag="Mission Protocol"
          title="Building the future of"
          titleGradient="privacy-native intelligence"
          subtitle="Cognera delivers high-fidelity behavioral insights that respect the digital boundaries of every user."
        />
      </div>

      <section className="py-32 px-8 md:px-16 lg:px-20 relative z-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
            {principles.map((p, i) => (
              <div key={i} className="glass-card p-10 group hover:bg-white/[0.04] transition-all duration-500">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-white/10 transition-all">
                  <p.icon size={24} style={{ color: p.color }} />
                </div>
                <h2 className="text-white font-bold text-2xl mb-4 tracking-tight">{p.title}</h2>
                <p className="text-white/40 text-[15px] leading-relaxed font-medium group-hover:text-white/50 transition-colors">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-20">
        <CTABanner />
      </div>

      <Footer />
    </main>
  )
}
