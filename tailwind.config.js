/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF3F8',
          100: '#D9E4EE',
          200: '#B3C9DD',
          600: '#1D3D5C',
          700: '#163551',
          800: '#123048',
          900: '#0F2A44',
          950: '#0A1D30',
        },
        teal: {
          50: '#E6FAF7',
          100: '#C2F2EB',
          200: '#8AE6DA',
          400: '#2CD3BD',
          500: '#00BFA6',
          600: '#00A18C',
          700: '#008371',
        },
        grey: {
          50: '#F6F8FA',
          100: '#F1F4F7',
          200: '#E5EAEE',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 6px 24px -6px rgba(15, 42, 68, 0.08), 0 2px 8px -2px rgba(15, 42, 68, 0.05)',
        lift: '0 16px 40px -12px rgba(15, 42, 68, 0.18)',
      },
    },
  },
  plugins: [],
};
