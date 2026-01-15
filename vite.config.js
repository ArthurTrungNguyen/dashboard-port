import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // TODO: Replace with your repo name to deploy to GitHub Pages
  base: '/dashboard-port/',
})
