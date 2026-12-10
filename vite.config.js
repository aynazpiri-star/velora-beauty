import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In the Base44 sandbox the dev server is reached through a proxy whose host is
// `<port>-<sandbox id>.<BASE44_SANDBOX_HOST_DOMAIN>`. Only allow that host family
// while the preview flag is on; outside the sandbox Vite keeps its default rules.
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN
const allowedHosts =
  process.env.BASE44_PREVIEW_MODE === '1' && sandboxDomain
    ? ['.' + sandboxDomain, 'localhost', '127.0.0.1']
    : undefined

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
})
