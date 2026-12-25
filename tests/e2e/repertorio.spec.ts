import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';
import { INITIAL_FEN, keyLineOf, scalePoints } from '../../src/core/repertoire';
import { applicaUci, positionKey } from '../../src/core/chess';
import type { RepertoireTree } from '../../src/core/model/types';
import type { Dati } from '../../src/data';
import { alternativeAlla, chiaviApertura } from '../../src/screens/albero-dati';
import { lineeCorte, testiProposta, testoCopertura, testoPopolarita, testoRipiego, testoSolidita } from '../../src/screens/repertorio-testi';
import { principaliPrima } from '../../src/screens/repertorio-dati';
import type { Proposal } from '../../src/core/model/types';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
// I dati si rigenerano: tutto ciò che il test si aspetta si ricava dagli stessi file che l'app legge, senza nomi o numeri fissi.
const leggi = <T>(file: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${file}`)).toString()) as T;
interface Albero { id: string; color: 'w' | 'b'; key?: string; firstMove?: string; metrics: { solidityCp: number; popularity: number; theoryLoad: number; coverage5: number } }
interface Testo { base: string }
interface File_ { trees: Albero[]; proposals: { id: string; treeId: string; category: string; fallback?: { keyClass: string }; planId?: string; pros: Testo[]; cons: Testo[] }[] }
interface Apertura { id: string; name: string; family: string; nameIt?: string; uci: string[] }
const LIVELLI = readdirSync('public/data/rep').map((f) => Number(f.split('.')[0]));
const REP = leggi<File_>('rep/2.json.gz');
const APERTURE = leggi<{ openings: Apertura[] }>('openings.json.gz').openings;
const proposti = (c: 'w' | 'b') => REP.trees.filter((t) => t.color === c && REP.proposals.some((p) => p.treeId === t.id));
const BIANCHI = REP.trees.filter((t) => t.color === 'w');
const NERI = REP.trees.filter((t) => t.color === 'b');
const nome = (t: Albero) => APERTURE.find((a) => a.name === t.key && a.nameIt)?.nameIt ?? t.key!;
const linea = (t: Albero) => keyLineOf(APERTURE, t.key!, t.color, t.firstMove);

test.use({ serviceWorkers: 'block' });
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
const senzaScorrimento = async (page: Page) =>
  expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth))).toBeLessThanOrEqual(page.viewportSize()!.width);
const carta = (page: Page, t: Albero) => page.locator(`.rep-carta:not(.rep-mio)[data-albero="${t.id}"]`);
const mio = (page: Page) => page.getByTestId('rep-mio');
const dialogo = (page: Page) => page.getByRole('alertdialog');
async function mostraTutti(page: Page) {
  await expect(page.getByTestId('repertorio')).toBeVisible();
  const altri = page.getByTestId('rep-mostra-altri');
  while (await altri.count()) await altri.first().click();
}
async function apri(page: Page) {
  await page.goto(`${BASE}#/repertorio`);
  await mostraTutti(page);
}
const salvati = (page: Page) => page.evaluate(() => new Promise<{ color: string; level: number; proposalId: string; deleted: boolean; choices: unknown[] }[]>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const g = r.result.transaction('repertoires').objectStore('repertoires').getAll();
    g.onsuccess = () => { r.result.close(); ok(g.result); };
  };
}));
const foto = async (page: Page, n: string, fullPage = false) => {
  if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-041/${test.info().project.name}-${n}.png`, fullPage });
};

test('proposte con indicatori, pro e contro; scegli, sostituisci, togli; resta dopo la ricarica', async ({ page }, info) => {
  const errori = ascolta(page);
  await apri(page);
  await expect(page.getByTestId('rep-vuoto')).toBeVisible();
  // «Livello 2» si tocca bene (almeno 44 px).
  expect((await page.locator('.rep-fascia').boundingBox())!.height).toBeGreaterThanOrEqual(44);
  for (const t of BIANCHI) {
    const c = carta(page, t);
    const m = t.metrics;
    const albero = t as unknown as RepertoireTree;
    await expect(c.locator('.rep-indicatore dd')).toHaveText(
      [`${m.theoryLoad} posizioni`, testoPopolarita(m.popularity), testoSolidita(m.solidityCp), testoCopertura(m.coverage5, lineeCorte(albero))]);
    await expect(c.locator('.miniatura-posizione i')).not.toHaveCount(0);
    await expect(c.getByTestId('rep-linea').locator('.espl-mossa')).toHaveCount(linea(t)!.length);
    await expect(c).not.toContainText('[[');
  }
  // Le proposte di ripiego vengono dopo le principali.
  const ordine = principaliPrima(proposti('w').map((t) => ({ id: t.id, proposta: REP.proposals.find((p) => p.treeId === t.id)! }))).map((x) => x.id);
  expect(await page.locator('.rep-proposta').evaluateAll((l) => l.map((x) => x.getAttribute('data-albero')))).toEqual(ordine);
  for (const t of proposti('w')) {
    const c = carta(page, t);
    const p = REP.proposals.find((x) => x.treeId === t.id)!;
    // Un ripiego lo dice, e non si presenta come «Classica e tattica».
    await expect(c.getByTestId('rep-ripiego')).toHaveCount(p.fallback ? 1 : 0);
    const etichetta = p.fallback ? (p.fallback.keyClass === 'sistema' ? 'Sistema' : null) : p.category === 'sistema' ? 'Sistema' : 'Classica e tattica';
    await expect(c.locator('.rep-categoria')).toHaveText(etichetta ? [etichetta] : []);
    // «Sceglila se…» in testa, poi pro e contro ricavati dai numeri.
    const testi = testiProposta(t as unknown as RepertoireTree, REP.trees as unknown as RepertoireTree[], REP.proposals as unknown as Proposal[]);
    await expect(c.getByTestId('rep-sceglila')).toHaveText(testi.sceglila);
    const contro = testi.pro.length > 0 ? 'Contro' : 'Da sapere';
    await expect(c.locator('.rep-procontro li')).toHaveText([...testi.pro.map((x) => `Pro ${x}`), ...testi.contro.map((x) => `${contro} ${x}`)]);
    if (p.fallback) await expect(c.getByTestId('rep-ripiego')).toHaveText(testoRipiego(p as unknown as Proposal)!);
    // Scheda bassa.
    expect((await c.boundingBox())!.height).toBeLessThan(info.project.name.startsWith('telefono') ? 500 : 560);
  }
  // Gli altri repertori sono dal più popolare.
  const altri = await page.locator('.rep-altro').evaluateAll((li) => li.map((x) => x.getAttribute('data-albero')));
  expect(altri.map((id) => REP.trees.find((t) => t.id === id)!.metrics.popularity)).toEqual(
    BIANCHI.filter((t) => !proposti('w').includes(t)).map((t) => t.metrics.popularity).sort((x, y) => y - x));
  // Prima di «Mostra altri» si vedono al massimo pochi repertori, i più popolari.
  await page.reload();
  await expect(page.getByTestId('repertorio')).toBeVisible();
  const resto = BIANCHI.length - proposti('w').length;
  await expect(page.locator('.rep-altro')).toHaveCount(resto > 4 ? 3 : resto);
  await senzaScorrimento(page);
  await foto(page, 'elenco');
  await foto(page, 'elenco-intero', true);
  await mostraTutti(page);

  const [primo, secondo] = [BIANCHI[0]!, BIANCHI[1]!];
  await carta(page, primo).getByTestId('rep-scegli').click();
  await expect(mio(page)).toHaveCount(1);
  await expect(mio(page)).toContainText(nome(primo));
  await expect(mio(page)).toContainText(/0% imparato \(0 di \d+ linee\)/);
  await expect(carta(page, primo).getByTestId('rep-scelto')).toBeFocused();
  await page.reload();
  await expect(mio(page)).toContainText(nome(primo));
  await mostraTutti(page);

  // Con il Bianco ce n'è uno solo: il secondo prende il posto del primo, con conferma.
  await carta(page, secondo).getByTestId('rep-scegli').click();
  await dialogo(page).getByRole('button', { name: 'Annulla' }).click();
  await expect(mio(page)).toContainText(nome(primo));
  await carta(page, secondo).getByTestId('rep-scegli').click();
  await dialogo(page).getByRole('button', { name: 'Cambia' }).click();
  await expect(mio(page)).toHaveAttribute('data-albero', secondo.id);
  await expect(carta(page, secondo).getByTestId('rep-scelto')).toBeFocused();
  expect((await salvati(page)).filter((r) => !r.deleted)).toHaveLength(1);
  await foto(page, 'scelto');

  await page.getByTestId('rep-togli').click();
  await dialogo(page).getByRole('button', { name: 'Togli' }).click();
  await expect(mio(page)).toHaveCount(0);
  await expect(page.getByTestId('rep-vuoto')).toBeVisible();
  await expect(page.locator('.rep .intro')).toBeFocused();
  await expect(carta(page, secondo).getByTestId('rep-scegli')).toHaveAccessibleName(new RegExp(`: ${nome(secondo).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
  expect(errori).toEqual([]);
});

