/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        forge: {
          bg: '#0A0A0F',
          surface: '#111118',
          card: '#16161F',
          border: '#1E1E2E',
          accent: '#6C63FF',
          glow: '#8B83FF',
          amber: '#F59E0B',
          emerald: '#10B981',
          red: '#EF4444',
        }
      },
      boxShadow: {
        'glow-sm': '0 0 12px rgba(108,99,255,0.25)',
        'glow': '0 0 24px rgba(108,99,255,0.35)',
        'glow-lg': '0 0 48px rgba(108,99,255,0.4)',
      }
    },
  },
  plugins: [],
}
