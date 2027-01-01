import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { expect, test, type Page, type TestInfo } from './csp';
import { premiRisolvi } from './partenza';
import { applicaUci, caricaPosizione, positionKey } from '../../src/core/chess';
import { SOUND_LOSS_CP } from '../../src/core/params';
import type { PositionRecord, RefutationSet, AlberoUnito } from '../../src/core/model/types';
import { candidatesWithinTolerance, clampToleranceCp, usableEval } from '../../src/core/repertoire';
import { sideToMove } from '../../src/core/repertoire/score';
import { saltaPrimoAvvio } from './salta-primo-avvio';
import { ALBERI } from './alberi';
import { impara, posizioniPrincipali, risposte, seminaRipassi } from './allenare';

const BASE = '/scacchi-aperture/';
// I dati si rigenerano: le mosse giuste si ricavano dagli stessi file che l'app legge, senza nomi o numeri fissi.

// Mosse entro la tolleranza predefinita, calcolate dagli stessi file e dalla stessa funzione che usa l'app.
const RECORD = new Map(readdirSync('public/data/pos').flatMap((f) => (
  (JSON.parse(gunzipSync(readFileSync(`public/data/pos/${f}`)).toString()) as { records: PositionRecord[] }).records
)).map((r) => [r.key, r]));
const buone = (fen: string): string[] => {
  const e = RECORD.get(positionKey(fen))?.eval;
  return usableEval(e) ? candidatesWithinTolerance(e, sideToMove(positionKey(fen)), clampToleranceCp(undefined)).map((v) => v.uci) : [];
};

test.use({ serviceWorkers: 'block' });

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

const all = (page: Page) => page.getByTestId('all');
const scacchiera = (page: Page) => page.locator('.all .scacchiera');
const messaggio = (page: Page) => page.getByTestId('all-messaggio');
const fase = (page: Page) => all(page).getAttribute('data-fase');
const inPiedi = async (page: Page) => expect(all(page)).toHaveAttribute('data-armato', 'si');
const giocabile = async (page: Page) => {
  await expect(scacchiera(page)).toHaveAttribute('data-bloccata', 'no', { timeout: 10_000 });
  await inPiedi(page);
};
const foto = async (page: Page, info: TestInfo, n: string) => {
  if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/v1-043/${info.project.name}-${n}.png` });
};

interface Salvato { cardId: string; correct: boolean; hintUsed: boolean }
const leggi = <T>(page: Page, archivio: string) => page.evaluate((nome) => new Promise<unknown[]>((ok, ko) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onerror = () => ko(r.error);
  r.onsuccess = () => {
    const g = r.result.transaction(nome).objectStore(nome).getAll();
    g.onsuccess = () => { r.result.close(); ok(g.result); };
  };
}), archivio) as Promise<T[]>;

/** Sceglie il primo repertorio del colore dalla schermata Repertorio e restituisce il suo albero e l'indirizzo dell'allenamento. */
async function scegliRepertorio(page: Page, colore: 'Bianco' | 'Nero' = 'Bianco'): Promise<{ albero: AlberoUnito; id: string }> {
  await page.goto(`${BASE}#/repertorio`);
  // Senza aperture, Aperture propone le tre «Per cominciare»: l'id dell'albero comincia con il colore.
  const carta = page.locator(`.rep-carta[data-albero^="${colore === 'Nero' ? 'b' : 'w'}-"]`).first();
  const idAlbero = await carta.getAttribute('data-albero');
  await carta.getByTestId('rep-scegli').click();
  await expect(page.getByTestId('rep-mio')).toHaveCount(1);
  const [r] = await leggi<{ id: string }>(page, 'repertoires');
  return { albero: ALBERI.find((a) => a.id === idAlbero)!, id: r!.id };
}

async function posizione(page: Page): Promise<string> {
  return (await scacchiera(page).getAttribute('data-fen'))!;
}
const nodoDi = (albero: AlberoUnito, fen: string) => albero.nodes.find((n) => n.key === positionKey(fen) && n.my)!;
const giusta = async (page: Page, albero: AlberoUnito) => nodoDi(albero, await posizione(page)).my!.uci;
const mosseLegali = (fen: string) => caricaPosizione(fen).moves({ verbose: true }).map((m) => m.from + m.to + (m.promotion ?? ''));
/** Una mossa legale diversa da quella del repertorio; `rara` = tra le ultime, che non sono mosse giocate. */
async function sbagliata(page: Page, albero: AlberoUnito): Promise<string> {
  const g = await giusta(page, albero);
  const tutte = mosseLegali(await posizione(page)).filter((u) => u !== g && !u.startsWith('e1') && u.length === 4);
  return tutte.find((u) => u[0] === 'a' || u[0] === 'h') ?? tutte[0]!;
}

async function centro(page: Page, casa: string) {
  // Dopo un cambio di misura chessground ridisegna le caselle: si aspetta che ci siano.
  let misura = null as null | { x: number; y: number; width: number; height: number };
  await expect.poll(async () => (misura = await page.locator('.all cg-board').boundingBox()) !== null).toBe(true);
  const b = misura!;
  const bianco = (await scacchiera(page).getAttribute('data-orientamento')) !== 'nero';
  const x = casa.charCodeAt(0) - 97;
  const y = Number(casa[1]) - 1;
  return { x: b.x + ((bianco ? x : 7 - x) + 0.5) * (b.width / 8), y: b.y + ((bianco ? 7 - y : y) + 0.5) * (b.height / 8) };
}
async function muovi(page: Page, uci: string) {
  const da = await centro(page, uci.slice(0, 2));
  await page.mouse.click(da.x, da.y);
  const a = await centro(page, uci.slice(2, 4));
  await page.mouse.click(a.x, a.y);
}

async function trascina(page: Page, uci: string) {
  const da = await centro(page, uci.slice(0, 2));
  const a = await centro(page, uci.slice(2, 4));
  await page.mouse.move(da.x, da.y);
  await page.mouse.down();
  await page.mouse.move(a.x, a.y, { steps: 5 });
  await page.mouse.up();
}

/** Apre la sessione del repertorio e, se la posizione è nuova, passa alla domanda. */
async function inizia(page: Page, id: string, extra = '') {
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&seme=1${extra}`);
  await page.getByTestId('all-inizia').click();
  await expect(all(page)).toBeVisible();
}
/** Sessione di soli ripassi su posizioni già studiate: lì ogni risposta vale un voto. */
async function ripassa(page: Page, albero: AlberoUnito, id: string, extra = '') {
  await seminaRipassi(page, albero);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&modo=ripassa&seme=1${extra}`);
  await expect(all(page)).toBeVisible();
}
async function allaDomanda(page: Page) {
  await expect(all(page)).toBeVisible();
  await impara(page);
  await inPiedi(page);
  if ((await fase(page)) === 'presentazione') await page.getByTestId('all-provo').click();
  await expect(all(page)).toHaveAttribute('data-fase', 'domanda');
  await giocabile(page);
}

