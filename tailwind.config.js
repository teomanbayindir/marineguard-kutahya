/* =========================================================
   MARKA RENKLERİ — Instagram logosu ve gönderilerinden alındı
   (referanslar/marineguard-logo.jpeg: lacivert kalkan, mavi dalgalar; gönderilerdeki sarı vurgu)
   Değişiklikten sonra: npm run build
   ========================================================= */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        navy:  { 950: '#061A40', 900: '#0A2E6E', 800: '#123D8A', 700: '#1A4FA3' },  // logodaki lacivert
        brand: { 600: '#1F63B5', 500: '#2F7BD0', 100: '#E3EEFA', 50: '#F2F7FD' },
        gold:  { 500: '#F5B913', 400: '#FFCB3D', 100: '#FFF4D1' },
      },
      boxShadow: { card: '0 1px 2px rgba(14,42,85,.06), 0 8px 24px -8px rgba(14,42,85,.12)' },
    },
  },
};
