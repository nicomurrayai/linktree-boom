import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep media queries and compiled assets readable by older iPhones.
    target: ['chrome87', 'edge88', 'firefox78', 'safari15'],
    cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari15'],
  },
})
