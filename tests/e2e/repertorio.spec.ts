import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { expect, test, type Page } from './csp';
import { INITIAL_FEN, keyLineOf, scalePoints } from '../../src/core/repertoire';
import { applicaUci, positionKey } from '../../src/core/chess';
import type { AlberoUnito } from '../../src/core/model/types';
import type { Dati } from '../../src/data';
import { alternativeAlla, chiaviApertura } from '../../src/screens/albero-dati';
import { testiProposta, testoDaStudiare, testoPopolarita, testoSolidita } from '../../src/screens/repertorio-testi';
import { nomeAlbero } from '../../src/screens/repertorio-dati';
import { ALBERI, INDICE } from './alberi';
import { testoDoppio } from './allenare';
import { saltaPrimoAvvio } from './salta-primo-avvio';

const BASE = '/scacchi-aperture/';
// I dati si rigenerano: tutto ciò che il test si aspetta si ricava dagli stessi file che l'app legge, senza nomi o numeri fissi.
const leggi = <T>(file: string): T => JSON.parse(gunzipSync(readFileSync(`public/data/${file}`)).toString()) as T;
type Albero = AlberoUnito;
interface Testo { base: string }
interface Apertura { id: string; name: string; family: string; nameIt?: string; uci: string[] }
const APERTURE = leggi<{ openings: Apertura[] }>('openings.json.gz').openings;
// Nell'elenco stanno le aperture `listed`; le proposte hanno il posto dato da `order`.
const ELENCATI = ALBERI.filter((t) => INDICE.trees.find((v) => v.id === t.id)!.listed);
const proposta = (t: Albero) => INDICE.proposals.find((p) => p.treeId === t.id);
const proposti = (c: 'w' | 'b') => ELENCATI.filter((t) => t.color === c && proposta(t)).sort((a, b) => proposta(a)!.order - proposta(b)!.order);
const BIANCHI = ELENCATI.filter((t) => t.color === 'w');
const NERI = ELENCATI.filter((t) => t.color === 'b');
const nome = (t: Pick<Albero, 'key' | 'label'>) => nomeAlbero(t, APERTURE as never).nome;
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
/** «Aggiungi apertura», con anche le altre aperture aperte. */
async function apri(page: Page) {
  await page.goto(`${BASE}#/repertorio/aggiungi`);
  await expect(page.getByTestId('rep-pagina-aggiungi')).toBeVisible();
  const altre = page.locator('.rep-altre:not([open]) > summary');
  if (await altre.count()) await altre.click();
}
/** Le mie aperture. */
async function mie(page: Page) {
  await page.goto(`${BASE}#/repertorio`);
  await expect(page.getByTestId('repertorio')).toBeVisible();
}
/** Il dettaglio di una mia apertura, toccando il suo riquadro. */
async function dettaglioDiMio(page: Page) {
  await mie(page);
  await mio(page).first().getByRole('link').click();
  await expect(page.getByTestId('rep-dettaglio')).toBeVisible();
}
const salvati = (page: Page) => page.evaluate(() => new Promise<{ color: string; treeId: string; deleted: boolean; choices: unknown[] }[]>((ok, ko) => {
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

/** Mette l'inglese nel profilo (e la copia in `localStorage` che serve al primo disegno), poi ricarica. */
async function inInglese(page: Page) {
  await page.evaluate(() => new Promise<void>((ok) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const ts = new Date().toISOString();
      const t = a.result.transaction('profile', 'readwrite');
      const s = t.objectStore('profile');
      const g = s.get('profile');
      g.onsuccess = () => s.put({ createdAt: ts, deleted: false, ...g.result, id: 'profile', updatedAt: ts, prefs: { ...g.result?.prefs, lingua: 'en' } });
      t.oncomplete = () => { a.result.close(); ok(); };
    };
    localStorage.setItem('scacchi-aperture:lingua', 'en');
  }));
  await page.reload();
}

const ETICHETTA_GRUPPI = ['w', 'e2e4', 'd2d4'];
const gruppoDi = (t: Albero) => (t.color === 'w' ? 'w' : t.firstMove!);

test('proposte e altre aperture: ordine, miniature, «Per cominciare»', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  const proposte = ETICHETTA_GRUPPI.flatMap((g) => ELENCATI.filter((t) => gruppoDi(t) === g && proposta(t)).sort((a, b) => proposta(a)!.order - proposta(b)!.order));
  expect(await page.locator('.rep-proposta').evaluateAll((l) => l.map((x) => x.getAttribute('data-albero')))).toEqual(proposte.map((t) => t.id));
  await expect(page.locator('.rep-inizio')).toHaveCount(ETICHETTA_GRUPPI.length);
  // Le altre, gruppo per gruppo, dalla più popolare.
  const altre = ETICHETTA_GRUPPI.flatMap((g) => ELENCATI.filter((t) => gruppoDi(t) === g && !proposta(t)).sort((a, b) => b.metrics.popularity - a.metrics.popularity));
  expect(await page.locator('.rep-altro').evaluateAll((l) => l.map((x) => x.getAttribute('data-albero')))).toEqual(altre.map((t) => t.id));
  await expect(page.locator('.rep-voce .miniatura-posizione')).toHaveCount(ELENCATI.length);
  for (const box of await page.locator('.rep-carta [data-testid="rep-scegli"]').evaluateAll((l) => l.map((x) => x.getBoundingClientRect().height))) expect(box).toBeGreaterThanOrEqual(44);
  await senzaScorrimento(page);
  await foto(page, 'aggiungi', true);
  expect(errori).toEqual([]);
});