const senzaScorrimento = async (page: Page, verticale = true) => {
  expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth))).toBeLessThanOrEqual(page.viewportSize()!.width);
  if (verticale) expect(await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)).toBeLessThanOrEqual(0);
};

test('senza repertorio: lo dice e porta a sceglierlo', async ({ page }, info) => {
  const errori = ascolta(page);
  await page.goto(`${BASE}#/allenamento`);
  await expect(page.getByText('Non hai ancora un repertorio')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Scegli un repertorio' })).toBeVisible();
  await foto(page, info, 'senza-repertorio');
  await page.goto(`${BASE}#/allenamento?repertorio=inesistente`);
  await expect(page.getByText(/repertorio/).first()).toBeVisible();
  await page.getByRole('button', { name: 'Esci' }).click();
  await expect(page).toHaveURL(/#\/repertorio/);
  expect(errori).toEqual([]);
});

test('giro completo: presentazione, risposta giusta, errore con confutazione, riprova, riepilogo', async ({ page }, info) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&seme=1`);
  await expect(page.getByTestId('all-conteggio')).toContainText(/Posizioni nuove: \d+/);
  await senzaScorrimento(page, false);
  await foto(page, info, 'scelta');
  await page.getByTestId('all-inizia').click();

  // All'inizio della tappa: «La so già» oppure «Impara».
  await expect(all(page)).toHaveAttribute('data-fase', 'offerta');
  await expect(page.getByTestId('all-la-so')).toHaveAccessibleName('La so già: gioca la linea senza aiuto');
  await foto(page, info, 'offerta');
  await impara(page);
  // Posizione nuova: prima si mostra (freccia e spiegazione), poi si chiede.
  await expect(all(page)).toHaveAttribute('data-fase', 'presentazione');
  await expect(messaggio(page)).toContainText('Posizione nuova');
  await expect(page.getByTestId('all-frase').or(page.locator('.all .frase-testo')).first()).toBeVisible();
  await expect(page.getByTestId('descrizioni-segni')).toContainText('Freccia');
  await foto(page, info, 'presentazione');
  await allaDomanda(page);
  await expect(page.locator('.navigazione, .nav')).toHaveCount(0);
  await expect(messaggio(page)).toContainText('Tocca a te');
  await senzaScorrimento(page, info.project.name.startsWith('telefono'));
  await foto(page, info, 'domanda');
  // La prova di una mossa appena vista non dà voto.
  await muovi(page, await giusta(page, albero));
  await expect(messaggio(page)).toContainText('Giusto!');
  expect(await leggi<Salvato>(page, 'reviews')).toEqual([]);

  // Il resto del giro su posizioni già studiate, dove ogni risposta vale.
  await page.goto(`${BASE}#/oggi`);
  await ripassa(page, albero, id);
  await allaDomanda(page);

  // Giusta: conferma, la frase del maestro in vista e il resto dietro «Di più»; la scacchiera non si sposta.
  const prima = await all(page).getAttribute('data-scheda');
  const tavola = () => page.locator('.all-campo').boundingBox();
  const prime = await tavola();
  await muovi(page, await giusta(page, albero));
  await expect(messaggio(page)).toContainText('Giusto!');
  await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
  await expect(page.locator('.all-maestro')).toBeInViewport({ ratio: 1 });
  expect(await tavola()).toEqual(prime);
  await inPiedi(page);
  await page.getByRole('button', { name: 'Di più' }).click();
  await expect(page.locator('.spiega-testo')).toBeVisible();
  await page.getByRole('button', { name: 'Chiudi la spiegazione' }).click();
  await expect(page.locator('.spiega-testo')).toHaveCount(0);
  expect(await tavola()).toEqual(prime);
  await foto(page, info, 'giusta');
  await senzaScorrimento(page, info.project.name.startsWith('telefono'));
  await page.getByTestId('all-avanti').click();
  await expect(all(page)).not.toHaveAttribute('data-scheda', prima!);
  await allaDomanda(page);
  const scheda = (await all(page).getAttribute('data-scheda'))!;
  const fen = await posizione(page);

  // Errore: perché non va, la risposta sulla scacchiera, poi la mossa giusta e si riprova.
  const male = await sbagliata(page, albero);
  await muovi(page, male);
  await expect(all(page)).toHaveAttribute('data-fase', 'errore');
  await expect(messaggio(page)).toContainText(/Non è questa|nel repertorio c[’']è/i);
  let grave = false;
  await expect(page.locator('.all-linea, [data-testid="all-senza-analisi"]').first()).toBeVisible({ timeout: 15_000 });
  if (await page.locator('.all-linea').count()) {
    grave = (await page.locator('.all .timbro').allTextContents()).join().includes('Sbagliata');
    await expect(page.getByTestId('descrizioni-segni')).toContainText(grave ? 'rossa' : 'blu');
    await expect.poll(async () => posizione(page)).not.toBe(applicaUci(fen, male));
    await expect(page.locator('.all-messaggio > .solo-lettori')).toContainText('Risposta dell');
  } else await expect(page.getByTestId('all-senza-analisi')).toContainText('Analisi non disponibile');
  await senzaScorrimento(page, info.project.name.startsWith('telefono'));
  await foto(page, info, 'errore');
  await inPiedi(page);
  await page.getByTestId('all-giusta').click();
  await expect(messaggio(page)).toContainText('La mossa giusta è');
  await expect.poll(async () => posizione(page)).toBe(applicaUci(fen, nodoDi(albero, fen).my!.uci));
  await foto(page, info, 'mossa-giusta');
  await inPiedi(page);
  await page.getByTestId('all-riprova').click();
  await giocabile(page);
  await muovi(page, male);
  // Rosso solo con l'errore provato; se è lieve (o senza analisi) la stessa mossa è solo diversa.
  await expect(messaggio(page)).toContainText(grave ? 'Non è questa. Prova ancora.' : 'Non è la mossa del repertorio. Prova ancora.');
  await expect(messaggio(page)).toHaveClass(grave ? /all-messaggio-errore/ : /all-messaggio-info/);
  // La mossa torna indietro: si gioca di nuovo solo quando la posizione è tornata quella di prima.
  await expect.poll(async () => posizione(page)).toBe(fen);
  await giocabile(page);
  await muovi(page, nodoDi(albero, fen).my!.uci);
  await expect(messaggio(page)).toContainText('È la mossa del repertorio');
  // La riprova non si salva: per questa posizione resta la sola risposta sbagliata.
  expect((await risposte(page)).filter((r) => r.cardId === scheda).map((r) => r.correct)).toEqual([false]);
  await inPiedi(page);
  await page.getByTestId('all-avanti').click();

  await allaDomanda(page);
  await page.getByTestId('all-ferma').click();
  await expect(page.getByTestId('all-fine')).toContainText('Hai fatto 2 di');
  await expect(page.getByTestId('all-risultato')).toHaveText('1 su 2 al primo colpo');
  await expect(page.getByTestId('all-errore')).toHaveCount(1);
  await expect(page.getByTestId('all-prossimo')).toContainText('Prossimo ripasso:');
  await expect(page.getByTestId('all-fatto')).toBeInViewport();
  await senzaScorrimento(page, false);
  await foto(page, info, 'riepilogo');
  await page.getByTestId('all-fatto').click();
  await expect(page).toHaveURL(/#\/repertorio/);
  expect(errori).toEqual([]);
});

test('la frase breve del maestro: in vista la corta, «Di più» la base, senza markup', async ({ page }, info) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await ripassa(page, albero, id);
  await allaDomanda(page);
  await muovi(page, await sbagliata(page, albero));
  await expect(page.locator('.all-linea, [data-testid="all-senza-analisi"]').first()).toBeVisible({ timeout: 15_000 });
  const corta = page.getByTestId('all-frase');
  if (!(await corta.count())) test.skip(true, 'per questa mossa non c’è una spiegazione');
  // Le parole che si vedono (la mossa letta dal lettore di schermo non conta).
  const vista = await corta.evaluate((e) => {
    const c = e.cloneNode(true) as HTMLElement;
    c.querySelectorAll('.solo-lettori').forEach((n) => n.remove());
    return c.textContent!.trim();
  });
  expect(vista.split(/\s+/).length).toBeLessThanOrEqual(12);
  await foto(page, info, 'frase-errore');
  await inPiedi(page);
  await page.getByRole('button', { name: 'Di più' }).click();
  await expect(page.locator('.spiega-testo')).toBeVisible();
  await expect(page.locator('.spiega-testo')).not.toContainText('[[');
  expect(await page.locator('.spiega-testo .pannello-paragrafo').count()).toBeGreaterThan(0);
  expect(errori).toEqual([]);
});

test('ricarica a metà: le risposte date restano e la sessione riprende', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await ripassa(page, albero, id);
  await allaDomanda(page);
  const fatta = (await all(page).getAttribute('data-scheda'))!;
  await muovi(page, await giusta(page, albero));
  await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
  await page.reload();
  // Il modo è nell'indirizzo: niente riquadro iniziale, si riprende.
  await expect(all(page)).toBeVisible();
  await expect(page.getByTestId('all-ripresa')).toContainText('oggi hai già fatto 1 posizione');
  // Si riparte dalla mossa 1: quella già ripassata è un passaggio, che non si registra; poi la posizione seguente.
  await expect(all(page)).toHaveAttribute('data-scheda', fatta);
  await allaDomanda(page);
  await muovi(page, await giusta(page, albero));
  await expect(all(page)).not.toHaveAttribute('data-scheda', fatta);
  expect((await risposte(page)).map((r) => r.cardId)).toEqual([fatta]);

  // Sbagliata e ricaricata: torna in questa sessione.
  await allaDomanda(page);
  const male = (await all(page).getAttribute('data-scheda'))!;
  await muovi(page, await sbagliata(page, albero));
  await expect(all(page)).toHaveAttribute('data-fase', 'errore');
  await page.reload();
  await expect(all(page)).toBeVisible();
  const viste = new Set<string>();
  // Dopo la ricarica torna in coda (anche in fondo): si salta finché ricompare.
  for (let i = 0; i < 30 && !viste.has(male); i++) {
    await allaDomanda(page);
    viste.add((await all(page).getAttribute('data-scheda'))!);
    if (!viste.has(male)) await page.getByTestId('all-salta').click();
  }
  expect([...viste]).toContain(male);
  expect(await risposte(page)).toHaveLength(2);
  expect(errori).toEqual([]);
});

test('indizio, «Mostra la mossa», tastiera', async ({ page }, info) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  // «Ora provo» da tastiera, su una posizione nuova.
  await inizia(page, id);
  await impara(page);
  await inPiedi(page);
  await page.keyboard.press('Enter');
  await expect(all(page)).toHaveAttribute('data-fase', 'domanda');
  // Indizi e voto «con aiuto» su un ripasso.
  await page.goto(`${BASE}#/oggi`);
  await ripassa(page, albero, id);
  await giocabile(page);
  const g = await giusta(page, albero);
  await page.keyboard.press('s');
  await expect(messaggio(page)).toContainText(`Suggerimento: muovi il pezzo in ${g.slice(0, 2)}`);
  await expect(page.getByTestId('descrizioni-segni')).toContainText(g.slice(0, 2));
  await page.getByTestId('all-indizio').click();
  await expect(messaggio(page)).toContainText('La mossa è');
  await foto(page, info, 'indizio');
  await expect(page.getByTestId('all-indizio')).toHaveCount(0);
  // Mossa scritta da tastiera («/»).
  await page.keyboard.press('/');
  await page.getByTestId('campo-mosse').locator('input').fill(g);
  await page.keyboard.press('Enter');
  await expect(messaggio(page)).toContainText('Giusto!');
  expect((await risposte(page))[0]).toMatchObject({ correct: true, hintUsed: true });
  await page.keyboard.press('Escape');
  await inPiedi(page);
  await page.getByTestId('all-avanti').click();
  const orientamento = await scacchiera(page).getAttribute('data-orientamento');
  await allaDomanda(page);
  await page.keyboard.press('f');
  await expect(scacchiera(page)).not.toHaveAttribute('data-orientamento', orientamento!);
  expect(errori).toEqual([]);
});

test('con il Nero la scacchiera è dalla parte del Nero', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page, 'Nero');
  await inizia(page, id);
  await allaDomanda(page);
  await expect(scacchiera(page)).toHaveAttribute('data-orientamento', 'nero');
  await muovi(page, await giusta(page, albero));
  await expect(messaggio(page)).toContainText('Giusto!');
  expect(errori).toEqual([]);
});

