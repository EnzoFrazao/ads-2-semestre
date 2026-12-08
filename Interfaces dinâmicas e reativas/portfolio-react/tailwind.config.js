/** @type {import('tailwindcss').Config} */
export default {
  // O Tailwind só gera as classes que encontra nestes arquivos.
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Tokens do protótipo no Figma.
      colors: {
        neon: '#00ff87',
        cyan: '#00d4ff',
        void: '#05050f',
        surface: '#0d0d1a',
        card: '#111128',
        borda: '#1e1e40',
        muted: '#3a3a6a',
        fg: '#e8e8ff',
        'fg-dim': '#8888bb',
      },
      fontFamily: {
        display: ['"Orbitron Variable"', 'sans-serif'],
        body: ['"Inter Variable"', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'monospace'],
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 1px)' },
          '40%': { transform: 'translate(2px, -1px)' },
          '60%': { transform: 'translate(-1px, 2px)' },
          '80%': { transform: 'translate(1px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        blink: 'blink 1s infinite',
        'fade-up': 'fade-up 0.6s ease both',
        glitch: 'glitch 0.3s infinite',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
