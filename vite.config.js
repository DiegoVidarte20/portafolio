import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Nombre del repo: GitHub Pages sirve el sitio en /portafolio/
  base: '/portafolio/',
  plugins: [react(),
    tailwindcss(),
  ],
  
})