test('errore col Nero con «Riduci animazioni»: freccia sulla risposta e posizione dopo la risposta', async ({ page }) => {
  const errori = ascolta(page);
  await page.goto(`${BASE}#/impostazioni`);
  const riduci = page.getByRole('switch', { name: /Riduci animazioni/ });
  await riduci.click();
  await expect(riduci).toBeChecked();
  const { albero, id } = await scegliRepertorio(page, 'Nero');
  await inizia(page, id);
  await expect(page.locator('html')).toHaveAttribute('data-movimento', 'ridotto');
  const { fen, uci, linea } = await sbagliaCon(page, albero, (f, u) => (CONFUTAZIONI.get(positionKey(f))?.byMove[u]?.pvs[0]?.moves.length ?? 0) >= 2);
  await expect(scacchiera(page)).toHaveAttribute('data-orientamento', 'nero');
  const dopoRisposta = [uci, linea[0]!].reduce((f, m) => applicaUci(f, m), fen);
  await expect.poll(async () => posizione(page)).toBe(dopoRisposta);
  const frecce = page.getByTestId('descrizioni-segni').locator('li').filter({ hasText: 'Freccia' });
  await expect(frecce).toHaveCount(1);
  // Stesso verdetto per timbro e freccia: rossa solo con «Sbagliata».
  const grave = (await page.locator('.all .timbro').textContent())!.includes('Sbagliata');
  await expect(frecce).toContainText(grave ? 'rossa' : 'blu');
  await expect(frecce).toContainText(new RegExp(`${linea[0]!.slice(0, 2)}.*${linea[0]!.slice(2, 4)}`));
  expect(errori).toEqual([]);
});

