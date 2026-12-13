import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// User site: deyman12.github.io serves from the root of main.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
