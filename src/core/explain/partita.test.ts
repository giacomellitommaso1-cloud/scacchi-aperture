// Il maestro sugli errori di una partita (SPEC_ANALISI 4): ogni caso, i falsi positivi e la verifica indipendente.
// Le valutazioni sono scritte a mano (punteggio dal lato del Bianco), salvo dove indicato.
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../chess';
import type { Evaluation } from '../model';
import { fattiConfutazione } from './confutazione';
import { fattiPartita, motivoConcreto, SPIEGAZIONE_NON_DISPONIBILE, spiegaErrorePartita } from './partita';
import type { FattoPartita, IngressoPartita, SpiegazionePartita } from './partita';
import { verificaPartita } from './verify';

type Punti = number | { matto: number };
const ev = (p: Punti, pv: string, depth = 20, src = 'prova'): Evaluation => ({
  src, depth, multipv: 1,
  pvs: [{ ...(typeof p === 'number' ? { cp: p } : { mate: p.matto }), moves: pv ? pv.split(' ') : [] }],
});
const caso = (fen: string, uci: string, prima: [Punti, string], dopo: [Punti, string], altro: Partial<IngressoPartita> = {}): IngressoPartita => ({
  p: positionKey(fen), uci, prima: ev(...prima), dopo: ev(...dopo), chi: 'tu', ...altro,
});
/** Il testo come lo legge l'utente, con le mosse in notazione; lancia se una mossa citata è illegale. */
function leggi(testo: string, x: IngressoPartita): string {
  return testo.replace(/\[\[l:([PQ]):([^\]]+)\]\]/g, (_, base: string, mosse: string) => {
    const g = new Chess(`${x.p} 0 1`);
    if (base === 'Q') g.move({ from: x.uci.slice(0, 2), to: x.uci.slice(2, 4) });
    return mosse.split(' ').map((u) => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), ...(u[4] ? { promotion: u[4] } : {}) }).san).join(' ');
  }).replace(/\[\[f:\d+\]\]/g, '');
}
const tipi = (s: SpiegazionePartita): string[] => s.fatti.map((f) => f.tipo);
const senzaMotivo = (x: IngressoPartita): SpiegazionePartita => {
  const s = spiegaErrorePartita(x);
  expect(s.disponibile).toBe(false);
  expect(s.fatti).toEqual([]);
  expect(s.base).toContain(SPIEGAZIONE_NON_DISPONIBILE);
  return s;
};

/** Il cavallo va in e5, dove un pedone lo prende. */
const presa = caso('4k3/8/3p4/8/8/5N2/8/4K3 w - -', 'f3e5', [100, 'f3d4 e8e7'], [-300, 'd6e5 e1e2']);
/** Il cavallo era già attaccato da un pedone e nessuno lo difende. */
const gia = caso('4k3/8/8/3p4/4N3/8/8/4K3 w - -', 'e1e2', [200, 'e4c5 e8e7'], [-300, 'd5e4 e2e3']);
/** Il Bianco poteva prendere la torre. */
const mancato = caso('4k3/8/8/3r4/8/4N3/8/4K3 w - -', 'e1f1', [300, 'e3d5 e8d7'], [-500, 'd5d6 e3c4']);
/** Matto in una sulla traversa di fondo, non visto. */
const mattoMancato = caso('6k1/5ppp/8/8/8/8/8/R5K1 w - -', 'g1f1', [{ matto: 1 }, 'a1a8'], [400, 'g8f8 a1a8']);
/** 1.f3 e5 2.g4?? e il Nero dà matto. */
const mattoConcesso = caso('rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq -', 'g2g4', [-90, 'e2e4 g8f6'], [{ matto: -1 }, 'd8h4']);

