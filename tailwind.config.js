export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
      },
      colors: {
        fashion: {
          bg: '#F9F5F1',      // Un crema muy suave, casi blanco hueso
          text: '#2D2A26',    // Carbón cálido
          accent: '#D4AF37',  // Oro antiguo
          secondary: '#8C7B75', // Taupe / Gris tierra
          dark: '#1A1816',    // Negro casi puro para contrastes fuertes
          light: '#FFFDF9',   // Blanco cálido para tarjetas
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-in forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
