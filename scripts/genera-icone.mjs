// Genera le icone PNG dell'app dal cavallo del logo (src/ui/Marchio.tsx). Nessuna immagine esterna.
// Uso: node scripts/genera-icone.mjs   (usa il Chromium di Playwright, come i test)
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const FONDO = '#2F6B4F';
const CAVALLO = '#F7F5F0';
const PATH = 'M9 24v-3.5l4.5-4.5-2-3.5 3-4.5h6.5l2.5 4.5V24z'; // stessa path del logo
const OCCHIO = { cx: 17, cy: 11.5, r: 1 };
const SW = 2;

// Riquadro del cavallo (con il tratto) nel sistema di coordinate del logo.
const BOX = { x: 9 - SW / 2, y: 7 - SW / 2, w: 17.5 + SW, h: 17 + SW };

// Il cavallo ha più peso a destra: lo riquadro centrato risulta a sinistra a occhio. `spostaX` (quota del lato) lo riporta al centro.
function svg(lato, { arrotondata, altezza, spostaX = 0 }) {
  const s = (lato * altezza) / BOX.h;
  const tx = lato / 2 - (BOX.x + BOX.w / 2) * s + lato * spostaX;
  const ty = lato / 2 - (BOX.y + BOX.h / 2) * s;
  const rx = arrotondata ? lato * 0.22 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${lato}" height="${lato}" viewBox="0 0 ${lato} ${lato}">
<rect width="${lato}" height="${lato}" rx="${rx}" fill="${FONDO}"/>
<g transform="translate(${tx} ${ty}) scale(${s})"><path d="${PATH}" fill="none" stroke="${CAVALLO}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="${OCCHIO.cx}" cy="${OCCHIO.cy}" r="${OCCHIO.r}" fill="${CAVALLO}"/></g></svg>`;
}

const icone = [
  ['icona-192.png', 192, true, 0.62, 0.05],
  ['icona-512.png', 512, true, 0.62, 0.05],
  ['icona-maskable-192.png', 192, false, 0.5],
  ['icona-maskable-512.png', 512, false, 0.5],
  ['apple-touch-icon.png', 180, false, 0.62, 0.05],
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium' });
for (const [nome, lato, arrotondata, altezza, spostaX] of icone) {
  const page = await browser.newPage({ viewport: { width: lato, height: lato } });
  await page.setContent(`<body style="margin:0;background:transparent">${svg(lato, { arrotondata, altezza, spostaX })}</body>`);
  writeFileSync(`public/icons/${nome}`, await page.screenshot({ omitBackground: true, type: 'png' }));
  await page.close();
}
await browser.close();
