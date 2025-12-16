import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo192.png', 'logo512.png', 'favicon.ico'],
      manifest: {
        name: 'ЧИСЛЕННОСТЬ.РФ',
        short_name: 'ЧИСЛЕННОСТЬ',
        description: 'Портал расчета численности населения',
        theme_color: '#bb410f',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/react-population-app/',  // Важно для GitHub Pages
        start_url: '/react-population-app/',  // Важно для GitHub Pages
        icons: [
          {
            src: '/react-population-app/logo192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/react-population-app/logo512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  base: '/react-population-app/', // ОБЯЗАТЕЛЬНО для GitHub Pages
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false, // Отключаем sourcemaps для уменьшения размера
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          ui: ['react-bootstrap', 'bootstrap']
        }
      }
    }
  }
})