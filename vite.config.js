import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite + React + Tailwind v4 setup.
// Tailwind runs as a Vite plugin here, so there is no tailwind.config.js and
// no postcss.config.js: the theme lives in src/index.css.
// `base: './'` keeps asset paths relative so the built files work on GitHub
// Pages or any static host without extra config.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
