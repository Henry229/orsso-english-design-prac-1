/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Sans KR', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
        dark: {
          900: '#05050A',
          800: '#0F1016',
          700: '#1A1B23',
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'beam': 'beam 10s linear infinite',
      },
      keyframes: {
        beam: {
          '0%': { transform: 'translateX(-100%) translateY(100%)' },
          '100%': { transform: 'translateX(100%) translateY(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
