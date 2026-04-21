'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABanner from '@/components/CTABanner'
import { Rocket, Target, Zap, Activity, ArrowRight, ShieldCheck } from 'lucide-react'

export default function StartupSolutionsPage() {
  return (
    <main className="min-h-screen bg-[#050810] selection:bg-[#AAFF00]/30 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#AAFF00]/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#7B6CD9]/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-[1248px] mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8">
              <Rocket size={14} className="text-[#AAFF00]" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/60">
                Startup Acceleration
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.05]">
              Find product-market fit{' '}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#AAFF00] to-[#10B981]">
                faster.
              </span>
            </h1>
            
            <p className="text-lg text-white/50 leading-relaxed mb-10 max-w-lg">
              Startups don't have time to guess. Use zero-PII behavioral intelligence to see exactly why early adopters churn, where they find value, and what features drive retention.
            </p>

            <div className="flex items-center gap-4">
              <Link href="/get-started" className="px-8 py-4 rounded-xl bg-[#AAFF00] text-[#050810] font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors">
                Deploy SDK Free
              </Link>
            </div>
          </motion.div>

          {/* Interactive Feature Card on Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7B6CD9]/20 to-[#AAFF00]/20 blur-3xl opacity-50 rounded-full" />
            <div className="relative p-[1px] rounded-3xl bg-gradient-to-b from-white/20 to-white/0 overflow-hidden shadow-2xl">
              <div className="bg-[#0A0F1E] p-8 md:p-12 rounded-[23px] h-full w-full">
                <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-6">
                  <div>
                     <p className="text-[10px] font-mono text-[#AAFF00] uppercase tracking-widest mb-1">Cohort Analysis</p>
                     <h3 className="text-xl font-bold">Week 1 Retention</h3>
                  </div>
                  <span className="text-2xl font-bold text-[#10B981]">42%</span>
                </div>
                
                <div className="space-y-6">
                  {[
                    { label: 'Completed Onboarding', val: '88%', fill: 'w-[88%]', color: 'bg-emerald-500' },
                    { label: 'Reached "Aha" Moment', val: '64%', fill: 'w-[64%]', color: 'bg-indigo-500' },
                    { label: 'Returned Day 3', val: '42%', fill: 'w-[42%]', color: 'bg-orange-400' }
                  ].map((stat, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs font-medium text-white/50 mb-2">
                        <span>{stat.label}</span>
                        <span className="text-white/80">{stat.val}</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                         <div className={`h-full ${stat.fill} ${stat.color}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid (White Section) */}
      <section className="py-24 bg-[#F7F8FC] rounded-t-[3rem] text-[#050810] px-6">
        <div className="max-w-[1248px] mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Activity,
                title: "Validation Intelligence",
                desc: "Don't depend solely on qualitative interviews. Watch how real users behave with new features the moment they launch.",
                color: "text-indigo-600",
                bg: "bg-indigo-50",
                border: "border-indigo-100"
              },
              {
                icon: Target,
                title: "Friction Mapping",
                desc: "Identify the exact screen or step where users drop out of your onboarding funnel and recover them instantly.",
                color: "text-orange-600",
                bg: "bg-orange-50",
                border: "border-orange-100"
              },
              {
                icon: ShieldCheck,
                title: "Privacy out-of-the-box",
                desc: "Get enterprise-grade compliance (GDPR, DPDP) from day 1 without configuring complicated privacy engineering.",
                color: "text-emerald-600",
                bg: "bg-emerald-50",
                border: "border-emerald-100"
              }
            ].map((box, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-[2rem] bg-white border ${box.border} hover:shadow-xl transition-shadow`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${box.bg} ${box.color} mb-6`}>
                   <box.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">{box.title}</h3>
                <p className="text-[#050810]/60 text-sm leading-relaxed">{box.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  )
}
