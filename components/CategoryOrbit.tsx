'use client'

import { useEffect, useRef } from 'react'
import { ShieldCheck } from 'lucide-react'

const categories = [
  { name: 'Entertainment', color: '#FF6B6B', size: 44, orbit: 160, speed: 25, startAngle: 0 },
  { name: 'Social',        color: '#4ECDC4', size: 36, orbit: 160, speed: 25, startAngle: 45 },
  { name: 'Productivity',  color: '#45B7D1', size: 40, orbit: 160, speed: 25, startAngle: 90 },
  { name: 'Gaming',        color: '#96CEB4', size: 34, orbit: 160, speed: 25, startAngle: 135 },
  { name: 'Finance',       color: '#FFEAA7', size: 38, orbit: 160, speed: 25, startAngle: 180 },
  { name: 'Health',        color: '#DDA0DD', size: 36, orbit: 160, speed: 25, startAngle: 225 },
  { name: 'Education',     color: '#98D8C8', size: 38, orbit: 160, speed: 25, startAngle: 270 },
  { name: 'Comms',         color: '#7B6CD9', size: 42, orbit: 160, speed: 25, startAngle: 315 },
  { name: 'Shopping',      color: '#F8A5C2', size: 32, orbit: 240, speed: 40, startAngle: 20 },
  { name: 'Travel',        color: '#6C5CE7', size: 34, orbit: 240, speed: 40, startAngle: 80 },
  { name: 'News',          color: '#A29BFE', size: 30, orbit: 240, speed: 40, startAngle: 140 },
  { name: 'Food',          color: '#FD79A8', size: 32, orbit: 240, speed: 40, startAngle: 200 },
  { name: 'Sports',        color: '#55EFC4', size: 34, orbit: 240, speed: 40, startAngle: 260 },
  { name: 'Tools',         color: '#74B9FF', size: 30, orbit: 240, speed: 40, startAngle: 320 },
  { name: 'Other',         color: '#B2BEC3', size: 28, orbit: 240, speed: 40, startAngle: 50 },
]

const innerCategories = categories.filter(c => c.orbit === 160)
const outerCategories = categories.filter(c => c.orbit === 240)

export default function CategoryOrbit() {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">

      {/* Glow behind orbit */}
      <div
        className="absolute w-[340px] h-[340px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(000,000,000,0.12) 0%, rgba(255, 255, 255, 0.08) 50%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <svg
        viewBox="-300 -300 600 600"
        className="w-full h-full max-w-[520px] max-h-[520px]"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="coreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#270F59" />
            <stop offset="100%" stopColor="#7B6CD9" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* ─── ORBITS (Static Constellation) ─── */}
        <circle
          r="160" fill="none"
          stroke="rgba(123,108,217,0.1)" strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle
          r="240" fill="none"
          stroke="rgba(123,108,217,0.05)" strokeWidth="0.5"
        />

        {/* ─── CORE ─── */}
        <circle r="70" fill="rgba(123,108,217,0.05)" />
        <circle r="50" fill="rgba(123,108,217,0.12)" />
        <circle r="32" fill="url(#coreGradient)" filter="url(#glow)" />
        <text x="0" y="-4" textAnchor="middle" fill="white" fontFamily="monospace" fontWeight="bold" fontSize="15">15</text>
        <text x="0" y="12" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontFamily="monospace" fontSize="7">categories</text>

        {/* ─── INNER ORBIT ORBS ─── */}
        <g>
          {innerCategories.map((cat, i) => {
            const angle = (cat.startAngle * Math.PI) / 180
            const x = Math.cos(angle) * cat.orbit
            const y = Math.sin(angle) * cat.orbit
            const r = cat.size / 2
            return (
              <g key={cat.name} transform={`translate(${x}, ${y})`}>
                <circle r={r + 1} fill={`${cat.color}10`} stroke={cat.color} strokeWidth="0.8" opacity="0.6" />
                <circle r={3} fill={cat.color} style={{ animation: 'pulseGlow 4s ease-in-out infinite', animationDelay: `${i * 0.2}s` }} />
                <text y={r + 10} textAnchor="middle" fill={cat.color} fontFamily="monospace" fontSize="7" fontWeight="600" opacity="0.4">
                  {cat.name}
                </text>
              </g>
            )
          })}
        </g>

        {/* ─── OUTER ORBIT ORBS ─── */}
        <g>
          {outerCategories.map((cat, i) => {
            const angle = (cat.startAngle * Math.PI) / 180
            const x = Math.cos(angle) * cat.orbit
            const y = Math.sin(angle) * cat.orbit
            const r = cat.size / 2
            return (
              <g key={cat.name} transform={`translate(${x}, ${y})`}>
                <circle r={r} fill={`${cat.color}08`} stroke={cat.color} strokeWidth="0.5" opacity="0.3" />
                <circle r={2} fill={cat.color} opacity="0.5" />
              </g>
            )
          })}
        </g>

        {/* ─── DATA STREAMS (Subtle Pulse) ─── */}
        <path
          d="M -160,0 Q -80,-80 0,0 Q 80,80 160,0"
          fill="none" stroke="rgba(123,108,217,0.2)"
          strokeWidth="0.5"
          className="animate-pulse"
        />
        <path
          d="M 0,-160 Q 80,-80 0,0 Q -80,80 0,160"
          fill="none" stroke="rgba(210,136,242,0.25)"
          strokeWidth="1" strokeDasharray="1000"
          style={{ animation: 'dataStream 5s ease-in-out 1.8s infinite', strokeDashoffset: '1000' }}
        />
      </svg>

      {/* ─── FLOATING BADGES ─── */}
      <div
        className="absolute bottom-6 left-4 flex items-center gap-2 rounded-xl px-3 py-2 border"
        style={{ background: 'rgba(1,13,38,0.92)', borderColor: 'rgba(123,108,217,0.35)' }}
      >
        <ShieldCheck className="text-[#55EFC4]" size={14} />
        <span className="text-xs font-mono text-white/70">Zero PII</span>
      </div>

      <div
        className="absolute top-6 right-4 flex items-center gap-2 rounded-xl px-3 py-2 border"
        style={{ background: 'rgba(1,13,38,0.92)', borderColor: 'rgba(123,108,217,0.35)' }}
      >
        <span className="relative flex h-2 w-2">
          <span
            className="absolute inset-0 rounded-full bg-[#55EFC4]"
            style={{ animation: 'pulseGlow 2s ease-in-out infinite' }}
          />
          <span className="relative h-2 w-2 rounded-full bg-[#55EFC4]" />
        </span>
        <span className="text-xs font-mono text-white/70">500M+ Sessions</span>
      </div>
    </div>
  )
}
