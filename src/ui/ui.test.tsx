// Test della logica dell'interfaccia (V1-035). Testi di prova: non sono contenuti di studio.
import { render } from 'preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act } from 'preact/test-utils';
import { BarraValutazione } from './BarraValutazione';
import { Segmentato, Stepper } from './Componenti';
import { pezziDaFen } from './Miniatura';
import { MossaSan } from './MossaSan';
import { PannelloSpiegazioni } from './PannelloSpiegazioni';
import { mettiInPila, togliDallaPila } from './pila';
import { descriviSan, etichettaMosse, segmentiSan, testoVisibileSan } from './notazione';
import { fenDaChiave, segmentiDaMarkup } from './spiegazioni';
import { etichettaValutazione, quotaBianco, testoValutazione, valutazioneMancante } from './valutazione';

const CHIAVE = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const montati: HTMLElement[] = [];
const montato = (v: preact.VNode) => {
  const c = document.createElement('div');
  document.body.append(c);
  montati.push(c);
  render(v, c);
  return c;
};
afterEach(() => {
  for (const c of montati.splice(0)) {
    render(null, c);
    c.remove();
  }
  vi.unstubAllGlobals();
});
const aspetta = () => new Promise<void>((r) => setTimeout(r, 0));

describe('markup -> segmenti', () => {
  it('testo, linea con SAN calcolata dalle mosse UCI, paragrafi', () => {
    const p = segmentiDaMarkup('Prova uno. [[l:P:e2e4 e7e5]] Fine.\n\nSecondo paragrafo.', CHIAVE)!;
    expect(p).toHaveLength(2);
    const linea = p[0]!.segmenti.find((s) => s.tipo === 'linea')!;
    expect(linea.tipo === 'linea' && linea.mosse.map((m) => m.san)).toEqual(['e4', 'e5']);
    expect(p[1]!.segmenti[0]).toEqual({ tipo: 'testo', testo: 'Secondo paragrafo.' });
  });
  it('il riferimento a un fatto sparisce', () => {
    const p = segmentiDaMarkup('Prova [[f:1]] ancora.', CHIAVE)!;
    expect(p[0]!.segmenti.every((s) => s.tipo === 'testo' && !s.testo.includes('[['))).toBe(true);
  });
  it('il riferimento a un fatto non lascia uno spazio prima del punto', () => {
    const a = segmentiDaMarkup('Il tema è la forchetta [[f:1]].', CHIAVE)!;
    expect(a[0]!.segmenti).toEqual([{ tipo: 'testo', testo: 'Il tema è la forchetta' }, { tipo: 'testo', testo: '.' }]);
    const b = segmentiDaMarkup('La soluzione è [[l:P:e2e4]] [[f:1]].', CHIAVE)!;
    expect(b[0]!.segmenti.map((x) => x.tipo)).toEqual(['testo', 'linea', 'testo']);
    expect(b[0]!.segmenti[2]).toEqual({ tipo: 'testo', testo: '.' });
    const c = segmentiDaMarkup('Gioca [[l:P:e2e4]] e poi [[f:2]], ancora.', CHIAVE)!;
    expect(c[0]!.segmenti.filter((x) => x.tipo === 'testo').map((x) => x.tipo === 'testo' && x.testo)).toEqual(['Gioca ', ' e poi', ', ancora.']);
  });
  it('mossa illegale, markup rotto o testo vuoto: null (analisi non disponibile)', () => {
    expect(segmentiDaMarkup('Prova [[l:P:e2e5]]', CHIAVE)).toBeNull();
    expect(segmentiDaMarkup('Prova [[l:P:]]', CHIAVE)).toBeNull();
    expect(segmentiDaMarkup('   ', CHIAVE)).toBeNull();
  });
  it('base Q applica la mossa spiegata; senza mossa è null', () => {
    const p = segmentiDaMarkup('[[l:Q:e7e5]]', CHIAVE, 'e2e4')!;
    const l = p[0]!.segmenti[0]!;
    expect(l.tipo === 'linea' && l.mosse[0]!.san).toBe('e5');
    expect(segmentiDaMarkup('[[l:Q:e7e5]]', CHIAVE)).toBeNull();
  });
  it('fenDaChiave completa le chiavi a 4 campi', () => {
    expect(fenDaChiave(CHIAVE)).toBe(`${CHIAVE} 0 1`);
  });
  it('una FEN completa resta com\'è; base con chiave propria e linea con arrocco in UCI', () => {
    const chiave = 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq -';
    const fen = `${chiave} 0 1`;
    expect(fenDaChiave(fen)).toBe(fen);
    const p = segmentiDaMarkup(`Prova [[l:${chiave}:e1g1 e8c8]]`, CHIAVE)!;
    const l = p[0]!.segmenti.find((x) => x.tipo === 'linea')!;
    expect(l.tipo === 'linea' && l.fen).toBe(fen);
    expect(l.tipo === 'linea' && l.mosse.map((m) => m.san)).toEqual(['O-O', 'O-O-O']);
  });
});

