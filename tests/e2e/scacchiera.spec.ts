import { expect, test, type Page } from './csp';

// Pagina di prova: esiste solo nella build fatta con VITE_DEV_PAGES=1 (lo fa playwright.config.ts).
const PAGINA = '/scacchi-aperture/?dev=scacchiera';
const PROMOZIONE = '7k/4P3/8/8/8/8/8/K7_w_-_-_0_1';
const ARROCCO = 'r3k2r/8/8/8/8/8/8/R3K2R_w_KQkq_-_0_1';
const EN_PASSANT = 'rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR_w_KQkq_d6_0_3';
const FILE = 'abcdefgh';
/** Quota massima del riquadro del pezzo d'angolo coperta dal testo di una coordinata. */
const SOGLIA = 0.05;

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  page.on('requestfailed', (r) => errori.push(`richiesta fallita: ${r.url()}`));
  return errori;
}

async function apri(page: Page, query = '') {
  await page.goto(PAGINA + query);
  await expect(page.locator('cg-board').first()).toBeVisible();
  await expect(page.locator('cg-board piece').first()).toBeVisible();
}

/** Lascia passare qualche fotogramma (le mutazioni del DOM e le animazioni iniziano subito): niente attese a tempo. */
async function dopoFotogrammi(page: Page, n = 4) {
  await page.evaluate(
    (k) => new Promise<void>((ok) => { const g = (i: number) => (i <= 0 ? ok() : requestAnimationFrame(() => g(i - 1))); g(k); }),
    n,
  );
}

/** Centro di una casa in coordinate della pagina, tenendo conto dell'orientamento. */
async function centro(page: Page, casa: string) {
  await page.locator('.scacchiera-tavola').scrollIntoViewIfNeeded(); // i tocchi usano coordinate dello schermo
  const box = (await page.locator('.scacchiera-tavola').boundingBox())!;
  const nero = (await page.getByTestId('scacchiera').getAttribute('data-orientamento')) === 'nero';
  const f = FILE.indexOf(casa[0]!);
  const r = Number(casa[1]) - 1;
  const lato = box.width / 8;
  const x = nero ? 7 - f : f;
  const y = nero ? r : 7 - r;
  return { x: box.x + (x + 0.5) * lato, y: box.y + (y + 0.5) * lato };
}

const conTocco = () => !!test.info().project.use.hasTouch;

async function tocca(page: Page, casa: string) {
  const { x, y } = await centro(page, casa);
  if (conTocco()) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}

/** Trascina con il dito (CDP) sui dispositivi tattili, con il mouse sugli altri. */
async function trascina(page: Page, da: string, a: string) {
  const p1 = await centro(page, da);
  const p2 = await centro(page, a);
  if (conTocco()) {
    const cdp = await page.context().newCDPSession(page);
    const punto = (x: number, y: number) => [{ x, y, id: 1 }];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: punto(p1.x, p1.y) });
    for (let i = 1; i <= 8; i++) {
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: punto(p1.x + ((p2.x - p1.x) * i) / 8, p1.y + ((p2.y - p1.y) * i) / 8),
      });
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await cdp.detach();
  } else {
    await page.mouse.move(p1.x, p1.y);
    await page.mouse.down();
    await page.mouse.move(p2.x, p2.y, { steps: 8 });
    await page.mouse.up();
  }
}

const fenAttuale = (page: Page) => page.getByTestId('fen').innerText();
const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

