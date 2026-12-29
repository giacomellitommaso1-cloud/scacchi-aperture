// V2-025: frecce e caselle tracciate dall'utente (tasto destro su PC, modalità «disegna» con il dito).
import { expect, test, type Page } from './csp';

const PAGINA = '/scacchi-aperture/?dev=scacchiera';
const PROMOZIONE = '7k/4P3/8/8/8/8/8/K7_w_-_-_0_1';
const FILE = 'abcdefgh';

async function apri(page: Page, query = '') {
  await page.goto(PAGINA + query);
  await expect(page.locator('cg-board piece').first()).toBeVisible();
}

async function centro(page: Page, casa: string) {
  await page.locator('.scacchiera-tavola').first().scrollIntoViewIfNeeded();
  const box = (await page.locator('.scacchiera-tavola').first().boundingBox())!;
  const nero = (await page.getByTestId('scacchiera').first().getAttribute('data-orientamento')) === 'nero';
  const f = FILE.indexOf(casa[0]!);
  const r = Number(casa[1]) - 1;
  const lato = box.width / 8;
  return { x: box.x + ((nero ? 7 - f : f) + 0.5) * lato, y: box.y + ((nero ? r : 7 - r) + 0.5) * lato };
}

const frecce = (page: Page) => page.locator('.segno-utente-freccia');
const caselle = (page: Page) => page.locator('.segno-utente-casa');