test('«Inizia ad allenarti» si vede intero appena scelto il repertorio e porta all’allenamento', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  const bottone = page.getByTestId('rep-allenati');
  await expect(bottone).toHaveCount(0);
  await carta(page, BIANCHI[0]!).getByTestId('rep-scegli').click();
  const intero = async () => {
    await expect(bottone).toBeInViewport({ ratio: 1 });
    // Niente sopra: né la barra in basso né l'avviso di salvataggio.
    await expect.poll(() => bottone.evaluate((b) => {
      const r = b.getBoundingClientRect();
      return [r.top + 2, r.bottom - 2].every((y) => b.contains(document.elementFromPoint(r.left + r.width / 2, y)));
    })).toBe(true);
  };
  await intero();
  await page.evaluate(() => window.scrollTo(0, 0));
  await intero();
  await senzaScorrimento(page);
  await foto(page, 'inizia-ad-allenarti');
  await bottone.click();
  await expect(page).toHaveURL(/#\/allenamento\?.*modo=piano/);
  expect(errori).toEqual([]);
});

test('Nero: un repertorio per ogni prima mossa del Bianco', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  await page.getByRole('radio', { name: 'Nero' }).click();
  const primi = [...new Set(NERI.map((t) => t.firstMove))].map((m) => NERI.find((t) => t.firstMove === m)!);
  for (const [i, t] of primi.entries()) {
    await carta(page, t).getByTestId('rep-scegli').click();
    await expect(mio(page)).toHaveCount(i + 1);
  }
  await senzaScorrimento(page);
  await foto(page, 'nero', true);
  expect(errori).toEqual([]);
});

