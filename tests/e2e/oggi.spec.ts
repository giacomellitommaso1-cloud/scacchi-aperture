import { expect, test, type Page, type TestInfo } from './csp';
import { all, ascolta, BASE, imparaFinoAlVoto, scegliRepertorio, senzaScorrimentoDiLato, testoDoppio, TITOLO_OGGI } from './allenare';
import { tieniAvanzamento } from './avanzamento';
import { saltaPrimoAvvio } from './salta-primo-avvio';

test.use({ serviceWorkers: 'block' });
test.beforeEach(({ page }) => saltaPrimoAvvio(page));

const foto = async (page: Page, info: TestInfo, n: string) => {
  if (process.env.SCREENSHOT) await page.screenshot({ path: `qa/screenshots/h23/${info.project.name}-oggi-${n}.png`, fullPage: true });
};
const programma = (page: Page) => page.getByTestId('oggi-piano');
const righe = (page: Page) => programma(page).locator('.riga-programma');
const inizia = (page: Page) => programma(page).locator('.og-inizia');
const titolo = (page: Page) => page.getByRole('heading', { level: 1, name: TITOLO_OGGI });
const apri = (page: Page) => page.goto(`${BASE}#/oggi`);
const largo = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;

/** Ricarica Oggi: la navigazione tra hash non ricarica la pagina. */
const ricarica = async (page: Page) => { await apri(page); await page.reload(); };

/** Il primo voto in Allenamento: la prima mossa nuova, imparata. */
async function unaRisposta(page: Page) {
  await tieniAvanzamento(page);
  const { albero, id } = await scegliRepertorio(page);
  await page.goto(`${BASE}#/allenamento?repertorio=${id}&modo=piano&seme=1`);
  await imparaFinoAlVoto(page, albero);
}

/** Scrive direttamente nell'archivio dell'app (che deve essere già stata aperta). */
async function scrivi(page: Page, deposito: string, record: Record<string, unknown>[]) {
  await page.evaluate(([s, r]) => new Promise<void>((ok, ko) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onerror = () => ko(a.error);
    a.onsuccess = () => {
      const t = a.result.transaction(s as string, 'readwrite');
      for (const x of r as Record<string, unknown>[]) t.objectStore(s as string).put(x);
      t.oncomplete = () => { a.result.close(); ok(); };
      t.onerror = () => ko(t.error);
    };
  }), [deposito, record] as const);
}

/** `quanti` puzzle con punteggio `fa` giorni fa (il giorno locale della pagina). `giro` distingue più scritture. */
async function studiato(page: Page, fa: number, quanti = 5, giro = 0) {
  const quando = await page.evaluate((n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    const due = (x: number) => String(x).padStart(2, '0');
    return { ts: d.toISOString(), day: `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}` };
  }, fa);
  await scrivi(page, 'puzzleAttempts', Array.from({ length: quanti }, (_, i) => ({
    id: `00000000-0000-4000-8000-${String(giro * 100000 + fa * 100 + i).padStart(12, '0')}`, createdAt: quando.ts, updatedAt: quando.ts, deleted: false,
    puzzleId: `p${giro}-${fa}-${i}`, ts: quando.ts, day: quando.day, solved: i > 0, firstTry: i > 0, ms: 9000, score: { r: 1000 + i * 8, rd: 90, vol: 0.06 },
  })));
}

/** Il modello di Oggi (la scelta dalla schermata arriva con H25). */
async function modello(page: Page, oggi: 'completa' | 'mia', voci?: { id: string; on: boolean }[], altre: Record<string, string> = {}) {
  const ts = new Date().toISOString();
  await scrivi(page, 'profile', [{ id: 'profile', createdAt: ts, updatedAt: ts, deleted: false, prefs: { oggi, ...altre }, ...(voci ? { oggi: voci } : {}) }]);
}

/**
 * Le parole che si vedono nella schermata (DESIGN_V3 4.0): testi con almeno una lettera; esclusi menù, mosse, scacchiera,
 * numeri e iniziali della settimana. Il testo solo per i lettori di schermo non si vede. La riga della copia dei progressi
 * è un avviso di passaggio, come un dialogo: non fa parte della schermata.
 */
