import { copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages only serves files that exist, so each page needs its own copy of
// index.html. Without these, refreshing /projects would show GitHub's 404 page.
const pageFiles = (): Plugin => ({
  name: 'page-files',
  apply: 'build',
  writeBundle({ dir }) {
    for (const page of ['projects', 'skills', 'contact', '404']) {
      copyFileSync(join(dir!, 'index.html'), join(dir!, `${page}.html`))
    }
  },
})

export default defineConfig({
  base: '/',
  build: {
    // GitHub Pages serves this folder from the main branch.
    outDir: 'docs',
  },
  plugins: [react(), tailwindcss(), pageFiles()],
})
