// Analisi (H35). Motore vero su una partita breve (e rallentato per pausa e ripresa). Le partite sono scritte direttamente
// sul dispositivo: nessun sito esterno.
import { caricaPosizione } from '../../src/core/chess';
import { scegliRepertorio } from './allenare';
import { expect, test, type Page } from './csp';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
const ID = 'lichess:AbCd1234';
const indirizzo = (id = ID) => `${BASE}#/analisi/${encodeURIComponent(id)}`;
/** 14 semimosse con errori veri e matto finale (la partita dell'immagine approvata). */
const BREVE = 'e2e4 e7e5 g1f3 b8c6 f1c4 c6d4 f3e5 d8g5 e5f7 g5g2 h1f1 g2e4 c4e2 d4f3'.split(' ');
/** Il Bianco lascia la donna in presa alla quinta mossa: un errore grave con un motivo concreto. */
const DONNA = 'e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4 g8f6 d1g4 f6g4 b1c3 f8c5'.split(' ');
const FOTO = process.env.FOTO;

test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

/** Ogni ricerca del motore parte in ritardo, così si fa in tempo a fermarla. */
const rallenta = (page: Page, ms = 700) => page.addInitScript((ms) => {
  const Vero = window.Worker;
  window.Worker = class extends Vero {
    override postMessage(m: unknown) {
      if (typeof m === 'string' && m.startsWith('go')) setTimeout(() => super.postMessage(m), ms);
      else super.postMessage(m);
    }
  };
}, ms);

async function semina(page: Page, moves: string[], o: { id?: string; analisi?: object[]; qui?: boolean } = {}) {
  if (!o.qui) await page.goto(`${BASE}#/partite`);
  else await page.evaluate(() => { window.location.hash = '#/partite'; });
  await expect(page.getByText('Importa la prima partita.')).toBeVisible();
  await page.evaluate(({ moves, id, analisi }) => new Promise<void>((ok, no) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const t = a.result.transaction(['games', 'analyses'], 'readwrite');
      const ts = '2026-12-01T10:00:00.000Z';
      t.objectStore('games').put({ id, source: 'lichess', playedAt: ts, createdAt: ts, updatedAt: ts, deleted: false, myColor: 'w', oppElo: 1020, result: '0-1', speed: 'rapid', moves });
      if (analisi) t.objectStore('analyses').put({ gameId: id, formatVersion: 1, engine: 'prova', analyzedAt: ts, complete: true, positions: analisi });
      t.oncomplete = () => { a.result.close(); ok(); };
      t.onerror = () => no(t.error);
    };
  }), { moves, id: o.id ?? ID, analisi: o.analisi ?? null });
}

const conta = (page: Page, archivio: string) => page.evaluate((archivio) => new Promise<number>((ok) => {
  const a = indexedDB.open('scacchi-aperture');
  a.onsuccess = () => {
    const g = a.result.transaction(archivio).objectStore(archivio).count();
    g.onsuccess = () => { a.result.close(); ok(g.result); };
  };
}), archivio);

const salvate = (page: Page) => page.evaluate((id) => new Promise<number>((ok) => {
  const a = indexedDB.open('scacchi-aperture');
  a.onsuccess = () => {
    const g = a.result.transaction('analyses').objectStore('analyses').get(id);
    g.onsuccess = () => { a.result.close(); ok((g.result as { positions?: unknown[] } | undefined)?.positions?.length ?? 0); };
  };
}), ID);

const schermata = (page: Page) => page.getByTestId('analisi');
/** `DONNA` già analizzata: un solo errore mio certo, la quinta mossa. `fino` = ultima posizione salvata. */
const donnaAnalizzata = (fino = DONNA.length) => Array.from({ length: fino + 1 }, (_, ply) => ({
  ply, pass: 2, eval: { depth: 18, src: 'prova', pvs: [{ cp: ply >= 9 ? -900 : 0, moves: ply === 8 ? ['b1c3'] : ply === 9 ? ['f6g4'] : [] }] },
}));
async function muovi(page: Page, uci: string) {
  await page.locator('.ana-posto .scacchiera').press('/');
  await page.locator('.scacchiera-digita input').fill(uci);
  await page.keyboard.press('Enter');
}
const finita = (page: Page) => expect(schermata(page)).toHaveAttribute('data-stato', 'completa', { timeout: 120_000 });
const riepilogo = (page: Page) => page.getByRole('dialog', { name: 'Riepilogo' });
const tavola = async (page: Page) => (await page.locator('.ana-posto .scacchiera-tavola').boundingBox())!;

