import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const isVercel = process.env.VERCEL === '1' || process.env.VERCEL === 'true'

export default defineConfig({
  base: isVercel ? '/' : '/Aboutme/',
  plugins: [react()],
})
