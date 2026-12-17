import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { BASE, BOARD_CHUNK } from './scripts/build-config.mjs';

export default defineConfig({
  base: BASE,
  plugins: [preact()],
  build: {
    rolldownOptions: {
      output: {
        // Scacchiera: Chessground e chess.js finiscono sempre in un solo pezzo riconoscibile
        // (assets/board-[hash].js), così il budget non deve cercare stringhe nel codice.
        codeSplitting: {
          groups: [{ name: BOARD_CHUNK, minSize: 0, test: /[\\/]node_modules[\\/](chessground|chess\.js)[\\/]/ }],
        },
      },
    },
  },
});
