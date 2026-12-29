import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  // Monaco ships its own older copy of dompurify; use the patched package instead.
  resolve: { alias: [{ find: /^\.\/dompurify\/dompurify\.js$/, replacement: 'dompurify' }] },
  worker: { format: 'es' },
  build: { chunkSizeWarningLimit: 10000 },
});
