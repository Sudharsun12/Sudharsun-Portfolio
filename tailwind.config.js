/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary-blue': '#2563EB',
        'electric-blue': '#3B82F6',
        'accent-magenta': '#D946EF',
        'secondary-pink': '#EC4899',
        'dark-bg': '#030712',
        'secondary-bg': '#0F172A',
        'glass-bg': 'rgba(15, 23, 42, 0.75)',
        'glass-border': 'rgba(59, 130, 246, 0.18)',
        'primary-text': '#F8FAFC',
        'secondary-text': '#CBD5E1',
        'muted-text': '#94A3B8',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(37, 99, 235, 0.4)',
        'glow-electric': '0 0 30px -5px rgba(59, 130, 246, 0.5)',
        'glow-magenta': '0 0 25px -5px rgba(217, 70, 239, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #2563EB 0%, #3B82F6 50%, #D946EF 100%)',
        'button-gradient': 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
        'button-hover': 'linear-gradient(135deg, #2563EB 0%, #D946EF 100%)',
        'divider-gradient': 'linear-gradient(90deg, #3B82F6 0%, #EC4899 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(15,23,42,0.85) 0%, rgba(30,41,59,0.7) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'gradient': 'gradientShift 8s ease infinite',
        'glow': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        gradientShift: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
