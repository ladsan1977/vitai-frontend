/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta principal extraída de tu mockup
        primary: {
          50: '#f0fdfa', // teal-50 del mockup
          100: '#ccfbf1', // teal-100
          200: '#99f6e4', // teal-200
          300: '#5eead4', // teal-300 (border dropzone)
          400: '#2dd4bf', // teal-400 (hover dropzone)
          500: '#14b8a6', // teal-500
          600: '#0d9488', // teal-600 (header principal)
          700: '#0f766e', // teal-700
          800: '#115e59', // teal-800 (texto headers)
          900: '#134e4a', // teal-900
        },
        // Verde emerald para gradientes y CTAs
        emerald: {
          50: '#ecfdf5', // emerald-50 del mockup
          100: '#d1fae5', // emerald-100
          200: '#a7f3d0', // emerald-200 (borders)
          300: '#6ee7b7', // emerald-300
          400: '#34d399', // emerald-400
          500: '#10b981', // emerald-500
          600: '#059669', // emerald-600 (gradientes)
          700: '#047857', // emerald-700 (hover gradientes)
          800: '#065f46', // emerald-800 (texto)
          900: '#064e3b', // emerald-900
        },
        // Verde para el gradiente del header
        green: {
          600: '#16a34a', // green-600 (final del gradiente header)
          700: '#15803d', // green-700 (hover)
        },
        // Colores para scoring nutricional
        score: {
          excellent: '#059669', // 8-10 puntos (emerald-600)
          good: '#0d9488', // 6-7 puntos (teal-600)
          fair: '#f59e0b', // 4-5 puntos (amber-500)
          poor: '#ef4444', // 1-3 puntos (red-500)
        },
      },
      // Gradientes personalizados del mockup
      backgroundImage: {
        'header-gradient': 'linear-gradient(to right, #0d9488, #059669, #16a34a)',
        'button-gradient': 'linear-gradient(to right, #059669, #16a34a)',
        'upload-gradient': 'linear-gradient(to bottom right, #f0fdfa, #ffffff)',
      },
      // Animaciones del mockup
      animation: {
        'slide-up': 'slideUp 0.6s cubic-bezier(.22,.9,.35,1) forwards',
        'slide-down': 'slideDown 0.6s cubic-bezier(.22,.9,.35,1) forwards',
      },
      keyframes: {
        slideUp: {
          from: { transform: 'translateY(0)', opacity: '1' },
          to: { transform: 'translateY(-20px)', opacity: '0' },
        },
        slideDown: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
