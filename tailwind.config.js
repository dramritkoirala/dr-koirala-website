/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Editorial navy — deep, refined, not the cliché bright clinic blue
        navy: {
          50:  '#f3f6fb',
          100: '#e3eaf4',
          200: '#c4d2e6',
          300: '#94afd1',
          400: '#5f83b5',
          500: '#3e639a',
          600: '#2f4d80',
          700: '#283f68',
          800: '#1f3253',
          900: '#0e1d3a',
          950: '#070f22',
        },
        // Warm museum gold — restrained, never blingy
        gold: {
          50:  '#fbf8ef',
          100: '#f5edd1',
          200: '#ecd9a0',
          300: '#dfbf6b',
          400: '#cda347',
          500: '#b88a32',
          600: '#9c6f29',
          700: '#7d5524',
          800: '#5e4020',
          900: '#3f2c19',
        },
        ivory: {
          50:  '#fdfcf9',
          100: '#faf7f0',
          200: '#f3ede0',
        },
        ink: '#0a0f1e',
      },
      fontFamily: {
        // Distinctive editorial serif + a refined sans
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body:    ['var(--font-body)',    'system-ui', 'sans-serif'],
        mono:    ['ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '0.18em',
      },
      maxWidth: {
        '8xl': '88rem',
        prose: '68ch',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) both',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: 0, transform: 'translateY(18px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
