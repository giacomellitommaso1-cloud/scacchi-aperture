import { defineConfig } from '@playwright/test';

const executablePath = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
const base = { launchOptions: { executablePath }, locale: 'it-IT' };

export default defineConfig({
  testDir: 'tests/e2e',
  workers: 2, // con più worker il kernel uccide processi per mancanza di memoria
  use: { baseURL: 'http://localhost:4173', ...base },
  projects: [
    { name: 'telefono', use: { ...base, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: 'telefono-piccolo', use: { ...base, viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true } },
    { name: 'tablet', use: { ...base, viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'pc', use: { ...base, viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    // VITE_DEV_PAGES=1: include nella build di prova le pagine di sviluppo (es. ?dev=scacchiera). Mai in produzione.
    command: 'VITE_DEV_PAGES=1 npm run build && npm run preview',
    url: 'http://localhost:4173/scacchi-aperture/',
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
