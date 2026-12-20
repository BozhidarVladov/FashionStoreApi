import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_URL || loadEnv(mode, process.cwd(), '').VITE_BACKEND_URL || 'http://localhost:5010',
        changeOrigin: true,
      },
    },
  },
}));