describe('notazione', () => {
  it('simboli: pezzo, testo, scacco; arrocco e pedone restano testo', () => {
    expect(segmentiSan('Nf3', 'simboli')).toEqual([{ tipo: 'pezzo', pezzo: 'N' }, { tipo: 'testo', testo: 'f3' }]);
    expect(segmentiSan('Qxe7+', 'simboli')).toEqual([{ tipo: 'pezzo', pezzo: 'Q' }, { tipo: 'testo', testo: 'xe7' }, { tipo: 'testo', testo: '+' }]);
    expect(segmentiSan('e4', 'simboli')).toEqual([{ tipo: 'testo', testo: 'e4' }]);
    expect(segmentiSan('O-O-O', 'simboli')).toEqual([{ tipo: 'testo', testo: 'O-O-O' }]);
  });
  it('promozione con icona dopo "="', () => {
    expect(segmentiSan('e8=Q#', 'simboli')).toEqual([
      { tipo: 'testo', testo: 'e8=' }, { tipo: 'pezzo', pezzo: 'Q' }, { tipo: 'testo', testo: '#' },
    ]);
  });
  it('descrizione: arrocco, promozione con presa, matto, pedone che prende, pezzo ambiguo', () => {
    expect(descriviSan('O-O')).toContain('Arrocco');
    expect(descriviSan('O-O-O+')).toBe(`${descriviSan('O-O-O')}, scacco`);
    expect(descriviSan('exd8=Q#')).toBe('Pedone e prende in d8, promozione a Donna, scacco matto');
    expect(descriviSan('exd5')).toBe('Pedone e prende in d5');
    expect(descriviSan('Rad1')).toBe('Torre da a in d1');
    expect(descriviSan('non-una-mossa')).toBe('non-una-mossa');
  });
  it('segmentiSan con presa, promozione e scacco', () => {
    expect(segmentiSan('exd8=Q+', 'simboli')).toEqual([
      { tipo: 'testo', testo: 'exd8=' }, { tipo: 'pezzo', pezzo: 'Q' }, { tipo: 'testo', testo: '+' },
    ]);
  });
  it('il nome accessibile dei chip contiene il testo visibile (WCAG 2.5.3), anche con le lettere', () => {
    expect(testoVisibileSan('Nf3', 'simboli')).toBe('f3');
    expect(testoVisibileSan('Nf3', 'lettere')).toBe('Nf3');
    for (const n of ['simboli', 'lettere'] as const) {
      expect(etichettaMosse(['Nf3', 'Nc6'], n)).toContain(`${testoVisibileSan('Nf3', n)} ${testoVisibileSan('Nc6', n)}`);
    }
    expect(etichettaMosse(['Nf3'], 'lettere')).toBe('Nf3, Cavallo in f3');
  });
  it('lettere: un solo testo, uguale alla SAN', () => {
    expect(segmentiSan('Nf3', 'lettere')).toEqual([{ tipo: 'testo', testo: 'Nf3' }]);
  });
  it('descrizione per i lettori di schermo in italiano', () => {
    expect(descriviSan('Nf3')).toBe('Cavallo in f3');
    expect(descriviSan('Qxe7+')).toBe('Donna prende in e7, scacco');
    expect(descriviSan('e4')).toBe('Pedone in e4');
  });
  it('MossaSan: icona SVG con nome accessibile, mai caratteri Unicode di pezzi', () => {
    const c = montato(<MossaSan san="Nf3" notazione="simboli" />);
    const icona = c.querySelector('.pezzo-icona')!;
    expect(icona.getAttribute('aria-label')).toBe('Cavallo');
    expect(c.textContent).toBe('f3');
    const l = montato(<MossaSan san="Nf3" notazione="lettere" />);
    expect(l.querySelector('.pezzo-icona')).toBeNull();
    expect(l.textContent).toBe('Nf3');
  });
});

