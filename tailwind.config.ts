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
        cognera: {
          bg: '#FAF9F6',
          'bg-soft': '#F3F7FF',
          primary: '#4F46E5',
          secondary: '#3B82F6',
          text: '#0B1220',
          'text-sec': '#475569',
          muted: '#94A3B8',
          border: '#E5E7EB',
        }
      },
      fontFamily: {
        display: ['var(--font-jakarta)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      boxShadow: {
        'premium': '0 10px 30px rgba(0,0,0,0.08)',
        'hero-ui': '0 30px 80px rgba(0,0,0,0.12)',
      }
    },
  },
  plugins: [],
};
export default config;
