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
        // Brand Palette (User Provided)
        'brand-pink':     '#D288F2',
        'brand-violet':   '#7B6CD9',
        'brand-electric': '#0511F2',
        'brand-slate':    '#344859',
        'brand-creme':    '#FCFBF7',
        'brand-navy':     '#1A2D3C', // Deep slate for section depth

        // Light section palette
        'light-bg':     '#FCFBF7', // Matches brand-creme
        'light-card':   '#FFFFFF',
        'light-border': '#E2E8F0',
        'light-text':   '#0F172A',
        'light-muted':  '#64748B',

        // Category accent colors
        'cat-entertain': '#FF6B6B',
        'cat-social':    '#4ECDC4',
        'cat-product':   '#45B7D1',
        'cat-gaming':    '#96CEB4',
        'cat-finance':   '#FFEAA7',
        'cat-health':    '#DDA0DD',
        'cat-edu':       '#98D8C8',

        // Legacy (keep so existing classes don't break)
        cognera: {
          bg:         '#FAFAFA',
          'bg-soft':  '#F3F7FF',
          primary:    '#7B6CD9',
          secondary:  '#23518C',
          text:       '#0F0F23',
          'text-sec': '#475569',
          muted:      '#94A3B8',
          border:     '#E8E8F0',
        }
      },
      fontFamily: {
        display: ['var(--font-jakarta)', 'sans-serif'],
        body:    ['var(--font-inter)', 'sans-serif'],
        serif:   ['var(--font-playfair)', 'Georgia', 'serif'],
        mono:    ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      boxShadow: {
        'premium':     '0 10px 30px rgba(0,0,0,0.08)',
        'hero-ui':     '0 30px 80px rgba(0,0,0,0.12)',
        'brand-glow':  '0 0 32px rgba(123,108,217,0.4)',
        'brand-glow2': '0 8px 32px rgba(123,108,217,0.25)',
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'pulse-glow':  'pulseGlow 3s ease-in-out infinite',
        'orbit-spin':  'orbitSpin 25s linear infinite',
        'orbit-rev':   'orbitSpin 40s linear infinite reverse',
        'shimmer':     'shimmer 3s linear infinite',
        'data-stream': 'dataStream 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%':      { opacity: '0.8', transform: 'scale(1.05)' },
        },
        orbitSpin: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        dataStream: {
          '0%':   { strokeDashoffset: '1000', opacity: '0' },
          '10%':  { opacity: '1' },
          '90%':  { opacity: '1' },
          '100%': { strokeDashoffset: '0', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
