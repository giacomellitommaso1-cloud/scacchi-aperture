// Galleria dei componenti (V1-035): `?dev=componenti`, presente solo nella build di prova (VITE_DEV_PAGES=1).
import { expect, test, type Page } from './csp';

const GALLERIA = '/scacchi-aperture/?dev=componenti';
const INIZIALE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

test.use({ deviceScaleFactor: 2 });

function ascolta(page: Page): string[] {
  const errori: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errori.push(m.text()); });
  page.on('pageerror', (e) => errori.push(e.message));
  return errori;
}

async function apri(page: Page, tema: 'light' | 'dark' = 'light') {
  await page.emulateMedia({ colorScheme: tema });
  await page.goto(GALLERIA);
  await expect(page.getByRole('heading', { level: 1, name: 'Galleria dei componenti' })).toBeVisible({ timeout: 20_000 });
  await page.evaluate(() => document.fonts.ready);
}

/** Aspetta la fine delle animazioni di un elemento e dei suoi figli (per gli screenshot). */
const aFermo = (page: Page, selettore: string) =>
  page.locator(selettore).first().evaluate((e) => Promise.all(e.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => true));

const senzaScorrimento = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

test.describe('galleria dei componenti', () => {
  test('si apre senza errori e senza scorrimento orizzontale', async ({ page }) => {
    const errori = ascolta(page);
    await apri(page);
    expect(await senzaScorrimento(page)).toBe(true);
    for (const w of ['360', '412', 'Tablet', 'PC']) {
      await page.getByRole('radio', { name: w, exact: true }).click();
      expect(await senzaScorrimento(page)).toBe(true);
    }
    expect(errori).toEqual([]);
  });

  test('tutti i controlli hanno area di tocco di almeno 44 px', async ({ page }) => {
    await apri(page);
    await page.getByRole('radio', { name: 'Tablet', exact: true }).click();
    const piccoli = await page.evaluate(() => {
      const sel = 'button, a[href], [role=radio]';
      return [...document.querySelectorAll<HTMLElement>(sel)]
        .filter((e) => e.offsetParent !== null && !e.closest('.scacchiera-radice'))
        .map((e) => ({ t: (e.getAttribute('aria-label') ?? e.textContent ?? '').trim().slice(0, 30), r: e.getBoundingClientRect() }))
        .filter((x) => x.r.height < 43.5 || x.r.width < 43.5)
        .map((x) => `${x.t} ${Math.round(x.r.width)}x${Math.round(x.r.height)}`);
    });
    expect(piccoli).toEqual([]);
  });

  test('tema scuro e chiaro cambiano i colori e il colore della barra del browser', async ({ page }) => {
    await apri(page);
    const sfondo = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(await sfondo()).toBe('rgb(243, 246, 250)');
    await page.getByRole('radio', { name: 'Scuro', exact: true }).click();
    expect(await sfondo()).toBe('rgb(14, 25, 41)');
    // Tema scelto a mano: tutti i meta theme-color senza `media`, con il colore del tema.
    const barra = () => page.evaluate(() => [...document.querySelectorAll('meta[name="theme-color"]')].map((m) => [m.getAttribute('media'), m.getAttribute('content')]));
    expect(await barra()).toEqual([[null, '#0e1929'], [null, '#0e1929']]);
    await page.getByRole('radio', { name: 'Chiaro', exact: true }).click();
    expect(await sfondo()).toBe('rgb(243, 246, 250)');
    expect(await barra()).toEqual([[null, '#f3f6fa'], [null, '#f3f6fa']]);
  });

  test('segmentato: frecce della tastiera cambiano scelta e fuoco', async ({ page }) => {
    await apri(page);
    await page.getByRole('radio', { name: 'Prima', exact: true }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: 'Seconda', exact: true })).toBeChecked();
    await expect(page.getByRole('radio', { name: 'Seconda', exact: true })).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByRole('radio', { name: 'Prima', exact: true })).toBeChecked();
  });

  test('stepper e chip si usano da tastiera', async ({ page }) => {
    await apri(page);
    await page.getByRole('button', { name: 'Aumenta: Valore di prova' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('group', { name: 'Valore di prova' }).locator('output')).toHaveText('6 di 9');
    const filtro = page.getByRole('button', { name: 'Filtro', exact: true });
    await filtro.focus();
    await page.keyboard.press('Space');
    await expect(filtro).toHaveAttribute('aria-pressed', 'true');
    const contorno = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
    expect(contorno).toBe('solid');
  });

  test('notazione: simboli come icone SVG con nome, lettere come testo', async ({ page }) => {
    await apri(page);
    const mosse = page.getByTestId('mosse-prova');
    await expect(mosse.locator('.pezzo-icona').first()).toBeVisible();
    await expect(mosse.getByRole('button', { name: 'Cavallo in f3' })).toBeVisible();
    expect(await mosse.innerText()).not.toMatch(/[\u2654-\u265F]/); // mai pezzi in Unicode
    // Le icone dei pezzi hanno davvero un'immagine di sfondo e questa si carica (chiaro e scuro).
    for (const tema of ['Chiaro', 'Scuro']) {
      await page.getByRole('radio', { name: tema, exact: true }).click();
      const esiti = await mosse.locator('.pezzo-icona').evaluateAll(async (els) =>
        Promise.all(els.map(async (e) => {
          const bg = getComputedStyle(e).backgroundImage;
          const m = /url\("?([^")]+)"?\)/.exec(bg);
          if (!m) return `senza immagine: ${bg}`;
          const img = new Image();
          img.src = m[1]!;
          try { await img.decode(); } catch { return `non si carica: ${m[1]}`; }
          return img.naturalWidth > 0 ? 'ok' : `vuota: ${m[1]}`;
        })),
      );
      expect(esiti.length).toBeGreaterThan(0);
      expect(esiti.filter((x) => x !== 'ok')).toEqual([]);
    }
    await page.getByRole('radio', { name: 'Lettere', exact: true }).click();
    await expect(mosse.locator('.pezzo-icona')).toHaveCount(0);
    await expect(mosse).toContainText('Nf3');
  });

  test('barra di valutazione: valori e «n/d»', async ({ page }) => {
    await apri(page);
    const sezione = page.locator('#gal-valutazione');
    await expect(sezione.getByRole('img', { name: 'Valutazione non disponibile' })).toHaveCount(2);
    await expect(sezione.getByRole('img', { name: 'Valutazione non disponibile' }).first()).toContainText('n/d', { useInnerText: false });
    await expect(sezione.getByRole('img', { name: 'Vantaggio al bianco: +0,3' })).toHaveCount(2);
    await expect(sezione.locator('.barra-val-verticale')).toHaveCount(4);
    const alt = await sezione.locator('.barra-val-verticale').first().evaluate((e) => e.getBoundingClientRect().height);
    expect(alt).toBeGreaterThanOrEqual(200);
  });

  test('pannello: base e approfondita, «Analisi non disponibile»', async ({ page }) => {
    await apri(page);
    const sezione = page.locator('#gal-pannello .gal-pannelli');
    const colonna = sezione.getByRole('region', { name: 'Esempio: con testo' });
    await expect(colonna).toContainText('Esempio di testo di prova');
    await colonna.getByRole('radio', { name: 'Approfondita' }).click();
    await expect(colonna).toContainText('Secondo paragrafo di prova');
    await colonna.getByRole('radio', { name: 'Base' }).click();
    await expect(colonna).not.toContainText('Secondo paragrafo di prova');
    await expect(sezione.getByRole('region', { name: 'Esempio: analisi mancante' })).toContainText('Analisi non disponibile');
    await expect(sezione.getByRole('region', { name: 'Esempio: valutazione senza testo' })).toContainText('Spiegazione non disponibile');
  });

  test('toccare un chip anima la linea sulla scacchiera; «Ripristina» riporta la posizione', async ({ page }) => {
    await apri(page);
    const sezione = page.locator('.gal-scacchiera');
    const scacchiera = sezione.getByTestId('scacchiera');
    await expect(scacchiera).toHaveAttribute('data-fen', INIZIALE);
    await sezione.getByRole('button', { name: /^Mostra sulla scacchiera: e4 e5, Pedone in e4/ }).first().click();
    await expect(scacchiera).not.toHaveAttribute('data-fen', INIZIALE);
    await expect(scacchiera).toHaveAttribute('data-fen', /^rnbqkbnr\/pppp1ppp\/8\/4p3\/4P3\/8\/PPPP1PPP\/RNBQKBNR w KQkq/, { timeout: 4000 });
    await sezione.getByRole('button', { name: 'Ripristina' }).click();
    await expect(scacchiera).toHaveAttribute('data-fen', INIZIALE);
    await expect(sezione.getByRole('button', { name: 'Ripristina' })).toHaveCount(0);
  });

  test('stati: errore con «Riprova», caricamento e vuoto', async ({ page }) => {
    await apri(page);
    await expect(page.getByRole('alert')).toContainText('Non riesco ad aprire questi dati');
    await expect(page.getByRole('button', { name: 'Riprova' })).toBeVisible();
    await expect(page.getByRole('status', { name: 'Carico…' })).toBeVisible();
  });

  test('pannello in modo Approfondita: «Alternative» e «Linee concrete» di prova', async ({ page }) => {
    await apri(page);
    const p = page.getByRole('region', { name: 'Esempio: modo Approfondita' });
    await expect(p.getByRole('radio', { name: 'Approfondita' })).toBeChecked();
    await expect(p.getByRole('heading', { name: 'Alternative' })).toBeVisible();
    await expect(p.getByRole('heading', { name: 'Linee concrete' })).toBeVisible();
    await expect(p).toContainText('Contenuto di prova');
    await p.getByRole('radio', { name: 'Base' }).click();
    await expect(p.getByRole('heading', { name: 'Alternative' })).toHaveCount(0);
  });

  test('segmentato selezionato: la voce scelta è piena e alta quanto il contenitore', async ({ page }) => {
    await apri(page);
    const attivo = page.locator('.segmentato').first().locator('.segmentato-attivo');
    const [forma, contenitore] = await Promise.all([
      attivo.evaluate((e) => ({ fondo: getComputedStyle(e).backgroundColor, r: e.getBoundingClientRect().toJSON() })),
      page.locator('.segmentato').first().evaluate((e) => e.getBoundingClientRect().toJSON()),
    ]);
    expect(forma.fondo).toBe('rgb(21, 58, 112)'); // --colore-primario di Registro chiaro
    expect(forma.r.top).toBeCloseTo(contenitore.top, 0); // copre il bordo del contenitore
    expect(forma.r.height).toBeCloseTo(contenitore.height, 0);
  });

  test('telefono 360: la scheda si riduce con la maniglia e con Esc; B e A cambiano modo', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await apri(page);
    const scheda = page.getByRole('region', { name: 'Esempio: forma automatica' });
    await expect(scheda).toHaveAttribute('data-forma', 'scheda');
    const corpo = scheda.getByTestId('pannello-corpo');
    const maniglia = scheda.locator('.pannello-maniglia');
    await expect(maniglia).toHaveAttribute('aria-expanded', 'true');
    await expect(maniglia).toHaveAccessibleName('Riduci la spiegazione');
    await expect(corpo).toBeVisible();
    await maniglia.click();
    await expect(maniglia).toHaveAttribute('aria-expanded', 'false');
    await expect(maniglia).toHaveAccessibleName('Mostra la spiegazione');
    await expect(corpo).toBeHidden();
    await maniglia.click();
    await expect(corpo).toBeVisible();
    // Esc con il fuoco dentro la scheda la riduce.
    await maniglia.focus();
    await page.keyboard.press('Escape');
    await expect(maniglia).toHaveAttribute('aria-expanded', 'false');
    await maniglia.click();
    await expect(corpo).toBeVisible();
    // Esc con il fuoco su un chip riporta il fuoco alla maniglia (non al body).
    const chip = scheda.locator('.chip').first();
    if (await chip.count()) {
      await chip.focus();
      await page.keyboard.press('Escape');
      await expect(maniglia).toHaveAttribute('aria-expanded', 'false');
      await expect(maniglia).toBeFocused();
      await maniglia.click();
      await expect(corpo).toBeVisible();
    }
    // Scorciatoie: A = approfondita, B = base.
    await page.keyboard.press('a');
    await expect(scheda.getByRole('radio', { name: 'Approfondita' })).toBeChecked();
    await expect(scheda).toContainText('Secondo paragrafo di prova');
    await page.keyboard.press('b');
    await expect(scheda.getByRole('radio', { name: 'Base' })).toBeChecked();
    // Su schermo largo diventa colonna e Esc non la riduce.
    await page.setViewportSize({ width: 1100, height: 800 });
    await expect(scheda).toHaveAttribute('data-forma', 'colonna');
    await scheda.getByRole('radio', { name: 'Base' }).focus();
    await page.keyboard.press('Escape');
    await expect(corpo).toBeVisible();
  });

  test('interruttore, casella, ricerca e sezione comprimibile da tastiera', async ({ page }) => {
    await apri(page);
    const sez = page.locator('#gal-controlli');
    const suoni = sez.getByRole('switch', { name: /Esempio: suoni/ });
    await expect(suoni).toHaveAttribute('aria-checked', 'true');
    await expect(suoni).toContainText('Attivo');
    await suoni.focus();
    await page.keyboard.press('Space');
    await expect(suoni).toHaveAttribute('aria-checked', 'false');
    await expect(suoni).toContainText('Spento');
    const alt = await suoni.evaluate((e) => e.getBoundingClientRect().height);
    expect(alt).toBeGreaterThanOrEqual(56);
    const pista = await suoni.locator('.interruttore-pista').boundingBox();
    expect(Math.round(pista!.width)).toBe(52);
    expect(Math.round(pista!.height)).toBe(32);
    await expect(sez.getByRole('switch', { name: /non disponibile/ })).toHaveAttribute('aria-disabled', 'true');

    const casella = sez.getByRole('checkbox', { name: 'Esempio: casella scelta' });
    await expect(casella).toBeChecked();
    await sez.getByText('Esempio: casella scelta').click();
    await expect(casella).not.toBeChecked();
    const area = await casella.evaluate((e) => (e.closest('label') as HTMLElement).getBoundingClientRect().height);
    expect(area).toBeGreaterThanOrEqual(44);

    const campo = sez.getByRole('searchbox', { name: 'Cerca un esempio' });
    await campo.fill('abc');
    await expect(page.getByTestId('valore-ricerca')).toHaveText('Hai scritto: abc');
    await page.keyboard.press('Escape');
    await expect(campo).toHaveValue('');
    await expect(campo).toBeFocused();
    await campo.fill('xyz');
    await sez.getByRole('button', { name: 'Cancella la ricerca' }).click();
    await expect(campo).toHaveValue('');

    const testa = sez.getByRole('button', { name: 'Esempio: avanzate' });
    await expect(testa).toHaveAttribute('aria-expanded', 'false');
    await expect(sez.getByText('Esempio di contenuto che si apre e si chiude.')).toBeHidden();
    await testa.focus();
    await page.keyboard.press('Enter');
    await expect(testa).toHaveAttribute('aria-expanded', 'true');
    await expect(sez.getByText('Esempio di contenuto che si apre e si chiude.')).toBeVisible();
  });

  test('dialogo: fuoco su «Annulla», Tab circolare, Esc annulla e il fuoco torna al pulsante', async ({ page }) => {
    await apri(page);
    const apriDlg = page.getByRole('button', { name: 'Apri dialogo di conferma' });
    await apriDlg.focus();
    await page.keyboard.press('Enter');
    const dlg = page.getByRole('alertdialog', { name: 'Esempio: confermi?' });
    await expect(dlg).toBeVisible();
    await expect(dlg).toContainText('Esempio di una sola frase');
    await expect(dlg.getByRole('button', { name: 'Annulla' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(dlg.getByRole('button', { name: 'Conferma' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(dlg.getByRole('button', { name: 'Annulla' })).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(dlg.getByRole('button', { name: 'Conferma' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dlg).toHaveCount(0);
    await expect(apriDlg).toBeFocused();
    await expect(page.getByTestId('esito-dialogo')).toHaveText('Hai annullato.');
    expect(await senzaScorrimento(page)).toBe(true);
  });

  test('pila: Esc con un dialogo sopra un foglio chiude prima il dialogo, poi il foglio', async ({ page }) => {
    await apri(page);
    await page.getByRole('button', { name: 'Apri foglio inferiore' }).click();
    const foglio = page.getByRole('dialog', { name: 'Esempio: foglio inferiore' });
    await foglio.getByRole('button', { name: 'Apri dialogo sopra il foglio' }).click();
    const dlg = page.getByRole('alertdialog', { name: 'Esempio: confermi?' });
    await expect(dlg).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dlg).toHaveCount(0);
    await expect(foglio).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(foglio).toHaveCount(0);
  });

  test('dialogo pericoloso, conferma e avviso con aria-live', async ({ page }) => {
    await apri(page);
    await page.getByRole('button', { name: 'Apri dialogo con azione pericolosa' }).click();
    const dlg = page.getByRole('alertdialog');
    await expect(dlg.getByRole('button', { name: 'Cancella' })).toHaveClass(/pulsante-pericolo/);
    await dlg.getByRole('button', { name: 'Cancella' }).click();
    await expect(page.getByTestId('esito-dialogo')).toHaveText('Hai confermato.');
    const area = page.locator('.toast-area');
    await expect(area).toHaveAttribute('aria-live', 'polite');
    await expect(area).toHaveAttribute('role', 'status');
    await expect(area.getByText('Esempio: fatto.')).toBeVisible();
    await expect(area.getByText('Esempio: fatto.')).toBeHidden({ timeout: 6000 }); // 3 secondi
  });

  test('foglio inferiore: si apre, ha la maniglia su telefono, si chiude con Esc, «Chiudi» e tocco fuori', async ({ page }) => {
    await apri(page);
    const apriFoglio = page.getByRole('button', { name: 'Apri foglio inferiore' });
    await apriFoglio.click();
    const foglio = page.getByRole('dialog', { name: 'Esempio: foglio inferiore' });
    await expect(foglio).toBeVisible();
    await expect(foglio.getByRole('button', { name: 'Chiudi' })).toBeFocused();
    const largo = (page.viewportSize()?.width ?? 0) >= 600;
    const box = (await foglio.boundingBox())!;
    const vp = page.viewportSize()!;
    if (largo) {
      expect(box.width).toBeLessThanOrEqual(520);
      await expect(foglio.locator('.foglio-maniglia')).toBeHidden();
    } else {
      expect(Math.round(box.width)).toBe(vp.width);
      // Attaccato in basso (a fine animazione di salita).
      await expect.poll(async () => { const b = (await foglio.boundingBox())!; return Math.round(b.y + b.height); }).toBe(vp.height);
      await expect(foglio.locator('.foglio-maniglia')).toBeVisible();
    }
    expect(await senzaScorrimento(page)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(foglio).toHaveCount(0);
    await expect(apriFoglio).toBeFocused();
    await apriFoglio.click();
    await foglio.getByRole('button', { name: 'Chiudi' }).click();
    await expect(foglio).toHaveCount(0);
    await apriFoglio.click();
    await page.mouse.click(2, 2); // sul velo, fuori dal foglio
    await expect(foglio).toHaveCount(0);
  });

  test('barra di navigazione nella galleria: voce attiva con aria-current', async ({ page }) => {
    await apri(page);
    const sez = page.locator('#gal-navigazione');
    await expect(sez.locator('.gal-nav-sotto .nav-inferiore a[aria-current=page]')).toHaveText(/Aperture/);
    await expect(sez.locator('.gal-nav-lato .nav-laterale a[aria-current=page]')).toHaveText(/Aperture/);
    await expect(sez.locator('.gal-nav-sotto .nav-inferiore')).toBeVisible();
    // Sotto i 600 px la barra laterale non ci sta e la galleria la nasconde (collaudo V1-035).
    const lato = sez.locator('.gal-nav-lato .nav-laterale');
    if (page.viewportSize()!.width < 600) await expect(lato).toBeHidden(); else await expect(lato).toBeVisible();
  });

  test('screenshot per la revisione di design', async ({ page }, info) => {
    test.skip(!process.env.SCREENSHOT, 'solo su richiesta (SCREENSHOT=1)');
    const nome = info.project.name;
    const cartella = 'qa/screenshots/v1-035';
    if (nome === 'telefono') {
      for (const tema of ['light', 'dark'] as const) {
        await apri(page, tema);
        await page.getByRole('radio', { name: tema === 'dark' ? 'Scuro' : 'Chiaro', exact: true }).click();
        await page.screenshot({ path: `${cartella}/galleria-telefono-${tema === 'dark' ? 'scuro' : 'chiaro'}.png`, fullPage: true });
      }
    }
    if (nome === 'telefono') {
      await apri(page);
      await page.locator('#gal-controlli').screenshot({ path: `${cartella}/controlli-telefono.png` });
      await page.locator('#gal-navigazione').screenshot({ path: `${cartella}/navigazione-telefono.png` });
      await page.getByRole('button', { name: 'Apri dialogo di conferma' }).click();
      await expect(page.getByRole('alertdialog')).toBeVisible();
      await aFermo(page, '.velo');
      await page.screenshot({ path: `${cartella}/dialogo-telefono.png` });
      await page.keyboard.press('Escape');
      await page.getByRole('button', { name: 'Apri foglio inferiore' }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await aFermo(page, '.velo');
      await page.screenshot({ path: `${cartella}/foglio-telefono.png` });
      await page.keyboard.press('Escape');
      await page.getByRole('button', { name: 'Mostra un avviso' }).click();
      await expect(page.getByText('Esempio di avviso breve.')).toBeVisible();
      await aFermo(page, '.toast');
      await page.screenshot({ path: `${cartella}/avviso-telefono.png` });
      await page.getByRole('radio', { name: 'Scuro', exact: true }).click();
      await page.getByRole('button', { name: 'Apri dialogo di conferma' }).click();
      await aFermo(page, '.velo');
      await page.screenshot({ path: `${cartella}/dialogo-telefono-scuro.png` });
      await page.keyboard.press('Escape');
      await page.getByRole('radio', { name: 'Chiaro', exact: true }).click();
      await page.getByRole('region', { name: 'Esempio: modo Approfondita' }).screenshot({ path: `${cartella}/pannello-approfondita-telefono.png` });
    }
    if (nome === 'telefono' || nome === 'pc') {
      await apri(page);
      await page.getByRole('radio', { name: nome === 'pc' ? 'PC' : '412', exact: true }).click();
      await page.locator('#gal-pannello').screenshot({ path: `${cartella}/pannello-${nome}.png` });
    }
  });
});
