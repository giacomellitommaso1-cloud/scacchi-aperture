// Solo a mano (non fa parte dei test): schermate della scacchiera in qa/screenshots/scacchiera.
// Uso: avviare `VITE_DEV_PAGES=1 npx vite build --outDir dist-e2e && npx vite preview --outDir dist-e2e --port 4177`, poi `node scripts/screenshot-scacchiera.mjs`.
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4177/scacchi-aperture/?dev=scacchiera';
const ARROCCO = 'r3k2r/8/8/8/8/8/8/R3K2R_w_KQkq_-_0_1';
const dimensioni = { telefono: [390, 844], 'telefono-piccolo': [360, 740], tablet: [820, 1180], pc: [1440, 900] };

mkdirSync('qa/screenshots/scacchiera', { recursive: true });
const browser = await chromium.launch();
for (const [nome, [width, height]] of Object.entries(dimensioni)) {
  for (const tema of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width, height }, colorScheme: tema, reducedMotion: 'reduce' });
    for (const stile of ['prato', 'classico', 'contrasto']) {
      await page.goto(`${BASE}&stile=${stile}&fen=${ARROCCO}`);
      await page.locator('cg-board piece').first().waitFor();
      await page.screenshot({ path: `qa/screenshots/scacchiera/${nome}-${tema === 'light' ? 'chiaro' : 'scuro'}-${stile}.png`, fullPage: true });
    }
    await page.close();
  }
}
await browser.close();
