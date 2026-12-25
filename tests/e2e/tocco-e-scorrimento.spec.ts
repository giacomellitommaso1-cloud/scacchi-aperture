// Doppio tocco su comandi che si danno il posto, scorrimento con il dito e la rotella sopra il testo, parole dei pulsanti
// al 200% e avviso di nuova versione che non copre niente.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { all, ascolta, BASE, giocabile, giusta, inPiedi, muovi, scegliRepertorio, testoDoppio } from './allenare';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.use({ serviceWorkers: 'block' });

const centroDi = async (l: Locator) => {
  await l.scrollIntoViewIfNeeded();
  const b = (await l.boundingBox())!;
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
};

async function puzzle(page: Page) {
  await saltaPrimoAvvio(page);
  await page.goto(`${BASE}#/puzzle`);
  await page.getByTestId('puz-inizia').click();
  await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 1 di 5');
}
const tentativi = (page: Page) => page.evaluate(() => new Promise<{ puzzleId: string }[]>((ok) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onsuccess = () => {
    const g = r.result.transaction('puzzleAttempts').objectStore('puzzleAttempts').getAll();
    g.onsuccess = () => { r.result.close(); ok(g.result); };
  };
}));

for (const attesa of [60, 300, 600]) {
  test(`puzzle: il secondo tocco su «Prossimo» (${attesa} ms) non preme «Vedi la soluzione»`, async ({ page }, info) => {
    test.skip(!info.project.name.startsWith('telefono'), 'tocco');
    await puzzle(page);
    await page.getByTestId('puz-soluzione').tap();
    await expect(page.locator('.puz-gioco')).toHaveAttribute('data-fase', 'soluzione');
    await page.waitForTimeout(800);
    const p = await centroDi(page.getByTestId('puz-principale'));
    await page.touchscreen.tap(p.x, p.y);
    await page.waitForTimeout(attesa);
    await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 2 di 5');
    // Il comando nuovo sta sotto il dito (altrimenti la prova non direbbe niente).
    const sotto = await page.getByTestId('puz-soluzione').boundingBox();
    await page.touchscreen.tap(sotto!.x + sotto!.width / 2, p.y);
    await page.waitForTimeout(300);
    await expect(page.locator('.puz-gioco')).toHaveAttribute('data-fase', 'gioco');
    expect(await tentativi(page)).toHaveLength(1);
    // Passato il doppio tocco, il pulsante risponde.
    await page.waitForTimeout(800);
    await page.getByTestId('puz-soluzione').tap();
    await expect(page.locator('.puz-gioco')).toHaveAttribute('data-fase', 'soluzione');
  });
}

test('puzzle: un doppio clic su «Prossimo» non preme «Vedi la soluzione»', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc', 'mouse');
  await puzzle(page);
  await page.getByTestId('puz-soluzione').click();
  await expect(page.locator('.puz-gioco')).toHaveAttribute('data-fase', 'soluzione');
  await page.waitForTimeout(800);
  const p = await centroDi(page.getByTestId('puz-principale'));
  await page.mouse.click(p.x, p.y);
  await expect(page.getByTestId('puz-progresso')).toHaveText('Puzzle 2 di 5');
  const sotto = (await page.getByTestId('puz-soluzione').boundingBox())!;
  // Il secondo clic di un doppio clic (`detail` 2), dove ora c'è il comando nuovo.
  await page.mouse.move(sotto.x + sotto.width / 2, p.y);
  await page.mouse.down({ clickCount: 2 });
  await page.mouse.up({ clickCount: 2 });
  await page.waitForTimeout(200);
  await expect(page.locator('.puz-gioco')).toHaveAttribute('data-fase', 'gioco');
});