describe('spiegaErrorePartita: i casi con un motivo', () => {
  it('pezzo lasciato in presa', () => {
    const s = spiegaErrorePartita(presa);
    expect(s.disponibile).toBe(true);
    expect(tipi(s)).toEqual(expect.arrayContaining(['pezzo-preso', 'perdita-materiale', 'migliore']));
    expect(leggi(s.base, presa)).toBe('Hai messo il cavallo in e5 senza difesa: con dxe5 l\'avversario lo prende. Per il motore era più forte Nd4.');
  });
  it('era già attaccato e senza difesa', () => {
    const s = spiegaErrorePartita(gia);
    expect(tipi(s)).toContain('gia-attaccato');
    expect(leggi(s.base, gia)).toContain('Il tuo cavallo in e4 era già sotto attacco e senza difesa: con dxe4 l\'avversario lo prende.');
  });
  it('guadagno mancato', () => {
    const s = spiegaErrorePartita(mancato);
    expect(s.fatti.find((f) => f.tipo === 'occasione')).toMatchObject({ cosa: 'materiale', punti: 5 });
    expect(leggi(s.base, mancato)).toContain('Con Nxd5 potevi guadagnare una torre.');
  });
  it('ripresa mancata', () => {
    // Il Nero ha appena preso in d4 con la donna; la torre d1 poteva riprendere.
    const prec = positionKey('3qk3/8/8/8/3N4/8/8/3RK3 b - -');
    const x = caso(applicaUci(`${prec} 0 1`, 'd8d4'), 'e1f1', [500, 'd1d4 e8e7'], [-900, 'd4d1 f1g2'], { precedente: { p: prec, uci: 'd8d4' } });
    const s = spiegaErrorePartita(x);
    expect(s.fatti.find((f) => f.tipo === 'occasione')).toMatchObject({ cosa: 'ripresa', casa: 'd4', pezzo: 'q' });
    expect(leggi(s.base, x)).toContain('Dovevi riprendere la donna in d4 con Rxd4.');
  });
  it('matto mancato', () => {
    const s = spiegaErrorePartita(mattoMancato);
    expect(leggi(s.base, mattoMancato)).toContain('Qui potevi dare matto subito con Ra8#.');
  });
  it('matto concesso', () => {
    const s = spiegaErrorePartita(mattoConcesso);
    expect(leggi(s.base, mattoConcesso)).toContain('Così l\'avversario ti dà matto subito con Qh4#.');
  });
  it('errore dell’avversario: solo «potevi…»', () => {
    const x = { ...presa, chi: 'avversario' as const };
    expect(leggi(spiegaErrorePartita(x).base, x)).toBe('Qui il tuo avversario ha sbagliato: potevi guadagnare un cavallo con dxe5.');
  });
  it('base di 1-2 frasi, approfondita fino a 5, fatti verificati', () => {
    for (const x of [presa, gia, mancato, mattoMancato, mattoConcesso]) {
      const s = spiegaErrorePartita(x);
      expect(verificaPartita(s, x)).toEqual({ ok: true, issues: [] });
      const frasi = (t: string): number => leggi(t, x).split(/(?<=\.)\s+/).length;
      expect(frasi(s.base)).toBeLessThanOrEqual(2);
      expect(frasi(s.deep)).toBeLessThanOrEqual(5);
    }
  });
});

describe('motivoConcreto', () => {
  it('la mossa migliore e il vantaggio decisivo non sono un motivo', () => {
    expect(motivoConcreto([{ tipo: 'migliore', uci: 'e2e4' }, { tipo: 'vantaggio-decisivo' }])).toEqual([]);
  });
});