test('doppio tocco e tocchi durante le animazioni non contano due volte', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await ripassa(page, albero, id);
  await allaDomanda(page);
  const g = await giusta(page, albero);
  await muovi(page, g);
  // Il secondo tocco di «Avanti» cade su «Salta» della posizione dopo: non salta.
  await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
  await page.getByTestId('all-avanti').dblclick();
  await expect(all(page)).toBeVisible();
  await page.mouse.click((await centro(page, 'e2')).x, (await centro(page, 'e2')).y); // mentre l'avversario muove
  await allaDomanda(page);
  expect(await risposte(page)).toHaveLength(1);
  await expect(page.getByTestId('all-progresso')).toHaveText(/^1\//);
  expect(errori).toEqual([]);
});

/** Blocca il salvataggio tenendo aperta una transazione su `reviews`: l'esito non deve aspettarlo. */
const bloccaSalvataggio = (page: Page) => page.evaluate(() => new Promise<void>((ok) => {
  const r = indexedDB.open('scacchi-aperture');
  r.onsuccess = () => {
    const w = window as unknown as { sblocca: boolean };
    w.sblocca = false;
    const s = r.result.transaction(['reviews', 'cards'], 'readwrite').objectStore('reviews');
    const gira = () => { if (!w.sblocca) s.count().onsuccess = gira; };
    gira();
    ok();
  };
}));

test('l’esito compare entro 100 ms dal gesto che gioca la mossa, anche se il salvataggio è fermo', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await ripassa(page, albero, id);
  for (const tipo of ['giusta', 'sbagliata', 'trascinata'] as const) {
    await allaDomanda(page);
    const uci = tipo === 'sbagliata' ? await sbagliata(page, albero) : await giusta(page, albero);
    await bloccaSalvataggio(page);
    // Con due tocchi chessground gioca la mossa alla pressione del secondo (il rilascio può arrivare anche dopo l'esito);
    // trascinando, la gioca al rilascio. Vale l'istante dell'ultimo di quegli eventi.
    await page.evaluate((evento) => {
      const w = window as unknown as { gesto: number; esito: number };
      w.gesto = w.esito = 0;
      addEventListener(evento, (e) => { w.gesto = e.timeStamp; }, { capture: true });
      const m = document.querySelector('[data-testid="all-messaggio"]')!;
      new MutationObserver((_x, o) => {
        if (!/Giusto!|Non è la mossa del repertorio|Non è questa/.test(m.textContent ?? '')) return;
        w.esito = performance.now();
        o.disconnect();
      }).observe(m, { subtree: true, childList: true, characterData: true });
    }, tipo === 'trascinata' ? 'pointerup' : 'pointerdown');
    if (tipo === 'trascinata') await trascina(page, uci);
    else await muovi(page, uci);
    await expect(messaggio(page)).toContainText(tipo === 'sbagliata' ? /Non è (la mossa del repertorio|questa)/ : 'Giusto!', { timeout: 1000 });
    const { gesto, esito } = await page.evaluate(() => { const w = window as unknown as { gesto: number; esito: number }; return { gesto: w.gesto, esito: w.esito }; });
    expect(gesto).toBeGreaterThan(0);
    expect(esito).toBeGreaterThan(0);
    expect(esito - gesto).toBeGreaterThanOrEqual(0);
    expect(esito - gesto).toBeLessThanOrEqual(100);
    await page.evaluate(() => { (window as unknown as { sblocca: boolean }).sblocca = true; });
    await expect(all(page)).toHaveAttribute('data-fase', tipo === 'sbagliata' ? 'errore' : 'giusta');
    await inPiedi(page);
    await page.getByTestId('all-avanti').click();
  }
  expect(errori).toEqual([]);
});

// Confutazioni preparate (`conf/`): la linea e la perdita attese si ricavano dagli stessi file che l'app legge.
const CONFUTAZIONI = new Map(readdirSync('public/data/conf').flatMap((f) => (
  (JSON.parse(gunzipSync(readFileSync(`public/data/conf/${f}`)).toString()) as { sets: RefutationSet[] }).sets
)).map((s) => [s.key, s]));

/** Va avanti nella sessione finché c'è un errore che soddisfa `cerca`, e lo gioca. */
async function sbagliaCon(page: Page, albero: AlberoUnito, cerca: (fen: string, uci: string) => boolean) {
  for (let i = 0; i < 25; i++) {
    await allaDomanda(page);
    const fen = await posizione(page);
    const attesa = nodoDi(albero, fen).my!.uci;
    const uci = mosseLegali(fen).find((u) => u !== attesa && u.length === 4 && !u.startsWith('e1') && !buone(fen).includes(u) && cerca(fen, u));
    if (uci) {
      await muovi(page, uci);
      await expect(all(page)).toHaveAttribute('data-fase', 'errore');
      return { fen, uci, linea: CONFUTAZIONI.get(positionKey(fen))!.byMove[uci]!.pvs[0]!.moves };
    }
    await muovi(page, attesa);
    await page.getByTestId('all-avanti').click();
    await inPiedi(page);
    if ((await fase(page)) === 'fuori') await page.getByTestId('all-avanti').click();
  }
  throw new Error('nessun errore adatto nei dati');
}

