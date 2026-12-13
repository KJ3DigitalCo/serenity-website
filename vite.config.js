import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages project URL needs /serenity-website/; a custom domain needs '/'.
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
})
