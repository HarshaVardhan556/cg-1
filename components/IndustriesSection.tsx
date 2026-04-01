'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Building2, 
  GraduationCap, 
  Stethoscope, 
  Globe, 
  Wallet, 
  ShoppingBag, 
  Gamepad2, 
  Layers, 
  Tv, 
  Rocket 
} from 'lucide-react'

const industries = [
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Building2,
    title: 'Behavioral Governance at Scale',
    description: 'Empower large-scale organizations with privacy-first intelligence. Cognera provides deep clarity into workforce tool adoption and customer engagement without compromising global compliance standards.',
    metrics: [
      { label: 'Infrastructure Savings', value: '40%' },
      { label: 'PII Isolation', value: '100%' },
      { label: 'Audit Speed', value: '10x' }
    ]
  },
  {
    id: 'edtech',
    name: 'EdTech',
    icon: GraduationCap,
    title: 'Optimizing Learning Outcomes',
    description: 'Understand how students interact with content. Cognera identifies friction points in the learning journey, helping you boost course completion rates and student retention through behavioral insights.',
    metrics: [
      { label: 'Course Completion', value: '+25%' },
      { label: 'Student Retention', value: '+15%' },
      { label: 'Signal Latency', value: '2ms' }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: Stethoscope,
    title: 'HIPAA-Compliant Patient Insight',
    description: 'Trace patient journeys with absolute privacy. Cognera allows healthcare providers to optimize digital portals and apps while ensuring zero personal health information (PHI) ever leaves the device.',
    metrics: [
      { label: 'Compliance Accuracy', value: '100%' },
      { label: 'Journey Clarity', value: '4x' },
      { label: 'Data Leakage', value: 'Zero' }
    ]
  },
  {
    id: 'digital-platforms',
    name: 'Digital Platforms',
    icon: Globe,
    title: 'Powering Global Ecosystems',
    description: 'Gain visibility into complex multi-app ecosystems. Cognera provides a unified view of user behavior across platforms, enabling data-driven decisions that fuel ecosystem growth.',
    metrics: [
      { label: 'Cross-app Insights', value: 'Global' },
      { label: 'Signal Depth', value: '5x' },
      { label: 'Behavioral Unity', value: '100%' }
    ]
  },
  {
    id: 'fintech',
    name: 'FinTech',
    icon: Wallet,
    title: 'Securing Financial Behavior',
    description: 'Detect intent and fraud without invasive tracking. Cognera surfaces high-value behavioral patterns that indicate financial intent, helping you personalize offers while maintaining strict data residency.',
    metrics: [
      { label: 'Fraud Detection', value: '+30%' },
      { label: 'Data Residency', value: '100%' },
      { label: 'Intent Visibility', value: '5x' }
    ]
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    icon: ShoppingBag,
    title: 'Maximizing Conversion Velocity',
    description: 'Identify the "Why" behind every abandonment. Cognera reveals the specific behavioral friction that leads to dropped carts, allowing you to optimize checkout flows for maximum conversion.',
    metrics: [
      { label: 'Conversion Lift', value: '22%' },
      { label: 'Cart Abandonment', value: '-50%' },
      { label: 'Customer ROI', value: '6x' }
    ]
  },
  {
    id: 'gaming',
    name: 'Gaming',
    icon: Gamepad2,
    title: 'Deepening Player Engagement',
    description: 'Analyze player rhythm and churn triggers. Cognera helps game studios understand the specific interaction patterns that lead to long-term player loyalty and optimized in-game economies.',
    metrics: [
      { label: 'Player LTV', value: '+35%' },
      { label: 'Churn Reduction', value: '20%' },
      { label: 'Session Intensity', value: 'High' }
    ]
  },
  {
    id: 'saas',
    name: 'SaaS',
    icon: Layers,
    title: 'Fueling Product-Led Growth',
    description: 'Surface high-intent users before they churn. Cognera identifies the "Aha!" moments and friction points in your SaaS product, allowing you to drive expansion and reduce trial-to-paid friction.',
    metrics: [
      { label: 'AUM Impact', value: 'Log' },
      { label: 'Feature Adoption', value: '+45%' },
      { label: 'Trial Conversion', value: '+18%' }
    ]
  },
  {
    id: 'media',
    name: 'Media',
    icon: Tv,
    title: 'Mastering Content Flow',
    description: 'Understand how users consume media. Cognera reveals the attention spans and interaction rhythms that drives content virality and subscriber loyalty across devices.',
    metrics: [
      { label: 'Time Spent', value: '+40%' },
      { label: 'Subscriber Retention', value: '+12%' },
      { label: 'Attention Score', value: 'High' }
    ]
  },
  {
    id: 'startups',
    name: 'Startups',
    icon: Rocket,
    title: 'Scaling with Certainty',
    description: 'Rapidly experiment with behavioral clarity. Cognera provides early-stage teams with the deep insights needed to find product-market fit faster without the overhead of complex data stacks.',
    metrics: [
      { label: 'PMF Velocity', value: '3x' },
      { label: 'Tech Debt', value: 'Zero' },
      { label: 'User Insight', value: '100%' }
    ]
  }
]