async function senzaScorrimento(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
}

async function tocchiGrandi(page: Page) {
  const piccoli = await page.locator('main').locator('a.pulsante, button, a.pulsante-icona, [role="slider"]').evaluateAll((els) =>
    els.filter((e) => e.checkVisibility() && !e.closest('.scacchiera')).map((e) => ({ h: e.getBoundingClientRect().height, w: e.getBoundingClientRect().width, t: e.outerHTML.slice(0, 90) }))
      .filter((b) => b.h < 41.5 || b.w < 43.5));
  expect(piccoli).toEqual([]);
}

/** Parole dell'interfaccia: con una lettera, esclusi mosse, menù, scacchiera e ciò che viene dai dati o non si vede. */
async function entroIlTetto(page: Page) {
  const p = await page.evaluate(() => {
    const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
    const tutte: string[] = [];
    for (let n = gira.nextNode(); n; n = gira.nextNode()) {
      const e = n.parentElement!;
      if (e.closest('.solo-lettori, svg, .scacchiera, .ana-mosse, .ana-san, .mossa-san, .frase-testo, [role="dialog"]') || !e.checkVisibility()) continue;
      tutte.push(...(n.textContent ?? '').split(/\s+/).filter((x) => /\p{L}/u.test(x)));
    }
    return tutte;
  });
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(20);
}

