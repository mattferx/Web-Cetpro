/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,svelte,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        serif:   ['"DM Serif Display"', 'Georgia', 'serif'],
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
      },
      colors: {
        // ── Institutional navy (primary) ──────────────────────────
        navy: {
          50:  '#f0f2f7',
          100: '#dde2ee',
          200: '#bbc5dd',
          300: '#8fa0c6',
          400: '#6378ac',
          500: '#445a94',
          600: '#35477a',
          700: '#293963',
          800: '#1c2848',  // main navy
          900: '#101830',
          950: '#080f1e',  // deepest navy
        },
        // ── Muted academic gold (accent) ─────────────────────────
        gold: {
          50:  '#fdf9ee',
          100: '#f9f0d0',
          200: '#f1dc9a',
          300: '#e7c45f',
          400: '#C9A84C',  // main gold — muted, elegant
          500: '#b8922e',
          600: '#9a7520',
          700: '#7a5b17',
          800: '#5e4411',
          900: '#3e2d0b',
        },
        // ── Warm off-white stone (backgrounds) ───────────────────
        stone: {
          50:  '#FAFAF8',  // body bg
          100: '#F5F3EF',  // section alt bg
          200: '#EBE8E0',
          300: '#D6D1C6',
          400: '#B8B2A4',
          500: '#8E8779',
          600: '#6B6459',
          700: '#4D4840',
          800: '#302C27',
          900: '#1A1815',
        },
        // ── Keep brand for Sanity CMS schema backward compat ────
        brand: {
          50:  '#f0f2f7',
          100: '#dde2ee',
          700: '#293963',
          800: '#1c2848',
          900: '#101830',
          950: '#080f1e',
        },
        // ── Keep accent for Sanity CMS schema backward compat ───
        accent: {
          400: '#e7c45f',
          500: '#C9A84C',
          600: '#b8922e',
        },
        laurel: {
          50:  '#f3f6f3',
          600: '#4a6b4a',
          700: '#3c553c',
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      letterSpacing: {
        'widest2': '0.2em',
        'widest3': '0.3em',
      },
      lineHeight: {
        'tight2': '1.05',
      },
      animation: {
        'fade-in-up':  'fadeInUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':     'fadeIn 0.5s ease-out both',
        'ticker':      'ticker 30s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        'subtle': '0 1px 4px rgba(0,0,0,0.06)',
        'lift':   '0 8px 32px rgba(0,0,0,0.10)',
        'deep':   '0 24px 64px rgba(0,0,0,0.18)',
      },
    },
  },
  plugins: [],
};
