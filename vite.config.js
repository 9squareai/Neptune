import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const pwaManifest = {
    registerType: 'autoUpdate',
    includeAssets: ['pwa-icon.svg'],
    manifest: {
        name: '9S Simba AI',
        short_name: 'Simba',
        description: 'Advanced AI Assistant with Glass Aesthetic',
        theme_color: '#050505',
        background_color: '#050505',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
            {
                src: 'pwa-icon.svg',
                sizes: '512x512',
                type: 'image/svg+xml',
                purpose: 'any maskable'
            }
        ]
    }
}

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        VitePWA(pwaManifest)
    ],
    server: {
        proxy: {
            '/api': 'http://localhost:3000'
        }
    }
})