const parole = (page: Page) => page.evaluate(() => {
  const fuori = '.solo-lettori, .og-copia, .settimana-iniziale, .casella-giorno, .scacchiera-radice, svg, nav, .salta';
  const gira = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
  const tutte: string[] = [];
  for (let n = gira.nextNode(); n; n = gira.nextNode()) {
    const e = n.parentElement!;
    if (e.closest(fuori) || !e.checkVisibility()) continue;
    tutte.push(...(n.textContent ?? '').split(/\s+/).filter((p) => /\p{L}/u.test(p)));
  }
  return tutte;
});
async function entroIlTetto(page: Page, tetto: number) {
  const p = await parole(page);
  expect(p.length, p.join(' ')).toBeLessThanOrEqual(tetto);
}

test('primo giorno senza aperture: soli puzzle, «Comincia oggi», una sola proposta', async ({ page }, info) => {
  const errori = ascolta(page);
  await apri(page);
  await expect(titolo(page)).toBeVisible();
  await expect(page.getByRole('button', { name: /Come conta la serie/ })).toContainText('Comincia oggi');
  await expect(righe(page)).toHaveCount(1);
  await expect(righe(page).first()).toContainText('Puzzle');
  await expect(inizia(page)).toHaveText('Inizia');
  await expect(inizia(page)).toHaveAttribute('href', '#/puzzle');
  await expect(page.getByTestId('oggi-posizione')).toHaveCount(0);
  await entroIlTetto(page, 15);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'primo-giorno');
  await page.getByRole('link', { name: 'Scegli un’apertura' }).click();
  await expect(page).toHaveURL(/#\/repertorio/);
  expect(errori).toEqual([]);
});

test('con un’apertura: nessun ripasso, ogni riga porta alla sua sessione; «Pulita» non chiede altri riquadri', async ({ page }) => {
  const errori = ascolta(page);
  const chiesti: string[] = [];
  page.on('request', (r) => chiesti.push(r.url()));
  await scegliRepertorio(page);
  await apri(page);
  await expect(righe(page)).toHaveCount(2);
  await expect(programma(page)).not.toContainText('Ripasso');
  await expect(inizia(page)).toHaveAttribute('href', '#/allenamento?modo=impara');
  await expect(programma(page).getByRole('link', { name: /Puzzle/ })).toHaveAttribute('href', '#/puzzle');
  expect(chiesti.filter((u) => /\/assets\/(andamento|rivedere|errori|linee|ricordate|gravi|record|sfida|partita|giorni|linea)-/.test(u))).toEqual([]);
  await programma(page).getByRole('link', { name: /Novità/ }).click();
  await expect(page).toHaveURL(/#\/allenamento\?modo=impara/);
  await expect(all(page)).toBeVisible();
  expect(errori).toEqual([]);
});

test('giorno a metà: «Continua», e il giorno dopo c’è il ripasso (su PC con la sua posizione)', async ({ page }, info) => {
  const errori = ascolta(page);
  await page.clock.install({ time: new Date('2026-03-10T10:00:00') });
  await page.clock.resume();
  await unaRisposta(page);
  await ricarica(page);
  await expect(titolo(page)).toHaveText('Martedì 10');
  await expect(inizia(page)).toHaveText('Continua');
  await foto(page, info, 'meta');
  // Cambio di giorno con l'app aperta: titolo e programma si rifanno.
  await page.clock.setSystemTime(new Date('2026-03-13T10:00:00'));
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(titolo(page)).toHaveText('Venerdì 13');
  await expect(righe(page).first()).toContainText('Ripasso');
  await expect(inizia(page)).toHaveAttribute('href', '#/allenamento?modo=piano');
  await expect(inizia(page)).toBeInViewport({ ratio: 1 });
  if (largo(page)) {
    await expect(page.getByTestId('oggi-posizione')).toContainText(/Muove il (Bianco|Nero)/);
    await expect(page.locator('[data-testid="oggi-posizione"] cg-board piece').first()).toBeVisible();
  } else await expect(page.getByTestId('oggi-posizione')).toHaveCount(0);
  await entroIlTetto(page, 15);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'pulita');
  expect(errori).toEqual([]);
});

