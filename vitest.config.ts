import { defineConfig } from 'vitest/config';
import { primiPassi } from './vite-primi-passi.mjs';

export default defineConfig({
  plugins: [primiPassi()],
  test: {
    environment: 'happy-dom',
    setupFiles: ['src/testi/prepara-test.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
  },
});
