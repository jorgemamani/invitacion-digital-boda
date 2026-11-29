import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Importante para GitHub Pages: /<nombre-del-repo>/
export default defineConfig({
  base: '/invitacion-digital-boda/',
  plugins: [react(), tailwindcss()],
})