test('errore lieve: «Nel repertorio c’è un’altra mossa», nel messaggio e nel titolo', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await inizia(page, id);
  const { fen, uci } = await sbagliaCon(page, albero, (f, u) => {
    const e = RECORD.get(positionKey(f))?.eval;
    const dopo = CONFUTAZIONI.get(positionKey(f))?.byMove[u]?.pvs[0];
    if (!dopo || !usableEval(e) || dopo.cp === undefined || e.pvs[0]!.cp === undefined) return false;
    const perdita = (sideToMove(positionKey(f)) === 'w' ? 1 : -1) * (e.pvs[0]!.cp - dopo.cp);
    // Perdita piccola e nessuna presa nelle prime mosse della risposta: niente materiale in gioco.
    let g = applicaUci(f, u);
    const prese = dopo.moves.slice(0, 8).some((m) => { const presa = mosseLegali(g).includes(m) && caricaPosizione(g).get(m.slice(2, 4) as never); g = applicaUci(g, m); return !!presa; });
    return perdita >= 0 && perdita <= SOUND_LOSS_CP && !prese;
  });
  expect(fen).toBeTruthy();
  // La frase del maestro o, se parla d'altro, la frase di servizio: lo si dice una volta sola.
  await expect(messaggio(page)).toContainText(/nel repertorio c[’']è/i);
  expect((await messaggio(page).innerText()).match(/nel repertorio c[’']è/gi)!.length).toBe(1);
  await expect(messaggio(page)).not.toContainText('Non è questa');
  await expect(messaggio(page)).not.toHaveClass(/errore/);
  await expect(page.locator('.all .timbro')).toContainText('Vicino');
  await expect(page.getByTestId('descrizioni-segni')).toContainText('blu puntinata');
  await expect(page.getByTestId('descrizioni-segni')).not.toContainText('rossa');
  // «Rigiocala» con la stessa mossa lieve: non diventa un errore.
  await inPiedi(page);
  await page.getByTestId('all-riprova').click();
  await giocabile(page);
  await muovi(page, uci);
  await expect(messaggio(page)).toContainText('Non è la mossa del repertorio. Prova ancora.');
  await expect(messaggio(page)).not.toContainText('Non è questa');
  await expect(messaggio(page)).not.toHaveClass(/errore/);
  expect(errori).toEqual([]);
});

test('dopo l’errore si anima solo la risposta; «Ripristina» è in vista dopo aver toccato la linea', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await inizia(page, id);
  const { fen, uci, linea } = await sbagliaCon(page, albero, (f, u) => (CONFUTAZIONI.get(positionKey(f))?.byMove[u]?.pvs[0]?.moves.length ?? 0) >= 3);
  const dopoRisposta = [uci, linea[0]!].reduce((f, m) => applicaUci(f, m), fen);
  await expect.poll(async () => posizione(page)).toBe(dopoRisposta);
  // La regia è finita («Ripeti»): nessun altro passo è in coda.
  await expect(page.getByTestId('all-pausa')).toHaveText('Ripeti');
  expect(await posizione(page)).toBe(dopoRisposta);
  const frecce = page.getByTestId('descrizioni-segni').locator('li').filter({ hasText: 'Freccia' });
  await expect(frecce).toHaveCount(1);
  // Stesso verdetto per timbro e freccia: rossa solo con «Sbagliata».
  const grave = (await page.locator('.all .timbro').allTextContents()).join().includes('Sbagliata');
  await expect(frecce).toContainText(grave ? 'rossa' : 'blu');
  await expect(frecce).toContainText(new RegExp(`${linea[0]!.slice(0, 2)}.*${linea[0]!.slice(2, 4)}`));

  // Toccata la linea, il seguito si vede e «Ripristina» è nello schermo senza scorrere.
  await page.locator('.all-linea .chip').click();
  await expect(page.getByTestId('all-ripristina')).toBeInViewport({ ratio: 1 });
  await expect.poll(async () => posizione(page)).not.toBe(dopoRisposta);
  await page.getByTestId('all-ripristina').click();
  await expect(page.getByTestId('all-ripristina')).toHaveCount(0);
  await expect.poll(async () => posizione(page)).toBe(dopoRisposta);
  expect(errori).toEqual([]);
});

test('dopo l’errore, in orizzontale sta tutto in vista; col testo al 200% la scacchiera torna intera', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono', 'le misure si impostano qui: una volta sola');
  const errori = ascolta(page);
  await page.setViewportSize({ width: 740, height: 360 });
  const { albero, id } = await scegliRepertorio(page);
  await inizia(page, id);
  await allaDomanda(page);
  await muovi(page, await sbagliata(page, albero));
  await expect(page.locator('.all-linea, [data-testid="all-senza-analisi"]').first()).toBeVisible({ timeout: 15_000 });
  for (const [width, height] of [[740, 360], [844, 390]] as const) {
    await page.setViewportSize({ width, height });
    await expect(page.locator('.all-maestro')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.all-campo')).toBeInViewport({ ratio: 1 });
    await expect(page.getByTestId('all-riprova')).toBeInViewport({ ratio: 1 });
    await senzaScorrimento(page);
  }
  await page.setViewportSize({ width: 360, height: 740 });
  const chip = page.locator('.all-linea .chip');
  if (await chip.count()) {
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await chip.click();
    await page.getByTestId('all-ripristina').click();
    await expect(page.locator('.all-campo')).toBeInViewport({ ratio: 1 });
  }
  expect(errori).toEqual([]);
});

test('motore fermo: «analisi non disponibile» e si va avanti', async ({ page }, info) => {
  const errori = ascolta(page);
  await page.addInitScript(() => {
    window.Worker = class { onmessage = null; onerror = null; postMessage() {} terminate() {} } as unknown as typeof Worker;
  });
  // Senza le confutazioni preparate (se ci sono): resta solo il motore, che è fermo.
  await page.route('**/data/manifest.json', async (r) => {
    const m = await (await r.fetch()).json() as { files: { path: string }[] };
    await r.fulfill({ json: { ...m, files: m.files.filter((f) => !f.path.startsWith('conf/')) } });
  });
  const { albero, id } = await scegliRepertorio(page);
  await inizia(page, id);
  // Si va avanti finché c'è una mossa dopo la quale nemmeno i dati hanno un'analisi (così si deve chiedere al motore).
  let fen = '';
  let senza: string | undefined;
  for (let i = 0; i < 10 && !senza; i++) {
    await allaDomanda(page);
    fen = await posizione(page);
    const attesa = nodoDi(albero, fen).my!.uci;
    senza = mosseLegali(fen).find((u) => u !== attesa && u.length === 4 && !u.startsWith('e1')
      && !usableEval(RECORD.get(positionKey(applicaUci(fen, u)))?.eval));
    if (!senza) {
      await muovi(page, attesa);
      await page.getByTestId('all-avanti').click();
    }
  }
  expect(senza, 'ogni mossa ha già un’analisi nei dati').toBeDefined();
  await muovi(page, senza!);
  await expect(all(page)).toHaveAttribute('data-fase', 'errore');
  await expect(page.getByTestId('all-avanti')).toBeVisible(); // mai bloccato, anche mentre analizza
  await expect(page.getByTestId('all-senza-analisi')).toContainText('Analisi non disponibile', { timeout: 12_000 });
  // Senza una risposta da far vedere, la mossa sbagliata si ritira.
  await expect.poll(async () => posizione(page)).toBe(fen);
  await foto(page, info, 'senza-analisi');
  await inPiedi(page);
  await page.getByTestId('all-avanti').click();
  await allaDomanda(page);
  expect(errori).toEqual([]);
});

test('dati non leggibili: messaggio e «Riprova»', async ({ page }, info) => {
  const { id } = await scegliRepertorio(page);
  await page.route('**/data/rep/**', (r) => r.abort());
  await page.goto(`${BASE}#/allenamento?repertorio=${id}`);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Riprova' })).toBeVisible();
  await foto(page, info, 'dati-non-leggibili');
  await page.unroute('**/data/rep/**');
  await page.getByRole('button', { name: 'Riprova' }).click();
  await expect(page.getByTestId('all-inizia')).toBeVisible();
});

test('dopo una risposta giusta si aspetta «Avanti»', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await inizia(page, id);
  await allaDomanda(page);
  await muovi(page, await giusta(page, albero));
  await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
  await page.waitForTimeout(2000);
  await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
  await expect(page.getByTestId('all-avanti')).toBeFocused();
  expect(errori).toEqual([]);
});

test('buona mossa fuori repertorio: non è mai mostrata come errore', async ({ page }, info) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await inizia(page, id);
  let trovata = false;
  for (let i = 0; i < 8 && !trovata; i++) {
    await allaDomanda(page);
    const fen = await posizione(page);
    const attesa = nodoDi(albero, fen).my!.uci;
    const altra = buone(fen).find((u) => u !== attesa && u.length === 4 && !u.startsWith('e1'));
    if (!altra) {
      await muovi(page, attesa);
      await page.getByTestId('all-avanti').click();
      continue;
    }
    trovata = true;
    await page.evaluate(() => {
      const w = window as unknown as { testi: string[] };
      w.testi = [];
      const m = document.querySelector('[data-testid="all-messaggio"]')!;
      new MutationObserver(() => w.testi.push(m.textContent ?? '')).observe(m, { subtree: true, childList: true, characterData: true });
    });
    await muovi(page, altra);
    await expect(all(page)).toHaveAttribute('data-fase', 'alternativa');
    await expect(messaggio(page)).toContainText('Buona mossa');
    expect(await page.evaluate(() => (window as unknown as { testi: string[] }).testi.join('|'))).not.toContain('Non è questa');
    await foto(page, info, 'alternativa');
    // In «Riprova» la stessa mossa appena lodata non diventa un errore.
    await inPiedi(page);
    await page.getByTestId('all-riprova').click();
    await giocabile(page);
    await muovi(page, altra);
    await expect(messaggio(page)).toContainText('Buona, ma nel tuo repertorio c’è un’altra mossa');
    await expect(messaggio(page)).not.toHaveClass(/errore/);
    expect(await page.evaluate(() => (window as unknown as { testi: string[] }).testi.join('|'))).not.toContain('Non è questa');
  }
  test.skip(!trovata, 'nei dati non c’è una seconda mossa buona nelle prime posizioni');
  expect(errori).toEqual([]);
});

test('salvataggio fallito: si ripete la mossa e uscendo si chiede conferma', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await ripassa(page, albero, id);
  await allaDomanda(page);
  const g = await giusta(page, albero);
  const fen = await posizione(page);
  await page.evaluate(() => {
    const t = IDBDatabase.prototype.transaction;
    IDBDatabase.prototype.transaction = function (this: IDBDatabase, ...a: Parameters<typeof t>) {
      if (a[1] === 'readwrite' && [a[0]].flat().includes('reviews')) throw new DOMException('pieno', 'QuotaExceededError');
      return t.apply(this, a);
    };
  });
  await muovi(page, g);
  await expect(messaggio(page)).toHaveClass(/errore/);
  await giocabile(page);
  await expect.poll(async () => posizione(page)).toBe(fen);
  await page.getByRole('button', { name: 'Esci' }).click();
  await expect(page.getByRole('alertdialog')).toContainText('non è stata salvata');
  await page.getByRole('button', { name: 'Resta' }).click();
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
  // Chiudendo il dialogo la cronologia torna indietro in modo asincrono: si aspetta prima di premere «Indietro».
  await page.waitForTimeout(300);
  await page.goBack(); // il tasto Indietro chiede la stessa conferma
  await expect(page.getByRole('alertdialog')).toBeVisible();
  await page.getByRole('button', { name: 'Resta' }).click();
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
  await page.waitForTimeout(300);
  await page.goBack(); // anche la seconda volta: non si esce senza conferma
  await expect(page.getByRole('alertdialog')).toBeVisible();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Esci' }).click();
  await expect(page).toHaveURL(/#\/repertorio/);
  expect(errori).toEqual([]);
});

test('avversario fuori repertorio: principi, suggerimento, nessun voto', async ({ page }, info) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await ripassa(page, albero, id, '&fuori=sempre');
  let uscito = false;
  for (let i = 0; i < 8 && !uscito; i++) {
    await allaDomanda(page);
    await muovi(page, await giusta(page, albero));
    await expect(all(page)).toHaveAttribute('data-fase', /giusta|fuori/);
    if ((await fase(page)) === 'giusta') await page.getByTestId('all-avanti').click();
    await inPiedi(page);
    uscito = (await fase(page)) === 'fuori';
  }
  expect(uscito).toBe(true);
  const salvate = (await risposte(page)).length;
  await expect(messaggio(page)).toContainText('L’avversario è uscito dal repertorio');
  await giocabile(page);
  await page.getByTestId('all-aiuto').click();
  await expect(page.getByTestId('all-fuori')).toContainText('Principi da seguire');
  await expect(page.getByRole('button', { name: 'Principi da seguire' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.all-principi')).toBeHidden();
  await page.getByTestId('all-consiglio').click();
  await expect(page.getByTestId('all-consiglio-testo')).toContainText(/Il motore giocherebbe|Analisi non disponibile/, { timeout: 12_000 });
  await foto(page, info, 'fuori');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('all-fuori')).toHaveCount(0);
  await senzaScorrimento(page, info.project.name === 'telefono-piccolo');
  for (let i = 0; i < 3; i++) {
    await giocabile(page);
    await muovi(page, mosseLegali(await posizione(page)).find((u) => u.length === 4 && !u.startsWith('e1') && !u.startsWith('e8'))!);
    // Tocca di nuovo a me con il numero successivo, oppure la deviazione è finita.
    await expect(messaggio(page)).toContainText(new RegExp(`\\(${i + 2} di|Deviazione finita`), { timeout: 12_000 });
    if ((await messaggio(page).textContent())!.includes('Deviazione finita')) break;
  }
  await expect(messaggio(page)).toContainText('Deviazione finita');
  await inPiedi(page);
  await page.getByTestId('all-avanti').click();
  await expect(all(page)).not.toHaveAttribute('data-fase', 'fuori');
  expect(await risposte(page)).toHaveLength(salvate);
  expect(errori).toEqual([]);
});

test('sessione completa fino in fondo: poi niente da ripassare', async ({ page }, info) => {
  test.skip(info.project.name !== 'pc', 'una sola volta');
  test.setTimeout(120_000);
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await inizia(page, id);
  for (let i = 0; i < 40; i++) {
    await expect(all(page).or(page.getByTestId('all-fine'))).toBeVisible();
    if (await page.getByTestId('all-fine').count()) break;
    await inPiedi(page);
    if ((await fase(page)) === 'fuori') { // l'avversario esce con la probabilità dei dati
      await page.getByTestId('all-avanti').click();
      continue;
    }
    await allaDomanda(page);
    const scheda = await all(page).getAttribute('data-scheda');
    await muovi(page, await giusta(page, albero));
    // Un passaggio giusto va subito alla posizione dopo; le altre risposte si fermano su «Giusto!».
    const altra = page.locator(`[data-testid="all"]:not([data-scheda="${scheda}"])`);
    const conferma = page.locator('[data-testid="all"][data-fase="giusta"]');
    await expect(conferma.or(altra).or(page.getByTestId('all-fine'))).toBeVisible();
    if (await conferma.count()) {
      await inPiedi(page);
      await page.getByTestId('all-avanti').click();
    }
  }
  await expect(page.getByTestId('all-fine')).toContainText('Sessione finita');
  await expect(page.getByTestId('all-ancora')).toBeVisible();
  await page.reload();
  await expect(page.getByTestId('all-fine')).toContainText('Niente da ripassare');
  await expect(page.getByTestId('all-prossimo')).toBeVisible();
  await foto(page, info, 'niente-da-ripassare');
  expect(errori).toEqual([]);
});

test('360x640 e 360x800: nessuno scorrimento e scacchiera ferma, sopra e sotto il maestro', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  for (const [width, height] of [[360, 640], [360, 800]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto(`${BASE}#/oggi`);
    await ripassa(page, albero, id);
    await allaDomanda(page);
    const tavola = () => page.locator('.all-campo').boundingBox();
    const prima = await tavola();
    const controlla = async () => {
      await senzaScorrimento(page);
      expect(await tavola()).toEqual(prima);
    };
    await controlla();
    await muovi(page, await giusta(page, albero));
    await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
    await controlla();
    await inPiedi(page);
    await page.getByTestId('all-avanti').click();
    await allaDomanda(page);
    await muovi(page, await sbagliata(page, albero));
    await expect(page.locator('.all-linea, [data-testid="all-senza-analisi"]').first()).toBeVisible({ timeout: 15_000 });
    await controlla();
    await inPiedi(page);
    await page.getByTestId('all-giusta').click();
    await controlla();
    // Tutti i comandi si toccano comodamente.
    const piccoli = await page.locator('.all button:visible:not(.scacchiera *)').evaluateAll((l) => l
      .map((b) => ({ n: b.textContent || b.getAttribute('aria-label'), r: b.getBoundingClientRect() }))
      .filter((x) => x.r.height < 44 || x.r.width < 44).map((x) => x.n));
    expect(piccoli).toEqual([]);
  }
  expect(errori).toEqual([]);
});

test('telefono 360x740 e 740x360, testo raddoppiato, animazioni ridotte, tema scuro', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  const errori = ascolta(page);
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  const { albero, id } = await scegliRepertorio(page);
  await inizia(page, id);
  const tavola = () => page.locator('.all cg-board').boundingBox();
  const controlla = async (nome: string, principale: string) => {
    const verticale = await tavola();
    expect(verticale).not.toBeNull();
    for (const [w, h] of [[360, 740], [740, 360]] as const) {
      await page.setViewportSize({ width: w, height: h });
      await expect(page.getByTestId(principale)).toBeInViewport({ ratio: 1 });
      await expect(page.locator('.all cg-board')).toBeInViewport({ ratio: 1 });
      await senzaScorrimento(page);
      await foto(page, info, `scuro-${w}x${h}-${nome}`);
    }
    await page.setViewportSize({ width: 360, height: 740 });
    // La scacchiera si ridimensiona un attimo dopo la finestra: un tocco prima cadrebbe sulle caselle di prima.
    await expect.poll(tavola).toEqual(verticale);
  };
  await inPiedi(page);
  await controlla('offerta', 'all-tappa-impara');
  await impara(page);
  await inPiedi(page);
  await controlla('presentazione', 'all-provo');
  await allaDomanda(page);
  await controlla('domanda', 'all-indizio');
  await muovi(page, await giusta(page, albero));
  await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
  await controlla('giusta', 'all-avanti');
  await page.getByTestId('all-avanti').click();
  await allaDomanda(page);
  await muovi(page, await sbagliata(page, albero));
  await expect(page.locator('.all-linea, [data-testid="all-senza-analisi"]').first()).toBeVisible({ timeout: 15_000 });
  await controlla('errore', 'all-giusta');
  // Testo raddoppiato: nulla esce di lato e il pulsante resta raggiungibile.
  await page.evaluate(() => {
    const tutti = [...document.querySelectorAll<HTMLElement>('.all *:not(.scacchiera *)')];
    const misure = tutti.map((e) => [parseFloat(getComputedStyle(e).fontSize) * 2, parseFloat(getComputedStyle(e).lineHeight) * 2]);
    tutti.forEach((e, i) => {
      e.style.fontSize = `${misure[i]![0]}px`;
      if (misure[i]![1]) e.style.lineHeight = `${misure[i]![1]}px`;
    });
  });
  await senzaScorrimento(page, false);
  await page.getByTestId('all-giusta').scrollIntoViewIfNeeded();
  await expect(page.getByTestId('all-giusta')).toBeInViewport();
  await foto(page, info, 'testo-200');
  expect(errori).toEqual([]);
});

/** Le parole in vista (DESIGN_V3 4.0): senza mosse, scacchiera e testi che vengono dai dati (spiegazione, variante). */
const parole = (page: Page) => page.evaluate(() => {
  const fuori = '.solo-lettori, .scacchiera-radice, svg, .all-mosse, .chip, .all-mossa, .all-variante, [data-testid="all-frase"]';
  const gira = document.createTreeWalker(document.querySelector('.all')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest(fuori) || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});

test('al massimo 20 parole, scacchiera ferma anche con testi lunghissimi, nessun avviso sopra i comandi', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'le misure si impostano qui: una volta sola');
  test.setTimeout(90_000);
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  for (const [width, height, sotto] of [[360, 640, false], [360, 800, false], [1366, 768, false], [360, 640, true]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto(`${BASE}#/oggi`);
    if (sotto) {
      // «Maestro sotto» si scrive nel profilo, poi si ricarica.
      await page.evaluate(() => new Promise<void>((ok, ko) => {
        const r = indexedDB.open('scacchi-aperture');
        r.onsuccess = () => {
          const tx = r.result.transaction('profile', 'readwrite');
          const g = tx.objectStore('profile').get('profile');
          g.onsuccess = () => {
            const t = new Date().toISOString();
            const p = g.result ?? { id: 'profile', createdAt: t, updatedAt: t, deleted: false };
            tx.objectStore('profile').put({ ...p, prefs: { ...p.prefs, allenamento: 'maestro-sotto' } });
          };
          tx.oncomplete = () => { r.result.close(); ok(); };
          tx.onerror = () => ko(tx.error);
        };
      }));
      await page.reload();
    }
    await ripassa(page, albero, id);
    await allaDomanda(page);
    if (sotto) await expect(all(page)).toHaveClass(/all-sotto/);
    const tavola = () => page.locator('.all-campo').boundingBox();
    const prima = await tavola();
    const controlla = async (dove: string) => {
      const p = await parole(page);
      expect(p.length, `${dove}: ${p.join(' ')}`).toBeLessThanOrEqual(20);
      expect(await tavola(), dove).toEqual(prima);
      expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth)), dove).toBeLessThanOrEqual(width);
      // Titolo su due righe al massimo.
      expect((await page.locator('.all-testa h1').boundingBox())!.height, dove).toBeLessThan(64);
      // Testi molto più lunghi di quelli veri: la scacchiera non si sposta.
      await page.evaluate(() => {
        for (const s of ['.all-messaggio', '.all-testa h1', '.all-variante']) {
          const t = document.createElement('span');
          t.className = 'prova-lunga';
          t.textContent = ' parola lunghissima'.repeat(40);
          document.querySelector(s)?.append(t);
        }
      });
      expect(await tavola(), `${dove}, testo lungo`).toEqual(prima);
      await page.evaluate(() => document.querySelectorAll('.prova-lunga').forEach((e) => e.remove()));
    };
    await controlla('domanda');
    await muovi(page, await giusta(page, albero));
    await expect(all(page)).toHaveAttribute('data-fase', 'giusta');
    await controlla('giusta');
    await inPiedi(page);
    await page.getByTestId('all-avanti').click();
    await allaDomanda(page);
    await muovi(page, await sbagliata(page, albero));
    await expect(page.locator('.all-linea, [data-testid="all-senza-analisi"]').first()).toBeVisible({ timeout: 15_000 });
    await controlla('errore');
    await inPiedi(page);
    await page.getByTestId('all-giusta').click();
    await controlla('soluzione');
    await inPiedi(page);
    await page.getByTestId('all-riprova').click();
    await controlla('riprova');
  }
  // Un avviso che arriva durante la sessione è annunciato ma non si disegna.
  const area = (await page.locator('.toast-area').boundingBox())!;
  expect(area.width * area.height).toBeLessThanOrEqual(1);
  expect(errori).toEqual([]);
});

