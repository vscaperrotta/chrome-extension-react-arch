import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import paths from './config/paths.js';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@styles': `${paths.appSrc}/styles`,
      '@utils': `${paths.appSrc}/utils`,
    },
  },
  build: {
    emptyOutDir: false,
    lib: {
      entry: path.resolve(paths.appSrc, 'content', 'index.jsx'),
      name: 'ExtensionContent',
      formats: ['iife'],
      fileName: () => 'assets/content.js',
      cssFileName: 'content',
    },
    rollupOptions: {
      output: { assetFileNames: 'assets/[name].[ext]' },
    },
  },
});
