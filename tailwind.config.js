export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#102A43',
          dark: '#0B1F33',
          light: '#1E3A5F',
          soft: '#EFF6FF',
        },
        accent: {
          DEFAULT: '#FACC15',
          hover: '#EAB308',
          active: '#CA8A04',
        },
        visual: {
          DEFAULT: '#7C3AED',
          soft: '#F5F3FF',
          border: '#DDD6FE',
          dark: '#5B21B6',
        },
        auditori: {
          DEFAULT: '#059669',
          soft: '#ECFDF5',
          border: '#A7F3D0',
          dark: '#065F46',
        },
        kinestetik: {
          DEFAULT: '#EA580C',
          soft: '#FFF7ED',
          border: '#FED7AA',
          dark: '#9A3412',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(16, 42, 67, 0.12)',
        card: '0 12px 32px -16px rgba(16, 42, 67, 0.16)',
        cta: '0 10px 24px -10px rgba(234, 179, 8, 0.55)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideInFromRight: {
          '0%': { opacity: '0', transform: 'translateX(28px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInFromLeft: {
          '0%': { opacity: '0', transform: 'translateX(-28px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.65)' },
          '70%': { opacity: '1', transform: 'scale(1.12)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.94) translateY(12px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-7px)' },
          '40%': { transform: 'translateX(7px)' },
          '60%': { transform: 'translateX(-5px)' },
          '80%': { transform: 'translateX(5px)' },
        },
        confettiFall: {
          '0%': { opacity: '1', transform: 'translateY(-12px) rotate(0deg) scale(1)' },
          '80%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translateY(280px) rotate(540deg) scale(0.7)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s ease-out both',
        float: 'float 4.5s ease-in-out infinite',
        slideInFromRight: 'slideInFromRight 0.35s ease-out both',
        slideInFromLeft: 'slideInFromLeft 0.35s ease-out both',
        popIn: 'popIn 0.25s ease-out both',
        scaleIn: 'scaleIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        shake: 'shake 0.4s ease-in-out',
        confettiFall: 'confettiFall 2.2s ease-out forwards',
      },
    },
  },
  plugins: [],
};