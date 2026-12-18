import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';
import { BASE, BOARD_CHUNK } from './scripts/build-config.mjs';

const LIMITE_CACHE = 6 * 1024 * 1024; // sopra il massimo di 5 MB per file della SPEC

function file(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? (p.endsWith(join('engine', 'full')) ? [] : file(p)) : [p];
  });
}

// Workbox salta in silenzio i file troppo grandi: qui la build fallisce se un file di dati o del motore leggero li supera.
function limiteFile(): Plugin {
  return {
    name: 'limite-file-precache',
    buildStart() {
      for (const d of ['public/data', 'public/engine']) {
        try { statSync(d); } catch { continue; }
        for (const f of file(d)) {
          const b = statSync(f).size;
          if (b > LIMITE_CACHE) this.error(`${f}: ${b} byte, oltre il limite di ${LIMITE_CACHE} per la precache`);
        }
      }
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [
    preact(),
    limiteFile(),
    VitePWA({
      // Il service worker si registra a mano in src/app/pwa.ts, dopo l'evento `load`.
      injectRegister: false,
      registerType: 'prompt', // l'aggiornamento parte solo con «Aggiorna» (avviso «Nuova versione pronta»)
      manifest: {
        name: 'Scacchi Aperture',
        short_name: 'Aperture',
        description: 'Impara le aperture degli scacchi, mossa per mossa.',
        lang: 'it',
        start_url: BASE,
        scope: BASE,
        id: BASE,
        display: 'standalone',
        background_color: '#F7F5F0',
        theme_color: '#2F6B4F',
        icons: [
          { src: `${BASE}icons/icona-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: `${BASE}icons/icona-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: `${BASE}icons/icona-maskable-192.png`, sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: `${BASE}icons/icona-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // App, motore leggero (js + wasm + licenza) e tutti i dati di public/data. Il motore completo non va mai in precache.
        globPatterns: ['**/*.{js,css,html,svg,png,wasm,json,gz,txt}'],
        globIgnores: ['engine/full/**'],
        maximumFileSizeToCacheInBytes: LIMITE_CACHE,
        navigateFallback: `${BASE}index.html`,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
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
