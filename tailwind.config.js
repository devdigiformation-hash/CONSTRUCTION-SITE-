/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        buildright: {
          darkest: '#03080F',
          navy: '#06101D',
          midnight: '#081A2C',
          dark: '#0B1E32',
          slate: '#18324A',
          steel: '#94A3B8',
          bronze: '#B68C56',
          bronzeLight: '#C99E68',
          gold: '#D4AF37',
          champagne: '#D7BC92',
          ivory: '#F4F3EF',
          lime: '#C8EB39',
        }
      },
      fontFamily: {
        display: ['Cinzel', 'Outfit', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-bronze': '0 0 35px -5px rgba(182, 140, 86, 0.35)',
        'glow-gold': '0 0 40px -5px rgba(212, 175, 55, 0.4)',
        'glow-navy': '0 10px 40px -10px rgba(8, 26, 44, 0.8)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'bronze-shimmer': 'linear-gradient(135deg, #B68C56 0%, #E5D3B3 50%, #B68C56 100%)',
      }
    },
  },
  plugins: [],
}
