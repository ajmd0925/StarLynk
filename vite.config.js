import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the site root on Cloudflare Pages (custom domain or *.pages.dev).
export default defineConfig({
  base: '/',
  plugins: [react()],
});