async function foto(page: Page, nome: string) {
  if (!FOTO) return;
  for (const [w, h] of [[360, 740], [820, 1180], [1366, 768]] as const) {
    for (const tema of ['light', 'dark'] as const) {
      await page.setViewportSize({ width: w, height: h });
      await page.emulateMedia({ colorScheme: tema });
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${FOTO}/${nome}-${w}-${tema === 'dark' ? 'scuro' : 'chiaro'}.png` });
    }
  }
  await page.emulateMedia({ colorScheme: 'light' });
}

test('partita breve col motore vero: analisi, riepilogo, sfoglia, spiegazione, Riprova, Allena gli errori', async ({ page }, info) => {
  test.setTimeout(240_000);
  const errori = ascolta(page);
  await semina(page, DONNA);
  await page.goto(indirizzo());
  await finita(page);
  // A fine analisi il riepilogo si apre da solo.
  await expect(riepilogo(page)).toBeVisible();
  await expect(page.getByTestId('ana-precisione')).toHaveText(/^circa \d+$/);
  await expect(page.getByTestId('ana-allena')).toBeVisible();
  if (info.project.name === 'pc') await foto(page, 'riepilogo');
  await page.setViewportSize(info.project.use.viewport!);
  await page.keyboard.press('Escape');
  await expect(riepilogo(page)).toHaveCount(0);

  const inizio = await tavola(page);
  // 5. Dg4: errore certo, segno pieno sulla casa d'arrivo, motivo del maestro.
  await page.keyboard.press('Home');
  for (let i = 0; i < 9; i++) await page.getByRole('button', { name: 'Mossa successiva' }).click();
  await expect(schermata(page)).toHaveAttribute('data-ply', '9');
  await expect(page.getByTestId('ana-segno')).toHaveAttribute('data-casa', 'g4');
  await expect(page.getByTestId('ana-segno')).not.toHaveClass(/ana-segno-vuoto/);
  await expect(page.getByTestId('ana-valutazione')).toHaveClass(/ana-numero-errore/);
  // In vista la frase breve del maestro; il perché per intero è dietro «Di più».
  await expect(page.getByTestId('ana-maestro')).toContainText('perdi');
  // La scacchiera non si sposta cambiando mossa.
  expect(await tavola(page)).toEqual(inizio);
  await senzaScorrimento(page);
  await tocchiGrandi(page);
  await entroIlTetto(page);
  if (info.project.name === 'pc') { await foto(page, 'finita'); await page.setViewportSize(info.project.use.viewport!); }

  const diPiu = page.getByRole('button', { name: 'Di più' });
  await diPiu.click();
  await expect(page.locator('.spiega-testo')).toContainText('donna');
  if (FOTO && info.project.name === 'pc') await page.screenshot({ path: `${FOTO}/spiegazione-pc.png` });
  await page.keyboard.press('Escape');
  await expect(page.locator('.spiega-testo')).toHaveCount(0);
  await expect(diPiu).toBeFocused();

  // Riprova: la posizione di prima, sbloccata; la mossa della partita è sbagliata, senza salvare nulla.
  await page.getByTestId('ana-riprova').click();
  await expect(page.getByTestId('ana-maestro')).toContainText('Trova una mossa migliore');
  await page.locator('.scacchiera').press('/');
  await page.locator('.scacchiera-digita input').fill('d1g4');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('ana-maestro')).toContainText('Sbagliata', { timeout: 30_000 });
  expect(await tavola(page)).toEqual(inizio);
  await page.getByTestId('ana-torna').click();

  await page.getByRole('slider').focus();
  await page.keyboard.press('End');
  await expect(schermata(page)).toHaveAttribute('data-ply', '12');

  await page.getByTestId('ana-apri-riepilogo').click();
  await page.getByTestId('ana-allena').click();
  await expect(page).toHaveURL(/#\/errori-miei$/);
  expect(await conta(page, 'mistakes')).toBe(1);
  expect(await conta(page, 'cards')).toBe(0);
  expect(await conta(page, 'reviews')).toBe(0);
  await page.goBack();
  await expect(schermata(page)).toHaveAttribute('data-stato', 'completa');
  await expect(riepilogo(page)).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('foto: la partita delle immagini approvate, matto compreso', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc');
  test.setTimeout(240_000);
  const errori = ascolta(page);
  await semina(page, BREVE);
  await page.goto(indirizzo());
  await finita(page);
  await page.keyboard.press('Escape');
  const grafico = page.getByRole('slider');
  await grafico.focus();
  await page.keyboard.press('End');
  await expect(page.getByTestId('ana-valutazione')).toHaveText('0-1');
  // Dal grafico si torna fino alla posizione di partenza.
  await page.keyboard.press('Home');
  await expect(schermata(page)).toHaveAttribute('data-ply', '0');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowLeft');
  await expect(schermata(page)).toHaveAttribute('data-ply', '0');
  // Riaperta, parte dal mio primo errore certo.
  await page.reload();
  await expect(schermata(page)).toHaveAttribute('data-ply', '7');
  for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Mossa successiva' }).click();
  await foto(page, 'immagine');
  expect(errori).toEqual([]);
});

test('motore lento: provvisorio, Ferma, ripresa anche dopo una ricarica, app in secondo piano', async ({ page }, info) => {
  test.setTimeout(240_000);
  const errori = ascolta(page);
  await rallenta(page);
  await semina(page, BREVE);
  await page.goto(indirizzo());
  await expect(schermata(page)).toHaveAttribute('data-stato', 'in-corso');
  await expect(page.getByTestId('ana-stato')).toContainText(/(Analizzo|Controllo) \d+ di \d+/, { timeout: 60_000 });
  const inizio = await tavola(page);
  await expect(page.getByTestId('ana-maestro')).toContainText('Puoi già sfogliare.');
  await page.getByRole('button', { name: 'Mossa successiva' }).click();
  await expect(schermata(page)).toHaveAttribute('data-ply', '1');
  if (info.project.name === 'pc') {
    // In corso, a metà: dati pronti e passata veloce già visibili.
    await page.waitForTimeout(5000);
    await foto(page, 'in-corso');
    await page.setViewportSize(info.project.use.viewport!);
  } else await page.waitForTimeout(3000);
  expect(await tavola(page)).toEqual(inizio);
  await entroIlTetto(page);
  await tocchiGrandi(page);

  await page.getByTestId('ana-ferma').click();
  await expect(schermata(page)).toHaveAttribute('data-stato', 'ferma');
  expect(await tavola(page)).toEqual(inizio);
  await expect.poll(() => salvate(page)).toBeGreaterThan(0);
  await page.waitForTimeout(1500); // il salvataggio della pausa
  const prima = await salvate(page);
  await page.waitForTimeout(2500);
  expect(await salvate(page)).toBe(prima); // fermo davvero

  // Dopo una ricarica aspetta «Riprendi».
  await page.reload();
  await expect(schermata(page)).toHaveAttribute('data-stato', 'ferma');
  await page.getByTestId('ana-riprendi').click();
  await expect(schermata(page)).toHaveAttribute('data-stato', 'in-corso');
  await page.waitForTimeout(1500);

  // In secondo piano si ferma, al ritorno riparte da sola.
  const visibile = (si: boolean) => page.evaluate((si) => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => !si });
    document.dispatchEvent(new Event('visibilitychange'));
  }, si);
  await visibile(false);
  await expect(schermata(page)).toHaveAttribute('data-stato', 'ferma');
  await visibile(true);
  await expect(schermata(page)).toHaveAttribute('data-stato', 'in-corso');
  await finita(page);
  expect(await salvate(page)).toBeGreaterThan(prima);
  expect(errori).toEqual([]);
});

test('uscire a metà e partita non trovata; l’id tiene le maiuscole', async ({ page }) => {
  const errori = ascolta(page);
  await rallenta(page);
  await semina(page, BREVE);
  await page.goto(indirizzo());
  await expect(schermata(page)).toHaveAttribute('data-stato', 'in-corso');
  await page.evaluate(() => { window.location.hash = '#/partite'; });
  await expect(page.locator('li.partita')).toHaveCount(1);
  await page.goto(indirizzo('lichess:abcd1234'));
  await expect(page.getByRole('alert')).toHaveText('Partita non trovata.');
  await page.getByRole('link', { name: 'Partite', exact: true }).last().click();
  await expect(page.locator('li.partita')).toHaveCount(1);
  expect(errori).toEqual([]);
});

test('uscita dal repertorio: la mossa del repertorio e «Impara questa linea», senza toccare i ripassi', async ({ page }) => {
  const errori = ascolta(page);
  const { albero } = await scegliRepertorio(page, 'Bianco');
  // Si segue l'albero per due mie mosse, poi se ne gioca un'altra.
  const mosse: string[] = [];
  let fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const gioca = (uci: string) => {
    const g = caricaPosizione(fen);
    g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    fen = g.fen();
    mosse.push(uci);
  };
  const altra = (vietata?: string) => caricaPosizione(fen).moves({ verbose: true }).map((m) => m.lan).find((u) => u !== vietata)!;
  let i = 0;
  for (let k = 0; k < 2; k++) {
    gioca(albero.nodes[i]!.my!.uci);
    const loro = albero.nodes.findIndex((n) => n.parent === i);
    const poi = albero.nodes.findIndex((n) => n.parent === loro && n.my);
    gioca(albero.nodes[poi]!.via!);
    i = poi;
  }
  gioca(altra(albero.nodes[i]!.my!.uci));
  while (mosse.length < 12) gioca(altra());
  const positions = Array.from({ length: mosse.length + 1 }, (_, ply) => ({ ply, pass: 2, eval: { depth: 18, src: 'prova', pvs: [{ cp: 20, moves: [] }] } }));
  await semina(page, mosse, { analisi: positions, qui: true });
  await page.evaluate((h) => { window.location.hash = h; }, `#/analisi/${encodeURIComponent(ID)}`);
  await expect(schermata(page)).toHaveAttribute('data-stato', 'completa');
  await page.getByTestId('ana-apri-riepilogo').click();
  await expect(page.getByTestId('ana-uscita')).toContainText('Mossa 3');
  await expect(page.getByTestId('ana-uscita')).toContainText('Nel repertorio giochi');
  await expect(page.getByTestId('ana-nessun-errore')).toHaveText('Non ho trovato errori.');
  await expect(page.getByTestId('ana-allena')).toHaveCount(0);
  expect(await conta(page, 'cards')).toBe(0);
  await riepilogo(page).getByRole('link', { name: 'Impara questa linea' }).click();
  await expect(page).toHaveURL(/#\/allenamento\?repertorio=.+&modo=impara$/);
  expect(errori).toEqual([]);
});

/** Partita di 150 mosse (cavalli avanti e indietro) con valutazioni finte: serve solo a misurare la schermata. */
function lunga() {
  const giro = ['g1f3', 'g8f6', 'f3g1', 'f6g8', 'b1c3', 'b8c6', 'c3b1', 'c6b8'];
  const moves = Array.from({ length: 300 }, (_, i) => giro[i % giro.length]!);
  const positions = Array.from({ length: 301 }, (_, ply) => ({ ply, pass: 2, eval: { depth: 18, src: 'prova', pvs: [{ cp: ply % 7 * 10, moves: [] }] } }));
  return { moves, positions };
}

test('150 mosse, 200% di testo, tema scuro, movimento ridotto, PC senza scorrimento', async ({ page }) => {
  const errori = ascolta(page);
  const { moves, positions } = lunga();
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await semina(page, moves, { analisi: positions });
  const da = Date.now();
  await page.goto(indirizzo());
  await expect(schermata(page)).toHaveAttribute('data-stato', 'completa');
  await expect(page.locator('.ana-posto .scacchiera-tavola')).toBeVisible();
  expect(Date.now() - da).toBeLessThan(8000);
  await senzaScorrimento(page);
  const t0 = await tavola(page);
  const cambio = Date.now();
  await page.getByRole('slider').focus();
  await page.keyboard.press('End');
  await expect(schermata(page)).toHaveAttribute('data-ply', '300');
  expect(Date.now() - cambio).toBeLessThan(3000);
  expect(await tavola(page)).toEqual(t0);

  await page.setViewportSize({ width: 1366, height: 768 });
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight])).toEqual([0, 0]);
  expect((await tavola(page)).width).toBe(728);

  for (const [w, h] of [[360, 740], [1366, 768]] as const) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await page.waitForTimeout(400);
    await senzaScorrimento(page);
    await expect(page.getByRole('button', { name: 'Mossa successiva' })).toBeAttached();
    if (FOTO && w === 360) await page.screenshot({ path: `${FOTO}/testo-200-${test.info().project.name}.png`, fullPage: true });
  }
  expect(errori).toEqual([]);
});

