// Solo a mano (non fa parte dei test): schermate di frecce, cerchi, scacco, linea animata e tastiera (V1-027)
// in qa/screenshots/v1-027. Uso: `VITE_DEV_PAGES=1 npx vite build --outDir dist-e2e && npx vite preview --outDir dist-e2e --port 4177`,
// poi `node scripts/screenshot-scacchiera-segni.mjs`.
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4177/scacchi-aperture/?dev=scacchiera';
const USCITA = 'qa/screenshots/v1-027';
const SCACCO_SCURA = '4k3/8/8/8/8/8/4r3/4K3_w_-_-_0_1'; // re bianco su e1 (casa scura)
const SCACCO_CHIARA = '4k3/8/8/8/8/8/8/K3R3_b_-_-_0_1'; // re nero su e8 (casa chiara)

mkdirSync(USCITA, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium' });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: 'it-IT' });
const page = await ctx.newPage();
const foto = (nome) => page.screenshot({ path: `${USCITA}/${nome}.png`, fullPage: true });
const pronta = () => page.locator('cg-board piece').first().waitFor();

for (const stile of ['prato', 'classico', 'contrasto']) {
  await page.goto(`${BASE}&stile=${stile}&segni=1`);
  await pronta();
  await page.waitForTimeout(500);
  await foto(`frecce-cerchi-${stile}`);
}
for (const [nome, fen] of [['scura', SCACCO_SCURA], ['chiara', SCACCO_CHIARA]]) {
  for (const stile of ['prato', 'classico']) {
    await page.goto(`${BASE}&stile=${stile}&fen=${fen}`);
    await pronta();
    await page.waitForTimeout(300);
    await foto(`scacco-${nome}-${stile}`);
  }
}
await page.goto(`${BASE}&segni=0`);
await pronta();
await page.getByRole('button', { name: 'Anima linea' }).click();
await page.waitForTimeout(900); // dopo la seconda mossa
await foto('linea-animata-meta');
await page.waitForTimeout(1500);
await foto('linea-animata-fine');

await page.goto(`${BASE}&segni=1`);
await pronta();
await page.locator('.scacchiera-cella[tabindex="0"]').focus();
await page.keyboard.press('ArrowRight');
await page.keyboard.press('ArrowLeft');
await page.keyboard.press('Enter');
await page.waitForTimeout(200);
await foto('tastiera-cursore-selezione');
await page.keyboard.press('Escape');
await page.keyboard.press('/');
await page.keyboard.type('e2e5');
await page.keyboard.press('Enter');
await page.waitForTimeout(200);
await foto('campo-mosse-errore');
await browser.close();