/** Cambia nel repertorio salvato la mia mossa della posizione `n` della linea principale con una che i dati non hanno. */
async function cambiaMossa(page: Page, albero: AlberoUnito, n: number) {
  const { cardId, uci } = posizioniPrincipali(albero, n + 1)[n]!;
  const key = cardId.slice(2);
  const altra = mosseLegali(`${key} 0 1`).find((u) => u !== uci && u.length === 4 && u[0] === 'h') ?? mosseLegali(`${key} 0 1`).find((u) => u !== uci)!;
  await page.evaluate((scelta) => new Promise<void>((ok, ko) => {
    const r = indexedDB.open('scacchi-aperture');
    r.onerror = () => ko(r.error);
    r.onsuccess = () => {
      const tx = r.result.transaction('repertoires', 'readwrite');
      const g = tx.objectStore('repertoires').getAll();
      g.onsuccess = () => tx.objectStore('repertoires').put({ ...g.result[0], choices: [scelta] });
      tx.oncomplete = () => { r.result.close(); ok(); };
      tx.onerror = () => ko(tx.error);
    };
  }), { key, uci: altra });
}

/** Il testo si legge tutto: nessun riquadro intorno lo taglia e sta per intero nella finestra, scorrendo se serve. */
async function intero(page: Page, testid: string) {
  const nota = page.getByTestId(testid);
  await nota.scrollIntoViewIfNeeded();
  await expect(nota).toBeInViewport({ ratio: 0.99 });
  expect(await nota.evaluate((e) => {
    const b = e.getBoundingClientRect();
    for (let x: HTMLElement | null = e as HTMLElement; x && x !== document.body; x = x.parentElement) {
      const stile = getComputedStyle(x);
      if (stile.overflowY === 'visible' && stile.overflowX === 'visible') continue;
      const c = x.getBoundingClientRect();
      if (b.top < c.top - 1 || b.bottom > c.bottom + 1 || b.right > c.right + 1) return x.className || x.tagName;
    }
    return '';
  })).toBe('');
}