test('dettaglio: obiettivo e piani, scegli, Indietro torna all’elenco', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  // Un repertorio la cui scheda «Obiettivo e piani» ha davvero una linea da provare.
  const piani = leggi<{ plans: { id: string; key: string; explanation: Testo }[] }>('piani.json.gz').plans;
  const t = BIANCHI.find((x) => {
    const id = REP.proposals.find((p) => p.treeId === x.id)?.planId;
    const chiave = positionKey(linea(x)!.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));
    return (piani.find((p) => p.id === id) ?? piani.find((p) => p.key === chiave))?.explanation.base.includes('[[l:');
  })!;
  expect(t, 'nessun piano con una linea nei dati').toBeDefined();
  await carta(page, t).getByTestId('rep-dettagli').click();
  await expect(page.getByTestId('rep-dettaglio')).toBeVisible();
  await expect(page.locator('#titolo-pagina')).toContainText(nome(t));
  const piano = page.getByTestId('rep-piano');
  await expect(piano.locator('.pannello, .non-disponibile')).toBeVisible();
  await expect(piano.getByTestId('piano-fatti')).toBeVisible();
  await expect(piano.locator('.scacchiera-radice[data-pronta="si"]')).toBeVisible();
  await senzaScorrimento(page);
  await foto(page, 'dettaglio');
  await foto(page, 'dettaglio-intero', true);
  const chip = piano.locator('.chip-linea').first();
  await chip.click();
  await expect(page.getByTestId('rep-ripristina')).toBeVisible();
  // La voce di cronologia dell'anteprima nasce in un effetto, dopo il disegno: si aspetta prima di tornare indietro.
  await expect.poll(() => page.evaluate(() => (window.history.state as { strato?: string } | null)?.strato ?? '')).not.toBe('');
  await page.goBack();
  await expect(page.getByTestId('rep-ripristina')).toHaveCount(0);
  await expect(page.getByTestId('rep-dettaglio')).toBeVisible();
  await page.getByTestId('rep-scegli').click();
  await expect(page.getByTestId('rep-scelto')).toBeFocused();
  await page.getByRole('link', { name: 'Repertorio', exact: true }).and(page.locator('.rep-indietro')).click();
  await expect(mio(page)).toHaveAttribute('data-albero', t.id);
  expect(errori).toEqual([]);
});

