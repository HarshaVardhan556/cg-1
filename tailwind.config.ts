import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ─── Auxia-inspired Cognera Design System ───
        'cream': '#F0EFE3',           // Page background
        'cream-alt': '#F5F4EC',       // Alternate section bg
        'cream-card': '#FFFFFF',      // Cards
        'royal': '#0B4FFF',           // Primary accent blue
        'royal-dark': '#0040D4',      // Hover state
        'navy': '#0D1B3E',            // Dark CTA section
        'ink': '#0D0D0D',             // Headlines
        'body': '#4A4A4A',            // Body copy
        'muted': '#888888',           // Labels, captions
        'warm-border': '#E2E1D3',     // Borders, dividers
        'warm-hover': '#E8E7DA',      // Hover bg
      },
      fontFamily: {
        display: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'JetBrains Mono', 'Consolas', 'monospace'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      boxShadow: {
        'auxia': '0 6px 13px 0 rgba(0,0,0,0.18), 0 25px 25px 0 rgba(0,0,0,0.14)',
        'auxia-sm': '0 2px 8px 0 rgba(0,0,0,0.06)',
        'auxia-md': '0 4px 20px 0 rgba(0,0,0,0.08)',
        'royal': '0 4px 20px rgba(11,79,255,0.25)',
      },
      animation: {
        'scroll-left': 'scrollLeft 55s linear infinite',
        'flow-line': 'flowLine 2s ease-in-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        scrollLeft: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-33.333%)' },
        },
        flowLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
