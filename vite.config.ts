import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'
import { fileURLToPath } from 'url'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
const prerender = require('vite-plugin-prerender')
const JSDOMRenderer = require('@prerenderer/renderer-jsdom')

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: 'AMIK CHAT Docs',
        short_name: 'AMIK Docs',
        description: 'امیک چیٹ دستاویزات پورٹل',
        theme_color: '#020617',
        background_color: '#020617',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        orientation: 'portrait',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    }),
    prerender({
      staticDir: path.join(__dirname, 'dist'),
      routes: [
        '/',
        '/videos',
        '/getting-started',
        '/messaging',
        '/media',
        '/calls',
        '/contacts',
        '/qr-code',
        '/mini-programs',
        '/location',
        '/settings',
        '/profile',
        '/security',
        '/faq',
        '/troubleshooting',
        '/contact',
        '/privacy-policy',
        '/terms-of-services',
        '/sitemap'
      ],
      renderer: new JSDOMRenderer({
        renderAfterTime: 5000,
      }),
    })
  ],
})
