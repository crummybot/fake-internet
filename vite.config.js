import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// GitHub Pages project site — all asset URLs must be prefixed with /fake-internet/
export default defineConfig({
  plugins: [react()],
  base: '/fake-internet/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        fakebook: resolve(__dirname, 'packages/fakebook/index.html'),
        blamazon: resolve(__dirname, 'packages/blamazon/index.html'),
        foodsnatch: resolve(__dirname, 'packages/foodsnatch/index.html'),
      },
    },
  },
});
