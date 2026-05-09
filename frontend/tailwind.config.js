/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        garmin: {
          bg: '#08080f',
          card: '#111119',
          'card-hover': '#181826',
          border: '#1d1d35',
          primary: '#e8e8f0',
          muted: '#7070a0',
          recovery: '#22c55e',
          sleep: '#818cf8',
          strain: '#f97316',
          red: '#ef4444',
          amber: '#f59e0b',
          blue: '#3b82f6',
          purple: '#8b5cf6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
  safelist: [
    'text-garmin-recovery',
    'text-garmin-sleep',
    'text-garmin-strain',
    'text-garmin-red',
    'text-garmin-amber',
    'text-garmin-blue',
    'text-garmin-purple',
  ],
};
