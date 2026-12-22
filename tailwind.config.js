export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      night: '#050A1E', navy: '#0C1738', steel: '#1B2A57', // الأقسام الداكنة
      gold: '#E3B34A', goldHi: '#FFE2A0', goldInk: '#85600F', // goldInk: الذهبي المقروء على الخلفية الفاتحة
      ice: '#EDF1FA', ink: '#0A1230', mist: '#A9B7D9', body: '#3B4768', line: '#CBD5EA',
    },
    fontFamily: { sans: ['"Al Jazeera Arabic"', '"IBM Plex Sans Arabic"', 'sans-serif'] },
  } },
  plugins: [],
}