test('dettaglio delle proposte e delle altre: indicatori, pro e contro', async ({ page }) => {
  const errori = ascolta(page);
  for (const t of BIANCHI) {
    await page.goto(`${BASE}#/repertorio/${t.id}`);
    await expect(page.locator('#titolo-pagina')).toContainText(nome(t));
    const m = t.metrics;
    const dd = page.locator('.rep-indicatore dd');
    await expect(dd).toHaveCount(3);
    await expect(dd.nth(0)).toHaveText(testoDaStudiare(m.positions));
    await expect(dd.nth(1)).toHaveText(testoPopolarita(m.popularity));
    await expect(dd.nth(2)).toContainText(testoSolidita(m.solidityCp));
    await expect(page.getByTestId('rep-linea').locator('.espl-mossa')).toHaveCount(linea(t)!.length);
    await expect(page.getByTestId('rep-dettaglio')).not.toContainText('[[');
    if (!proposta(t)) continue;
    // «Sceglila se…» in testa, poi pro e contro ricavati dai numeri.
    const testi = testiProposta(proposta(t)!, (id) => nome(ALBERI.find((x) => x.id === id)!));
    await expect(page.getByTestId('rep-sceglila')).toHaveText(testi.sceglila);
    const contro = testi.pro.length > 0 ? 'Contro' : 'Da sapere';
    await expect(page.locator('.rep-procontro li')).toHaveText([...testi.pro.map((x) => `Pro ${x}`), ...testi.contro.map((x) => `${contro} ${x}`)]);
  }
  await senzaScorrimento(page);
  expect(errori).toEqual([]);
});

