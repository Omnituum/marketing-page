import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Omnituum marketing site: two static pages, no router.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  base: './', // Use relative paths for static hosting
  build: {
    target: 'esnext',
    // Never inline assets as data: URIs. Brand files must reach the browser
    // byte-identical to src/brand/v1/PROVENANCE.json, so that deployed asset
    // hashes can be compared with the vendored ones.
    assetsInlineLimit: 0,
    // Two HTML entry points: the home page and /security/. Paths resolve
    // against the project root, where the build scripts run.
    rollupOptions: {
      input: {
        main: 'index.html',
        security: 'security/index.html',
      },
    },
  },
})
