import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Set base to '/<repo-name>/' for project pages, or '/' for <username>.github.io
export default defineConfig({
  plugins: [react()],
  base: '/pp/',
});