test('finito: «Fatto per oggi» una volta sola, poi righe spuntate e «Continua»', async ({ page }, info) => {
  const errori = ascolta(page);
  await apri(page);
  await expect(programma(page)).toBeVisible();
  await studiato(page, 0);
  await ricarica(page);
  const fine = page.getByTestId('oggi-finito');
  await expect(fine).toContainText('Fatto per oggi');
  await expect(fine.locator('.og-numeri')).toContainText('4/5');
  await expect(fine.locator('.og-numeri > div')).toHaveCount(1); // senza mosse né nuove la colonna non c'è
  await expect(fine).toContainText('A domani.');
  await entroIlTetto(page, 15);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'fatto');
  await page.getByRole('button', { name: 'Chiudi' }).click();
  await expect(fine).toHaveCount(0);
  await expect(titolo(page)).toBeFocused();
  await expect(righe(page).locator('[aria-label="fatto"]')).toHaveCount(1);
  await expect(programma(page).getByRole('link', { name: 'Continua' })).toHaveClass(/pulsante-secondario/);
  await page.reload();
  await expect(programma(page)).toBeVisible();
  await expect(fine).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('finito, app riaperta il giorno dopo, finito di nuovo: la schermata torna, con i numeri nuovi', async ({ page }) => {
  const errori = ascolta(page);
  await page.clock.install({ time: new Date('2026-03-10T10:00:00') });
  await page.clock.resume();
  await apri(page);
  await expect(programma(page)).toBeVisible();
  await studiato(page, 0);
  await ricarica(page);
  const fine = page.getByTestId('oggi-finito');
  await expect(fine.locator('.og-numeri')).toContainText('4/5');
  await page.getByRole('button', { name: 'Chiudi' }).click();
  await expect(fine).toHaveCount(0);
  // L'app resta in secondo piano e torna domani: si ridisegna prima con i numeri di ieri.
  await page.clock.setSystemTime(new Date('2026-03-11T10:00:00'));
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(righe(page).locator('[aria-label="fatto"]')).toHaveCount(0);
  await expect(fine).toHaveCount(0);
  await studiato(page, 0, 6, 1);
  // Si finisce studiando altrove: tornando, Oggi è una schermata nuova.
  await ricarica(page);
  await expect(fine.locator('.og-numeri')).toContainText('5/6');
  await expect(fine.getByRole('status')).toHaveText('Fatto per oggi');
  expect(errori).toEqual([]);
});

test('«Indietro» e «Ho capito» non aggiungono voci alla cronologia', async ({ page }) => {
  const errori = ascolta(page);
  const voci = () => page.evaluate(() => history.length);
  // Indirizzo aperto da fuori: la voce si sostituisce.
  await page.goto(`${BASE}#/serie`);
  await expect(page.getByRole('heading', { level: 1, name: 'Come conta la serie' })).toBeVisible();
  const prima = await voci();
  await page.getByRole('link', { name: 'Ho capito' }).click();
  await expect(titolo(page)).toBeFocused();
  expect(await voci()).toBe(prima);
  // Dall'app: si torna indietro, e un altro «Indietro» del telefono non riapre la pagina lasciata.
  for (const [apre, lascia] of [['Personalizza', 'Indietro'], [/Come conta la serie/, 'Ho capito'], [/Come conta la serie/, 'Indietro']] as const) {
    await page.goto(`${BASE}#/puzzle`);
    await expect(page.getByRole('heading', { level: 1, name: 'Puzzle' })).toBeVisible();
    await page.locator('nav:visible').getByRole('link', { name: 'Oggi' }).click();
    await page.getByRole('main').getByRole(apre === 'Personalizza' ? 'link' : 'button', { name: apre }).or(page.getByRole('link', { name: apre })).first().click();
    await page.getByRole('link', { name: lascia }).click();
    await expect(titolo(page)).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/#\/puzzle$/);
  }
  expect(errori).toEqual([]);
});

test('con zero posizioni nuove al giorno la riga non c’è, e a programma finito «Continua» va oltre il limite', async ({ page }) => {
  const errori = ascolta(page);
  await scegliRepertorio(page);
  await apri(page);
  await expect(programma(page)).toBeVisible();
  const ts = new Date().toISOString();
  await scrivi(page, 'profile', [{ id: 'profile', createdAt: ts, updatedAt: ts, deleted: false, plan: { dailyNew: 0 } }]);
  // Le quantità fissate alla prima apertura si rifanno.
  await page.evaluate(() => localStorage.removeItem('scacchi-aperture:programma-oggi'));
  await ricarica(page);
  await expect(righe(page)).toHaveCount(1);
  await expect(programma(page)).not.toContainText('Novità');
  await expect(righe(page).first()).toContainText(/[1-9]\d* min/);
  await studiato(page, 0);
  await ricarica(page);
  await page.getByRole('button', { name: 'Chiudi' }).click();
  await programma(page).getByRole('link', { name: 'Continua' }).click();
  await expect(page).toHaveURL(/ancora=1/);
  await expect(all(page)).toBeVisible();
  await expect(all(page)).toHaveAttribute('data-fase', /offerta|presentazione|domanda/);
  expect(errori).toEqual([]);
});

test('settimana: riposo, serie persa senza rimproveri, regole e «Quando studi?»', async ({ page }, info) => {
  const errori = ascolta(page);
  await page.clock.install({ time: new Date('2026-03-12T10:00:00') }); // giovedì
  await page.clock.resume();
  await apri(page);
  await expect(programma(page)).toBeVisible();
  await studiato(page, 3); // lunedì
  await studiato(page, 2); // martedì; mercoledì riposo
  await ricarica(page);
  const settimana = page.getByRole('button', { name: /Come conta la serie/ });
  await expect(settimana).toContainText('2 giorni');
  await expect(settimana.locator('.casella-riposo')).toHaveCount(1);
  await expect(page.locator('.og-saluto')).toContainText('Buongiorno. Si lavora.');
  await foto(page, info, 'riposo');
  // Due settimane dopo: la serie riparte.
  await page.clock.setSystemTime(new Date('2026-03-27T10:00:00'));
  await page.reload();
  await expect(settimana).toContainText('Comincia oggi');
  await expect(page.locator('.og-saluto')).toContainText('Rieccoti.');
  await entroIlTetto(page, 15);
  await foto(page, info, 'serie-persa');
  await settimana.click();
  await expect(page.getByRole('heading', { level: 1, name: 'Come conta la serie' })).toBeFocused();
  await expect(page.locator('.og-regole .og-numeri')).toContainText('Giorni in tutto');
  await expect(page.locator('.og-regole .og-numeri dd').last()).toHaveText('2');
  await entroIlTetto(page, 60);
  const cena = page.getByRole('radio', { name: 'Dopo cena' });
  await expect(cena).not.toBeChecked();
  await page.getByRole('radio', { name: 'Mattina' }).focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(cena).toBeChecked();
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'regole');
  await page.waitForTimeout(300);
  await page.reload();
  await expect(cena).toBeChecked();
  await page.getByRole('link', { name: 'Ho capito' }).click();
  await expect(titolo(page)).toBeVisible();
  expect(errori).toEqual([]);
});

