import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import catalogPlugin from './scripts/vite-catalog.js';
export default defineConfig({ plugins: [catalogPlugin(), react()] });
