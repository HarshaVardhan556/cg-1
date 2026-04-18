'use client';
import React from 'react';
import { motion } from 'framer-motion';

export const CogneraLogo = ({ className = "w-10 h-10" }: { className?: string }) => {
  return (
    <div className={`relative ${className} flex items-center justify-center shrink-0 group`}>
      {/* Dynamic Glow Background */}
      <div className="absolute inset-0 bg-[#7B6CD9]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl relative z-10 transition-transform duration-700 ease-out group-hover:scale-110">
        <defs>
          <linearGradient id="navLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F6EF7" />
            <stop offset="100%" stopColor="#D288F2" />
          </linearGradient>
          
          <filter id="crispGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <clipPath id="hexagonClip">
            <path d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z" />
          </clipPath>
        </defs>
        
        {/* Main Hexagon Shell */}
        <path 
          d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z" 
          fill="#060E1A" 
          stroke="url(#navLogoGradient)" 
          strokeWidth="3"
          className="group-hover:stroke-[4] transition-all duration-500"
        />
        
        {/* Inner Content Area */}
        <g clipPath="url(#hexagonClip)">
          {/* Swirling Paths representing Behavioral Signals */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ originX: '50px', originY: '50px' }}
          >
            {/* Outer Spiral */}
            <path 
              d="M50 20 A30 30 0 0 1 80 50" 
              fill="none" 
              stroke="#7B6CD9" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeDasharray="1 6"
              opacity="0.5"
            />
            {/* Middle Spiral */}
            <motion.path 
              d="M50 30 A20 20 0 0 0 30 50" 
              fill="none" 
              stroke="#D288F2" 
              strokeWidth="2" 
              strokeLinecap="round"
              opacity="0.6"
              animate={{ strokeDashoffset: [0, 20] }}
              strokeDasharray="4 4"
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            {/* Inner Spiral */}
            <path 
              d="M50 35 A15 15 0 0 1 65 50" 
              fill="none" 
              stroke="#4F6EF7" 
              strokeWidth="3" 
              strokeLinecap="round"
              opacity="0.7"
            />
          </motion.g>

          {/* Animated Data Nodes */}
          <motion.circle 
            cx="80" cy="50" r="2.5" 
            fill="white" 
            animate={{ opacity: [0.4, 1, 0.4] }} 
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.circle 
            cx="20" cy="50" r="2" 
            fill="#D288F2" 
            animate={{ scale: [1, 1.5, 1] }} 
            transition={{ duration: 3, repeat: Infinity }}
          />
        </g>

        {/* Central Search/Lens Icon (The Intelligence Core) */}
        <g transform="translate(50, 50)" filter="url(#crispGlow)">
          <circle cx="0" cy="0" r="7" stroke="white" strokeWidth="2" fill="rgba(6,14,26,0.8)" />
          <line x1="5" y1="5" x2="10" y2="10" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        
        {/* Subtle pulse ring */}
        <circle 
          cx="50" cy="50" r="45" 
          fill="none" 
          stroke="url(#navLogoGradient)" 
          strokeWidth="0.5" 
          opacity="0.2"
          className="group-hover:opacity-40 transition-opacity"
        />
      </svg>
    </div>
  );
};