test('vuoto, scegli, sostituisci, togli; resta dopo la ricarica', async ({ page }) => {
  const errori = ascolta(page);
  await mie(page);
  await expect(page.getByTestId('rep-vuoto')).toContainText('Nessuna apertura, per ora.');
  await expect(page.locator('.rep-proposta')).toHaveCount(3);
  await senzaScorrimento(page);
  await foto(page, 'vuoto', true);

  const [primo, secondo] = [BIANCHI[0]!, BIANCHI[1]!];
  await apri(page);
  await carta(page, primo).getByTestId('rep-scegli').click();
  await expect(carta(page, primo).getByTestId('rep-scelto')).toBeFocused();
  await page.reload();
  await mie(page);
  await expect(mio(page)).toHaveCount(1);
  await expect(mio(page)).toContainText(nome(primo));
  await expect(mio(page).getByRole('link')).toHaveAccessibleName(/0 di \d+ mosse imparate/);
  await expect(mio(page).locator('.rep-conto')).toHaveText(`0/${primo.metrics.positions.find((n) => n > 0)}`);

  // Con il Bianco ce n'è uno solo: il secondo prende il posto del primo, con conferma.
  await apri(page);
  await carta(page, secondo).getByTestId('rep-scegli').click();
  await dialogo(page).getByRole('button', { name: 'Annulla' }).click();
  await expect(carta(page, primo).getByTestId('rep-scelto')).toBeVisible();
  await carta(page, secondo).getByTestId('rep-scegli').click();
  await dialogo(page).getByRole('button', { name: 'Cambia' }).click();
  await expect(carta(page, secondo).getByTestId('rep-scelto')).toBeFocused();
  expect((await salvati(page)).filter((r) => !r.deleted)).toHaveLength(1);
  await mie(page);
  await expect(mio(page)).toHaveAttribute('data-albero', secondo.id);
  await foto(page, 'scelto');

  await dettaglioDiMio(page);
  await page.getByTestId('rep-togli').click();
  await dialogo(page).getByRole('button', { name: 'Togli' }).click();
  await expect(page.getByTestId('rep-scegli')).toBeFocused();
  await expect(page.getByTestId('rep-scegli')).toHaveAccessibleName(new RegExp(`: ${nome(secondo).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
  await mie(page);
  await expect(page.getByTestId('rep-vuoto')).toBeVisible();
  expect(errori).toEqual([]);
});

test('«Scegli tutte e tre» con un tocco', async ({ page }) => {
  const errori = ascolta(page);
  await mie(page);
  await page.getByTestId('rep-tutte').click();
  await expect(mio(page)).toHaveCount(3);
  await expect(page.getByTestId('rep-tutte')).toHaveCount(0);
  expect((await salvati(page)).filter((r) => !r.deleted).map((r) => r.color).sort()).toEqual(['b', 'b', 'w']);
  await senzaScorrimento(page);
  await foto(page, 'tre');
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
  const primi = [...new Set(NERI.map((t) => t.firstMove))].map((m) => NERI.find((t) => t.firstMove === m)!);
  for (const t of primi) {
    await carta(page, t).getByTestId('rep-scegli').click();
    await expect(carta(page, t).getByTestId('rep-scelto')).toBeVisible();
  }
  await mie(page);
  await expect(mio(page)).toHaveCount(primi.length);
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
    const chiave = positionKey(linea(x)!.reduce((f, u) => applicaUci(f, u), INITIAL_FEN));
    return piani.find((p) => p.key === chiave)?.explanation.base.includes('[[l:');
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
  await page.locator('.rep-indietro').click();
  await expect(page.getByTestId('rep-pagina-aggiungi')).toBeVisible();
  await expect(carta(page, t).getByTestId('rep-scelto')).toBeVisible();
  await page.getByRole('link', { name: 'Indietro' }).click();
  await expect(mio(page)).toHaveAttribute('data-albero', t.id);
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
  const senza = APERTURE.find((a) => ALBERI.every((x) => x.key && a.name !== x.key && !a.name.startsWith(`${x.key}:`) && !a.name.startsWith(`${x.key},`)))!;
  await page.goto(`${BASE}#/esplora/${senza.id}`);
  await expect(page.getByTestId('espl-esplora')).toBeVisible();
  await page.waitForLoadState('networkidle');
  await expect(page.getByTestId('rep-aggiungi')).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('i nomi dei numeri non si spezzano; la prima proposta si vede subito', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono', 'una sola volta');
  const errori = ascolta(page);
  for (const [width, height] of [[360, 740], [390, 844], [740, 360], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    await apri(page);
    if (width === 360) expect((await page.locator('.rep-proposta').first().boundingBox())!.y).toBeLessThan(420);
    await senzaScorrimento(page);
    await page.goto(`${BASE}#/repertorio/${proposti('w')[0]!.id}`);
    await expect(page.locator('.rep-indicatore dt').first()).toBeVisible();
    const spezzati = await page.locator('.rep-indicatore dt').evaluateAll((l) =>
      l.filter((e) => e.getBoundingClientRect().height > parseFloat(getComputedStyle(e).lineHeight) * 1.5).map((e) => e.textContent));
    expect(spezzati, `${width}x${height}`).toEqual([]);
    await senzaScorrimento(page);
  }
  expect(errori).toEqual([]);
});

test('testo al 200%: le mie e «Aggiungi» senza scorrimento di lato; tocchi da 44 px; in inglese', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  const errori = ascolta(page);
  await mie(page);
  await page.getByTestId('rep-tutte').click();
  await expect(mio(page)).toHaveCount(3);
  await testoDoppio(page);
  await senzaScorrimento(page);
  await foto(page, 'mie-200', true);
  for (const e of await page.locator('.rep-elenco a, .rep-elenco button, .titolo-pagina a:visible').all()) expect((await e.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await apri(page);
  await testoDoppio(page);
  await senzaScorrimento(page);
  await foto(page, 'aggiungi-200', true);
  await inInglese(page);
  await expect(page.locator('#titolo-pagina')).toHaveText('Add opening');
  await expect(page.locator('.rep-aggiungi')).toContainText('Italian Game');
  await expect(page.locator('.rep-aggiungi')).not.toContainText(/Italiana|Per cominciare|Scelta/);
  expect(errori).toEqual([]);
});

test('da tastiera: lente, «Esplora», «Aggiungi apertura», una mia apertura', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc', 'una sola volta');
  await mie(page);
  await page.getByTestId('rep-tutte').focus();
  await page.keyboard.press('Enter');
  await expect(mio(page)).toHaveCount(3);
  await expect(page.locator('#titolo-pagina')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.rep-esplora-testa')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(mio(page).first().getByRole('link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('rep-dettaglio')).toBeVisible();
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
type ConNodi = Omit<Albero, 'nodes'> & AlberoUnito & { nodes: Nodo[] };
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
  // Dai più piccoli: ogni alternativa provata è un ricalcolo.
  for (const t of [...BIANCHI].sort((a, b) => a.nodes.length - b.nodes.length) as ConNodi[]) {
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
  await expect(carta(page, t).getByTestId('rep-scelto')).toBeVisible();
  await dettaglioDiMio(page);
  await page.getByTestId('rep-albero').click();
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
  await mie(page);
  await expect(page.getByTestId('rep-segno')).toHaveText('Mosse cambiate');
  await dettaglioDiMio(page);
  await expect(page.getByTestId('rep-nota-consigliate')).toContainText('Hai cambiato delle mosse');
  await page.getByTestId('rep-togli').click();
  await expect(dialogo(page)).toContainText('Le mosse che hai cambiato vengono azzerate.');
  await dialogo(page).getByRole('button', { name: 'Annulla' }).click();
  await page.getByTestId('rep-albero').click();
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
  await expect(page.getByTestId('rep-pagina-aggiungi')).toBeVisible();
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

test('dettaglio su PC: le coordinate della scacchiera non salgono sopra la barra fissa', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc', 'una sola volta');
  await apri(page);
  await carta(page, BIANCHI[0]!).getByTestId('rep-scegli').click();
  await expect(carta(page, BIANCHI[0]!).getByTestId('rep-scelto')).toBeVisible();
  await dettaglioDiMio(page);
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

/** Parole dell'interfaccia (DESIGN_V3 4.0): menù, numeri, mosse, scacchiere e nomi delle aperture (sono dati) esclusi. */
const parole = (page: Page) => page.evaluate(() => {
  const fuori = '.solo-lettori, .rep-nome, .espl-nomi, .rep-conto, .miniatura-posizione, .scacchiera-radice, svg, nav';
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest(fuori) || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});

test('parole entro il tetto: Aperture 10, Esplora 30, anche in inglese', async ({ page }) => {
  const errori = ascolta(page);
  const entro = async (tetto: number) => {
    const p = await parole(page);
    expect(p.length, p.join(' ')).toBeLessThanOrEqual(tetto);
  };
  await mie(page);
  await page.getByTestId('rep-tutte').click();
  await expect(mio(page)).toHaveCount(3);
  await entro(10);
  await page.goto(`${BASE}#/esplora`);
  await expect(page.locator('.espl-voce')).toHaveCount(20);
  await entro(30);
  await inInglese(page);
  await expect(page.locator('#titolo-pagina')).toHaveText('Explore');
  await expect(page.locator('.espl-voce')).toHaveCount(20);
  await entro(30);
  await mie(page);
  await expect(mio(page)).toHaveCount(3);
  await entro(10);
  expect(errori).toEqual([]);
});
