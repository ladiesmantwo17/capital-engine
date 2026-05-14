/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'app-bg': '#06060b',
        'card-bg': '#0c0c15',
        'card-border': 'rgba(201,168,76,0.15)',
        'gold': '#c9a84c',
        'gold-light': '#e8c97a',
        'gold-dark': '#a07c2a',
        'text-primary': '#f0ede6',
        'text-muted': '#6a6878',
        'text-dim': '#3a3848',
        'blue-accent': '#4a8fff',
        'green-accent': '#4ade80',
        'red-accent': '#f87171',
      },
      fontFamily: {
        sans: ['"Noto Sans KR"', '"Pretendard"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'spin-reverse': 'spin 12s linear infinite reverse',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #e8c97a 0%, #c9a84c 50%, #a07c2a 100%)',
        'card-gradient': 'linear-gradient(180deg, #0c0c15 0%, #08080f 100%)',
        'glow-gold': 'radial-gradient(ellipse at center, rgba(201,168,76,0.15) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}