test.describe('segni dell\'utente con il mouse', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'pc', 'tasto destro: solo PC'));

  async function destro(page: Page, da: string, a = da, tasti: string[] = []) {
    const p1 = await centro(page, da);
    const p2 = await centro(page, a);
    for (const t of tasti) await page.keyboard.down(t);
    await page.mouse.move(p1.x, p1.y);
    await page.mouse.down({ button: 'right' });
    await page.mouse.move(p2.x, p2.y, { steps: 5 });
    await page.mouse.up({ button: 'right' });
    for (const t of tasti) await page.keyboard.up(t);
  }
  const clic = async (page: Page, casa: string) => {
    const p = await centro(page, casa);
    await page.mouse.click(p.x, p.y);
  };
  /** Registra se i prossimi menù contestuali sono stati fermati. */
  async function spiaMenu(page: Page) {
    await page.evaluate(() => {
      const w = window as unknown as { menu: boolean[] };
      w.menu = [];
      window.addEventListener('contextmenu', (e) => w.menu.push(e.defaultPrevented));
    });
  }
  const menu = (page: Page) => page.evaluate(() => (window as unknown as { menu: boolean[] }).menu);

  test('freccia e casella, ripetere toglie, colori con i tasti, clic sinistro cancella', async ({ page }) => {
    await apri(page);
    await destro(page, 'g1', 'f3');
    await destro(page, 'd5');
    await expect(frecce(page)).toHaveAttribute('data-colore', 'verde');
    await expect(caselle(page)).toHaveAttribute('data-da', 'd5');
    await destro(page, 'g1', 'f3');
    await expect(frecce(page)).toHaveCount(0);
    await destro(page, 'd5', 'd5', ['Shift']);
    await expect(caselle(page)).toHaveAttribute('data-colore', 'rosso');
    await destro(page, 'a3', 'a4', ['Alt']);
    await expect(frecce(page)).toHaveAttribute('data-colore', 'blu');
    await clic(page, 'h5');
    await expect(frecce(page)).toHaveCount(0);
    await expect(caselle(page)).toHaveCount(0);
  });

  test('il menù del browser non si apre sulla scacchiera, altrove sì', async ({ page }) => {
    await apri(page);
    await spiaMenu(page);
    await destro(page, 'e2', 'e4');
    await page.waitForTimeout(100); // il menù resta fermato per 50 ms dopo il rilascio (arriva tardi su Windows)
    await page.locator('#titolo-pagina').click({ button: 'right' });
    expect(await menu(page)).toEqual([true, false]);
  });

  test('i segni dell\'app restano; una mossa cancella quelli dell\'utente', async ({ page }) => {
    await apri(page, '&segni=1');
    await destro(page, 'e2', 'e4');
    await expect(page.locator('.segno-freccia')).toHaveCount(3);
    await expect(frecce(page)).toHaveCount(1);
    await clic(page, 'h5');
    await expect(frecce(page)).toHaveCount(0);
    await expect(page.locator('.segno-freccia')).toHaveCount(3);
    await expect(page.locator('.segno-cerchio')).toHaveCount(3);
    // Selezione col sinistro, poi segno col destro, poi mossa da tastiera del mouse.
    await clic(page, 'e2');
    await destro(page, 'c3');
    await expect(caselle(page)).toHaveCount(1);
    await clic(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
    await expect(caselle(page)).toHaveCount(0);
  });

  test('cambio di posizione da fuori cancella; girare la scacchiera no', async ({ page }) => {
    await apri(page);
    await destro(page, 'b1', 'c3');
    /** La L sta sulle case giuste, dove sono adesso sullo schermo: passa da b3 (gomito), non dalla diagonale. */
    const staSulTratto = async () => {
      const [b1, b2, b3, c3] = [await centro(page, 'b1'), await centro(page, 'b2'), await centro(page, 'b3'), await centro(page, 'c3')];
      const tra = (p: typeof b1, q: typeof b1) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
      const dentro = await frecce(page).locator('path').evaluate(
        (el, punti) => {
          const path = el as unknown as SVGPathElement;
          const m = path.getScreenCTM()!.inverse();
          return punti.map((p) => path.isPointInFill(new DOMPoint(p.x, p.y).matrixTransform(m)));
        },
        [b2, b3, tra(b3, c3), tra(b1, c3)],
      );
      expect(dentro).toEqual([true, true, true, false]);
    };
    await staSulTratto();
    await page.getByRole('button', { name: 'Gira la scacchiera' }).click();
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-orientamento', 'nero');
    await expect(frecce(page)).toHaveAttribute('data-da', 'b1');
    await staSulTratto();
    await destro(page, 'b1', 'c3'); // stessa casa a scacchiera girata: toglie
    await expect(frecce(page)).toHaveCount(0);
    await destro(page, 'b1', 'c3');
    await page.getByRole('button', { name: 'Mostra e2e4' }).click();
    await expect(frecce(page)).toHaveCount(0);
  });

  test('scacchiera bloccata: si disegna lo stesso', async ({ page }) => {
    await apri(page, '&bloccata=1');
    await destro(page, 'e2', 'e4');
    await expect(frecce(page)).toHaveCount(1);
    await clic(page, 'e2');
    await expect(frecce(page)).toHaveCount(0);
  });

  test('destro mentre si trascina un pezzo: nessuna mossa e nessun segno', async ({ page }) => {
    await apri(page);
    const p1 = await centro(page, 'e2');
    const p2 = await centro(page, 'e4');
    await page.mouse.move(p1.x, p1.y);
    await page.mouse.down();
    await page.mouse.move(p2.x, p2.y, { steps: 5 });
    await page.mouse.down({ button: 'right' });
    await page.mouse.up({ button: 'right' });
    await page.mouse.up();
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await expect(page.locator('cg-board piece.dragging')).toHaveCount(0);
    await expect(frecce(page)).toHaveCount(0);
    await expect(caselle(page)).toHaveCount(0);
  });

  test('rilascio fuori e promozione aperta: nessun segno né menù', async ({ page }) => {
    const errori: string[] = [];
    page.on('pageerror', (e) => errori.push(e.message));
    await apri(page, `&fen=${PROMOZIONE}`);
    const p = await centro(page, 'a1');
    const box = (await page.locator('.scacchiera-tavola').boundingBox())!;
    for (const fuori of [{ x: box.x - 30, y: p.y }, { x: p.x, y: box.y + box.height + 30 }]) {
      await page.mouse.move(p.x, p.y);
      await page.mouse.down({ button: 'right' });
      await page.mouse.move(fuori.x, fuori.y, { steps: 5 });
      await page.mouse.up({ button: 'right' });
      await expect(frecce(page)).toHaveCount(0);
      await expect(caselle(page)).toHaveCount(0);
    }
    await clic(page, 'e7');
    await clic(page, 'e8');
    await expect(page.getByTestId('promozione')).toBeVisible();
    await spiaMenu(page);
    await destro(page, 'b2');
    await expect(caselle(page)).toHaveCount(0);
    expect(await menu(page)).toEqual([true]);
    await expect(page.getByTestId('promozione')).toBeVisible();
    expect(errori).toEqual([]);
  });

  test('«disegna» acceso a metà trascinamento: via il velo, nessuna mossa e nessuno scuotimento', async ({ page }) => {
    await apri(page);
    const p1 = await centro(page, 'e2');
    const p2 = await centro(page, 'e5'); // arrivo non legale: senza azzeramento la scacchiera si scuote
    await page.mouse.move(p1.x, p1.y);
    await page.mouse.down();
    await page.mouse.move(p2.x, p2.y, { steps: 10 });
    await page.mouse.move(p2.x + 2, p2.y);
    const velo = page.locator('.scacchiera-sotto-dito.attivo');
    await expect(velo).toHaveCount(1);
    await page.getByRole('button', { name: 'Disegna' }).dispatchEvent('click'); // il mouse è occupato
    await expect(page.getByTestId('scacchiera')).toHaveAttribute('data-disegna', 'si');
    await expect(velo).toHaveCount(0);
    await page.evaluate(() => {
      const w = window as unknown as { scossa: boolean };
      w.scossa = false;
      const t = document.querySelector('.scacchiera-tavola')!;
      new MutationObserver(() => (w.scossa ||= t.classList.contains('rifiutata'))).observe(t, { attributes: true });
    });
    await page.mouse.up();
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await expect(page.locator('cg-board piece.dragging')).toHaveCount(0);
    expect(await page.evaluate(() => (window as unknown as { scossa: boolean }).scossa)).toBe(false);
  });
});

