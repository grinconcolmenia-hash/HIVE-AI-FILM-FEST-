import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  // Cast: @vitejs/plugin-react@6 ships Vite 8 (Rolldown) Plugin types while
  // vitest 3.2 still resolves Vite 7 types. Runtime is fine; this only fools tsc.
  plugins: [react() as unknown as Plugin],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') },
  },
});
