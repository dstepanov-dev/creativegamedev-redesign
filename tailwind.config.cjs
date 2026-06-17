module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './pages/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: 'rgba(124,58,237,1)',
          1: '#7C3AED',
          2: '#06B6D4',
          3: '#6EE7B7'
        },
        bg: '#0f1724'
      },
      backdropBlur: {
        xs: '4px'
      }
    }
  },
  plugins: []
}
