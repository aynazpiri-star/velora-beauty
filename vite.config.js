import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The sandbox proxy forwards requests with the sandbox hostname, which rotates.
// Only in the Base44 preview (BASE44_PREVIEW_MODE === '1') do we widen Vite's
// host allowlist to that domain. Unset => Vite's original default behaviour.
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN
const allowedHosts =
  process.env.BASE44_PREVIEW_MODE === '1' && sandboxHostDomain
    ? [`.${sandboxHostDomain}`]
    : undefined

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:4000',
        changeOrigin: false,
      },
    },
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
