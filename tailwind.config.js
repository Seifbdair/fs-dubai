export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { canvas: '#F7F2E9', sand: '#EFE5D5', slate: '#241B17', bronze: '#C99A3E', bronzeHi: '#E4C77C', paper: '#FFFDF8', ink: '#2B1A10', body: '#222222', line: '#E3D5B8' },
    fontFamily: { sans: ['"Al Jazeera Arabic"', '"IBM Plex Sans Arabic"', 'sans-serif'] },
    boxShadow: { soft: '0 8px 30px -12px rgba(36,23,15,.14)' },
  } },
  plugins: [],
}