test('senza rete: una partita analizzata si apre', async ({ page, context }, info) => {
  test.skip(info.project.name !== 'telefono');
  const errori = ascolta(page);
  await semina(page, BREVE);
  await page.goto(indirizzo());
  await finita(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 30_000 }).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(schermata(page)).toHaveAttribute('data-stato', 'completa');
  await expect(page.locator('.ana-posto .scacchiera-tavola')).toBeVisible();
  await context.setOffline(false);
  expect(errori).toEqual([]);
});

test('il motore non parte: si dice, con «Riprova», e la partita si sfoglia lo stesso', async ({ page }) => {
  await page.addInitScript(() => {
    window.Worker = class { constructor() { throw new Error('motore assente'); } } as unknown as typeof Worker;
  });
  await semina(page, BREVE);
  await page.goto(indirizzo());
  await expect(schermata(page)).toHaveAttribute('data-stato', 'errore', { timeout: 30_000 });
  await expect(page.getByTestId('ana-stato')).toContainText('Il motore non risponde.');
  await expect(page.getByTestId('ana-riprendi')).toHaveText('Riprova');
  await page.getByRole('button', { name: 'Mossa successiva' }).click();
  await expect(schermata(page)).toHaveAttribute('data-ply', '1');
});

test('«Disegna»: a tocco traccia senza muovere e senza spostare nulla, e si spegne con «Riprova»', async ({ page }, info) => {
  test.skip(info.project.name === 'pc', 'solo a tocco');
  const errori = ascolta(page);
  if (info.project.name === 'telefono-piccolo') await page.setViewportSize({ width: 360, height: 640 });
  await semina(page, DONNA, { analisi: donnaAnalizzata() });
  await page.goto(indirizzo());
  await expect(page.getByTestId('ana-riprova')).toBeVisible();
  await expect(page.locator('.ana-posto .scacchiera-tavola')).toBeVisible();
  const posti = () => page.evaluate(() => ['.scacchiera-tavola', '.ana-maestro', '.ana-fila'].map((s) => {
    const r = document.querySelector(s)!.getBoundingClientRect();
    return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
  }));
  const prima = await posti();
  const bottone = page.getByTestId('disegna');
  await bottone.tap();
  await expect(bottone).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('disegna-cancella')).toBeInViewport({ ratio: 1 });
  await expect(page.getByTestId('disegna-stato')).toHaveText('Disegno acceso: i pezzi non si muovono.');
  expect(await posti()).toEqual(prima);
  await senzaScorrimento(page);
  await tocchiGrandi(page);
  await page.screenshot({ path: `${process.env.FOTO_DISEGNA ?? info.outputDir}/analisi-disegna-${info.project.name}.png` });
  await page.getByTestId('ana-riprova').tap();
  await expect(bottone).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByTestId('disegna-cancella')).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('«Non riesco a giudicarla»: il pezzo torna indietro; il fuoco non si perde con «Riprova» e «Torna»', async ({ page }) => {
  await page.addInitScript(() => {
    window.Worker = class { constructor() { throw new Error('motore assente'); } } as unknown as typeof Worker;
  });
  await semina(page, DONNA, { analisi: donnaAnalizzata() });
  await page.goto(indirizzo());
  await expect(schermata(page)).toHaveAttribute('data-ply', '9');
  await page.getByTestId('ana-riprova').press('Enter');
  await expect(page.locator('.ana-posto [data-casa]:focus')).toHaveCount(1);
  const scacchiera = page.locator('.ana-posto .scacchiera');
  // La posizione dell'errore è quella col tratto a chi ha sbagliato: si aspetta che sia lei sulla scacchiera.
  await expect(scacchiera).toHaveAttribute('data-fen', / w KQkq - 1 5$/);
  const prima = await scacchiera.getAttribute('data-fen');
  await muovi(page, 'h2h3');
  await expect(page.getByTestId('ana-maestro')).toContainText('Non riesco a giudicarla');
  await expect(scacchiera).toHaveAttribute('data-fen', prima!);
  await page.getByTestId('ana-torna').press('Enter');
  await expect(page.getByTestId('ana-riprova')).toBeFocused();
  // Esc esce anche con il fuoco sulla scacchiera.
  await page.keyboard.press('Enter');
  await expect(page.locator('.ana-posto [data-casa]:focus')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('ana-riprova')).toBeVisible();
  await expect(page.locator('.ana-posto [data-casa]:focus')).toHaveCount(1);
});

