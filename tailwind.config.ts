import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.ts'],
  darkMode: 'class',
  // Hover styles apply only where a real pointer can hover. Stops cards zooming when a finger rests on them while scrolling.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        // Modern Ember palette
        night: { DEFAULT: '#0B0A14', 2: '#14121F', 3: '#1D1A2B' },
        ember: { DEFAULT: '#FF6A00', deep: '#C2410C', soft: '#FFE1CC' },
        apricot: '#FF9E5E',
        cream: '#FFF4EC',
        lilac: { DEFAULT: '#C9B6FF', soft: '#EFE8FF' },
        violet: '#7C3AED',
        // Theme-aware tokens (see globals.css)
        bg: 'rgb(var(--bg) / <alpha-value>)',
        'bg-alt': 'rgb(var(--bg-alt) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      fontSize: {
        hero: ['clamp(3rem, 9vw, 7.25rem)', { lineHeight: '0.98', letterSpacing: '-0.045em' }],
        h1: ['clamp(2.5rem, 6.4vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.04em' }],
        h2: ['clamp(2rem, 4.6vw, 3.6rem)', { lineHeight: '1.06', letterSpacing: '-0.035em' }],
        h3: ['clamp(1.3rem, 2vw, 1.6rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        lead: ['clamp(1.05rem, 1.5vw, 1.25rem)', { lineHeight: '1.65' }],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      boxShadow: {
        card: '0 1px 2px rgb(11 10 20 / 0.04), 0 12px 32px -12px rgb(11 10 20 / 0.14)',
        lift: '0 2px 4px rgb(11 10 20 / 0.06), 0 28px 60px -20px rgb(11 10 20 / 0.28)',
        glow: '0 10px 40px -10px rgb(255 106 0 / 0.55)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'marquee-rev': { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
        'aurora-a': { '0%': { transform: 'translate3d(0,0,0) scale(1)' }, '50%': { transform: 'translate3d(8%,6%,0) scale(1.12)' }, '100%': { transform: 'translate3d(-4%,10%,0) scale(1)' } },
        'aurora-b': { '0%': { transform: 'translate3d(0,0,0) scale(1.05)' }, '50%': { transform: 'translate3d(-10%,-6%,0) scale(0.95)' }, '100%': { transform: 'translate3d(4%,-10%,0) scale(1.1)' } },
        'aurora-c': { '0%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(-12%,8%,0)' }, '100%': { transform: 'translate3d(6%,-4%,0)' } },
      },
      animation: {
        marquee: 'marquee 48s linear infinite',
        'marquee-rev': 'marquee-rev 48s linear infinite',
        'marquee-slow': 'marquee 70s linear infinite',
        'aurora-a': 'aurora-a 26s ease-in-out infinite alternate',
        'aurora-b': 'aurora-b 32s ease-in-out infinite alternate',
        'aurora-c': 'aurora-c 38s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
}
export default config
