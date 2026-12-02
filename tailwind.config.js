/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#f0f6fc',
        ink2: '#c9d1d9',
        ink3: '#8b949e',
        ink4: '#6e7681',
        muted: '#94a3b8',
        faint: '#64748b',
        paper: '#070c18',
        surface: '#0d1527',
        surface2: '#131f38',
        surface3: '#182747',
        line: '#1e2e4f',
        line2: '#16223b',
        accent: {
          DEFAULT: '#06b6d4',
          soft: 'rgba(6, 182, 212, 0.12)',
          hover: '#22d3ee',
          glow: 'rgba(6, 182, 212, 0.28)',
        },
        teal: {
          DEFAULT: '#14b8a6',
          soft: 'rgba(20, 184, 166, 0.12)',
          hover: '#2dd4bf',
        },
        cyan: {
          DEFAULT: '#06b6d4',
          soft: 'rgba(6, 182, 212, 0.12)',
        },
        violet: {
          DEFAULT: '#38bdf8',
          soft: 'rgba(56, 189, 248, 0.12)',
        },
        good: {
          DEFAULT: '#10b981',
          soft: 'rgba(16, 185, 129, 0.12)',
        },
        warn: {
          DEFAULT: '#f59e0b',
          soft: 'rgba(245, 158, 11, 0.12)',
        },
        bad: {
          DEFAULT: '#f43f5e',
          soft: 'rgba(244, 63, 94, 0.12)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        xs: '6px',
        sm: '8px',
        DEFAULT: '12px',
        md: '16px',
        lg: '20px',
        xl: '24px',
        '2xl': '32px',
      },
      boxShadow: {
        soft: '0 12px 40px rgba(0, 0, 0, 0.45)',
        glow: '0 0 35px rgba(6, 182, 212, 0.2)',
        card: '0 10px 30px -10px rgba(2, 6, 23, 0.7), 0 0 0 1px rgba(30, 46, 79, 0.8)',
        'card-hover': '0 20px 40px -12px rgba(6, 182, 212, 0.15), 0 0 0 1px rgba(6, 182, 212, 0.35)',
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-line': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.85' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up .4s cubic-bezier(.16,1,.3,1) both',
        float: 'float 6s ease-in-out infinite',
        'pulse-line': 'pulse-line 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
