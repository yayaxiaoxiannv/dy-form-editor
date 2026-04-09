import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";
import {tanstackRouter} from '@tanstack/router-plugin/vite'
import path from 'node:path';

export default defineConfig({
  plugins: [
    tanstackRouter({target: 'react', autoCodeSplitting: true}),
    react(),
    tailwindcss()
  ],
  server: {
    port: 5174,
  },
  build: {
    outDir: 'dist',
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
  resolve: {
    alias: {
      '~antd': path.resolve(__dirname, '../../node_modules/antd'),
    },
  },
})
