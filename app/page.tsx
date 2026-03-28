import HeroSection from "@/components/HeroSection";
import LogoCarousel from "@/components/LogoCarousel";
import DashboardPreview from "@/components/DashboardPreview";
import ProblemSection from "@/components/ProblemSection";
import IntegrationSection from "@/components/IntegrationSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import { CogneraLogo } from "@/components/ui/CogneraLogo";

export default function Home() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <LogoCarousel />
      <DashboardPreview />
      <ProblemSection />
      <IntegrationSection />
      <CapabilitiesSection />
      
      {/* Premium Footer */}
      <footer className="bg-white border-t border-cognera-border/40 py-20 px-6">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
             <div className="flex items-center gap-3">
               <CogneraLogo className="w-10 h-10" />
               <span className="font-display font-black text-2xl text-cognera-text tracking-tighter">Cognera</span>
             </div>
             <p className="font-body text-cognera-text-sec text-sm leading-relaxed max-w-xs">
               Privacy-first behavioral intelligence platform built for modern data teams and DPDP compliance.
             </p>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-cognera-text text-sm uppercase tracking-widest">Platform</h3>
            <div className="flex flex-col gap-4 text-sm text-cognera-text-sec font-display font-semibold">
              <a href="#" className="hover:text-cognera-primary transition-colors">Behavior Analytics</a>
              <a href="#" className="hover:text-cognera-primary transition-colors">User Segments</a>
              <a href="#" className="hover:text-cognera-primary transition-colors">Security Controls</a>
              <a href="#" className="hover:text-cognera-primary transition-colors">Pricing</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-cognera-text text-sm uppercase tracking-widest">Compliance</h3>
            <div className="flex flex-col gap-4 text-sm text-cognera-text-sec font-bold">
              <a href="/privacy-policy" className="hover:text-cognera-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cognera-primary transition-colors">DPDP Act 2023</a>
              <a href="#" className="hover:text-cognera-primary transition-colors">GDPR Controls</a>
              <a href="#" className="hover:text-cognera-primary transition-colors">Master Terms</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-cognera-text text-sm uppercase tracking-widest">Company</h3>
            <div className="flex flex-col gap-4 text-sm text-cognera-text-sec font-bold">
              <a href="#" className="hover:text-cognera-primary transition-colors">About Cognera</a>
              <a href="#" className="hover:text-cognera-primary transition-colors">Contact Support</a>
              <a href="mailto:hello@cognera.ai" className="hover:text-cognera-primary transition-colors">hello@cognera.ai</a>
            </div>
          </div>
        </div>
        
        <div className="max-w-[1200px] mx-auto mt-20 pt-10 border-t border-cognera-border/40 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-cognera-muted font-bold opacity-60">
            © {new Date().getFullYear()} Cognera Data Labs. All rights reserved.
          </div>
          <div className="flex gap-8 text-xs font-bold text-cognera-muted uppercase tracking-[0.15em] opacity-60">
            <span>Built in India</span>
            <span>SSR Patent Pending</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