export default function IndustriesSection({ className }: { className?: string }) {
  const [activeTab, setActiveTab] = useState(industries[0].id)
  const currentIndustry = industries.find(ind => ind.id === activeTab) || industries[0]

  return (
    <section className={`py-24 px-6 overflow-hidden ${className}`}>
      <div className="max-w-[1248px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#0F172A] tracking-tight leading-tight">
            Built for every <br />
            <span className="font-serif italic bg-gradient-to-r from-[#4F6EF7] to-[#06B6D4] bg-clip-text text-transparent">
              digital organization
            </span>
          </h2>
        </div>

        {/* Industry Pill Cloud */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {industries.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setActiveTab(ind.id)}
              className={`px-6 py-3 rounded-full text-base font-medium transition-all duration-300 border ${
                activeTab === ind.id
                  ? 'bg-[#4F6EF7] text-white border-[#4F6EF7] shadow-lg shadow-[#4F6EF730] scale-105'
                  : 'bg-white border-[#E5E7EB] text-[#6B7280] hover:border-[#4F6EF7] hover:text-[#4F6EF7] hover:bg-[#EEF2FF]'
              }`}
            >
              {ind.name}
            </button>
          ))}
        </div>

        {/* Content Card with AnimatePresence */}
        <div className="min-h-[400px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98, y: 15, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.98, y: -15, filter: 'blur(10px)' }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-[#E2E8F0] relative overflow-hidden"
            >
              {/* Animated Background Accent */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.05, 0.08, 0.05],
                  x: [0, 20, 0],
                  y: [0, -20, 0]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#4F6EF7]/20 to-transparent blur-[120px] rounded-full -z-0 translate-x-1/3 -translate-y-1/3" 
              />
              
              <div className="md:grid md:grid-cols-12 gap-12 relative z-10">
                <div className="md:col-span-7 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div 
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="p-3 bg-[#EEF2FF] rounded-2xl text-[#4F6EF7] shadow-sm shadow-[#4F6EF710]"
                    >
                      <currentIndustry.icon size={28} />
                    </motion.div>
                    <span className="text-sm font-black uppercase tracking-[0.2em] text-[#4F6EF7]">
                      {currentIndustry.name} Solutions
                    </span>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-[#0F172A] mb-6 leading-tight">
                    {currentIndustry.title}
                  </h3>
                  
                  <p className="text-[#475569] font-body text-lg leading-relaxed opacity-80 mb-8">
                    {currentIndustry.description}
                  </p>
                </div>
                
                <div className="md:col-span-1 hidden md:block border-r border-[#E2E8F0]" />
                
                <div className="md:col-span-4 flex flex-col justify-center space-y-8 mt-12 md:mt-0">
                  {currentIndustry.metrics.map((metric, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="space-y-1"
                    >
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#94A3B8]">
                        {metric.label}
                      </span>
                      <div className="text-4xl font-display font-black text-[#0F172A] tracking-tighter">
                        {metric.value}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
