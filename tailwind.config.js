module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb', // blue-600
          dark: '#1e40af',    // blue-800
        },
        accent: {
          DEFAULT: '#f59e42', // orange-400
          dark: '#ea580c',    // orange-600
        },
        surface: {
          DEFAULT: '#f8fafc', // slate-50
          dark: '#1e293b',    // slate-800
        },
        card: {
          DEFAULT: '#fff',
          dark: '#273549',
        },
        border: {
          DEFAULT: '#e5e7eb', // gray-200
          dark: '#334155',    // slate-700
        },
      },
      animation: {
        fade: 'fadeIn 0.5s ease',
        shake: 'shake 0.4s cubic-bezier(.36,.07,.19,.97) both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        shake: {
          '10%, 90%': { transform: 'translateX(-1px)' },
          '20%, 80%': { transform: 'translateX(2px)' },
          '30%, 50%, 70%': { transform: 'translateX(-4px)' },
          '40%, 60%': { transform: 'translateX(4px)' },
        },
      },
    },
  },
  plugins: [],
};
