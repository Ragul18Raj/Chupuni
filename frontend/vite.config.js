import process from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The website runs on 5510 and the API (backend) on 5000. In development Vite
// forwards every /api request to the API, so the browser sees one address and
// the login cookie just works. Set API_URL to point somewhere else.
const server = {
  port: 5510,
  strictPort: true,
  proxy: { '/api': process.env.API_URL ?? 'http://localhost:5000' },
};

export default defineConfig({
  base: './', // relative links, so the build works from any folder or host
  plugins: [react()],
  server,
  preview: server,
});
