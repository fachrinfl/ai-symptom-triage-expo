/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Base palette
        bg: '#F7FAFC',
        surface: '#FFFFFF',
        border: '#E2E8F0',
        'text-primary': '#1A202C',
        'text-secondary': '#4A5568',
        muted: '#A0AEC0',
        // Brand & accent
        accent: '#2563EB',
        'accent-soft': '#DBEAFE',
        // Risk levels
        'risk-low': '#16A34A',
        'risk-medium': '#F97316',
        'risk-high': '#DC2626',
        'risk-bg-low': '#DCFCE7',
        'risk-bg-medium': '#FFEDD5',
        'risk-bg-high': '#FEE2E2',
        // Feedback & states
        success: '#16A34A',
        warning: '#F59E0B',
        error: '#DC2626',
        info: '#0EA5E9',
      },
      fontSize: {
        xs: '12px',
        sm: '14px',
        md: '16px',
        lg: '18px',
        xl: '20px',
        '2xl': '24px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
      },
    },
  },
  plugins: [],
}

