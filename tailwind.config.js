/** Tokens del UI Kit de HemoRed: blanco #FFFFFF, azul petróleo #0F4C81, rojo coral #DC2626, gris oscuro #6A6E73, verde #10B94E */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1B3A5C',        // títulos, paneles oscuros
        brand: { DEFAULT: '#0F4C81', soft: '#EEF4F9', line: '#CFE0EE' }, // acción primaria
        danger: { DEFAULT: '#DC2626', soft: '#FDECEC', line: '#F5C2C2' }, // sangre / emergencia
        success: { DEFAULT: '#10B94E', dark: '#0B7A32', soft: '#E8F8EE', line: '#B7E8C7' },
        ink: '#6A6E73',         // gris oscuro: texto principal
        muted: '#8A94A3',       // etiquetas
        canvas: '#F7F9FB',      // fondo de página
        line: '#DDE5EC',        // bordes
        chip: '#EDF1F5',        // pasos inactivos
      },
      fontFamily: {
        display: ['Lato', 'sans-serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
      },
      borderRadius: { xl2: '1.25rem' },
      boxShadow: { btn: '0 6px 14px -4px rgba(15,76,129,0.35)', 'btn-danger': '0 6px 14px -4px rgba(220,38,38,0.35)' },
    },
  },
  plugins: [],
}