test('«Completa»: tutti i riquadri, parole entro il tetto, anche in inglese e con il maestro più loquace', async ({ page }, info) => {
  test.setTimeout(90_000);
  const errori = ascolta(page);
  await unaRisposta(page);
  await apri(page);
  await studiato(page, 1);
  await studiato(page, 6);
  await modello(page, 'completa', undefined, { maestro: 'tasso' });
  await ricarica(page);
  const riquadri = page.locator('main .riquadro');
  await expect(riquadri).toHaveCount(7);
  await expect(page.locator('main .riquadro-attesa')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('Non disponibile');
  await expect(page.getByRole('link', { name: /Punti puzzle: 1032/ })).toHaveAttribute('href', '#/statistiche');
  await expect(riquadri.filter({ hasText: 'Errori gravi' })).toContainText('—');
  await expect(riquadri.filter({ hasText: 'Record gara' })).toContainText('Nessuna gara');
  await expect(riquadri.filter({ hasText: 'Mosse ricordate' })).toContainText('1');
  await expect(page.getByRole('link', { name: 'Gioca la sfida del giorno' })).toHaveAttribute('href', '#/giorno');
  await entroIlTetto(page, 35);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'completa');
  await modello(page, 'completa', undefined, { maestro: 'tasso', lingua: 'en' });
  await page.evaluate(() => localStorage.setItem('scacchi-aperture:lingua', 'en'));
  await page.reload();
  await expect(riquadri.filter({ hasText: 'Moves recalled' })).toBeVisible();
  await entroIlTetto(page, 35);
  await senzaScorrimentoDiLato(page);
  expect(errori).toEqual([]);
});

