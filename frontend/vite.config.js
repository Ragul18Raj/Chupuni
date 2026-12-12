import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Port 5510 is the port the old static site used. Browser storage belongs to
// one address, so staying here keeps quiz scores and remarks saved before.
const server = { port: 5510, strictPort: true };

export default defineConfig({
  base: './', // relative links, so the build works from any folder or host
  plugins: [react()],
  server,
  preview: server,
});
