import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/rc-ppl/',
  plugins: [react()],
  server: {
    host: true,
  },
})