test.describe('modalità «disegna» con il dito', () => {
  test.beforeEach(({}, info) => test.skip(!info.project.use.hasTouch, 'solo dispositivi tattili'));

  async function dito(page: Page, da: string, a = da) {
    const p1 = await centro(page, da);
    const p2 = await centro(page, a);
    if (da === a) return page.touchscreen.tap(p1.x, p1.y);
    const cdp = await page.context().newCDPSession(page);
    const punto = (x: number, y: number) => [{ x, y, id: 1 }];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: punto(p1.x, p1.y) });
    for (let i = 1; i <= 8; i++)
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: punto(p1.x + ((p2.x - p1.x) * i) / 8, p1.y + ((p2.y - p1.y) * i) / 8),
      });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await cdp.detach();
  }

  test('traccia e toglie senza muovere i pezzi né scorrere; spenta, si torna a giocare', async ({ page }) => {
    await apri(page, '&disegna=1');
    await centro(page, 'e2');
    const prima = await page.evaluate(() => window.scrollY);
    await dito(page, 'e2', 'e4');
    await dito(page, 'd5');
    await expect(frecce(page)).toHaveCount(1);
    await expect(caselle(page)).toHaveCount(1); // il tocco non è cancellato dagli eventi del mouse simulati
    await expect(page.getByTestId('san')).toHaveText('nessuna');
    await expect(page.locator('cg-board square.selected')).toHaveCount(0);
    expect(await page.evaluate(() => window.scrollY)).toBe(prima);
    await dito(page, 'd5');
    await expect(caselle(page)).toHaveCount(0);
    await page.getByRole('button', { name: 'Disegna' }).tap();
    await expect(frecce(page)).toHaveCount(1); // spegnere non cancella
    await dito(page, 'e2');
    await expect(frecce(page)).toHaveCount(0);
    await dito(page, 'e4');
    await expect(page.getByTestId('san')).toHaveText('e4');
  });
});
