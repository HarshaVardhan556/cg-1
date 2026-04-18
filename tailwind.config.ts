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
        // ─── Terminal Industries Design System ───
        'electric-lime':    '#AAFF00',  // Terminal Industries primary CTA
        'deep-dark':        '#0A0F1E',  // Deep navy background
        'section-light':    '#F5F4F0',  // Terminal off-white section bg
        'section-dark':     '#051525',  // Terminal dark teal section bg

        // ─── Cognera Brand ───
        'midnight-navy':    '#0A0F1E',
        'iridescent-pearl': '#F8FAFB',
        'luminous-emerald': '#10B981',
        'warm-gold':        '#F59E0B',
        'soft-slate':       '#64748B',

        // Brand aliases
        'brand-emerald':  '#10B981',
        'brand-gold':     '#F59E0B',
        'brand-navy':     '#0A0F1E',
        'brand-lime':     '#AAFF00',

        // Light sections
        'light-bg':       '#F5F4F0',
        'light-card':     '#FFFFFF',
        'light-border':   '#E2E8F0',
        'light-text':     '#0A0F1E',
        'light-muted':    '#64748B',

        // Legacy
        'brand-pink':     '#D288F2',
        'brand-violet':   '#7B6CD9',
        'brand-electric': '#10B981',
        'brand-slate':    '#1E293B',
        'brand-creme':    '#F8FAFB',
        'brand-purple':   '#270F59',

        cognera: {
          bg:         '#0A0F1E',
          'bg-soft':  '#0F1A2E',
          primary:    '#10B981',
          secondary:  '#AAFF00',
          accent:     '#F59E0B',
          text:       '#F8FAFB',
          'text-sec': '#64748B',
          muted:      '#94A3B8',
          border:     '#1A2540',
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
