import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 5175,
    host: true,
    watch: {
      // Evita EBUSY de OneDrive con assets grandes
      ignored: ['**/public/departments/**'],
      usePolling: false,
    },
  },
  // Asegura que public/ se sirva bien en rutas SPA (/finanzas, etc.)
  appType: 'spa',
})