test('«Completa» nel caso più lungo: tutti i riquadri vuoti e il saluto del ritorno, nelle due lingue', async ({ page }) => {
  const errori = ascolta(page);
  await scegliRepertorio(page);
  await apri(page);
  await expect(programma(page)).toBeVisible();
  await studiato(page, 40);
  for (const lingua of ['it', 'en']) {
    await modello(page, 'completa', undefined, { maestro: 'tasso', lingua });
    await page.evaluate((l) => localStorage.setItem('scacchi-aperture:lingua', l), lingua);
    await ricarica(page);
    await expect(page.locator('main .riquadro')).toHaveCount(7);
    await expect(page.locator('main .riquadro-attesa')).toHaveCount(0);
    await expect(page.locator('.og-saluto')).toContainText(lingua === 'it' ? 'Eccoti!' : /\S+/);
    await entroIlTetto(page, 35);
  }
  expect(errori).toEqual([]);
});

test('«La mia»: ordine e accensione dell’utente; il programma resta anche se spento', async ({ page }) => {
  const errori = ascolta(page);
  await apri(page);
  await expect(programma(page)).toBeVisible();
  await modello(page, 'mia', [
    { id: 'record', on: true }, { id: 'programma', on: false }, { id: 'giorni', on: true }, { id: 'linea', on: true },
    { id: 'partita', on: true }, { id: 'settimana', on: false },
  ]);
  await ricarica(page);
  await expect(page.locator('main .riquadro').first()).toContainText('Record gara');
  await expect(programma(page)).toBeVisible();
  await expect(page.locator('main .settimana')).toHaveCount(0);
  // Un riquadro rimandato alla seconda pubblicazione, scelto prima, non si vede e non toglie gli altri.
  await expect(page.locator('main .riquadro').filter({ hasText: 'Linea del giorno' })).toHaveCount(0);
  await expect(page.locator('main .riquadro').filter({ hasText: 'Ultime 5 settimane' })).toHaveCount(largo(page) ? 1 : 0);
  await senzaScorrimentoDiLato(page);
  if (!largo(page)) {
    const y = async (s: string) => (await page.locator(s).first().boundingBox())!.y;
    expect(await y('main .riquadro')).toBeLessThan(await y('[data-testid="oggi-piano"]'));
  }
  expect(errori).toEqual([]);
});