describe('valutazione', () => {
  it('dato mancante: n/d, barra neutra', () => {
    for (const v of [null, undefined, {}, { cp: null }, { cp: NaN }]) {
      expect(valutazioneMancante(v)).toBe(true);
      expect(testoValutazione(v)).toBe('n/d');
      expect(quotaBianco(v)).toBe(50);
    }
    expect(etichettaValutazione(null)).toBe('Valutazione non disponibile');
  });
  it('matto a zero non ha segno: vale come dato mancante', () => {
    expect(valutazioneMancante({ matto: 0 })).toBe(true);
    expect(testoValutazione({ matto: 0 })).toBe('n/d');
    expect(quotaBianco({ matto: 0 })).toBe(50);
    expect(valutazioneMancante({ matto: 0, cp: 40 })).toBe(false);
  });
  it('etichetta per i lettori: matto con segno, vantaggio, parità', () => {
    expect(etichettaValutazione({ matto: 3 })).toBe('Matto in 3 per il bianco: M3');
    expect(etichettaValutazione({ matto: -2 })).toBe('Matto in 2 per il nero: \u2212M2');
    expect(etichettaValutazione({ cp: 30 })).toBe('Vantaggio al bianco: +0,3');
    expect(etichettaValutazione({ cp: -120 })).toBe('Vantaggio al nero: \u22121,2');
    expect(etichettaValutazione({ cp: 1 })).toBe('Valutazione: 0,0');
  });
  it('testo e quota', () => {
    expect(testoValutazione({ cp: 30 })).toBe('+0,3');
    expect(testoValutazione({ cp: -120 })).toBe('\u22121,2');
    expect(testoValutazione({ cp: 2 })).toBe('0,0');
    expect(testoValutazione({ matto: 3 })).toBe('M3');
    expect(testoValutazione({ matto: -2 })).toBe('\u2212M2');
    expect(quotaBianco({ cp: 0 })).toBe(50);
    expect(quotaBianco({ cp: 300 })).toBeGreaterThan(quotaBianco({ cp: 100 }));
    expect(quotaBianco({ cp: 99999 })).toBeLessThan(100);
    expect(quotaBianco({ matto: 1 })).toBe(100);
    expect(quotaBianco({ matto: -1 })).toBe(0);
  });
  it('la barra senza dato mostra n/d e ha nome accessibile', () => {
    const c = montato(<BarraValutazione valutazione={null} direzione="verticale" />);
    const b = c.querySelector('.barra-val')!;
    expect(b.getAttribute('aria-label')).toBe('Valutazione non disponibile');
    expect(b.textContent).toBe('n/d');
    expect(b.classList.contains('barra-val-nd')).toBe(true);
    const o = montato(<BarraValutazione valutazione={{ cp: 150 }} direzione="orizzontale" />).querySelector('.barra-val')!;
    expect(o.textContent).toBe('+1,5');
    expect(o.getAttribute('data-vantaggio')).toBe('bianco');
  });
});

