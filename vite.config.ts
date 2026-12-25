import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/',
  build: {
    // GitHub Pages serves this folder from the main branch.
    outDir: 'docs',
  },
  plugins: [react(), tailwindcss()],
})
