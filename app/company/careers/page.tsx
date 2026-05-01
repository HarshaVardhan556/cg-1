"use client";

import { motion } from "framer-motion";
import { Zap, Mail, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Careers() {
  return (
    <div className="flex flex-col min-h-screen bg-[#030A14] selection:bg-[#AAFF00]/30 selection:text-white">
      <Navbar dark={true} />
      
      <main className="flex-grow flex flex-col items-center justify-center relative overflow-hidden pt-20">
        {/* Background Image with Cinematic Overlay */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/careers_coming_soon_bg_1777640988201.png" 
            alt="Future Careers" 
            fill
            className="object-cover opacity-40 scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030A14] via-[#030A14]/80 to-[#030A14]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(170,255,0,0.05)_0%,transparent_70%)]" />
        </div>

        {/* Content Container */}
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-[#AAFF00] mb-8 px-4 py-2 rounded-full border border-[#AAFF00]/20 bg-[#AAFF00]/5">
              <Zap size={12} className="animate-pulse" />
              Future Ready
            </span>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-[0.95]">
              Building the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#AAFF00] to-[#00D97E]">Foundation.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed opacity-80">
              We're currently scaling our core infrastructure in stealth. While we aren't actively hiring for public roles today, we are always looking for exceptional engineers and privacy pioneers to join our foundation team in the future.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="mailto:careers@cogneradatalabs.com"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#AAFF00] text-black font-bold text-sm uppercase tracking-widest transition-all hover:bg-[#baff33] hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(170,255,0,0.15)]"
              >
                Register Interest <Mail size={18} />
              </a>
              <a 
                href="/company/manifesto"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white/5 text-white font-semibold text-sm uppercase tracking-widest border border-white/10 backdrop-blur-xl transition-all hover:bg-white/10 hover:scale-105 active:scale-95"
              >
                Read our Manifesto <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Decorative Divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </main>
      
      <Footer />
    </div>
  );
}