describe('componenti e pannello', () => {
  it('segmentato: un solo elemento nel Tab e frecce che cambiano valore', () => {
    let v = 'a';
    const opz = [{ valore: 'a', etichetta: 'A' }, { valore: 'b', etichetta: 'B' }] as const;
    const c = montato(<Segmentato opzioni={opz} valore="a" onCambia={(x) => { v = x; }} etichetta="Prova" />);
    const parti = [...c.querySelectorAll<HTMLElement>('[role=radio]')];
    expect(parti.map((p) => p.tabIndex)).toEqual([0, -1]);
    c.querySelector('.segmentato')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(v).toBe('b');
  });
  it('segmentato: Home ed End portano alla prima e all\'ultima voce', () => {
    let v = 'b';
    const opz = [{ valore: 'a', etichetta: 'A' }, { valore: 'b', etichetta: 'B' }, { valore: 'c', etichetta: 'C' }] as const;
    const c = montato(<Segmentato opzioni={opz} valore="b" onCambia={(x) => { v = x; }} etichetta="Prova" />);
    const gruppo = c.querySelector('.segmentato')!;
    gruppo.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(v).toBe('c');
    gruppo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(v).toBe('a');
  });
  it('MossaSan: «+» e «#» restano attaccati al testo (nessuno spazio, nessun pezzo di testo staccato)', () => {
    const c = montato(<MossaSan san="Qxe7+" notazione="simboli" />);
    expect(c.textContent).toBe('xe7+');
    expect(c.querySelectorAll('.mossa-san > span:not(.pezzo-icona)').length).toBe(1); // un solo pezzo di testo: «xe7+»
    const m = montato(<MossaSan san="e8=Q#" notazione="simboli" />);
    expect(m.textContent).toBe('e8=#');
  });
  it('stepper: i limiti disattivano i pulsanti', () => {
    const c = montato(<Stepper valore={1} min={1} max={3} onCambia={() => undefined} etichetta="Prova" />);
    const [meno, piu] = [...c.querySelectorAll('button')];
    expect(meno!.getAttribute('aria-disabled')).toBe('true');
    expect(piu!.getAttribute('aria-disabled')).toBeNull();
  });
  it('pannello senza spiegazione: «Analisi non disponibile»; con valutazione: «Spiegazione non disponibile»', () => {
    const a = montato(<PannelloSpiegazioni titolo="Prova" forma="colonna" />);
    expect(a.querySelector('.non-disponibile')!.textContent).toContain('Analisi non disponibile');
    const b = montato(<PannelloSpiegazioni titolo="Prova" forma="colonna" conValutazione />);
    expect(b.querySelector('.non-disponibile')!.textContent).toContain('Spiegazione non disponibile');
  });
  it('pannello: base e approfondita, chip con nome in italiano, linea passata a chi lo usa', () => {
    let ricevuta: unknown;
    const sp = { pos: CHIAVE, base: 'Base di prova [[l:P:g1f3]]', deep: 'Approfondita di prova' };
    const c = montato(<PannelloSpiegazioni titolo="Prova" spiegazione={sp} forma="colonna" onLinea={(l) => { ricevuta = l; }} />);
    const chip = c.querySelector<HTMLButtonElement>('.chip-linea')!;
    expect(chip.getAttribute('aria-label')).toBe('Mostra sulla scacchiera: f3, Cavallo in f3');
    chip.click();
    expect(ricevuta).toEqual({ fen: `${CHIAVE} 0 1`, mosse: ['g1f3'] });
    const approfondita = [...c.querySelectorAll<HTMLButtonElement>('[role=radio]')].find((r) => r.textContent === 'Approfondita')!;
    approfondita.click();
    return Promise.resolve().then(() => {
      expect(c.querySelector('.pannello-corpo')!.textContent).toContain('Approfondita di prova');
    });
  });
  it('pannello con markup illegale: nessun testo a metà', () => {
    const sp = { pos: CHIAVE, base: 'Prova [[l:P:e2e5]]', deep: 'x' };
    const c = montato(<PannelloSpiegazioni titolo="Prova" spiegazione={sp} forma="colonna" />);
    expect(c.querySelector('.non-disponibile')).not.toBeNull();
    expect(c.querySelector('.chip')).toBeNull();
  });
  it('forma auto: telefono (matchMedia finto) = scheda con maniglia che riduce; Esc riduce solo la scheda', async () => {
    let corrisponde = true;
    const ascoltatori = new Set<() => void>();
    vi.stubGlobal('matchMedia', () => ({
      get matches() { return corrisponde; },
      addEventListener: (_: string, f: () => void) => ascoltatori.add(f),
      removeEventListener: (_: string, f: () => void) => ascoltatori.delete(f),
    }));
    const sp = { pos: CHIAVE, base: 'Base di prova', deep: 'Approfondita di prova' };
    const c = montato(<PannelloSpiegazioni titolo="Prova" spiegazione={sp} />);
    const pannello = () => c.querySelector<HTMLElement>('.pannello')!;
    expect(pannello().dataset.forma).toBe('scheda');
    const maniglia = c.querySelector<HTMLButtonElement>('.pannello-maniglia')!;
    expect(maniglia.getAttribute('aria-expanded')).toBe('true');
    maniglia.click();
    await aspetta();
    expect(maniglia.getAttribute('aria-expanded')).toBe('false');
    expect(pannello().classList.contains('pannello-chiuso')).toBe(true);
    maniglia.click();
    await aspetta();
    expect(maniglia.getAttribute('aria-expanded')).toBe('true');
    pannello().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await aspetta();
    expect(maniglia.getAttribute('aria-expanded')).toBe('false');
    // Lo schermo si allarga: diventa colonna e Esc non fa più nulla.
    corrisponde = false;
    ascoltatori.forEach((f) => f());
    await aspetta();
    expect(pannello().dataset.forma).toBe('colonna');
    pannello().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await aspetta();
    expect(pannello().classList.contains('pannello-chiuso')).toBe(false);
  });
  it('forma auto senza matchMedia: colonna', () => {
    vi.stubGlobal('matchMedia', undefined);
    const c = montato(<PannelloSpiegazioni titolo="Prova" />);
    expect(c.querySelector<HTMLElement>('.pannello')!.dataset.forma).toBe('colonna');
  });
  it('scorciatoie B e A cambiano modo; ignorate nei campi di testo; usano sempre l\'ultimo onModo', async () => {
    const visti: string[] = [];
    const sp = { pos: CHIAVE, base: 'Base di prova', deep: 'Approfondita di prova' };
    const Prova = ({ n }: { n: number }) => <PannelloSpiegazioni titolo="Prova" forma="colonna" spiegazione={sp} scorciatoie onModo={(m) => visti.push(`${n}:${m}`)} />;
    const c = montato(<Prova n={1} />);
    render(<Prova n={2} />, c);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    await aspetta();
    expect(visti).toEqual(['2:approfondita']);
    expect(c.querySelector('.pannello-corpo')!.textContent).toContain('Approfondita di prova');
    const campo = document.createElement('input');
    document.body.append(campo);
    campo.dispatchEvent(new KeyboardEvent('keydown', { key: 'b', bubbles: true }));
    campo.remove();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'b', ctrlKey: true }));
    expect(visti).toHaveLength(1);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'B' }));
    await aspetta();
    expect(visti).toEqual(['2:approfondita', '2:base']);
  });
  it('con un dialogo o un foglio aperto i tasti A e B del pannello non fanno nulla', async () => {
    const visti: string[] = [];
    const sp = { pos: CHIAVE, base: 'Base di prova', deep: 'Approfondita di prova' };
    montato(<PannelloSpiegazioni titolo="Prova" forma="colonna" spiegazione={sp} scorciatoie onModo={(m) => visti.push(m)} />);
    await new Promise<void>((r) => setTimeout(r, 100)); // gli effetti di Preact partono dopo il disegno
    const dialogo = document.createElement('div');
    mettiInPila(dialogo);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    expect(visti).toEqual([]);
    togliDallaPila(dialogo);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    await aspetta();
    expect(visti).toEqual(['approfondita']);
  });
  it('approfondimento: appare solo in modo Approfondita e solo se c\'è una spiegazione', async () => {
    const sp = { pos: CHIAVE, base: 'Base di prova', deep: 'Approfondita di prova' };
    const c = montato(<PannelloSpiegazioni titolo="Prova" forma="colonna" spiegazione={sp} approfondimento={<p class="extra">Extra</p>} />);
    expect(c.querySelector('.extra')).toBeNull();
    [...c.querySelectorAll<HTMLButtonElement>('[role=radio]')].find((r) => r.textContent === 'Approfondita')!.click();
    await aspetta();
    expect(c.querySelector('.extra')).not.toBeNull();
    const v = montato(<PannelloSpiegazioni titolo="Prova" forma="colonna" modoIniziale="approfondita" approfondimento={<p class="extra">Extra</p>} />);
    expect(v.querySelector('.extra')).toBeNull();
  });
});

