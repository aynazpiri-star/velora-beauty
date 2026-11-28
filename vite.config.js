import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Sandbox preview: the dev server is reached through the preview proxy, so the
// proxy's host must be allow-listed. Only active when BASE44_PREVIEW_MODE === '1'.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;
const allowedHosts =
  previewMode && sandboxDomain ? ['.' + sandboxDomain] : [];

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts,
    watch: previewMode ? { usePolling: true, interval: 300 } : undefined,
  },
});