test('primo avvio: un doppio tocco su «Inizia» non sceglie il livello', async ({ page }, info) => {
  test.skip(!info.project.name.startsWith('telefono'), 'tocco');
  await page.goto(BASE);
  const inizia = page.getByRole('button', { name: 'Inizia', exact: true });
  const p = await centroDi(inizia);
  await page.touchscreen.tap(p.x, p.y);
  await page.waitForTimeout(120);
  await page.touchscreen.tap(p.x, p.y);
  await page.waitForTimeout(400);
  await expect(page.locator('.primo-avvio')).toHaveAttribute('data-passo', 'livello');
  await expect(page.locator('input[name="livello"]:checked')).toHaveCount(0);
});

/** Somma di quanto sono scorsi la pagina e i riquadri che contengono l'elemento. */
const scorso = (l: Locator) => l.evaluate((e) => {
  let n = window.scrollY;
  for (let x: Element | null = e; x && x !== document.documentElement; x = x.parentElement) n += x.scrollTop;
  return n;
});

/** Trascina col dito (o gira la rotella su PC) partendo dall'elemento: qualcosa deve scorrere. */
async function scorre(page: Page, l: Locator, rotella: boolean) {
  await l.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(400);
  const b = (await l.boundingBox())!;
  const x = Math.round(b.x + Math.min(b.width / 2, 60));
  const y = Math.round(b.y + Math.min(b.height / 2, 40));
  const prima = await scorso(l);
  // Prima in giù, poi (se si è già in fondo) in su.
  for (const verso of [1, -1]) {
    if (rotella) {
      await page.mouse.move(x, y);
      await page.mouse.wheel(0, 200 * verso);
    } else {
      // Un dito vero: tocco, trascinamento a passi, rilascio.
      const cdp = await page.context().newCDPSession(page);
      const tocco = (type: 'touchStart' | 'touchMove' | 'touchEnd', dy = 0) =>
        cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: y + dy }] });
      await tocco('touchStart');
      for (let i = 1; i <= 10; i++) {
        await tocco('touchMove', -15 * verso * i);
        await page.waitForTimeout(16);
      }
      await tocco('touchEnd');
      await cdp.detach();
    }
    await page.waitForTimeout(500);
    if (Math.abs((await scorso(l)) - prima) > 20) return;
  }
  expect(Math.abs((await scorso(l)) - prima), 'niente è scorso').toBeGreaterThan(20);
}

const testoSpiegazione = (page: Page) => page.locator('.pannello-corpo p').first();

test('scorrimento sopra il testo di una spiegazione: Puzzle', async ({ page }, info) => {
  test.skip(info.project.name === 'tablet', 'dito sul telefono, rotella su PC');
  if (info.project.name === 'pc') await page.setViewportSize({ width: 1280, height: 500 });
  await puzzle(page);
  await page.getByTestId('puz-soluzione').click();
  await expect(testoSpiegazione(page)).toBeVisible();
  await testoDoppio(page);
  await scorre(page, testoSpiegazione(page), info.project.name === 'pc');
});

test('scorrimento sopra il testo di una spiegazione: Posizione', async ({ page }, info) => {
  test.skip(info.project.name === 'tablet', 'dito sul telefono, rotella su PC');
  if (info.project.name === 'pc') await page.setViewportSize({ width: 1280, height: 500 });
  await saltaPrimoAvvio(page);
  await page.goto(`${BASE}#/esplora`);
  await page.locator('.espl-voce').first().click();
  await page.locator('a[href$="/posizione"]').first().click();
  const avanti = page.getByTestId('pos-avanti');
  if (await avanti.isEnabled()) await avanti.click();
  await expect(testoSpiegazione(page)).toBeVisible();
  await testoDoppio(page);
  await scorre(page, testoSpiegazione(page), info.project.name === 'pc');
});