describe('pannello: segno dopo un chip', () => {
  it('il punto finale sta insieme al chip e non si ripete nel testo che segue', () => {
    const c = montato(<PannelloSpiegazioni titolo="Prova" forma="colonna" spiegazione={{ pos: CHIAVE, base: 'Prova [[l:P:e2e4]]. Poi altro.', deep: 'x' }} />);
    const insieme = c.querySelector('.pannello-paragrafo .chip-con-segno')!;
    expect(insieme).not.toBeNull();
    expect(insieme.querySelector(':scope > .chip-linea')).not.toBeNull();
    expect(insieme.querySelector(':scope > span')!.textContent).toBe('.');
    expect(insieme.nextElementSibling!.textContent).toBe(' Poi altro.');
  });
  it('«Approfondita» con la sola valutazione mostra l’approfondimento, senza dati no', () => {
    const extra = <span data-testid="extra">dati</span>;
    const con = montato(<PannelloSpiegazioni titolo="A" forma="colonna" modoIniziale="approfondita" conValutazione approfondimento={extra} />);
    const senza = montato(<PannelloSpiegazioni titolo="B" forma="colonna" modoIniziale="approfondita" approfondimento={extra} />);
    expect(con.textContent).toContain('Spiegazione non disponibile.');
    expect(con.querySelector('[data-testid="extra"]')).not.toBeNull();
    expect(senza.querySelector('[data-testid="extra"]')).toBeNull();
  });
});

