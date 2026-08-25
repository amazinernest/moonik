/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#E07A1E", // Moonnik Warm Amber / Orange
          primaryHover: "#C86813",
          secondary: "#2B5A88", // Moonnik Steel Blue
          secondaryHover: "#1E4468",
          secondaryLight: "#EBF3FA",
          dark: "#0F172A",
          darkCard: "#1E293B",
          accent: "#D97706",
          bg: "#FAFAFA",
          cardBg: "#FFFFFF",
          subtle: "#F1F5F9",
          border: "#E2E8F0",
          muted: "#64748B",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Noto Serif', 'Georgia', 'serif'],
        heading: ['Onest', 'Geist', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 20px 40px -15px rgba(15, 23, 42, 0.07)',
        'premium-hover': '0 30px 60px -15px rgba(15, 23, 42, 0.12)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      },
      letterSpacing: {
        tightest: '-0.035em',
        eyebrow: '0.15em',
      }
    },
  },
  plugins: [],
}
