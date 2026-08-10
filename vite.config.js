import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'ciclo-hormonios': resolve(__dirname, 'ciclo-hormonios.html'),
        'metodos-contraceptivos': resolve(__dirname, 'metodos-contraceptivos.html'),
        'saude-intima': resolve(__dirname, 'saude-intima.html'),
        'pos-parto': resolve(__dirname, 'pos-parto.html'),
        'privacidade': resolve(__dirname, 'privacidade.html'),
      }
    }
  }
})
