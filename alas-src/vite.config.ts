import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const root = fileURLToPath(new URL('.', import.meta.url))
const outDir = fileURLToPath(new URL('../alas', import.meta.url))

export default defineConfig({
  root,
  base: './',
  plugins: [react()],
  preview: { allowedHosts: ['.vercel.run'] },
  build: {
    outDir,
    emptyOutDir: true,
    assetsDir: 'assets',
  },
})
