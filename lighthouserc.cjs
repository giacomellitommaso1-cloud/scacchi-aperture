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
      url: [
        'http://localhost:4173/scacchi-aperture/#/oggi',
        'http://localhost:4173/scacchi-aperture/#/esplora',
        'http://localhost:4173/scacchi-aperture/#/repertorio',
        'http://localhost:4173/scacchi-aperture/#/puzzle',
        'http://localhost:4173/scacchi-aperture/#/altro',
      ],
      numberOfRuns: 3,
      chromePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium',
      settings: {
        chromeFlags: '--headless --no-sandbox',
      },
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