describe('miniatura', () => {
  // Posizione di prova: un pezzo per angolo e uno fuori centro.
  const fen = 'r6k/8/8/8/8/8/4P3/K6R w - - 0 1';
  const casa = (l: ReturnType<typeof pezziDaFen>) => l.map((p) => `${p.pezzo}@${p.riga},${p.colonna}`);

  it('col Bianco in basso: a8 in alto a sinistra', () => {
    expect(casa(pezziDaFen(fen, 'bianco'))).toEqual(['bR@0,0', 'bK@0,7', 'wP@6,4', 'wK@7,0', 'wR@7,7']);
  });

  it('col Nero in basso: la scacchiera è girata di mezzo giro', () => {
    expect(casa(pezziDaFen(fen, 'nero'))).toEqual(['bR@7,7', 'bK@7,0', 'wP@1,3', 'wK@0,7', 'wR@0,0']);
  });
});

describe('nota su chi è il «tu»', () => {
  const sp = { pos: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', base: 'Il tuo testo di prova.', deep: 'Altro per te.', you: 'b' as const };
  const nota = (p: Partial<Parameters<typeof PannelloSpiegazioni>[0]>) => {
    const radice = document.createElement('div');
    act(() => render(<PannelloSpiegazioni titolo="Prova" forma="colonna" spiegazione={sp} {...p} />, radice));
    const testo = radice.querySelector('[data-testid="pannello-tu"]')?.textContent ?? null;
    render(null, radice);
    return testo;
  };
  it('i due colori, e niente nota quando il contesto è già quel colore o non la chiede', () => {
    expect(nota({ contestoColore: null })).toBe('Qui «tu» è chi gioca il Nero.');
    expect(nota({ contestoColore: null, spiegazione: { ...sp, you: 'w' } })).toBe('Qui «tu» è chi gioca il Bianco.');
    expect(nota({ contestoColore: 'w' })).toContain('Nero');
    expect(nota({ contestoColore: 'b' })).toBeNull();
    expect(nota({})).toBeNull();
    expect(nota({ contestoColore: null, spiegazione: { pos: sp.pos, base: 'x', deep: 'y' } })).toBeNull();
    expect(nota({ contestoColore: null, spiegazione: null })).toBeNull();
    // Conta solo il testo in vista: qui «tu» c'è nell'approfondita e non nella base.
    const soloLunga = { ...sp, base: 'Il pezzo esce.' };
    expect(nota({ contestoColore: null, spiegazione: soloLunga })).toBeNull();
    expect(nota({ contestoColore: null, spiegazione: soloLunga, modoIniziale: 'approfondita' })).toContain('Nero');
  });
});
