// Configurazione di Lighthouse CI (docs/SPEC.md sezione 6).
// Esecuzione: `npm run lighthouse` (costruisce, poi misura la pagina su `npm run preview`).
// Impostazioni mobile predefinite di Lighthouse (nessun form factor dichiarato).
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run preview',
      startServerReadyPattern: 'Local',
      startServerReadyTimeout: 60000,
      // Le cinque voci della barra del telefono (navigazione.ts, VOCI_TELEFONO). Ogni pagina è una misura a sé.
      // Con il primo avvio già fatto (scripts/lighthouse-primo-avvio.cjs); la prima è la schermata di benvenuto.
      puppeteerScript: 'scripts/lighthouse-primo-avvio.cjs',
      // Con puppeteerScript il browser lo avvia Puppeteer: le opzioni di riga di comando vanno qui (`chromeFlags` è ignorato).
      puppeteerLaunchOptions: { args: ['--no-sandbox'] },
      url: [
        'http://localhost:4173/scacchi-aperture/?primo-avvio#/oggi',
        'http://localhost:4173/scacchi-aperture/#/oggi',
        'http://localhost:4173/scacchi-aperture/#/esplora',
        'http://localhost:4173/scacchi-aperture/#/repertorio',
        'http://localhost:4173/scacchi-aperture/#/puzzle',
        'http://localhost:4173/scacchi-aperture/#/altro',
      ],
      numberOfRuns: 3,
      chromePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium',
    },
    assert: {
      assertions: {
        // Errori: fanno fallire `npm run lighthouse`.
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        // Avvisi: non fanno fallire il comando.
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'largest-contentful-paint': ['warn', { maxNumericValue: 2500 }],
        'total-blocking-time': ['warn', { maxNumericValue: 200 }],
        'cumulative-layout-shift': ['warn', { maxNumericValue: 0.1 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: 'reports/lighthouse',
    },
  },
};