describe('spiegaErrorePartita: falsi positivi', () => {
  it('errore senza materiale né matto: linea e «non disponibile»', () => {
    const x = caso('4k3/pppp4/8/8/8/8/PPPP4/4K3 w - -', 'a2a3', [300, 'd2d4 e8e7'], [-100, 'e8e7 e1e2']);
    expect(leggi(senzaMotivo(x).base, x)).toBe('La risposta più forte per il motore era d4 Ke7. Spiegazione non disponibile.');
    expect(leggi(senzaMotivo({ ...x, chi: 'avversario' }).base, x)).toBe('Spiegazione non disponibile.');
  });
  it('la stessa perdita c’è anche con la prima scelta', () => {
    senzaMotivo(caso('4k3/8/8/3p4/4N3/8/8/4K3 w - -', 'e1e2', [200, 'e1d2 d5e4'], [-300, 'd5e4 e2e3']));
  });
  it('dopo la linea uno scacco riprende la donna (partita vera): il conto non è fermo', () => {
    const x = caso(
      'rnb1kb1r/pppp1p2/4pqpp/3P4/8/2N5/PPP1PPPP/R2QKBNR w KQkq -', 'c3e4',
      [-53, 'e2e4 f8a3 d1c1 f6c3 b2c3 a3c1 a1c1 e6e5 e1d2'], [-493, 'f6b2 a1b1 b2e5 d1d3 e6d5 d3d5 e5d5 e4f6 e8d8'],
    );
    const s = spiegaErrorePartita(x);
    expect(leggi(s.base, x)).not.toContain('perdi la donna');
  });
  it('matto oltre le cinque mosse: nessun conto di mosse', () => {
    senzaMotivo(caso('4k3/pppp4/8/8/8/8/PPPP4/4K3 w - -', 'a2a3', [0, 'd2d4 e8e7'], [{ matto: -10 }, 'e8e7 e1e2']));
  });
  it('avversario che ha solo mancato un’occasione: niente «potevi»', () => {
    senzaMotivo({ ...mancato, chi: 'avversario' });
  });
  it('non è un errore, analisi poco profonda o di motori diversi', () => {
    senzaMotivo({ ...presa, dopo: ev(90, 'd6e5') });
    senzaMotivo({ ...presa, prima: ev(100, 'f3d4', 17) });
    senzaMotivo({ ...presa, dopo: ev(-300, 'd6e5', 20, 'altro') });
    const { dopo: _, ...senzaDopo } = presa;
    senzaMotivo(senzaDopo);
  });
  it('una linea illegale non viene mostrata', () => {
    const s = senzaMotivo({ ...presa, prima: ev(100, 'a1a8'), dopo: ev(-300, 'a1a8') });
    expect(s.base).toBe(`${SPIEGAZIONE_NON_DISPONIBILE}.`);
  });
});

describe('verificaPartita: rifiuta ciò che non è vero', () => {
  const buona = spiegaErrorePartita(gia);
  const con = (cambia: (f: FattoPartita) => FattoPartita) => verificaPartita({ ...buona, fatti: buona.fatti.map(cambia) }, gia).ok;
  it('saldo, pezzo, difesa e prima scelta inventati', () => {
    expect(buona.disponibile).toBe(true);
    expect(con((f) => (f.tipo === 'perdita-materiale' ? { ...f, punti: 5 } : f))).toBe(false);
    expect(con((f) => (f.tipo === 'perdita-materiale' ? { ...f, persi: { r: 1 } } : f))).toBe(false);
    expect(con((f) => (f.tipo === 'pezzo-preso' ? { ...f, pezzo: 'b' } : f))).toBe(false);
    expect(con((f) => (f.tipo === 'pezzo-preso' ? { ...f, difesa: 'difeso' } : f))).toBe(false);
    expect(con((f) => (f.tipo === 'migliore' ? { ...f, uci: 'e1d2' } : f))).toBe(false);
  });
  it('«già» per un pezzo appena mosso, matto e occasione inventati', () => {
    const s = spiegaErrorePartita(presa);
    expect(verificaPartita({ ...s, fatti: [...s.fatti, { tipo: 'gia-attaccato', casa: 'e5', pezzo: 'n' }] }, presa).ok).toBe(false);
    const falsi: FattoPartita[] = [
      { tipo: 'matto-concesso', inN: 1, linea: ['d6e5'] },
      { tipo: 'occasione', cosa: 'matto', inN: 1, linea: ['f3d4'] },
      { tipo: 'occasione', cosa: 'materiale', linea: ['f3d4'], persi: {}, presi: { p: 1 }, punti: 1 },
    ];
    for (const f of falsi) expect(verificaPartita({ ...s, fatti: [...s.fatti, f] }, presa).ok).toBe(false);
  });
  it('testo che dice più dei fatti', () => {
    for (const base of ['Ti dà matto.[[f:1]]', 'Perdi la donna.[[f:1]]', 'Il pedone in a7 cade.[[f:1]]', 'Frase senza fatti.', 'Gioca Cf3.[[f:1]]']) {
      expect(verificaPartita({ ...buona, base }, gia).ok, base).toBe(false);
    }
  });
});

describe('spiegaConfutazione: limite dei matti solo dal vivo (i testi salvati non cambiano)', () => {
  const x = { p: positionKey('4k3/8/8/8/8/8/3Q4/4K3 b - -'), uci: 'e8f7', level: 2 as const, valutazioneQ: ev({ matto: 10 }, 'd2d7') };
  it('dal vivo niente «matto in dieci»', () => {
    expect(fattiConfutazione({ ...x, dalVivo: true }).fatti.matto).toBeUndefined();
    expect(fattiConfutazione(x).fatti.matto?.inN).toBe(10);
  });
});
