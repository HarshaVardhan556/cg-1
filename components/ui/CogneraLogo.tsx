import React from 'react';

export const CogneraLogo = ({ className = "w-10 h-10" }: { className?: string }) => {
  return (
    <div className={`relative ${className} flex items-center justify-center shrink-0`}>
      {/* Hexagonal Background Pattern approximating the logo */}
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm transform group-hover:rotate-12 transition-transform duration-500">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#DB2777" />
          </linearGradient>
        </defs>
        
        {/* Decorative Hexagon */}
        <path 
          d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z" 
          fill="#1E293B" 
          stroke="url(#logoGradient)" 
          strokeWidth="3"
        />
        
        {/* Swirly behavioral lines mapping */}
        <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="4 2" opacity="0.4" />
        <circle cx="50" cy="50" r="22" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="3 1" opacity="0.3" />
        
        <path d="M50 20 Q70 20 80 50" fill="none" stroke="#818CF8" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <path d="M20 50 Q20 80 50 80" fill="none" stroke="#F472B6" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        
        {/* Magnifying Glass (Center) */}
        <circle cx="48" cy="48" r="8" fill="none" stroke="white" strokeWidth="2.5" />
        <line x1="54" y1="54" x2="62" y2="62" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Accent dots */}
        <circle cx="50" cy="15" r="1.5" fill="white" />
        <circle cx="85" cy="50" r="1.5" fill="white" />
        <circle cx="50" cy="85" r="1.5" fill="white" />
        <circle cx="15" cy="50" r="1.5" fill="white" />
      </svg>
    </div>
  );
};
