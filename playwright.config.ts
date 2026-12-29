import { defineConfig } from '@playwright/test';

const executablePath = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
// La porta si può cambiare con PORTA_E2E (per non toccare un server già attivo su 4173).
const porta = process.env.PORTA_E2E ?? '4173';
// La build di prova (bozze e pagine di sviluppo) non va mai in dist/: ha la sua cartella, una per porta, così due giri di
// test con porte diverse non si sovrascrivono. Lo stesso vale per i risultati.
const uscita = process.env.PORTA_E2E ? `dist-e2e-${porta}` : 'dist-e2e';
// E2E_PRODUZIONE=<cartella>: le prove girano sulla build già fatta in quella cartella (es. `vite build` senza prove),
// senza ricostruirla e senza le pagine di sviluppo: su quella build vanno solo le prove che non le usano.
const produzione = process.env.E2E_PRODUZIONE;
const base = { launchOptions: { executablePath }, locale: 'it-IT' };

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: `test-results/porta-${porta}`,
  workers: 2, // con più worker il kernel uccide processi per mancanza di memoria
  use: { baseURL: `http://localhost:${porta}`, ...base },
  projects: [
    { name: 'telefono', use: { ...base, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: 'telefono-piccolo', use: { ...base, viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true } },
    { name: 'tablet', use: { ...base, viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'pc', use: { ...base, viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    // VITE_DEV_PAGES=1: include nella build di prova le pagine di sviluppo (es. ?dev=scacchiera). Mai in produzione.
    // VITE_CORSO_BOZZE=1: anche le lezioni in bozza (SPEC 3.12), che nella build normale non ci sono.
    // copy-engine prima (in `npm run build` lo fa `prebuild`); il controllo dei tipi è quello di `npm run build`.
    command: produzione
      ? `npx vite preview --outDir ${produzione} --port ${porta} --strictPort --bypass-lock`
      : `node scripts/copy-engine.mjs && npx tsc --noEmit && VITE_DEV_PAGES=1 VITE_CORSO_BOZZE=1 npx vite build --outDir ${uscita} --emptyOutDir && npx vite preview --outDir ${uscita} --port ${porta} --strictPort --bypass-lock`,
    url: `http://localhost:${porta}/scacchi-aperture/`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
