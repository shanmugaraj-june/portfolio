/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#080a0e',
          900: '#0d1117',
          800: '#161b25',
          700: '#1e2533',
          600: '#252d3d',
        },
        chalk: {
          50: '#f8f9fb',
          100: '#eef0f4',
          200: '#d8dce6',
          300: '#b4bbc9',
          400: '#8892a4',
          500: '#606b7e',
        },
        ember: {
          400: '#f97316',
          500: '#ea580c',
          600: '#c2410c',
        },
        steel: {
          300: '#94a3b8',
          400: '#64748b',
          500: '#475569',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'cursor-blink': 'blink 1.1s step-end infinite',
        'progress': 'progress 1.4s ease forwards',
        'slide-right': 'slideRight 0.8s ease forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        progress: {
          from: { width: '0%' },
          to: { width: 'var(--progress-width)' },
        },
        slideRight: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