test.describe('scacchiera', () => {
  test('aspetto: posizione iniziale, lato multiplo di 8, nessuno scorrimento orizzontale', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await expect(page.locator('cg-board piece')).toHaveCount(32);
    await expect(page.getByTestId('tratto')).toHaveText('Al tratto: bianco');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    const box = (await page.locator('.scacchiera-tavola').boundingBox())!;
    expect(box.width).toBe(box.height);
    expect(box.width % 8).toBe(0);
    const larghezza = page.viewportSize()!.width;
    if (larghezza <= 412) expect(larghezza - box.width).toBeLessThan(8); // telefono: tutta la larghezza
    else expect(box.width).toBeLessThanOrEqual(640);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
    // Le case sono grandi almeno 44 px (a 360 px sono 45).
    expect(box.width / 8).toBeGreaterThanOrEqual(44);
    // Le coordinate ci sono.
    await expect(page.locator('coords.ranks coord')).toHaveCount(8);
    await expect(page.locator('coords.files coord')).toHaveCount(8);
    expect(errori).toEqual([]);
  });

  test('coordinate piccole e nell\'angolo: non coprono i pezzi d\'angolo (V1-069)', async ({ page }) => {
    await apri(page);
    await page.locator('.scacchiera-tavola').scrollIntoViewIfNeeded();
    const r = await page.evaluate(() => {
      // Riquadro del testo (non dell'elemento, che si allunga per tutta la riga).
      const testo = (el: Element) => { const g = document.createRange(); g.selectNodeContents(el); const b = g.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };
      const tavola = document.querySelector('.scacchiera-tavola')!.getBoundingClientRect();
      const lato = tavola.width / 8;
      const pezzoIn = (x: number, y: number) => [...document.querySelectorAll('cg-board piece')].find((p) => {
        const b = p.getBoundingClientRect();
        return Math.abs(b.x - x) < 2 && Math.abs(b.y - y) < 2;
      })?.getBoundingClientRect();
      // Il coord si cerca per testo: regge anche con l'orientamento nero. Con il bianco: «8» e a8 in alto a sinistra, «a» e a1 in basso a sinistra, «h» e h1 in basso a destra.
      const coordPer = (sel: string, t: string) => [...document.querySelectorAll(sel)].find((c) => c.textContent?.trim() === t)!;
      const casi = [
        ['8', 'coords.ranks coord', tavola.x, tavola.y],
        ['a', 'coords.files coord', tavola.x, tavola.y + 7 * lato],
        ['h', 'coords.files coord', tavola.x + 7 * lato, tavola.y + 7 * lato],
      ] as const;
      const out: Record<string, number> = {};
      for (const [t, sel, px, py] of casi) {
        const pezzo = pezzoIn(px, py)!;
        const c = testo(coordPer(sel, t));
        const dx = Math.max(0, Math.min(c.x + c.w, pezzo.x + pezzo.width) - Math.max(c.x, pezzo.x));
        const dy = Math.max(0, Math.min(c.y + c.h, pezzo.y + pezzo.height) - Math.max(c.y, pezzo.y));
        out[t] = (dx * dy) / (pezzo.width * pezzo.height);
        out[t + 'Lato'] = Math.max(c.w, c.h) / lato;
      }
      return out;
    });
    for (const t of ['8', 'a', 'h']) {
      expect(r[t + 'Lato']!, `«${t}» piccolo rispetto alla casa`).toBeLessThan(0.3);
      expect(r[t]!, `«${t}» sul pezzo d'angolo`).toBeLessThan(SOGLIA);
    }
  });

  test('screenshot a 360 px, scala 2 (V1-069)', async ({ browser }, info) => {
    test.skip(info.project.name !== 'telefono-piccolo', 'basta una volta, a 360 px');
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, locale: 'it-IT' });
    const page = await ctx.newPage();
    await apri(page);
    await page.locator('.scacchiera-tavola').screenshot({ path: 'qa/screenshots/v1-069/scacchiera-360.png' });
    await ctx.close();
  });

  test('tocco: casa di partenza e casa di arrivo, ultima mossa evidenziata', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await tocca(page, 'e2');
    await expect(page.locator('cg-board square.selected')).toHaveCount(1);
    await expect(page.locator('cg-board square.move-dest')).toHaveCount(2);
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    await expect(page.getByTestId('tratto')).toHaveText('Al tratto: nero');
    await expect(page.locator('cg-board square.last-move')).toHaveCount(2);
    expect(await fenAttuale(page)).toContain('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b');
    // Risponde il nero con il cavallo.
    await tocca(page, 'g8');
    await tocca(page, 'f6');
    await expect(page.getByTestId('san')).toHaveText('Nf6');
    expect(errori).toEqual([]);
  });

  test('trascinamento di un pezzo', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await trascina(page, 'g1', 'f3');
    await expect(page.getByTestId('san')).toHaveText('Nf3');
    await expect(page.getByTestId('tratto')).toHaveText('Al tratto: nero');
    await trascina(page, 'd7', 'd5');
    await expect(page.getByTestId('san')).toHaveText('d5');
    expect(errori).toEqual([]);
  });

  test('mosse illegali rifiutate (tocco e trascinamento)', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await tocca(page, 'e2');
    await tocca(page, 'e5'); // il pedone non arriva così lontano
    await trascina(page, 'g1', 'g4'); // il cavallo non si muove così
    await trascina(page, 'e1', 'e2'); // il re non può andare su un suo pezzo
    await tocca(page, 'e7'); // pezzo del nero con il bianco al tratto
    await tocca(page, 'e5');
    // Segnale certo: una mossa valida alla fine. Se uno dei gesti sopra avesse mosso qualcosa, la posizione sarebbe diversa.
    await trascina(page, 'd2', 'd4');
    await expect(page.getByTestId('san')).toHaveText('d4');
    expect(await fenAttuale(page)).toBe('rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1');
    await expect(page.locator('cg-board piece')).toHaveCount(32);
    expect(errori).toEqual([]);
  });

  test('promozione: scelta del pezzo con pulsanti da 56 px', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    const scelta = page.getByTestId('promozione');
    await expect(scelta).toBeVisible();
    const pulsanti = scelta.getByRole('button');
    await expect(pulsanti).toHaveCount(4);
    for (const b of await pulsanti.all()) {
      const bb = (await b.boundingBox())!;
      expect(bb.width).toBeGreaterThanOrEqual(56);
      expect(bb.height).toBeGreaterThanOrEqual(56);
    }
    await expect(page.getByTestId('san')).toHaveText('nessuna'); // finché non si sceglie, nessuna mossa
    await scelta.getByRole('button', { name: 'Cavallo' }).click();
    await expect(scelta).toHaveCount(0);
    await expect(page.getByTestId('san')).toHaveText('e8=N');
    await expect(page.getByTestId('uci')).toHaveText(' (e7e8n)');
    expect(await fenAttuale(page)).toContain('4N2k/');
    expect(errori).toEqual([]);
  });

  test('promozione: trascinamento, poi annullamento con Esc e scelta della donna', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await trascina(page, 'e7', 'e8');
    await expect(page.getByTestId('promozione')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('promozione')).toHaveCount(0);
    expect(await fenAttuale(page)).toBe('7k/4P3/8/8/8/8/8/K7 w - - 0 1');
    await expect(page.locator('cg-board piece.pawn.white')).toHaveCount(1);
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    await page.getByTestId('promozione').getByRole('button', { name: 'Donna' }).click();
    await expect(page.getByTestId('san')).toHaveText('e8=Q+');
    expect(errori).toEqual([]);
  });

  test('promozione: il tocco fuori dal selettore annulla senza fare la mossa', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    await expect(page.getByTestId('promozione')).toBeVisible();
    // Tocco sul velo, lontano dai pulsanti (angolo in basso a sinistra della scacchiera).
    const bb = (await page.getByTestId('scacchiera').boundingBox())!;
    const x = bb.x + 8;
    const y = bb.y + bb.height - 8;
    if (conTocco()) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await expect(page.getByTestId('promozione')).toHaveCount(0);
    expect(await fenAttuale(page)).toBe('7k/4P3/8/8/8/8/8/K7 w - - 0 1');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    expect(errori).toEqual([]);
  });

  test('en passant: la casella di arrivo vuota mostra il pallino, non l\'anello', async ({ page }) => {
    await apri(page, `&fen=${EN_PASSANT}`);
    await tocca(page, 'e5');
    const d6 = page.locator('cg-board square.move-dest').nth(0);
    await expect(page.locator('cg-board square.move-dest')).toHaveCount(2);
    await expect(page.locator('cg-board square.move-dest.oc')).toHaveCount(0);
    await expect(d6).toBeVisible();
    await expect(page.locator('cg-board square.move-dest.scura')).toHaveCount(1); // d6 è scura, e6 è chiara
  });

  test('arrocco ed en passant', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${ARROCCO}`);
    await tocca(page, 'e1');
    await tocca(page, 'g1');
    await expect(page.getByTestId('san')).toHaveText('O-O');
    await expect(page.locator('cg-board piece.rook.white')).toHaveCount(2);
    expect(await fenAttuale(page)).toContain('R4RK1');
    await apri(page, `&fen=${EN_PASSANT}`);
    await tocca(page, 'e5');
    await tocca(page, 'd6');
    await expect(page.getByTestId('san')).toHaveText('exd6');
    await expect(page.locator('cg-board piece.pawn.black')).toHaveCount(7);
    expect(errori).toEqual([]);
  });

  test('scacchiera girata: il nero sta in basso e può giocare', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    const prima = await centro(page, 'e1');
    await page.getByRole('button', { name: 'Gira la scacchiera' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-orientamento', 'nero');
    const dopo = await centro(page, 'e1');
    expect(dopo.y).toBeLessThan(prima.y); // il bianco ora è in alto
    const box = (await page.locator('.scacchiera-tavola').boundingBox())!;
    expect(dopo.y).toBeLessThan(box.y + box.height / 8);
    // Il bianco muove con la scacchiera girata, poi il nero.
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    await trascina(page, 'c7', 'c5');
    await expect(page.getByTestId('san')).toHaveText('c5');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-orientamento', 'nero');
    expect(errori).toEqual([]);
  });

  test('input bloccato e sbloccato', async ({ page }) => {
    await apri(page);
    await page.getByRole('button', { name: 'Blocca', exact: true }).click();
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await trascina(page, 'd2', 'd4');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await page.getByRole('button', { name: 'Sblocca', exact: true }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
    await tocca(page, 'd2');
    await tocca(page, 'd4');
    await expect(page.getByTestId('san')).toHaveText('d4');
  });

  test('nata bloccata, poi sbloccata senza cambiare posizione: la mossa legale funziona', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, '&bloccata=1');
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await trascina(page, 'd2', 'd4');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await page.getByRole('button', { name: 'Sblocca', exact: true }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
    await tocca(page, 'd2');
    await tocca(page, 'd4');
    await expect(page.getByTestId('san')).toHaveText('d4');
    expect(errori).toEqual([]);
  });

  test('bloccata insieme a un cambio di fen, poi sbloccata: il nero può muovere', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    await page.getByRole('button', { name: 'Blocca e cambia posizione' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await tocca(page, 'e7');
    await tocca(page, 'e5');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await page.getByRole('button', { name: 'Sblocca', exact: true }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
    await tocca(page, 'e7');
    await tocca(page, 'e5');
    await expect(page.getByTestId('san')).toHaveText('e5');
    expect(errori).toEqual([]);
  });

  test('mossa da mostrare: anima e2e4 senza contare come mossa dell\'utente', async ({ page }) => {
    await apri(page);
    await page.getByRole('button', { name: 'Mostra e2e4' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await expect(page.locator('cg-board square.last-move')).toHaveCount(2);
    await expect(page.getByTestId('san')).toHaveText('nessuna');
  });

  test('velo del trascinamento: scuro sulle caselle chiare, bianco (classe scura) sulle scure', async ({ page }) => {
    await apri(page);
    const velo = page.locator('.scacchiera-sotto-dito');
    const da = await centro(page, 'g1');
    const chiara = await centro(page, 'f3'); // f3 è chiara
    const scura = await centro(page, 'g3'); // g3 è scura
    const cdp = await page.context().newCDPSession(page);
    const punto = (x: number, y: number) => [{ x, y, id: 1 }];
    const tocco = (type: string, x?: number, y?: number) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : punto(x, y!) } as never);
    const mouse = !conTocco();
    if (mouse) {
      await page.mouse.move(da.x, da.y);
      await page.mouse.down();
    } else await tocco('touchStart', da.x, da.y);
    const vai = async (p: { x: number; y: number }) => {
      if (mouse) await page.mouse.move(p.x, p.y, { steps: 6 });
      else for (let i = 1; i <= 6; i++) await tocco('touchMove', da.x + ((p.x - da.x) * i) / 6, da.y + ((p.y - da.y) * i) / 6);
    };
    await vai(chiara);
    await expect(velo).toHaveClass(/attivo/);
    await expect(velo).not.toHaveClass(/scura/);
    if (mouse) await page.mouse.move(scura.x, scura.y, { steps: 4 });
    else for (let i = 1; i <= 4; i++) await tocco('touchMove', chiara.x + ((scura.x - chiara.x) * i) / 4, chiara.y + ((scura.y - chiara.y) * i) / 4);
    await expect(velo).toHaveClass(/scura/);
    if (mouse) await page.mouse.up();
    else await tocco('touchEnd');
    await cdp.detach();
  });

  test('nessuno scorrimento orizzontale con tutti gli stili, chiaro e scuro', async ({ page }) => {
    for (const tema of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
      for (const colori of ['registro', 'circolo', 'legno', 'contrasto']) {
        await page.goto(`${PAGINA}&colori=${colori}&fen=${ARROCCO}`);
        await expect(page.locator('cg-board piece').first()).toBeVisible();
        if (colori === 'registro') {
          await tocca(page, 'e1');
          await tocca(page, 'g1');
          await tocca(page, 'e8');
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
      }
    }
  });

  test('promozione: Esc riporta il focus dove era, il pannello è un dialogo e Tab resta dentro', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await trascina(page, 'e7', 'e8');
    const scelta = page.getByTestId('promozione');
    await expect(scelta).toBeVisible();
    const dialogo = scelta.getByRole('dialog', { name: 'Scegli il pezzo per la promozione' });
    await expect(dialogo).toHaveAttribute('aria-modal', 'true');
    await expect(scelta.getByRole('button').first()).toBeFocused();
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => !!document.activeElement?.closest('[data-testid="promozione"]'))).toBe(true);
    }
    await page.keyboard.press('Shift+Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-testid="promozione"]'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(scelta).toHaveCount(0);
    // Il focus non resta nel nulla: torna su un elemento della pagina (la scacchiera, se prima non c'era un elemento con il focus).
    expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);
    expect(errori).toEqual([]);
  });

  test('movimento ridotto cambiato dopo il montaggio: niente animazione', async ({ page }) => {
    await apri(page);
    await page.evaluate(() => {
      (window as unknown as { animata: boolean }).animata = false;
      new MutationObserver((ms) => {
        for (const m of ms) if ((m.target as HTMLElement).classList?.contains('anim')) (window as unknown as { animata: boolean }).animata = true;
      }).observe(document.querySelector('cg-board')!, { attributes: true, subtree: true, attributeFilter: ['class'] });
    });
    // Impostazione dell'app cambiata dopo il montaggio.
    await page.evaluate(() => { document.documentElement.dataset.movimento = 'ridotto'; });
    await page.getByRole('button', { name: 'Mostra e2e4' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await dopoFotogrammi(page);
    expect(await page.evaluate(() => (window as unknown as { animata: boolean }).animata)).toBe(false);
    // Impostazione del sistema, ancora dopo il montaggio: nuova pagina in movimento normale, poi ridotto.
    await page.evaluate(() => { delete document.documentElement.dataset.movimento; });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.getByRole('button', { name: 'Ricomincia' }).click();
    await dopoFotogrammi(page);
    await page.evaluate(() => { (window as unknown as { animata: boolean }).animata = false; });
    await page.getByRole('button', { name: 'Mostra e2e4' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await dopoFotogrammi(page);
    expect(await page.evaluate(() => (window as unknown as { animata: boolean }).animata)).toBe(false);
  });

  test('onMossa che restituisce false: la scacchiera torna alla posizione ricevuta', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, '&rifiuta=1');
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', INIZIALE);
    await expect(page.locator('cg-board piece.pawn.white').first()).toBeVisible();
    await expect(page.locator('cg-board square.last-move')).toHaveCount(0);
    expect(await fenAttuale(page)).toBe(INIZIALE);
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    expect(errori).toEqual([]);
  });

  test('bloccata mentre il pannello di promozione è aperto: il pannello si chiude e la mossa non c\'è', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    await expect(page.getByTestId('promozione')).toBeVisible();
    await page.getByRole('button', { name: 'Blocca', exact: true }).click();
    await expect(page.getByTestId('promozione')).toHaveCount(0);
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'si');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/); // il pedone è ancora su e7
    await expect(page.locator('cg-board piece.pawn.white')).toHaveCount(1);
    expect(errori).toEqual([]);
  });

  test('bloccata con una selezione attiva: la selezione e i pallini spariscono', async ({ page }) => {
    await apri(page);
    await tocca(page, 'e2');
    await expect(page.locator('cg-board square.selected')).toHaveCount(1);
    await page.getByRole('button', { name: 'Blocca', exact: true }).click();
    await expect(page.locator('cg-board square.selected')).toHaveCount(0);
    await expect(page.locator('cg-board square.move-dest')).toHaveCount(0);
    await page.getByRole('button', { name: 'Sblocca', exact: true }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-bloccata', 'no');
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
  });

  test('etichette in italiano per le 64 caselle', async ({ page }) => {
    await apri(page);
    await expect(page.getByRole('grid', { name: 'Caselle' })).toBeAttached();
    await expect(page.getByRole('gridcell')).toHaveCount(64);
    await expect(page.getByRole('gridcell', { name: 'e2, pedone bianco' })).toHaveCount(1);
    await expect(page.getByRole('gridcell', { name: 'e1, re bianco' })).toHaveCount(1);
    await expect(page.getByRole('gridcell', { name: 'g8, cavallo nero' })).toHaveCount(1);
    await expect(page.getByRole('gridcell', { name: 'e4, vuota' })).toHaveCount(1);
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByRole('gridcell', { name: 'e4, pedone bianco' })).toHaveCount(1);
    await expect(page.getByRole('gridcell', { name: 'e2, vuota' })).toHaveCount(1);
    // Girata: le etichette seguono la posizione, non lo schermo.
    await page.getByRole('button', { name: 'Gira la scacchiera' }).click();
    await expect(page.getByRole('gridcell', { name: 'e4, pedone bianco' })).toHaveCount(1);
    await expect(page.getByRole('gridcell', { name: 'e8, re nero' })).toHaveCount(1);
  });

  test('tastiera: Tab entra, frecce spostano il cursore, Invio sceglie partenza e arrivo, Esc annulla', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    // Un solo punto di sosta con Tab.
    await expect(page.locator('.scacchiera-cella[tabindex="0"]')).toHaveCount(1);
    await page.locator('.scacchiera-cella[tabindex="0"]').focus();
    await expect(page.getByRole('gridcell', { name: 'e2, pedone bianco' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('cg-board square.selected')).toHaveCount(1);
    await expect(page.getByRole('gridcell', { name: 'e2, pedone bianco' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('.scacchiera-annuncio[role=status]')).toContainText('Mosse possibili: e3, e4');
    await page.keyboard.press('Escape');
    await expect(page.locator('cg-board square.selected')).toHaveCount(0);
    // Riparte: e2, su, su = e4.
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowUp');
    await expect(page.getByRole('gridcell', { name: 'e3, vuota' })).toBeFocused();
    await page.keyboard.press('ArrowUp');
    await expect(page.getByRole('gridcell', { name: 'e4, vuota' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('san')).toHaveText('e4');
    await expect(page.getByRole('gridcell', { name: 'e4, pedone bianco' })).toBeFocused();
    // Il nero: g8 -> f6 con le frecce.
    await page.keyboard.press('ArrowUp'); await page.keyboard.press('ArrowUp'); await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp'); await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('gridcell', { name: 'h8, torre nero' })).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByRole('gridcell', { name: 'g8, cavallo nero' })).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('san')).toHaveText('Nf6');
    expect(errori).toEqual([]);
  });

  test('tastiera: una casa senza mosse non seleziona nulla; Tab esce dalla scacchiera', async ({ page }) => {
    await apri(page);
    await page.locator('.scacchiera-cella[tabindex="0"]').focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('gridcell', { name: 'e1, re bianco' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('cg-board square.selected')).toHaveCount(0);
    await expect(page.locator('.scacchiera-annuncio[role=status]')).toContainText('nessuna mossa possibile');
    await page.keyboard.press('Tab');
    await expect(page.locator('.scacchiera-cella:focus')).toHaveCount(0);
  });

  test('tastiera: nero in basso, le frecce seguono lo schermo', async ({ page }) => {
    await apri(page, '&lato=nero');
    await page.locator('.scacchiera-cella[tabindex="0"]').focus();
    await expect(page.getByRole('gridcell', { name: 'e7, pedone nero' })).toBeFocused();
    await page.keyboard.press('ArrowUp'); // verso il centro dello schermo = riga 6
    await expect(page.getByRole('gridcell', { name: 'e6, vuota' })).toBeFocused();
    await page.keyboard.press('ArrowRight'); // a destra sullo schermo = colonna d
    await expect(page.getByRole('gridcell', { name: 'd6, vuota' })).toBeFocused();
  });

  test('tastiera: promozione con le frecce e Invio', async ({ page }) => {
    await apri(page, `&fen=${PROMOZIONE}`);
    await page.locator('.scacchiera-cella[tabindex="0"]').focus(); // e2 (cursore iniziale)
    await page.keyboard.press('ArrowUp'); await page.keyboard.press('ArrowUp'); await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp'); await page.keyboard.press('ArrowUp');
    await expect(page.getByRole('gridcell', { name: 'e7, pedone bianco' })).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Enter');
    const scelta = page.getByTestId('promozione');
    await expect(scelta).toBeVisible();
    await expect(scelta.getByRole('button', { name: 'Donna' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(scelta.getByRole('button', { name: 'Torre' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(scelta.getByRole('button', { name: 'Cavallo' })).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('san')).toHaveText('e8=N');
  });

  test('mosse digitate: "/" apre il campo, e2e4 gioca, mossa illegale dà un messaggio, Esc chiude', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    const campo = page.getByTestId('campo-mosse');
    await expect(campo).toBeHidden();
    await page.keyboard.press('/');
    await expect(campo).toBeVisible();
    const ingresso = page.getByLabel('Scrivi una mossa, per esempio e2e4');
    await expect(ingresso).toBeFocused();
    await page.keyboard.type('e2e5');
    await page.keyboard.press('Enter');
    await expect(campo).toContainText('Mossa non legale');
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await ingresso.fill('e2e4');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('san')).toHaveText('e4');
    await expect(page.getByTestId('uci')).toHaveText(' (e2e4)');
    await expect(ingresso).toHaveValue('');
    // "/" dentro il campo si scrive come carattere e non riapre nulla.
    await page.keyboard.type('/');
    await expect(ingresso).toHaveValue('/');
    await ingresso.fill('e7e5');
    await page.getByRole('button', { name: 'Gioca', exact: true }).click();
    await expect(page.getByTestId('san')).toHaveText('e5');
    await page.keyboard.press('Escape');
    await expect(campo).toBeHidden();
    expect(errori).toEqual([]);
  });

  test('mosse digitate: promozione senza pezzo apre la scelta; con il pezzo la gioca', async ({ page }) => {
    await apri(page, `&fen=${PROMOZIONE}`);
    await page.keyboard.press('/');
    await page.keyboard.type('e7e8');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('promozione')).toBeVisible();
    await page.getByTestId('promozione').getByRole('button', { name: 'Torre' }).click();
    await expect(page.getByTestId('san')).toHaveText('e8=R+');
  });

  test('mosse digitate: a scacchiera bloccata "/" non apre il campo', async ({ page }) => {
    await apri(page, '&bloccata=1');
    await page.keyboard.press('/');
    await expect(page.getByTestId('campo-mosse')).toBeHidden();
  });

  test('frecce e cerchi: verde piena, rossa tratteggiata, blu puntinata, descritte a parole', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, '&segni=1');
    const frecce = page.locator('.scacchiera-segni .segno-freccia');
    await expect(frecce).toHaveCount(3);
    await expect(page.locator('.segno-freccia[data-tipo="giusta"] .segno-asta')).not.toHaveAttribute('stroke-dasharray', /.+/);
    await expect(page.locator('.segno-freccia[data-tipo="errore"] .segno-asta')).toHaveAttribute('stroke-dasharray', '0.24 0.14');
    await expect(page.locator('.segno-freccia[data-tipo="alternativa"] .segno-asta')).toHaveAttribute('stroke-linecap', 'round');
    await expect(page.locator('.scacchiera-segni .segno-cerchio')).toHaveCount(3);
    await expect(page.locator('.segno-freccia[data-tipo="giusta"] .segno-asta')).toHaveAttribute('stroke', '#1E7A46');
    await expect(page.locator('.segno-freccia[data-tipo="errore"] .segno-asta')).toHaveAttribute('stroke', '#B3261E');
    const testi = await page.getByTestId('descrizioni-segni').locator('li').allInnerTexts();
    expect(testi).toContain('Freccia verde piena: Pedone in e4');
    expect(testi).toContain('Freccia blu puntinata: Cavallo in f3');
    expect(testi).toContain('Freccia rossa tratteggiata: Pedone in d4');
    // Le frecce non bloccano i gesti: una mossa si gioca ugualmente.
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    // Il livello dei segni non prende i tocchi.
    expect(await page.locator('.scacchiera-sopra').evaluate((e) => getComputedStyle(e).pointerEvents)).toBe('none');
    // Le frecce si tolgono togliendo le proprietà.
    await page.getByRole('button', { name: 'Frecce e cerchi' }).click();
    await expect(frecce).toHaveCount(0);
    expect(errori).toEqual([]);
  });

  test('frecce girate con il nero in basso: la punta resta sulla casa giusta', async ({ page }) => {
    await apri(page, '&segni=1&lato=nero');
    const asta = page.locator('.segno-freccia[data-tipo="giusta"] .segno-asta');
    // e2 con il nero in basso: colonna 7-4=3, riga 1 -> centro (3.5, 1.5)
    await expect(asta).toHaveAttribute('d', /^M3\.5 1\.5L/);
  });

  test('frecce con movimento ridotto: compaiono subito, senza animazione', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await apri(page, '&segni=1');
    await expect(page.locator('.scacchiera-segni mask')).toHaveCount(0);
    await expect(page.locator('.segno-cerchio.nuova')).toHaveCount(0);
    await expect(page.locator('.segno-freccia')).toHaveCount(3);
  });

  test('frecce che si disegnano: con il movimento normale hanno la maschera di 250 ms', async ({ page }) => {
    await apri(page, '&segni=1');
    // L'animazione dura 250 ms: la maschera può essere già finita, ma la regola CSS esiste.
    const durata = await page.evaluate(() => {
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('class', 'segno-maschera');
      document.querySelector('.scacchiera-segni')!.appendChild(l);
      const d = getComputedStyle(l).animationDuration;
      l.remove();
      return d;
    });
    expect(durata).toBe('0.25s');
  });

  test('linea animata: 400 ms per mossa, tutte le mosse, poi finita', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    const t0 = Date.now();
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    // Dopo ~200 ms c'è solo la prima mossa; la linea non è ancora finita.
    await expect(page.getByTestId('linea-stato')).toContainText('in corso');
    await expect(page.getByTestId('linea-stato')).toContainText('finita', { timeout: 4000 });
    const trascorso = Date.now() - t0;
    expect(trascorso).toBeGreaterThanOrEqual(1100); // 3 attese da 400 ms tra 4 mosse
    expect(trascorso).toBeLessThan(3500);
    await expect(page.getByTestId('linea-stato')).toContainText('passi 4');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /r1bqkbnr\/pppp1ppp\/2n5\/4p3\/4P3\/5N2\/PPPP1PPP\/RNBQKB1R w/);
    await expect(page.getByTestId('san')).toHaveText('nessuna'); // non sono mosse dell'utente
    // A fine linea si può giocare (tocca al bianco).
    await tocca(page, 'f1');
    await tocca(page, 'c4');
    await expect(page.getByTestId('san')).toHaveText('Bc4');
    expect(errori).toEqual([]);
  });

  test('linea animata: toccare la scacchiera la interrompe', async ({ page }) => {
    await page.clock.install();
    await apri(page);
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await tocca(page, 'a3');
    await expect(page.getByTestId('linea-stato')).toContainText('interrotta');
    const stato = await page.getByTestId('linea-stato').innerText();
    expect(stato).toMatch(/passi [12]$/);
    const fen = await page.getByTestId('scacchiera').getAttribute('data-fen');
    await page.clock.runFor(1000); // con l'orologio finto: se un timer fosse rimasto, la linea andrebbe avanti
    expect(await page.getByTestId('scacchiera').getAttribute('data-fen')).toBe(fen); // non va avanti
  });

  test('linea animata: il pulsante "Ferma linea" e la mossa illegale la fermano', async ({ page }) => {
    await apri(page);
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await page.getByRole('button', { name: 'Ferma linea' }).click();
    await expect(page.getByTestId('linea-stato')).toContainText('interrotta');
    await apri(page);
    await page.getByRole('button', { name: 'Linea con mossa illegale' }).click();
    await expect(page.getByTestId('linea-stato')).toContainText('illegale');
    await expect(page.getByTestId('linea-stato')).toContainText('passi 1');
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/); // e2e4 sì, la seconda no
  });

  test('linea animata con movimento ridotto: nessuno scivolamento (le mosse arrivano comunque)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await apri(page);
    await page.evaluate(() => {
      (window as unknown as { animata: boolean }).animata = false;
      new MutationObserver((ms) => {
        for (const m of ms) if ((m.target as HTMLElement).classList?.contains('anim')) (window as unknown as { animata: boolean }).animata = true;
      }).observe(document.querySelector('cg-board')!, { attributes: true, subtree: true, attributeFilter: ['class'] });
    });
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await expect(page.getByTestId('linea-stato')).toContainText('finita', { timeout: 4000 });
    expect(await page.evaluate(() => (window as unknown as { animata: boolean }).animata)).toBe(false);
  });

  test('suoni: con l\'interruttore spento non suona nulla, acceso suona alla mossa', async ({ page }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { __suoni: number; AudioContext: unknown };
      w.__suoni = 0;
      class Finto {
        currentTime = 0;
        sampleRate = 8000;
        state = 'running';
        destination = {};
        resume() { return Promise.resolve(); }
        close() { return Promise.resolve(); }
        private nodo(): Record<string, unknown> {
          const param = { setValueAtTime() {}, exponentialRampToValueAtTime() {} };
          return { connect() {}, start() { w.__suoni++; }, stop() {}, frequency: param, gain: param };
        }
        createOscillator() { return this.nodo(); }
        createGain() { return this.nodo(); }
        createBiquadFilter() { return this.nodo(); }
        createBufferSource() { return this.nodo(); }
        createBuffer() { return { getChannelData: () => new Float32Array(400) }; }
      }
      w.AudioContext = Finto;
    });
    await apri(page);
    const conta = () => page.evaluate(() => (window as unknown as { __suoni: number }).__suoni);
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    expect(await conta()).toBe(0);
    await page.getByLabel('Suoni').check();
    await tocca(page, 'e7');
    await tocca(page, 'e5');
    await expect(page.getByTestId('san')).toHaveText('e5');
    expect(await conta()).toBeGreaterThan(0);
    const dopo = await conta();
    await page.getByLabel('Suoni').uncheck();
    await tocca(page, 'g1');
    await tocca(page, 'f3');
    await expect(page.getByTestId('san')).toHaveText('Nf3');
    expect(await conta()).toBe(dopo);
  });

  test('suoni: senza Web Audio la scacchiera funziona lo stesso', async ({ page }) => {
    const errori = ascolta(page);
    await page.addInitScript(() => {
      (window as unknown as { AudioContext: unknown }).AudioContext = undefined;
      (window as unknown as { webkitAudioContext: unknown }).webkitAudioContext = undefined;
    });
    await apri(page, '&suoni=1');
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    expect(errori).toEqual([]);
  });

  test('scacco su una casa scura: alone con la classe "scura" e segno "!"', async ({ page }) => {
    await apri(page, '&fen=4k3/8/8/8/8/8/4r3/4K3_w_-_-_0_1');
    const scacco = page.locator('cg-board square.check');
    await expect(scacco).toHaveCount(1);
    await expect(scacco).toHaveClass(/scura/); // e1 è una casa scura
    const fondo = () => scacco.evaluate((e) => getComputedStyle(e).backgroundImage);
    expect(await fondo()).toContain('192, 57, 43');
    // In Contrasto la casa scura è davvero scura: l'alone diventa più chiaro.
    await page.evaluate(() => document.documentElement.setAttribute('data-colori', 'contrasto'));
    expect(await fondo()).toContain('255, 90, 77');
  });

  test('dopo un trascinamento e dopo un\'animazione i pezzi restano 32', async ({ page }) => {
    await apri(page);
    await trascina(page, 'e2', 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    await expect(page.locator('cg-board piece')).toHaveCount(32);
    await expect(page.locator('.scacchiera piece')).toHaveCount(32);
    await apri(page);
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await expect(page.getByTestId('linea-stato')).toContainText('finita', { timeout: 4000 });
    await expect(page.locator('.scacchiera piece')).toHaveCount(32);
    // Nessuna ombra del trascinamento lasciata visibile.
    await expect(page.locator('.scacchiera piece.ghost:visible')).toHaveCount(0);
    await expect(page.locator('.scacchiera piece.dragging')).toHaveCount(0);
  });

  test('linea interrotta (tocco, tasto, rimozione): la scacchiera torna alla prop fen', async ({ page }) => {
    const fenPagina = async () => (await page.getByTestId('fen').innerText()).trim();
    const fenBoard = () => page.getByTestId('scacchiera').getAttribute('data-fen');
    // Tocco.
    await page.clock.install();
    await apri(page);
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await page.clock.runFor(450); // almeno una mossa mostrata
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await tocca(page, 'a3');
    await expect(page.getByTestId('linea-stato')).toContainText('interrotta');
    expect(await fenBoard()).toBe(await fenPagina());
    // Tasto.
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await page.clock.runFor(450);
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await page.locator('.scacchiera-cella').first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByTestId('linea-stato')).toContainText('interrotta');
    expect(await fenBoard()).toBe(await fenPagina());
    // Rimozione di lineaDaMostrare.
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await page.clock.runFor(450);
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await page.getByRole('button', { name: 'Ferma linea' }).click();
    await expect(page.getByTestId('linea-stato')).toContainText('interrotta');
    expect(await fenBoard()).toBe(await fenPagina());
  });

  test('linea interrotta: se il genitore segue i passi, resta sulla posizione intermedia', async ({ page }) => {
    await page.clock.install();
    await apri(page, '&segui=1');
    await page.getByRole('button', { name: 'Anima linea' }).click();
    await page.clock.runFor(450);
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
    await page.getByRole('button', { name: 'Ferma linea' }).click();
    await expect(page.getByTestId('linea-stato')).toContainText('interrotta');
    expect(await page.getByTestId('scacchiera').getAttribute('data-fen')).toBe((await page.getByTestId('fen').innerText()).trim());
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/);
  });

  test('"/" con due scacchiere: agisce solo su quella attiva, su nessuna se non ce n\'e\' una', async ({ page }) => {
    await apri(page, '&due=1');
    await expect(page.locator('.scacchiera')).toHaveCount(2);
    await page.keyboard.press('/');
    await expect(page.locator('[data-testid="campo-mosse"]:visible')).toHaveCount(0);
    // Tocco sulla seconda scacchiera: "/" apre il campo solo di quella.
    await page.locator('.scacchiera-tavola').nth(1).click({ position: { x: 5, y: 5 } });
    await page.keyboard.press('/');
    await expect(page.locator('[data-testid="campo-mosse"]:visible')).toHaveCount(1);
    await expect(page.locator('.scacchiera').nth(1).getByTestId('campo-mosse')).toBeVisible();
    await expect(page.locator('.scacchiera').nth(0).getByTestId('campo-mosse')).toBeHidden();
  });

  // ---- Ritocchi dal collaudo di V1-027 (V1-028) ----
  test('linea animata: dopo una linea finita si può rifare, parte sempre dalla fen', async ({ page }) => {
    await apri(page);
    const bottone = page.getByRole('button', { name: 'Anima linea' });
    await bottone.click();
    await expect(page.getByTestId('linea-stato')).toContainText('finita, passi 4', { timeout: 4000 });
    await bottone.click();
    await expect(page.getByTestId('linea-stato')).toContainText('in corso');
    await expect(page.getByTestId('linea-stato')).toContainText('finita, passi 4', { timeout: 4000 });
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /r1bqkbnr\/pppp1ppp\/2n5\/4p3\/4P3\/5N2\/PPPP1PPP\/RNBQKB1R w/);
  });

  test('linea animata: un tasto la ferma anche con il focus sul pulsante che l\'ha avviata', async ({ page }) => {
    await page.clock.install();
    await apri(page);
    const bottone = page.getByRole('button', { name: 'Anima linea' });
    await bottone.click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /4P3/); // la linea è partita davvero
    await expect(bottone).toBeFocused();
    await page.keyboard.press('x');
    await expect(page.getByTestId('linea-stato')).toContainText('interrotta');
  });

  test('campo mosse: il segnaposto mostra gli esempi', async ({ page }) => {
    await apri(page);
    await page.keyboard.press('/');
    await expect(page.getByLabel('Scrivi una mossa, per esempio e2e4')).toHaveAttribute('placeholder', 'es. e2e4 o Nf3');
    await page.keyboard.type('Nf3');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('san')).toHaveText('Nf3');
  });

  test('"/" con due scacchiere: aprire il campo su una chiude quello aperto sull\'altra', async ({ page }) => {
    await apri(page, '&due=1');
    await page.locator('.scacchiera-tavola').nth(0).click({ position: { x: 5, y: 5 } });
    await page.keyboard.press('/');
    await expect(page.locator('.scacchiera').nth(0).getByTestId('campo-mosse')).toBeVisible();
    await page.locator('.scacchiera-tavola').nth(1).click({ position: { x: 5, y: 5 } });
    await page.keyboard.press('/');
    await expect(page.locator('[data-testid="campo-mosse"]:visible')).toHaveCount(1);
    await expect(page.locator('.scacchiera').nth(1).getByTestId('campo-mosse')).toBeVisible();
  });

  test('"Blocca" toglie la selezione: nessuna casella resta aria-selected', async ({ page }) => {
    await apri(page);
    await tocca(page, 'e2');
    await expect(page.locator('[role="gridcell"][aria-selected="true"]')).toHaveCount(1);
    await page.getByRole('button', { name: 'Blocca', exact: true }).click();
    await expect(page.locator('[role="gridcell"][aria-selected="true"]')).toHaveCount(0);
  });

  test('"Ricomincia" (cambio della posizione): nessuna casa resta selezionata', async ({ page }) => {
    await apri(page);
    await tocca(page, 'e2');
    await tocca(page, 'e4'); // il Nero ha il tratto
    await tocca(page, 'd7');
    await expect(page.locator('[role="gridcell"][aria-selected="true"]')).toHaveCount(1);
    await page.getByRole('button', { name: 'Ricomincia' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-fen', /^rnbqkbnr\/pppppppp\/8\/8\/8\/8\/PPPPPPPP/);
    await expect(page.locator('[role="gridcell"][aria-selected="true"]')).toHaveCount(0);
  });

  test('mossa SAN del lato che non ha il tratto: "Tocca al bianco", non "non legale"', async ({ page }) => {
    await apri(page);
    await page.keyboard.press('/');
    await page.keyboard.type('Nf6');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('campo-mosse')).toContainText('Tocca al bianco');
    await expect(page.getByTestId('campo-mosse')).not.toContainText('non legale');
  });

  test('mossa scritta per il lato che non ha il tratto: "Tocca al bianco", non "non legale"', async ({ page }) => {
    await apri(page);
    await page.keyboard.press('/');
    await page.keyboard.type('e7e5');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('campo-mosse')).toContainText('Tocca al bianco');
    await expect(page.getByTestId('campo-mosse')).not.toContainText('non legale');
  });
});

test.describe('indietro e arrocco (collaudo di V1-040)', () => {
  test('il tasto Indietro chiude la scelta della promozione, senza lasciare la pagina', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page, `&fen=${PROMOZIONE}`);
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    await expect(page.getByTestId('promozione')).toBeVisible();
    await page.goBack();
    await expect(page.getByTestId('promozione')).toHaveCount(0);
    await expect(page).toHaveURL(/dev=scacchiera/);
    expect(await fenAttuale(page)).toBe('7k/4P3/8/8/8/8/8/K7 w - - 0 1');
    // Scelta fatta: la voce aggiunta alla cronologia se ne va.
    await tocca(page, 'e7');
    await tocca(page, 'e8');
    await page.getByTestId('promozione').getByRole('button', { name: 'Donna' }).click();
    await expect(page.getByTestId('san')).toHaveText('e8=Q+');
    await expect.poll(() => page.evaluate(() => (history.state as { strato?: string } | null)?.strato)).toBeUndefined();
    expect(errori).toEqual([]);
  });

  for (const [torre, san] of [['h1', 'O-O'], ['a1', 'O-O-O']] as const) {
    test(`arrocco toccando re e torre: ${san}`, async ({ page }) => {
      const errori = ascolta(page);
      await apri(page, `&fen=${ARROCCO}`);
      await tocca(page, 'e1');
      await tocca(page, torre);
      await expect(page.getByTestId('san')).toHaveText(san);
      await expect(page.locator('cg-board piece')).toHaveCount(6);
      expect(errori).toEqual([]);
    });
  }
});

// La posizione della scacchiera nella pagina può cambiare senza che cambi la sua misura: un testo sopra che si allunga.
test.describe('coordinate dopo uno spostamento della pagina (V1-041)', () => {
  /** Sposta tutto in basso di `px`: nessun ridimensionamento e nessuno scorrimento. */
  const sposta = (page: Page, px: number) => page.evaluate((v) => { document.body.style.paddingTop = `${v}px`; }, px);

  /** Un primo tocco su una casa vuota: la posizione della scacchiera viene memorizzata. */
  async function prepara(page: Page) {
    await apri(page);
    await tocca(page, 'e4');
  }

  test('tocco: dopo lo spostamento la casa sotto il dito è quella giusta', async ({ page }) => {
    await prepara(page);
    await sposta(page, 48);
    await tocca(page, 'e2');
    await tocca(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
  });

  test('trascinamento dopo lo spostamento', async ({ page }) => {
    await prepara(page);
    await sposta(page, 48);
    await trascina(page, 'e2', 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
  });

  for (const come of ['la pagina si sposta', 'la pagina scorre'] as const) {
    test(`trascinamento: ${come} a dito giù`, async ({ page }) => {
      await prepara(page);
      // Spazio per scorrere.
      await page.evaluate(() => { document.body.style.paddingBottom = '600px'; });
      const p1 = await centro(page, 'e2');
      const cdp = conTocco() ? await page.context().newCDPSession(page) : null;
      const tocco = (type: 'touchStart' | 'touchMove' | 'touchEnd', p?: { x: number; y: number }) =>
        cdp!.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ ...p, id: 1 }] : [] });
      if (cdp) await tocco('touchStart', p1);
      else {
        await page.mouse.move(p1.x, p1.y);
        await page.mouse.down();
      }
      if (come === 'la pagina si sposta') await sposta(page, 48);
      else await page.evaluate(() => window.scrollBy(0, 48));
      // Dove si trova adesso la casa di arrivo (senza far scorrere la pagina).
      const box = (await page.locator('.scacchiera-tavola').boundingBox())!;
      const p2 = { x: box.x + (4.5 * box.width) / 8, y: box.y + (4.5 * box.width) / 8 };
      if (cdp) {
        for (let i = 1; i <= 6; i++) await tocco('touchMove', { x: p1.x + ((p2.x - p1.x) * i) / 6, y: p1.y + ((p2.y - p1.y) * i) / 6 });
        await tocco('touchEnd');
        await cdp.detach();
      } else {
        await page.mouse.move(p2.x, p2.y, { steps: 6 });
        await page.mouse.up();
      }
      await expect(page.getByTestId('san')).toHaveText('e4');
    });
  }
});
