/** @type {import('tailwindcss').Config} */

/*
 * Design tokens extracted directly from the reference site (selfkind.app).
 * Fonts: Playfair Display (serif display) + Montserrat (sans body) — both
 * open-source Google Fonts. Palette: warm cream surfaces, muted slate accent,
 * soft "calm blue" range, plus the two brand link accents (purple / blue).
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm off-white / cream surfaces (page + alternating sections)
        cream: {
          50: '#fdfdfb',
          100: '#f9f9f6', // primary page background
          200: '#f0eeea', // alternating section background
          300: '#ebebe7',
          400: '#e2e2de',
        },
        // Muted slate — the brand "theme-color" (#4a5a6a) and its range
        slate: {
          DEFAULT: '#4a5a6a',
          50: '#f3f5f7',
          100: '#e3e8ec',
          200: '#c6d0d8',
          300: '#9fb0bd',
          400: '#6f8194',
          500: '#4a5a6a', // brand slate
          600: '#3a4756',
          700: '#2b3540',
          800: '#212b34',
          900: '#161d24',
        },
        // Soft "calm" blues observed in section gradients
        calm: {
          100: '#d2dce8',
          200: '#aec1d6',
          300: '#6f8194',
        },
        // Ink / text tones
        ink: {
          DEFAULT: '#161616',
          soft: '#3a3a3a',
          muted: '#595958',
        },
        // Brand link accents (extracted from anchor colors)
        brand: {
          purple: '#792b6d',
          blue: '#2b73c3',
        },
      },
      fontFamily: {
        // Headings — elegant serif
        display: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        // Body — clean grotesque sans
        sans: ['Montserrat', 'system-ui', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.18em', // wide tracking used for the "skin · mind · body" lockup
      },
      maxWidth: {
        content: '1100px', // observed content column width
        prose: '68ch',
      },
      borderRadius: {
        card: '0.5rem',
      },
      boxShadow: {
        soft: '0 12px 40px -24px rgba(42, 53, 64, 0.45)',
        card: '0 18px 50px -28px rgba(42, 53, 64, 0.5)',
        lift: '0 24px 60px -28px rgba(42, 53, 64, 0.55)',
        chat: '0 24px 60px -16px rgba(42, 53, 64, 0.45)',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-dot': {
          '0%, 80%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '40%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        float: 'float 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
