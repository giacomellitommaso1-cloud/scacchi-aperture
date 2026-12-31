// Il maestro sugli errori di una partita (SPEC_ANALISI 4): ogni caso, i falsi positivi e la verifica indipendente.
// Le valutazioni sono scritte a mano (punteggio dal lato del Bianco), salvo dove indicato.
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { applicaUci, positionKey } from '../chess';
import type { Evaluation } from '../model';
import { fattiConfutazione } from './confutazione';
import { fattiPartita, motivoConcreto, SENZA_MOTIVO, SPIEGAZIONE_NON_DISPONIBILE, spiegaErrorePartita } from './partita';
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
  expect(s.base).toMatch(new RegExp(`${SPIEGAZIONE_NON_DISPONIBILE}|${SENZA_MOTIVO}`));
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
    expect(leggi(s.base, presa)).toBe('Hai messo il cavallo in e5 senza difesa: con dxe5 l\'avversario lo prende. Per il motore era più forte giocare Nd4.');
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
  it('base di 1-2 frasi, approfondita che aggiunge fino a 5, fatti verificati', () => {
    for (const x of [presa, gia, mancato, mattoMancato, mattoConcesso]) {
      const s = spiegaErrorePartita(x);
      expect(verificaPartita(s, x)).toEqual({ ok: true, issues: [] });
      const frasi = (t: string): number => leggi(t, x).split(/(?<=\.)\s+/).length;
      expect(frasi(s.base)).toBeLessThanOrEqual(2);
      expect(frasi(s.deep)).toBeLessThanOrEqual(5);
    }
  });
});

// 1.e4 e5 2.Cf3 Cc6 3.Ac4 Cd4 4.Cxe5 Dg5 5.Cxf7 Dxg2 …: stockfish-19-lite-single, profondità 18.
describe('perdita grossa che si ferma oltre otto semimosse (partita vera)', () => {
  const x = caso(
    'r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq -', 'e5f7',
    [-85, 'c4f7 e8d8 e1g1 g5e5 d2d3 g8h6 f7d5 c7c6 c2c3 d4f3 d1f3 f8d6 f3g3 e5g3 f2g3 c6d5 e4d5 d6e7'],
    [-667, 'g5g2 d2d3 g2h1 e1d2 h1d1 d2d1 d7d5 c4d5 c8g4 d1d2 c7c6 d5c4 b7b5 f7e5 b5c4 e5g4 a7a5'],
  );
  it('la torre persa è un motivo, con la linea fino a dove il conto si ferma', () => {
    const s = spiegaErrorePartita(x);
    expect(verificaPartita(s, x)).toEqual({ ok: true, issues: [] });
    expect(s.fatti.find((f) => f.tipo === 'perdita-materiale')).toMatchObject({ punti: 4, persi: { r: 1 }, presi: { p: 1 } });
    expect(leggi(s.base, x)).toBe('Con Nxf7 prendi un pedone, ma poi, con la linea che comincia con Qxg2 (è intera sulla scacchiera), perdi una torre. Per il motore era più forte giocare Bxf7+.');
    expect(leggi(s.deep, x)).toBe('La linea intera è Qxg2 d3 Qxh1+ Kd2 Qxd1+ Kxd1 d5 Bxd5 Bg4+. Ora l\'avversario ha un vantaggio decisivo.');
  });
});

describe('motivoConcreto', () => {
  it('la mossa migliore e il vantaggio decisivo non sono un motivo', () => {
    expect(motivoConcreto([{ tipo: 'migliore', uci: 'e2e4' }, { tipo: 'vantaggio-decisivo' }])).toEqual([]);
  });
});

