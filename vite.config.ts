import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()], base: './',
  build: { chunkSizeWarningLimit: 3000 },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
});
