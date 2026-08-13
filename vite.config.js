import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // itch.io serves the build from a nested path
  server: {
    port: 5173,
    host: '127.0.0.1',
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1200,
  },
});