test('livello senza dati: lo dice; il repertorio scelto resta con il suo livello', async ({ page }) => {
  const senza = [1, 3, 4, 5].find((l) => !LIVELLI.includes(l));
  test.skip(!senza, 'tutti i livelli hanno dati');
  const errori = ascolta(page);
  await apri(page);
  await carta(page, BIANCHI[0]!).getByTestId('rep-scegli').click();
  await expect(mio(page)).toHaveCount(1);
  await page.goto(`${BASE}#/impostazioni`);
  await page.getByRole('radio', { name: new RegExp(`^Livello ${senza}`) }).click();
  await dialogo(page).getByRole('button', { name: 'Cambia livello' }).click();
  await expect(page.getByRole('radio', { name: new RegExp(`^Livello ${senza}`) })).toBeChecked();
  await page.evaluate(() => { window.location.hash = '#/repertorio'; });
  await expect(page.getByText(new RegExp(`per il Livello ${senza} non sono ancora disponibili`))).toBeVisible();
  await expect(page.locator('.rep-carta:not(.rep-mio)')).toHaveCount(0);
  await expect(page.getByTestId('rep-altro-livello')).toContainText('Livello 2');
  await foto(page, 'senza-dati');
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('«Aggiungi al repertorio» nella Scheda e in Posizione, solo dove c’è un albero', async ({ page }) => {
  const errori = ascolta(page);
  const t = BIANCHI.find((x) => APERTURE.some((a) => a.name === x.key))!;
  const apertura = APERTURE.find((a) => a.name === t.key)!;
  await page.goto(`${BASE}#/esplora/${apertura.id}`);
  await expect(page.getByTestId('rep-aggiungi')).toContainText(nome(t));
  await foto(page, 'scheda-aggiungi');
  await page.getByTestId('rep-aggiungi').click();
  await expect(page.getByTestId('rep-gia')).toBeFocused();
  await page.goto(`${BASE}#/esplora/${apertura.id}/posizione`);
  await expect(page.getByTestId('rep-gia')).toBeVisible();
  expect((await salvati(page)).map((r) => r.color)).toEqual(['w']);
  const senza = APERTURE.find((a) => REP.trees.every((x) => x.key && a.name !== x.key && !a.name.startsWith(`${x.key}:`) && !a.name.startsWith(`${x.key},`)))!;
  await page.goto(`${BASE}#/esplora/${senza.id}`);
  await expect(page.getByTestId('espl-esplora')).toBeVisible();
  await page.waitForLoadState('networkidle');
  await expect(page.getByTestId('rep-aggiungi')).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('i nomi dei numeri non si spezzano; la prima proposta si vede subito', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono', 'una sola volta');
  const errori = ascolta(page);
  await page.goto(`${BASE}#/repertorio`);
  await page.getByRole('radio', { name: 'Nero' }).click();
  await expect(page.locator('.rep-proposta').first()).toBeVisible();
  for (const [width, height] of [[360, 740], [390, 844], [740, 360], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    if (width === 360) expect((await page.locator('.rep-proposta').first().boundingBox())!.y).toBeLessThan(420);
    await mostraTutti(page);
    const spezzati = await page.locator('.rep-indicatore dt').evaluateAll((l) => {
      for (const e of l) e.scrollIntoView();
      return l.filter((e) => e.getBoundingClientRect().height > parseFloat(getComputedStyle(e).lineHeight) * 1.5).map((e) => e.textContent);
    });
    expect(spezzati, `${width}x${height}`).toEqual([]);
    await senzaScorrimento(page);
  }
  expect(errori).toEqual([]);
});

test('Posizione: «Aggiungi al repertorio» dice il colore di chi ha la mossa', async ({ page }) => {
  const errori = ascolta(page);
  const italiana = APERTURE.find((a) => a.name === 'Italian Game' && a.uci.length === 5)!;
  await page.goto(`${BASE}#/esplora/${(italiana as Apertura).id}/posizione`);
  const bottoni = page.getByTestId('rep-aggiungi');
  await expect(bottoni.first()).toContainText('(Nero)');
  await expect(bottoni.last()).toContainText('(Bianco)');
  await bottoni.first().click();
  await expect(page.getByTestId('rep-gia')).toBeFocused();
  expect((await salvati(page)).map((r) => r.color)).toEqual(['b']);
  expect(errori).toEqual([]);
});

test('telefono orizzontale: nessuno scorrimento di lato', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono', 'una sola volta');
  await page.setViewportSize({ width: 740, height: 360 });
  await apri(page);
  await senzaScorrimento(page);
  await foto(page, '740x360-elenco');
  await carta(page, BIANCHI[0]!).getByTestId('rep-dettagli').click();
  await expect(page.locator('.scacchiera-radice[data-pronta="si"]')).toBeVisible();
  await senzaScorrimento(page);
  await foto(page, '740x360-dettaglio');
});

// ---- Albero delle linee (V1-042) -----------------------------------------------------------------

interface Nodo { key: string; ply: number; parent?: number; via?: string; my?: { uci: string; rule: string }; leaf?: string }
type ConNodi = Albero & RepertoireTree & { nodes: Nodo[] };
const POSIZIONI = new Map(readdirSync('public/data/pos').flatMap((f) => leggi<{ records: { key: string }[] }>(`pos/${f}`).records.map((r) => [r.key, r] as const)));
const DATI = { aperture: async () => APERTURE, posizione: async (k: string) => POSIZIONI.get(k) ?? null } as unknown as Dati;
const fotoAlbero = async (page: Page, n: string) => {
  if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-042/${test.info().project.name}-${n}.png` });
};
const voci = (page: Page) => page.getByRole('treeitem');
const cammino = (t: ConNodi, i: number): string[] => (i === 0 ? [] : [...cammino(t, t.nodes[i]!.parent!), t.nodes[i]!.via!]);
const fen = (t: ConNodi, i: number) => cammino(t, i).reduce((f, u) => applicaUci(f, u), INITIAL_FEN);

/** Il primo nodo (e albero con il Bianco) con una mossa che si può davvero cambiare. */
async function primoCambio() {
  for (const t of BIANCHI as ConNodi[]) {
    for (const [i, n] of t.nodes.entries()) {
      if (!n.my) continue;
      const a = await alternativeAlla(t, t, i, fen(t, i), [], { tolleranzaCp: 30, maxMosse: 20 }, DATI);
      if (a.offerte.length) return { t, i, offerte: a.offerte, figlio: t.nodes.findIndex((x) => x.parent === i) };
    }
  }
  throw new Error('nessuna mossa da cambiare nei dati');
}

async function scegliEApri(page: Page, t: Albero) {
  await apri(page);
  await carta(page, t).getByTestId('rep-scegli').click();
  await mio(page).getByTestId('rep-albero').click();
  await expect(page.getByTestId('albero')).toBeVisible();
  await expect(page.locator('.alb-stato').first()).toBeVisible();
}

test('albero: tutte le mosse, stati, rami, tastiera e posizione con spiegazione', async ({ page }, info) => {
  const errori = ascolta(page);
  const t = [...BIANCHI as ConNodi[]].sort((a, b) => b.nodes.length - a.nodes.length)[0]!;
  await scegliEApri(page, t);
  await expect(page.getByRole('tree')).toBeVisible();
  const inizio = await voci(page).count();
  await fotoAlbero(page, 'albero');

  const t0 = Date.now();
  await page.getByRole('button', { name: 'Apri tutti i rami' }).click();
  await expect(voci(page)).toHaveCount(t.nodes.length - 1);
  expect(Date.now() - t0).toBeLessThan(2000);
  expect(t.nodes.length - 1).toBeGreaterThanOrEqual(inizio);
  // Ogni mia mossa ha uno stato; senza ripassi sono tutte nuove. Ogni foglia dice perché finisce.
  const mie = t.nodes.filter((n, i) => i > 0 && n.ply % 2 === 1).length;
  await expect(page.locator('.alb-stato')).toHaveText(Array<string>(mie).fill('nuova'));
  await expect(page.locator('.alb-freq')).toHaveCount(t.nodes.length - 1 - mie);
  await expect(page.locator('.alb-foglia')).toHaveCount(t.nodes.filter((n) => n.leaf).length);
  await senzaScorrimento(page);
  await fotoAlbero(page, 'albero-aperto');

  await page.getByRole('button', { name: 'Chiudi i rami' }).click();
  await expect(page.locator('[role="treeitem"][aria-expanded="true"]')).toHaveCount(0);
  // Tastiera: una sola voce nel giro del Tab; giù, fine, su; destra apre, sinistra chiude.
  await expect(page.locator('[role="treeitem"][tabindex="0"]')).toHaveCount(1);
  await voci(page).first().focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowDown');
  await expect(voci(page).nth(1)).toBeFocused();
  await expect(voci(page).nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(voci(page).last()).toBeFocused();
  const chiuso = page.locator('[role="treeitem"][aria-expanded="false"]').first();
  if (await chiuso.count()) {
    const id = await chiuso.getAttribute('data-id');
    const ramo = page.locator(`[data-id="${id}"]`);
    const prima = await voci(page).count();
    await ramo.focus();
    await page.keyboard.press('ArrowRight');
    await expect(ramo).toHaveAttribute('aria-expanded', 'true');
    expect(await voci(page).count()).toBeGreaterThan(prima);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowLeft'); // dal primo figlio torna alla testa del ramo, o chiude il figlio
    await ramo.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(ramo).toHaveAttribute('aria-expanded', 'false');
    // Dito o mouse: la freccetta apre.
    await ramo.locator('> .alb-riga .alb-apri').click();
    await expect(ramo).toHaveAttribute('aria-expanded', 'true');
  }
  // La riga scelta mostra la posizione, ancorata, e la spiegazione (o «non disponibile»).
  await voci(page).nth(1).locator('> .alb-riga').click();
  await expect(voci(page).nth(1)).toHaveAttribute('aria-selected', 'true');
  if (await page.getByTestId('alb-spiega').count()) {
    await expect(page.locator('.alb-lato .miniatura-posizione')).toBeInViewport();
    await page.getByTestId('alb-spiega').click();
    await expect(page.getByRole('dialog').getByTestId('pannello-corpo')).not.toBeEmpty();
    await fotoAlbero(page, 'spiegazione');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await voci(page).first().focus();
    await page.keyboard.press('End');
    await expect(voci(page).last()).toBeInViewport();
    await expect(page.locator('.alb-lato .miniatura-posizione')).toBeInViewport();
  } else {
    expect(info.project.name).toBe('pc');
    await expect(page.getByTestId('pannello-corpo')).not.toBeEmpty();
    await expect(page.locator('.alb-lato .scacchiera-radice[data-pronta="si"]')).toBeVisible();
    await fotoAlbero(page, 'spiegazione');
  }
  await senzaScorrimento(page);
  // Sul telefono la scacchiera ancorata sta intera sotto l'intestazione, anche dopo lo scorrimento.
  if (info.project.name.startsWith('telefono')) {
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(() => page.evaluate(() =>
      document.querySelector('.alb-lato .miniatura-posizione')!.getBoundingClientRect().top - document.querySelector('.testata')!.getBoundingClientRect().bottom)).toBeGreaterThanOrEqual(0);
  }
  await page.getByTestId('alb-allena').click();
  await expect(page).toHaveURL(/#\/allenamento\?repertorio=/);
  expect(errori).toEqual([]);
});

test('albero: cambia mossa, resta dopo la ricarica, si torna alla consigliata', async ({ page }) => {
  const errori = ascolta(page);
  const { t, i, offerte, figlio } = await primoCambio();
  await scegliEApri(page, t);
  await page.getByRole('button', { name: 'Apri tutti i rami' }).click();
  const percorso = cammino(t, i);
  const vecchia = page.locator(`[data-id="${[...percorso, t.nodes[figlio]!.via].join(' ')}"]`);
  const nuova = page.locator(`[data-id="${[...percorso, offerte[0]!.uci].join(' ')}"]`);
  await vecchia.locator('> .alb-riga').click();
  await page.getByTestId('alb-cambia').click();
  const opzioni = page.getByTestId('alb-opzioni').locator('.alb-opzione');
  await expect(opzioni).toHaveCount(offerte.length);
  // La tolleranza si ricontrolla qui sulle linee del motore, senza passare dalla funzione dell'app.
  const pvs = (POSIZIONI.get(t.nodes[i]!.key) as unknown as { eval: { pvs: { cp?: number; mate?: number; moves: string[] }[] } }).eval.pvs;
  const mio_ = (p: { cp?: number; mate?: number }) => (t.color === 'w' ? 1 : -1) * (p.mate !== undefined ? Math.sign(p.mate) * (100_000 - Math.abs(p.mate)) : p.cp!);
  for (const uci of await opzioni.evaluateAll((b) => b.map((x) => x.getAttribute('data-uci')!))) {
    expect(mio_(pvs[0]!) - mio_(pvs.find((p) => p.moves[0] === uci)!)).toBeLessThanOrEqual(30);
  }
  // Nessun avviso sopra i testi del foglio.
  await expect(page.locator('.toast')).toHaveCount(0);
  for (const [k, o] of offerte.entries()) {
    await expect(opzioni.nth(k)).toHaveAttribute('data-uci', o.uci);
    await expect(opzioni.nth(k)).toContainText(/Giocata nel .+ delle partite/);
    await expect(opzioni.nth(k)).toContainText(/Valutazione [+−]?[\dM]/);
  }
  await fotoAlbero(page, 'cambia-mossa');
  await opzioni.first().click();
  await expect(nuova).toBeFocused();
  await expect(vecchia).toHaveCount(0);
  await expect(nuova).toHaveAccessibleName(/scelta da te/);
  await expect(page.getByTestId('alb-ripristina-tutte')).toBeVisible();
  expect((await salvati(page))[0]!.choices).toContainEqual({ key: t.nodes[i]!.key, uci: offerte[0]!.uci });
  await fotoAlbero(page, 'mossa-cambiata');

  await page.reload();
  await expect(page.getByTestId('albero')).toBeVisible();
  await page.getByRole('button', { name: 'Apri tutti i rami' }).click();
  await expect(nuova).toHaveCount(1);
  await expect(page.getByTestId('alb-nota-consigliate')).toContainText('Hai cambiato delle mosse');
  await page.goto(`${BASE}#/repertorio`);
  await expect(page.getByTestId('rep-nota-consigliate')).toBeVisible();
  await page.getByTestId('rep-togli').click();
  await expect(dialogo(page)).toContainText('Le mosse che hai cambiato vengono azzerate.');
  await dialogo(page).getByRole('button', { name: 'Annulla' }).click();
  await mio(page).getByTestId('rep-albero').click();
  await page.getByRole('button', { name: 'Apri tutti i rami' }).click();
  await nuova.locator('> .alb-riga').click();
  await page.getByTestId('alb-consigliata').click();
  await expect(vecchia).toBeFocused();
  await expect(page.getByTestId('alb-ripristina-tutte')).toHaveCount(0);
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('albero: le mosse dell’apertura non si cambiano', async ({ page }) => {
  const errori = ascolta(page);
  const { t } = await primoCambio();
  const chiavi = chiaviApertura(t, APERTURE as never);
  const i = t.nodes.findIndex((n) => n.my && chiavi.has(n.key));
  await scegliEApri(page, t);
  await page.getByRole('button', { name: 'Apri tutti i rami' }).click();
  await page.locator(`[data-id="${[...cammino(t, i), t.nodes[i]!.my!.uci].join(' ')}"] > .alb-riga`).click();
  const nota = page.getByTestId('alb-apertura');
  await expect(nota).toContainText('Questa mossa fa parte dell’apertura. Per giocare altro, scegli un altro repertorio');
  await expect(page.getByTestId('alb-cambia')).toHaveCount(0);
  await senzaScorrimento(page);
  await fotoAlbero(page, 'mossa-di-apertura');
  expect((await nota.getByRole('link', { name: 'scegli un altro repertorio' }).boundingBox())!.height).toBeGreaterThanOrEqual(48);
  await nota.getByRole('link', { name: 'scegli un altro repertorio' }).click();
  await expect(page.getByTestId('repertorio')).toBeVisible();
  await expect(page.locator('.toast')).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('albero: di un repertorio non scelto si guarda soltanto', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  await carta(page, BIANCHI[0]!).getByTestId('rep-dettagli').click();
  await page.getByTestId('rep-albero').click();
  await expect(page.getByRole('tree')).toBeVisible();
  await expect(page.getByTestId('alb-cambia')).toHaveCount(0);
  await expect(page.getByTestId('alb-allena')).toHaveCount(0);
  await page.locator('.alb-cima .rep-indietro').click();
  await expect(page.getByTestId('rep-dettaglio')).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId('repertorio')).toBeVisible();
  expect(errori).toEqual([]);
});

test('albero: telefono in orizzontale e testo raddoppiato', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  const errori = ascolta(page);
  await scegliEApri(page, BIANCHI[0]!);
  await page.setViewportSize({ width: 740, height: 360 });
  await senzaScorrimento(page);
  await voci(page).first().focus();
  await page.keyboard.press('End');
  await expect(voci(page).last()).toBeInViewport();
  await expect(page.getByTestId('alb-spiega')).toBeInViewport();
  await fotoAlbero(page, '740x360');
  await page.setViewportSize({ width: 360, height: 740 });
  await page.evaluate(() => {
    for (const e of document.querySelectorAll<HTMLElement>('.alb *')) {
      const s = getComputedStyle(e);
      e.dataset['corpo'] = `${parseFloat(s.fontSize) * 2}px ${parseFloat(s.lineHeight) * 2 || 0}px`;
    }
    for (const e of document.querySelectorAll<HTMLElement>('.alb *')) {
      const [f, l] = e.dataset['corpo']!.split(' ');
      e.style.fontSize = f!;
      if (l !== '0px') e.style.lineHeight = l!;
    }
  });
  await senzaScorrimento(page);
  await fotoAlbero(page, 'testo-200');
  await voci(page).first().focus();
  await page.keyboard.press('End');
  await expect(voci(page).last()).toBeInViewport();
  expect(errori).toEqual([]);
});

test('«Mostra altri» dice contro quale prima mossa; «Togli» nel dettaglio di un altro livello lascia il fuoco sul titolo', async ({ page }) => {
  const errori = ascolta(page);
  await page.goto(`${BASE}#/repertorio`);
  await page.getByRole('radio', { name: 'Nero' }).click();
  await expect(page.locator('.rep-carta').first()).toBeVisible();
  const nomi = await page.getByTestId('rep-mostra-altri').evaluateAll((b) => b.map((x) => x.getAttribute('aria-label') ?? ''));
  expect(new Set(nomi).size).toBe(nomi.length);
  for (const n of nomi) expect(n).toMatch(/^Mostra altri \d+ repertori contro 1\. /);

  const senza = [1, 3, 4, 5].find((l) => !LIVELLI.includes(l));
  test.skip(!senza, 'tutti i livelli hanno dati');
  await page.getByRole('radio', { name: 'Bianco' }).click();
  await mostraTutti(page);
  await carta(page, BIANCHI[0]!).getByTestId('rep-scegli').click();
  await expect(mio(page)).toHaveCount(1);
  await page.goto(`${BASE}#/impostazioni`);
  await page.getByRole('radio', { name: new RegExp(`^Livello ${senza}`) }).click();
  await dialogo(page).getByRole('button', { name: 'Cambia livello' }).click();
  await expect(page.getByRole('radio', { name: new RegExp(`^Livello ${senza}`) })).toBeChecked();
  await page.evaluate(() => { window.location.hash = '#/repertorio'; });
  await mio(page).getByRole('link', { name: /^Vedi dettagli/ }).click();
  await page.getByTestId('rep-togli').click();
  await dialogo(page).getByRole('button', { name: 'Togli' }).click();
  await expect(page.getByText(/non è disponibile per il Livello/)).toBeVisible();
  await expect(page.locator('#titolo-pagina')).toBeFocused();
  expect(errori).toEqual([]);
});

test('dettaglio su PC: le coordinate della scacchiera non salgono sopra la barra fissa', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc', 'una sola volta');
  await apri(page);
  await carta(page, BIANCHI[0]!).getByTestId('rep-scegli').click();
  await mio(page).getByRole('link', { name: /^Vedi dettagli/ }).click();
  await expect(page.getByTestId('rep-togli')).toBeVisible();
  await expect(page.locator('.rep-tavola coords').first()).toBeAttached();
  // La finestra si accorcia finché le lettere delle colonne cadono dentro la barra, ferma in basso.
  await page.waitForLoadState('networkidle');
  const fondo = await page.locator('.rep-tavola coords.files').evaluate((e) => Math.round(e.getBoundingClientRect().bottom + window.scrollY));
  await page.setViewportSize({ width: 1440, height: fondo + 10 });
  // Nel punto di ogni lettera deve esserci la barra, non la lettera.
  // Le coordinate non ricevono il puntatore: per sapere chi è disegnato sopra glielo si ridà.
  await page.addStyleTag({ content: '.rep-tavola coords, .rep-tavola coord { pointer-events: auto !important; }' });
  await expect.poll(() => page.evaluate(() => {
    const barra = document.querySelector('.rep-azione-fissa')!;
    const b = barra.getBoundingClientRect();
    return [...document.querySelector('.rep-tavola coords.files')!.children].map((c) => {
      const r = c.getBoundingClientRect();
      const y = r.top + r.height / 2;
      if (y < b.top || y > b.bottom) return 'fuori dalla barra';
      return barra.contains(document.elementFromPoint(r.left + r.width / 2, y)) ? 'barra' : 'coordinata';
    });
  })).toEqual(Array(8).fill('barra'));
});
