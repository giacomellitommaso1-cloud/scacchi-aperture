import { createHash } from 'node:crypto';
import { readdirSync, rmSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';
import { BASE, BOARD_CHUNK } from './scripts/build-config.mjs';
import { ENGINE_FULL } from './src/core/params';
import { primiPassi } from './vite-primi-passi.mjs';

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

// Content-Security-Policy (SPEC_ANALISI 1.5, A2). GitHub Pages non manda intestazioni HTTP: la regola va in un <meta>,
// aggiunto solo nella build (mai nel server di sviluppo). Gli script inline (oggi lo script del tema in index.html)
// si ammettono per hash SHA-256 calcolato sull'HTML finale, così ogni modifica allo script aggiorna il valore.
// Limiti di un <meta>: ignora frame-ancestors, report-uri e sandbox; vale solo per il documento (non copre il service worker).
const CSP_BASE = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval'", // + hash degli script inline (vedi sotto)
  "style-src 'self' 'unsafe-inline'",
  'img-src \'self\' data: blob:',
  'connect-src \'self\' https://api.chess.com https://lichess.org',
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
];

function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    enforce: 'post',
    generateBundle(_opzioni, bundle) {
      const html = bundle['index.html'];
      if (!html || html.type !== 'asset') this.error('index.html non trovato nella build: CSP non inserita');
      const sorgente = String(html.source);
      if (!/<head>/.test(sorgente)) this.error('index.html senza <head>: CSP non inserita');
      // Script inline (senza src): ciascuno ammesso per hash del suo testo esatto.
      const hash = [...sorgente.matchAll(/<script((?:\s[^>]*)?)>([\s\S]*?)<\/script>/g)]
        .filter((m) => !/\ssrc\s*=/.test(m[1]!) && m[2]!.length > 0)
        .map((m) => `'sha256-${createHash('sha256').update(m[2]!, 'utf8').digest('base64')}'`);
      if (hash.length === 0) this.error('index.html: nessuno script inline trovato (lo script del tema manca?)');
      const politica = CSP_BASE.map((d) => (d.startsWith("script-src") ? `${d} ${hash.join(' ')}` : d)).join('; ');
      const meta = `<meta http-equiv="Content-Security-Policy" content="${politica}" />`;
      // Il meta va in cima al <head> (dopo il charset): le regole valgono solo per ciò che viene letto dopo.
      const charset = sorgente.match(/<meta charset[^>]*>/i)?.[0];
      html.source = charset
        ? sorgente.replace(charset, `${charset}\n    ${meta}`)
        : sorgente.replace('<head>', `<head>\n    ${meta}`);
    },
  };
}

// Le lezioni in bozza e le pagine di sviluppo non devono poter finire in dist/ (la cartella che si pubblica): con quelle
// variabili (anche lette da un file .env) la build serve un'altra cartella di uscita.
function proveFuoriDaDist(): Plugin {
  return {
    name: 'prove-fuori-da-dist',
    apply: 'build',
    configResolved(c) {
      const accese = ['VITE_CORSO_BOZZE', 'VITE_DEV_PAGES'].filter((v) => String(c.env[v]) === '1');
      const dentro = relative(resolve(c.root, 'dist'), resolve(c.root, c.build.outDir));
      if (accese.length && !dentro.startsWith('..')) {
        throw new Error(`${accese.join(' e ')}=1: build di prova, non si scrive in dist/. Usa --outDir dist-e2e.`);
      }
    },
  };
}

// Le partite di «Indovina la mossa» (CC BY-SA 4.0) servono solo a quella schermata, rimandata alla seconda pubblicazione:
// restano in public/data ma non si pubblicano e non si scaricano. Per rimetterle vedi docs/DECISIONS.md.
const DATI_RIMANDATI = 'data/maestri';

function fuoriDatiRimandati(): Plugin {
  let uscita = '';
  return {
    name: 'fuori-dati-rimandati',
    apply: 'build',
    configResolved(c) { uscita = resolve(c.root, c.build.outDir); },
    closeBundle() { rmSync(join(uscita, DATI_RIMANDATI), { recursive: true, force: true }); },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [
    preact(),
    primiPassi(),
    limiteFile(),
    proveFuoriDaDist(),
    contentSecurityPolicy(),
    fuoriDatiRimandati(),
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
        background_color: '#f3f6fa',
        theme_color: '#f3f6fa',
        icons: [
          { src: `${BASE}icons/icona-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: `${BASE}icons/icona-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: `${BASE}icons/icona-maskable-192.png`, sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: `${BASE}icons/icona-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // App, motore leggero (js + wasm + licenza) e tutti i dati di public/data. Il motore completo non va mai in precache.
        globPatterns: ['**/*.{js,css,html,svg,png,wasm,json,gz,txt,woff2}'],
        globIgnores: ['engine/full/**', `${DATI_RIMANDATI}/**`],
        maximumFileSizeToCacheInBytes: LIMITE_CACHE,
        navigateFallback: `${BASE}index.html`,
        cleanupOutdatedCaches: true,
        // Con la prima installazione il service worker prende subito il controllo della pagina: serve perché il
        // motore completo, scaricato nella stessa visita, si usi dalla cache senza ricaricare. L'aggiornamento di una
        // versione già installata resta in attesa del consenso (registerType 'prompt').
        clientsClaim: true,
        // Motore completo (V1-063): script e wasm si servono dalla cache `motore-completo-*` riempita dal download
        // dell'app (src/engine/completo.ts); non sono in precache. Manifest e pezzi `wasm-N.gz` vanno in rete.
        runtimeCaching: [
          {
            // Espressione regolare e non funzione: il service worker non vede le costanti di questo file.
            urlPattern: new RegExp(`${BASE}${ENGINE_FULL.dir}(${ENGINE_FULL.scriptFile}|${ENGINE_FULL.wasmFile})$`.replace(/\./g, '\\.')),
            handler: 'CacheFirst',
            options: { cacheName: ENGINE_FULL.cacheName },
          },
        ],
      },
    }),
  ],
  build: {
    // I caratteri restano file: in un indirizzo `data:` la CSP li blocca (`default-src 'self'`). Il resto come di solito.
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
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
