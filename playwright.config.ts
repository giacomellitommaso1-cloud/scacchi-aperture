import { defineConfig } from '@playwright/test';

const executablePath = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
// La porta si può cambiare con PORTA_E2E (per non toccare un server già attivo su 4173).
const porta = process.env.PORTA_E2E ?? '4173';
const base = { launchOptions: { executablePath }, locale: 'it-IT' };

export default defineConfig({
  testDir: 'tests/e2e',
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
    command: `VITE_DEV_PAGES=1 npm run build && npx vite preview --port ${porta} --strictPort --bypass-lock`,
    url: `http://localhost:${porta}/scacchi-aperture/`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
