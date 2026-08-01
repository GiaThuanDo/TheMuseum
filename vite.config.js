import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' so the built site works when deployed to a GitHub Pages
// project subpath (https://username.github.io/repo-name/) without edits.
export default defineConfig({
  plugins: [react()],
  base: './',
})
