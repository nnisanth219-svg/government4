/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cc-bg': '#FAFAF9',
        'cc-bg-secondary': '#F5F5F4',
        'cc-bg-card': '#FFFFFF',
        'cc-slate': '#1C1C1C',
        'cc-slate-light': '#525252',
        'cc-slate-muted': '#A8A29E',
        'cc-primary': '#7C3AED',
        'cc-primary-dark': '#6D28D9',
        'cc-primary-light': '#F3E8FF',
        'cc-accent': '#10B981',
        'cc-accent-dark': '#059669',
        'cc-accent-light': '#D1FAE5',
        'cc-danger': '#DC2626',
        'cc-danger-light': '#FEE2E2',
        'cc-warning': '#F59E0B',
        'cc-warning-light': '#FEF3C7',
        'cc-divider': '#E5E5E5',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      fontSize: {
        '2xs': '0.65rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(28, 28, 28, 0.04)',
        'card-hover': '0 8px 40px rgba(28, 28, 28, 0.08)',
        'primary-glow': '0 4px 14px rgba(124, 58, 237, 0.25)',
        'search': '0 2px 12px rgba(28, 28, 28, 0.04)',
      },
      animation: {
        'fade-up': 'fadeSlideUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-left': 'fadeSlideLeft 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-right': 'fadeSlideRight 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-red': 'pulseRed 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};