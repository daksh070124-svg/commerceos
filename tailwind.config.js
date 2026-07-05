/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#05060A',
        surface: '#0B0E17',
        'surface-raised': '#11162299',
        line: '#1D2333',
        ink: '#F4F6FB',
        muted: '#8B93A7',
        faint: '#5A6178',
        electric: {
          400: '#5FA0FF',
          500: '#3D8BFF',
          600: '#2563EB',
        },
        violet: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        cyan: {
          300: '#8FF7FF',
          400: '#4CF3FF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, #1D233340 1px, transparent 1px), linear-gradient(to bottom, #1D233340 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgba(61,139,255,0.18), transparent 60%)',
        'aurora':
          'linear-gradient(115deg, #3D8BFF 0%, #8B5CF6 45%, #4CF3FF 100%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(61,139,255,0.45)',
        'glow-violet': '0 0 40px -8px rgba(139,92,246,0.45)',
        glass: '0 8px 32px rgba(0,0,0,0.35)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
