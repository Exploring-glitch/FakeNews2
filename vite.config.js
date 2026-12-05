import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  // GitHub Pages project site is served from /<repo>/
  base: command === 'build' ? '/FakeNews2/' : '/',
}))
