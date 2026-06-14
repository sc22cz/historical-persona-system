import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/figures': 'http://localhost:8000',
      '/analyze': 'http://localhost:8000',
      '/match': 'http://localhost:8000',
      '/predict': 'http://localhost:8000',
      '/reconstruct': 'http://localhost:8000',
      '/reverse': 'http://localhost:8000',
      '/chat': 'http://localhost:8000',
      '/graph': 'http://localhost:8000',
      '/locations': 'http://localhost:8000',
      '/relics': 'http://localhost:8000',
    },
  },
})
