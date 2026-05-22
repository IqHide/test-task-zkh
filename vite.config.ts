import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    proxy: {
      '/api': {
        target: 'https://showroom.eis24.me',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/c300/api/v4/test'),
      },
    },
  },
});