test('«Riprendi l’analisi» durante una prova: «Torna alla partita» non ferma l’analisi', async ({ page }) => {
  const errori = ascolta(page);
  await rallenta(page, 3000);
  await semina(page, DONNA, { analisi: donnaAnalizzata(9) });
  // L'analisi è a metà: aspetta «Riprendi».
  await page.evaluate(() => new Promise<void>((ok) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const s = a.result.transaction('analyses', 'readwrite').objectStore('analyses');
      const g = s.getAll();
      g.onsuccess = () => { s.put({ ...g.result[0], complete: false }).onsuccess = () => { a.result.close(); ok(); }; };
    };
  }));
  await page.goto(indirizzo());
  await expect(schermata(page)).toHaveAttribute('data-stato', 'ferma');
  for (let i = 0; i < 9; i++) await page.getByRole('button', { name: 'Mossa successiva' }).click();
  await page.getByTestId('ana-riprova').click();
  await muovi(page, 'h2h3');
  await expect(page.getByTestId('ana-maestro')).toContainText('Controllo');
  await page.getByTestId('ana-riprendi').press('Enter');
  await expect(page.getByTestId('ana-ferma')).toBeFocused();
  // La ripresa ha chiesto la sua posizione al motore, la prova aspetta ancora la sua.
  await page.waitForTimeout(1000);
  await page.getByTestId('ana-torna').click();
  // L'analisi ripresa arriva in fondo da sola: uscire dalla prova non la ferma.
  await finita(page);
  expect(errori).toEqual([]);
});

test('partita con mosse illegali (copia di sicurezza rovinata): lo dice, senza rompersi', async ({ page }) => {
  const errori = ascolta(page);
  await semina(page, ['e2e4', 'e2e4', ...DONNA]);
  await page.goto(indirizzo());
  await expect(page.getByRole('alert')).toHaveText('Non riesco a leggere questa partita.');
  await page.goto(`${BASE}#/oggi`);
  await expect(page.locator('main')).toBeVisible();
  expect(errori).toEqual([]);
});
