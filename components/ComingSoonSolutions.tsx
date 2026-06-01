"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Lock, Clock } from "lucide-react";
import Link from "next/link";

export default function ComingSoonSolutions({ title }: { title: string }) {
  return (
    <div className="bg-[#F8FAFC] min-h-screen text-[#475569] overflow-x-hidden selection:bg-[#2563EB]/15" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar dark={false} />

      <section className="relative pt-44 pb-32 px-6 overflow-hidden flex flex-col items-center justify-center text-center">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(37,99,235,0.04)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(15,23,42,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.03) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <div className="w-20 h-20 rounded-2xl bg-[#2563EB]/10 flex items-center justify-center mb-10 mx-auto border border-[#2563EB]/20 shadow-md">
            <Lock className="text-[#2563EB] w-10 h-10" strokeWidth={1.5} />
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#2563EB]/25 bg-[#2563EB]/8 mb-8">
            <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="text-[11px] font-mono font-bold text-[#2563EB] tracking-[0.2em] uppercase">Protocol In Development</span>
          </div>

          <h1 className="text-[#0F172A] font-bold tracking-tight mb-8 leading-tight" style={{ fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-0.04em' }}>
            {title} <br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
              Coming Soon.
            </span>
          </h1>

          <p className="text-[#475569] text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed font-medium">
            We are currently engineering the high-fidelity behavioral framework for {title}. Join our waitlist to be notified when this protocol is initialized.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link href="/company/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-[14px] uppercase tracking-wider transition-all hover:bg-[#1D4ED8] active:scale-95 shadow-[0_4px_12px_rgba(37,99,235,0.2)] bg-[#2563EB] text-white cursor-pointer">
              Join the Waitlist <ArrowRight size={16} />
            </Link>
            <Link href="/solutions" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-[14px] border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] hover:bg-slate-50 transition-all">
              Explore Active Protocols
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
