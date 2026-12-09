import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 5175,
    host: true,
    watch: {
      // OneDrive suele bloquear PNGs grandes y tumba el watcher (EBUSY)
      ignored: ['**/public/departments/**'],
    },
  },
})
