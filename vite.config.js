import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Sandbox preview serves the dev server through a proxy host. When running
// inside the Base44 sandbox (BASE44_PREVIEW_MODE=1) we allow the sandbox host
// domain so Vite does not reject the proxied request.
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN
const allowedHosts =
  process.env.BASE44_PREVIEW_MODE === '1' && sandboxHostDomain
    ? [`.${sandboxHostDomain}`]
    : []

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts,
  },
})