test('scorrimento nel foglio dell’albero, anche sopra la scacchiera ferma in orizzontale', async ({ page }, info) => {
  test.skip(!info.project.name.startsWith('telefono'), 'telefono');
  await saltaPrimoAvvio(page);
  await scegliRepertorio(page);
  await page.getByTestId('rep-albero').click();
  await page.locator('[role="treeitem"] > .alb-riga').first().click();
  await page.getByTestId('alb-spiega').click();
  const foglio = page.getByRole('dialog');
  await expect(foglio.locator('.pannello-corpo p').first()).toBeVisible();
  await testoDoppio(page);
  await scorre(page, foglio.locator('.pannello-corpo p').first(), false);
  await page.setViewportSize({ width: 740, height: 360 });
  await page.locator('.foglio-corpo').evaluate((e) => { e.scrollTop = 0; e.parentElement!.scrollTop = 0; });
  await scorre(page, foglio.locator('.alb-tavola .scacchiera'), false);
});

test('scorrimento sopra il testo di una spiegazione: Allenamento', async ({ page }, info) => {
  test.skip(info.project.name === 'tablet', 'dito sul telefono, rotella su PC');
  if (info.project.name === 'pc') await page.setViewportSize({ width: 1280, height: 500 });
  await saltaPrimoAvvio(page);
  const { id } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&seme=1`);
  await page.getByTestId('all-inizia').click();
  await expect(page.getByTestId('all')).toHaveAttribute('data-fase', 'presentazione');
  await testoDoppio(page);
  const testo = page.locator('.all-pannello .pannello-corpo p, .all-pannello .all-frase').first();
  await expect(testo).toBeVisible();
  await scorre(page, testo, info.project.name === 'pc');
});

/** Pulsanti (e schede di scelta rapida) con una parola divisa su due righe. */
const spezzate = (page: Page) => page.evaluate(() => {
  const fuori: string[] = [];
  for (const b of document.querySelectorAll('.pulsante, .chip, .segmentato-parte, .impo-stile-nome')) {
    if (!b.checkVisibility()) continue;
    const giro = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
    for (let t = giro.nextNode(); t; t = giro.nextNode()) {
      for (const m of t.textContent!.matchAll(/\p{L}+/gu)) {
        const r = document.createRange();
        r.setStart(t, m.index);
        r.setEnd(t, m.index + m[0].length);
        if (new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size > 1) fuori.push(m[0]);
      }
    }
  }
  return fuori;
});

test('testo raddoppiato: nessuna parola spezzata nei pulsanti, anche in dialoghi e allenamento', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  await saltaPrimoAvvio(page);
  const { id } = await scegliRepertorio(page);
  for (const [width, height] of [[360, 740], [740, 360]] as const) {
    await page.setViewportSize({ width, height });
    for (const s of ['oggi', 'esplora', 'repertorio', 'puzzle', 'corso', 'statistiche', 'impostazioni', `allenamento?repertorio=${id}`]) {
      await page.goto(`${BASE}#/${s}`);
      await expect(page.locator('#titolo-pagina')).toBeAttached();
      await page.waitForTimeout(400);
      await testoDoppio(page);
      expect(await spezzate(page), `${s} ${width}x${height}`).toEqual([]);
    }
    await page.goto(`${BASE}#/impostazioni`);
    await page.getByRole('radio', { name: /^Livello 4/ }).click();
    await expect(page.getByRole('alertdialog')).toBeVisible();
    await testoDoppio(page);
    expect(await spezzate(page), `dialogo ${width}x${height}`).toEqual([]);
    await page.keyboard.press('Escape');
  }
});

/** Voci di segmentato il cui testo esce dalla propria parte o dal gruppo. */
const fuoriDalSegmentato = (page: Page) => page.evaluate(() => [...document.querySelectorAll('.segmentato-parte')]
  .filter((p) => p.checkVisibility())
  .filter((p) => {
    const r = document.createRange();
    r.selectNodeContents(p);
    const t = r.getBoundingClientRect();
    const b = p.getBoundingClientRect();
    return t.left < b.left - 1 || t.right > b.right + 1 || p.parentElement!.getBoundingClientRect().right > innerWidth + 1;
  })
  .map((p) => p.textContent));