describe('spiegaErrorePartita: falsi positivi', () => {
  it('errore senza materiale né matto: linea e «non ho un motivo sicuro»', () => {
    const x = caso('4k3/pppp4/8/8/8/8/PPPP4/4K3 w - -', 'a2a3', [300, 'd2d4 e8e7'], [-100, 'e8e7 e1e2']);
    expect(leggi(senzaMotivo(x).base, x)).toBe('La mossa più forte per il motore era d4 Ke7. Non ho un motivo sicuro da spiegarti.');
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

describe('rifiniture del validatore (partite vere, profondità 18)', { timeout: 60_000 }, () => {
  const vera = (fen: string, uci: string, prima: [number, string], dopo: [number, string], chi: IngressoPartita['chi'] = 'tu') =>
    caso(fen, uci, prima, dopo, { chi });
  const nxd4 = vera('r1bqkbnr/ppp3pp/2n1p3/4Pp2/2BP4/5N2/PP3PPP/RNBQK2R b KQkq -', 'c6d4',
    [151, 'f8b4 b1c3 g8e7 e1g1 b4c3 b2c3 h7h6 c1a3 e8g8 c4b3 a7a5 c3c4'], [588, 'd1d4 d8d4 f3d4 f8c5 d4e6 c8e6 c4e6 g8e7 e1g1 e7c6 b1c3 h8f8']);
  const qxe4 = vera('rnb1kbnr/p3p1pp/2qp1p2/8/1Q2P3/2P2NP1/PP3PBP/RNB2RK1 b kq -', 'c6e4',
    [382, 'e7e5 f1d1 a7a5 b4b3 g8e7 b1a3 c8g4 h2h3 g4h5 a3b5 e7c8 a2a4'], [2219, 'b4e4 b8a6 e4a8 e8d8 g2h3 e7e6 h3e6 g8e7 e6c8 e7c8 f3d4 a6c7']);
  const bxc4 = vera('4r3/r1p3k1/bp1p2pp/p2B4/P1P1Pp1P/3P1Nb1/2qNK1Q1/R6R b - -', 'a6c4',
    [393, 'a6c8 d5c6 e8f8 a1c1 c2b2 c1b1 b2a3 g2g1 a3c5 g1c5 b6c5 b1b5'], [668, 'd5c4 c7c6 c4b3 c2b2 a1a2 b2f6 h1c1 g6g5 g2h3 d6d5 e2f1 a7e7'], 'avversario');
  const cxb5 = vera('1r2r1k1/3q2b1/p2p1p1p/1pnPp1pP/2P1P1P1/P4N2/5PK1/1RQ1RB2 w - -', 'c4b5',
    [105, 'f3h2 b5c4 c1c4 b8b7 b1b4 e8b8 c4c3 g7f8 e1e3 b8c8 c3e1 f8e7'], [-545, 'd7g4 g2h2 g4f3 b5a6 f3f2 f1g2 g5g4 b1b8 e8b8 e1e3 f2f4 h2g1'], 'avversario');
  const nxe6 = vera('r3kbnr/ppqb2pp/4p3/1Bp1Pp2/Q2N4/8/PP3PPP/RNB1K2R w KQkq -', 'd4e6',
    [567, 'd4f3 g8e7 b5d7 c7d7 a4d7 e8d7 b1c3 h7h6 h2h4 e7c6 c1e3 a8d8'], [301, 'c7e5 c1e3 e5e6 b1c3 a8d8 e1c1 d7b5 d1d8 e8d8 c3b5 d8e7 e3c5'], 'avversario');
  const bg6 = vera('r2qr1k1/pp3pp1/7p/5b2/3p4/1BP2PQ1/P2B2PP/5R1K b - -', 'f5g6',
    [-491, 'd4d3 d2h6 d8f6 h6g5 f6c3 h2h4 c3e5 g5f4 e5d4 h1h2 a8c8 h4h5'], [441, 'g3g6 d8e7 c3d4 a7a5 d2h6 e7f6 g6f6 g7f6 a2a4 a8c8']);
  const testo = (x: IngressoPartita): { base: string; deep: string } => {
    const s = spiegaErrorePartita(x);
    expect(verificaPartita(s, x)).toEqual({ ok: true, issues: [] });
    return { base: leggi(s.base, x), deep: leggi(s.deep, x) };
  };

  it('il conto che comprende la mossa giocata la dice', () => {
    expect(testo(nxd4).base).toBe('Con Qxd4 l\'avversario prende il tuo cavallo in d4 con la sua donna. Con la tua Nxd4 prendi un pedone, ma dopo Qxd4 Qxd4 Nxd4 perdi un cavallo. Non è l\'unico problema della mossa.');
    expect(testo(qxe4).base).toBe('Hai messo la donna in e4 senza difesa: con la sua Qxe4 l\'avversario la prende. Con la tua Qxe4 prendi un pedone, ma così perdi la donna.');
  });
  it('lo stesso per l’avversario', () => {
    expect(testo(bxc4).base).toBe('Qui il tuo avversario ha sbagliato: con la sua Bxc4 ha preso un pedone, ma con la tua Bxc4 potevi guadagnare un alfiere.');
    expect(testo(cxb5).base).toBe('Qui il tuo avversario ha sbagliato: con cxb5 ha preso un pedone, ma con Qxg4+ Kh2 Qxf3 bxa6 Qxf2+ potevi guadagnare un cavallo e un pedone.');
    expect(testo(nxe6).base).toBe('Qui il tuo avversario ha sbagliato: con Nxe6 ha preso un pedone, ma con Qxe5+ Be3 Qxe6 potevi guadagnare un cavallo e un pedone.');
  });
  it('materiale sotto metà del calo: lo dice; l’approfondita non ripete la base', () => {
    expect(testo(bg6)).toEqual({
      base: 'Con Qxg6 l\'avversario prende il tuo alfiere in g6 e tu non puoi riprendere. Non è l\'unico problema della mossa. Per il motore era più forte giocare d3.',
      deep: 'Ora l\'avversario ha un vantaggio decisivo.',
    });
    expect(testo(presa).base).not.toContain('unico problema');
  });
  it('la verifica rifiuta conti e frasi non provati', () => {
    const s = spiegaErrorePartita(nxd4);
    const senza = s.fatti.map((f) => (f.tipo === 'perdita-materiale' ? (({ giocata: _, ...r }) => r)(f) : f));
    expect(verificaPartita({ ...s, fatti: senza }, nxd4).ok).toBe(false);
    const p = spiegaErrorePartita(presa);
    expect(verificaPartita({ ...p, fatti: [...p.fatti, { tipo: 'altro-problema' }] }, presa).ok).toBe(false);
    expect(verificaPartita({ ...p, base: 'Non è l\'unico problema della mossa.[[f:1]]' }, presa).ok).toBe(false);
  });
  it('linea oltre sei semimosse: la base rimanda alla scacchiera, l’approfondita la riporta intera', () => {
    // La donna bianca viene presa solo alla settima semimossa.
    const x = caso('6k1/8/8/8/6b1/8/8/3Q2K1 w - -', 'g1f1', [900, 'd1g4 g8f7'],
      [-300, 'g8f8 f1g1 f8e8 g1f1 e8f8 f1g1 g4d1']);
    const t = testo(x);
    expect(t.base).toContain('la linea che comincia con Kf8 (è intera sulla scacchiera)');
    expect(t.base).not.toContain('Kg1');
    expect(t.base).toContain('perdi la donna');
    expect(t.deep).toContain('La linea intera è Kf8 Kg1 Ke8 Kf1 Kf8 Kg1 Bxd1.');
  });
});
