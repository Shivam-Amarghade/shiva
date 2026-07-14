/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#166534',    // Forest Green
          secondary: '#10B981',  // Emerald Green
          accent: '#84CC16',     // Fresh Lime Green
          cta: '#F59E0B',        // Golden Amber
          bg: '#F8FAFC',
          card: '#FFFFFF',
          textPrimary: '#1F2937',
          textSecondary: '#6B7280',
          border: '#D1D5DB',
        }
      },
      backgroundImage: {
        'gradient-header': 'linear-gradient(90deg, #166534 0%, #10B981 50%, #84CC16 100%)',
        'gradient-hero': 'linear-gradient(135deg, rgba(22,101,52,0.95), rgba(16,185,129,0.85))',
        'gradient-stats': 'linear-gradient(90deg, #166534, #10B981, #84CC16, #F59E0B)',
        'gradient-login': 'linear-gradient(90deg, #166534, #10B981)',
      },
    },
  },
  plugins: [],
}
