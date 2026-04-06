'use client';
import React from 'react';
import { motion } from 'framer-motion';

export const CogneraLogo = ({ className = "w-10 h-10" }: { className?: string }) => {
  return (
    <div className={`relative ${className} flex items-center justify-center shrink-0 group`}>
      {/* Hexagonal Background Pattern */}
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm transform group-hover:rotate-12 transition-transform duration-700 ease-out">
        <defs>
          <linearGradient id="brandLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#270F59" />
            <stop offset="50%" stopColor="#7B6CD9" />
            <stop offset="100%" stopColor="#D288F2" />
          </linearGradient>
          <filter id="logoGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Decorative Hexagon Shell */}
        <path 
          d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z" 
          fill="#010D26" 
          stroke="url(#brandLogoGradient)" 
          strokeWidth="3.5"
          className="group-hover:stroke-[4.5] transition-all"
        />
        
        {/* Behavioral Data Points mapped in the logo */}
        <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(123,108,217,0.2)" strokeWidth="0.5" strokeDasharray="3 3" />
        
        {/* Animated Signal Paths */}
        <motion.path 
          d="M30 40 Q50 20 70 40" 
          fill="none" 
          stroke="#7B6CD9" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeDasharray="10 5" 
          opacity="0.6"
          animate={{ strokeDashoffset: [0, 15] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.path 
          d="M30 60 Q50 80 70 60" 
          fill="none" 
          stroke="#D288F2" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeDasharray="10 5" 
          opacity="0.4"
          animate={{ strokeDashoffset: [15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Cognera Core (Center Node) */}
        <path d="M45 45 L55 45 L55 55 L45 55 Z" fill="white" className="animate-pulse" />
        <circle cx="50" cy="50" r="1.5" fill="#010D26" />
        
        {/* Navigation / Search Node (Corner) */}
        <circle cx="80" cy="35" r="3" fill="#D288F2" filter="url(#logoGlow)" />
        <circle cx="20" cy="65" r="3" fill="#7B6CD9" opacity="0.8" />
        
        {/* Accent dots for engineering look */}
        <circle cx="50" cy="15" r="1.2" fill="white" opacity="0.5" />
        <circle cx="85" cy="50" r="1.2" fill="white" opacity="0.5" />
        <circle cx="50" cy="85" r="1.2" fill="white" opacity="0.5" />
        <circle cx="15" cy="50" r="1.2" fill="white" opacity="0.5" />
      </svg>
    </div>
  );
};
