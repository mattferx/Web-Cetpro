/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,svelte,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#f4f5fe',
          100: '#e8ebfd',
          200: '#cdd4fa',
          300: '#a0adf5',
          400: '#7082e6',
          500: '#445ad4',
          600: '#3446b3',
          700: '#283888', // Royal blue matching the logo
          800: '#23327c',
          900: '#1c2866', // Deep blue matching the logo
        },
        laurel: {
          50:  '#f3f6f3',
          100: '#e3ebe3',
          200: '#ccdccc',
          300: '#a9c2a9',
          400: '#83a483',
          500: '#608660',
          600: '#4a6b4a', // Muted green matching the logo
          700: '#3c553c',
          800: '#314431',
          900: '#293829',
        },
        accent: {
          400: '#fbbf24', // Academic gold
          500: '#eab308', // Bright gold matching the logo
          600: '#ca8a04',
          700: '#a16207',
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
        'fade-in':    'fadeIn 0.5s ease-out both',
        'scale-in':   'scaleIn 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'slide-down': 'slideDown 0.3s ease-out both',
        'float':      'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideDown: {
          '0%':   { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass':  '0 4px 20px rgba(0, 0, 0, 0.05)',
        'glow':   '0 4px 12px rgba(3, 74, 158, 0.15)',
        'glow-accent': '0 4px 12px rgba(217, 119, 6, 0.15)',
        'card':   '0 2px 12px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 10px 30px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};