test('mossa cambiata che non si applica più: una riga, la spiegazione dietro un tocco', async ({ page }) => {
  await scegliRepertorio(page);
  await apri(page);
  await expect(programma(page)).toBeVisible();
  // Una scelta su una posizione che i dati non hanno: non si può applicare.
  await page.evaluate(() => new Promise<void>((ok) => {
    const a = indexedDB.open('scacchi-aperture');
    a.onsuccess = () => {
      const s = a.result.transaction('repertoires', 'readwrite').objectStore('repertoires');
      s.getAll().onsuccess = (e) => {
        const r = (e.target as IDBRequest<Record<string, unknown>[]>).result[0]!;
        s.put({ ...r, choices: [{ key: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', uci: 'a2a3' }] });
      };
      // Si ricarica solo a transazione chiusa: prima la scrittura può andare persa.
      s.transaction.oncomplete = () => { a.result.close(); ok(); };
    };
  }));
  await ricarica(page);
  const avviso = page.getByTestId('oggi-avviso');
  // La prima lettura dopo il cambio ricostruisce le linee (centinaia di file, qualche secondo): poi il risultato resta salvato.
  await expect(avviso.locator('summary')).toHaveText('Alcune posizioni non si allenano', { timeout: 30_000 });
  await expect(avviso.locator('p')).toBeHidden();
  await avviso.locator('summary').click();
  await expect(avviso.locator('p')).toContainText('progressi restano');
});

test('una fonte che fallisce non fa sparire il resto; «Riprova» la rilegge', async ({ page }, info) => {
  await scegliRepertorio(page);
  await apri(page);
  await expect(programma(page)).toBeVisible();
  await modello(page, 'completa');
  await page.route('**/data/rep/**', (r) => r.abort());
  await ricarica(page);
  await expect(page.getByRole('button', { name: 'Riprova' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Come conta la serie/ })).toBeVisible();
  await expect(page.locator('main .riquadro').filter({ hasText: 'Record gara' })).toContainText('Nessuna gara');
  await expect(page.locator('main .riquadro').filter({ hasText: 'Linee' })).toContainText('Non disponibile');
  await foto(page, info, 'guasto');
  await page.unroute('**/data/rep/**');
  await page.getByRole('button', { name: 'Riprova' }).click();
  await expect(programma(page)).toBeVisible();
});

test('senza rete, con i dati non ancora scaricati: lo si dice e il resto resta', async ({ page, context }) => {
  await scegliRepertorio(page);
  await apri(page);
  await expect(programma(page)).toBeVisible();
  await page.route('**/data/rep/**', (r) => r.abort());
  await ricarica(page);
  // Prima la schermata (il suo codice è arrivato), poi si toglie la rete.
  await expect(page.getByRole('button', { name: 'Riprova' })).toBeVisible();
  await context.setOffline(true);
  await page.getByRole('button', { name: 'Riprova' }).click();
  await expect(page.getByRole('alert')).toContainText('Collegati');
  await expect(titolo(page)).toBeVisible();
  await context.setOffline(false);
});

test('promemoria della copia: una riga sopra il menù, «Chiudi» la toglie per oggi', async ({ page }, info) => {
  const errori = ascolta(page);
  await page.clock.install({ time: new Date('2026-03-10T10:00:00') });
  await page.clock.resume();
  await unaRisposta(page);
  await ricarica(page);
  // Il primo giorno di uso non si chiede la copia.
  await expect(programma(page)).toBeVisible();
  await expect(page.getByTestId('oggi-backup')).toHaveCount(0);
  await page.clock.setSystemTime(new Date('2026-03-11T10:00:00'));
  await page.reload();
  const riga = page.getByTestId('oggi-backup');
  await expect(riga.getByRole('link', { name: 'Fai una copia dei tuoi progressi.' })).toHaveAttribute('href', '#/impostazioni/backup');
  await foto(page, info, 'backup');
  await riga.getByRole('button', { name: 'Chiudi' }).click();
  await expect(riga).toHaveCount(0);
  await page.reload();
  await expect(programma(page)).toBeVisible();
  await expect(riga).toHaveCount(0);
  expect(errori).toEqual([]);
});

test('360 e 740x360, chiaro e scuro, tocchi da 44 px, testo raddoppiato', async ({ page }, info) => {
  test.skip(info.project.name !== 'telefono-piccolo', 'una sola volta');
  test.setTimeout(90_000);
  const errori = ascolta(page);
  await unaRisposta(page);
  await apri(page);
  await modello(page, 'completa');
  for (const tema of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: tema });
    for (const [w, h] of [[360, 800], [740, 360]] as const) {
      await page.setViewportSize({ width: w, height: h });
      await ricarica(page);
      await expect(page.locator('main .riquadro')).toHaveCount(7);
      await senzaScorrimentoDiLato(page);
      await foto(page, info, `${tema}-${w}x${h}`);
    }
  }
  await page.setViewportSize({ width: 360, height: 800 });
  await ricarica(page);
  await expect(inizia(page)).toBeInViewport({ ratio: 1 });
  // Sul telefono più basso «Inizia» è in vista senza scorrere.
  await page.setViewportSize({ width: 360, height: 740 });
  await expect(inizia(page)).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 360, height: 800 });
  for (const e of await page.locator('main :is(a, button, summary)').all()) {
    const b = (await e.boundingBox())!;
    expect(Math.min(b.width, b.height), await e.innerHTML()).toBeGreaterThanOrEqual(44);
  }
  await testoDoppio(page);
  await senzaScorrimentoDiLato(page);
  await foto(page, info, 'testo-200');
  expect(errori).toEqual([]);
});
