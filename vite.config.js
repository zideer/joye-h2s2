import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-h2s2/
export default defineConfig({
  base: '/joye-h2s2/',
  server: {
    port: 5194,
    open: false
  },
  preview: {
    port: 4194
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
