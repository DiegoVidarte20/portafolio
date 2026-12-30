import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Netlify sirve el sitio en la raíz; GitHub Pages, en /portafolio/ (nombre del repo)
  base: process.env.NETLIFY ? '/' : '/portafolio/',
  plugins: [react(),
    tailwindcss(),
  ],
  
})