test('mossa cambiata: l’avviso si legge per intero sotto la scacchiera', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await cambiaMossa(page, albero, 1);
  await inizia(page, id);
  await expect(page.locator('.all-maestro [data-testid="all-avviso"]')).toHaveCount(0);
  await intero(page, 'all-avviso');
  await senzaScorrimento(page, false);
  expect(errori).toEqual([]);
});

test('tutte le linee ferme per mossa cambiata: la fine dice perché', async ({ page }) => {
  const errori = ascolta(page);
  const { albero, id } = await scegliRepertorio(page);
  await cambiaMossa(page, albero, 0);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&modo=piano&seme=1`);
  // La prima lettura dopo il cambio ricostruisce le linee (centinaia di file, qualche secondo): poi il risultato resta salvato.
  await expect(page.getByTestId('all-fine')).toContainText('Niente da ripassare', { timeout: 30_000 });
  await expect(page.getByTestId('all-fine-nota')).toContainText(/non si (allenano|possono)/);
  expect(errori).toEqual([]);
});

test('«Nuova versione pronta» durante l’allenamento non sposta la scacchiera: arriva quando si esce', async ({ page }) => {
  const errori = ascolta(page);
  const { id } = await scegliRepertorio(page);
  await inizia(page, id);
  await allaDomanda(page);
  const prima = await page.locator('.all-campo').boundingBox();
  await page.evaluate(() => window.__pwaProva!.segnalaAggiornamento());
  await page.waitForTimeout(300);
  expect(await page.locator('.all-campo').boundingBox()).toEqual(prima);
  await expect(page.locator('.avviso-aggiornamento')).toHaveCount(0);
  await page.getByRole('button', { name: 'Esci' }).click();
  await expect(page.locator('.avviso-aggiornamento')).toBeVisible();
  expect(errori).toEqual([]);
});

test('«Nuova versione pronta» durante un puzzle non sposta la scacchiera', async ({ page }) => {
  const errori = ascolta(page);
  await page.goto(`${BASE}#/puzzle`);
  await premiRisolvi(page);
  await expect(page.locator('.pz[data-fase="gioco"]')).toBeVisible();
  await page.waitForTimeout(800); // la disposizione finisce di assestarsi (scambi di un pixel)
  const prima = await page.locator('.pz-campo').boundingBox();
  await page.evaluate(() => window.__pwaProva!.segnalaAggiornamento());
  await page.waitForTimeout(300);
  expect(await page.locator('.pz-campo').boundingBox()).toEqual(prima);
  await expect(page.locator('.avviso-aggiornamento')).toHaveCount(0);
  expect(errori).toEqual([]);
});
