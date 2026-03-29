import HeroSection from "@/components/HeroSection";
import LogoCarousel from "@/components/LogoCarousel";
import DashboardPreview from "@/components/DashboardPreview";
import ProblemSection from "@/components/ProblemSection";
import IntegrationSection from "@/components/IntegrationSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import { CogneraLogo } from "@/components/ui/CogneraLogo";

export default function Home() {
  const Divider = () => (
    <div className="h-px max-w-6xl mx-auto"
      style={{
        background: `linear-gradient(90deg,
          transparent, #E2E8F0, transparent)`
      }}
    />
  );

  return (
    <main className="flex flex-col">
      <HeroSection />
      <Divider />
      <LogoCarousel />
      <Divider />
      <DashboardPreview />
      <Divider />
      <ProblemSection />
      <Divider />
      <IntegrationSection />
      <Divider />
      <CapabilitiesSection />
      
      {/* Premium Dark Footer (Fix 10) */}
      <footer className="bg-[#0F172A] relative pt-24 pb-12 px-6 overflow-hidden">
        {/* Top Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-px w-full" style={{
          background: `linear-gradient(90deg,
            transparent, rgba(79,110,247,0.4),
            rgba(6,182,212,0.3), transparent)`
        }} />

        <div className="max-w-[1200px] mx-auto grid md:grid-cols-4 gap-12 md:gap-8 relative z-10">
          <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
             <div className="flex items-center gap-3">
               <CogneraLogo className="w-10 h-10" />
               <span className="font-display font-black text-2xl tracking-tighter" style={{
                 background: 'linear-gradient(135deg, #4F6EF7 0%, #06B6D4 100%)',
                 WebkitBackgroundClip: 'text',
                 WebkitTextFillColor: 'transparent',
                 backgroundClip: 'text'
               }}>
                 Cognera
               </span>
             </div>
             <p className="font-body text-[#475569] text-sm leading-relaxed max-w-xs">
               Privacy-first behavioral intelligence platform built for modern data teams and DPDP compliance.
             </p>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Platform</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-display font-semibold">
              <a href="#" className="hover:text-white transition-colors">Behavior Analytics</a>
              <a href="#" className="hover:text-white transition-colors">User Segments</a>
              <a href="#" className="hover:text-white transition-colors">Security Controls</a>
              <a href="#" className="hover:text-white transition-colors">Pricing</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Compliance</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-bold">
              <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">DPDP Act 2023</a>
              <a href="#" className="hover:text-white transition-colors">GDPR Controls</a>
              <a href="#" className="hover:text-white transition-colors">Master Terms</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Company</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-bold">
              <a href="#" className="hover:text-white transition-colors">About Cognera</a>
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
              <a href="mailto:hello@cognera.ai" className="hover:text-white transition-colors">hello@cognera.ai</a>
            </div>
          </div>
        </div>
        
        <div className="max-w-[1200px] mx-auto mt-20 pt-10 border-t border-[#1E293B] flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div className="text-[13px] text-[#475569] font-bold">
            © {new Date().getFullYear()} Cognera Data Labs. All rights reserved.
          </div>
          <div className="flex gap-8 text-[13px] font-bold text-[#475569] tracking-tight">
            <span>Built in India</span>
            <span className="text-[#4F6EF7]">Privacy-First. Always.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