test('segmentati con caratteri più larghi: in fila oppure in colonna, mai spezzati', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  await saltaPrimoAvvio(page);
  const { albero, id } = await scegliRepertorio(page);
  const prova = async (dove: string) => {
    await expect(page.locator('.segmentato').first()).toBeVisible();
    await page.addStyleTag({ content: '.segmentato-parte, .impo-stile-nome { font-family: "DejaVu Sans", Verdana, sans-serif !important; letter-spacing: 0.15em !important; }' });
    for (const testo of ['100%', '200%']) {
      await page.evaluate((t) => { document.documentElement.style.fontSize = t; }, testo);
      await expect.poll(async () => [await spezzate(page), await fuoriDalSegmentato(page)], { message: `${dove} ${testo}` }).toEqual([[], []]);
    }
  };
  // Allenamento per primo: il pannello della spiegazione, e una risposta perché le Statistiche abbiano il loro segmentato.
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&seme=1`);
  await page.getByTestId('all-inizia').click();
  await expect(all(page)).toHaveAttribute('data-fase', 'presentazione');
  await inPiedi(page);
  await page.getByTestId('all-provo').click();
  await giocabile(page);
  await muovi(page, await giusta(page, albero));
  await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
  await inPiedi(page);
  await page.getByTestId('all-perche').click();
  await prova('allenamento');
  for (const s of ['impostazioni', 'repertorio', 'statistiche', 'puzzle']) {
    await page.goto(`${BASE}#/oggi`);
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
    await page.goto(`${BASE}#/${s}`);
    await prova(s);
  }
});

test('«Nuova versione pronta» occupa un posto suo', async ({ page }) => {
  await saltaPrimoAvvio(page);
  await scegliRepertorio(page);
  await page.evaluate(() => window.__pwaProva!.segnalaAggiornamento());
  const avviso = page.locator('.avviso-aggiornamento');
  await expect(avviso).toBeVisible();
  expect(await avviso.evaluate((e) => getComputedStyle(e).position)).toBe('static');
  const a = (await avviso.boundingBox())!;
  const b = (await page.getByTestId('rep-allenati').boundingBox())!;
  expect(a.y + a.height <= b.y || b.y + b.height <= a.y).toBe(true);
});

test('repertorio che il livello nuovo non ha: si può sceglierne un altro', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono', 'una sola volta');
  const errori = ascolta(page);
  await saltaPrimoAvvio(page);
  await page.goto(`${BASE}#/repertorio`);
  await page.locator('.rep-carta:not(.rep-mio)').first().waitFor();
  // Il primo repertorio del Livello 2 che al Livello 4 non c'è.
  const id = await page.evaluate(async (base) => {
    const leggi = async (n: number) => {
      const r = await fetch(`${base}data/rep/${n}.json.gz`);
      let b = await r.arrayBuffer();
      if (new Uint8Array(b)[0] === 0x1f) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      return (JSON.parse(new TextDecoder().decode(b)) as { trees: { id: string; color: string; key: string; firstMove?: string }[] }).trees;
    };
    const [due, quattro] = [await leggi(2), await leggi(4)];
    return due.find((t) => t.color === 'w' && !quattro.some((q) => q.color === 'w' && q.key === t.key && q.firstMove === t.firstMove))?.id;
  }, BASE);
  test.skip(!id, 'ogni repertorio del Livello 2 c’è anche al 4');
  const mostra = page.getByRole('button', { name: /^Mostra altri/ });
  if (!(await page.locator(`.rep-carta[data-albero="${id}"]`).count())) await mostra.first().click();
  await page.locator(`.rep-carta[data-albero="${id}"]`).getByTestId('rep-scegli').click();
  await expect(page.getByTestId('rep-mio')).toHaveCount(1);
  await page.goto(`${BASE}#/impostazioni`);
  await page.getByRole('radio', { name: /^Livello 4/ }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Cambia livello' }).click();
  await page.evaluate(() => { window.location.hash = '#/repertorio'; });
  await expect(page.getByTestId('rep-altro-livello')).not.toContainText('finché');
  await page.getByTestId('rep-altro-repertorio').click();
  await expect(page.locator('#rep-proposte-t')).toBeFocused();
  expect(errori).toEqual([]);
});
