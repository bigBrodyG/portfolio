import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Static output for Cloudflare Pages — no SSR adapter needed; deploy ./dist directly.
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
