import { zstdCompressSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { ELO } from '../../src/core/params';
import { fasciaDi, filtra, inUci, leggiPartita, NUMERO_FASCE, partiteIntere, scegli } from './elo';
import type { Candidata } from './elo';
import { frameInteri } from './zstd';

/** Partita di prova legale, generata: a ogni semimossa la mossa legale numero (i * passo). */
function mosse(semimosse: number, passo = 7): string[] {
  const c = new Chess();
  const out: string[] = [];
  for (let i = 0; i < semimosse && !c.isGameOver(); i++) {
    const legali = c.moves();
    out.push(c.move(legali[(i * passo) % legali.length]!).san);
  }
  return out;
}
const SAN = mosse(50);

function pgn(o: Record<string, string> = {}, san: string[] = SAN, orologio = 30): string {
  const h = {
    Event: 'Rated Rapid game', Site: 'https://lichess.org/abcdefgh', White: 'uno', Black: 'due', Result: '1-0', UTCDate: '2026.11.01',
    WhiteElo: '1500', BlackElo: '1450', WhiteRatingDiff: '+5', BlackRatingDiff: '-5', ECO: 'A00', Termination: 'Normal', ...o,
  };
  const testa = Object.entries(h).map(([k, v]) => `[${k} "${v}"]`).join('\n');
  const t = `0:${String(Math.floor(orologio / 60)).padStart(2, '0')}:${String(orologio % 60).padStart(2, '0')}`;
  const corpo = san.map((s, i) => `${i % 2 === 0 ? `${i / 2 + 1}. ` : `${(i + 1) / 2}... `}${s}?! { [%eval 0.1] [%clk ${t}] }`).join(' ');
  return `${testa}\n\n${corpo} ${h.Result}\n\n`;
}

describe('lettura delle partite', () => {
  it('toglie numeri, commenti, annotazioni e risultato; legge gli orologi', () => {
    const p = leggiPartita(pgn({}, SAN, 125));
    expect(p.san).toEqual(SAN);
    expect(p.orologi.every((x) => x === 125)).toBe(true);
    expect(p.h.get('WhiteElo')).toBe('1500');
  });

  it('il primo e l\'ultimo pezzo tagliati si scartano', () => {
    const t = pgn() + pgn({ White: 'tre' }) + pgn();
    const parti = partiteIntere(t.slice(40, -20));
    expect(parti).toHaveLength(1);
    expect(parti[0]).toContain('[White "tre"]');
  });
});

describe('filtri', () => {
  const casi: [string, string][] = [
    ['non-rapid', pgn({ Event: 'Rated Blitz game' })],
    ['non-standard', pgn({ FEN: 'x' })],
    ['bot', pgn({ BlackTitle: 'BOT' })],
    ['senza-rating', pgn({ WhiteElo: '?' })],
    ['differenza', pgn({ BlackElo: String(1500 - ELO.differenzaMax - 1) })],
    ['variazione', pgn({ BlackRatingDiff: '-21' })],
    ['risultato', pgn({ Result: '*' })],
    ['fine', pgn({ Termination: 'Abandoned' })],
    ['lunghezza', pgn({}, SAN.slice(0, 38))],
    ['lasciata', pgn({ Termination: 'Time forfeit' }, SAN, ELO.tempoResiduoMaxS + 1)],
  ];
  it.each(casi)('%s', (motivo, testo) => {
    expect(filtra(testo)).toBe(motivo);
  });

  it('una partita buona, anche finita per tempo con l\'orologio quasi finito', () => {
    expect(filtra(pgn())).toMatchObject({ w: 1500, b: 1450, r: '1-0', fascia: fasciaDi(1475) });
    expect(filtra(pgn({ Termination: 'Time forfeit', WhiteTitle: 'GM' }, SAN, 10))).toMatchObject({ aTempo: true });
  });

  it('fasce: sotto 800, ogni 200, da 2200', () => {
    expect(NUMERO_FASCE).toBe(9);
    expect([400, 799.5, 800, 999.5, 1000, 2199.5, 2200, 3000].map(fasciaDi)).toEqual([0, 0, 1, 1, 2, 7, 8, 8]);
  });

  it('mosse illegali e matto contrario al risultato', () => {
    expect(inUci(SAN, '1-0')).toHaveLength(50);
    expect(inUci(['e4', 'e4'], '1-0')).toBeUndefined();
    const matto = ['f3', 'e5', 'g4', 'Qh4#'];
    expect(inUci(matto, '0-1')).toEqual(['f2f3', 'e7e5', 'g2g4', 'd8h4']);
    expect(inUci(matto, '1-0')).toBeUndefined();
  });
});

describe('scelta', () => {
  const c = (n: number, chi: [string, string] = [`a${n}`, `b${n}`]): Candidata => ({
    ...(filtra(pgn({}, mosse(50, n + 2))) as Candidata), giocatori: chi,
  });
  const tutte = [1, 2, 3, 4, 5].map((n) => c(n));

  it('non dipende dall\'ordine di lettura e rispetta il tetto per fascia', () => {
    const a = scegli(tutte, 3).partite.map((p) => p.id);
    expect(a).toHaveLength(3);
    expect(scegli([...tutte].reverse(), 3).partite.map((p) => p.id)).toEqual(a);
  });

  it('una sola partita per giocatore; nel risultato niente nomi né indirizzi', () => {
    const s = scegli([c(1, ['x', 'y']), c(2, ['y', 'z']), c(3)], 10);
    expect(s.partite).toHaveLength(2);
    const { da: _da, ...pubblica } = s.partite[0]!;
    expect(Object.keys(pubblica).sort()).toEqual(['b', 'id', 'r', 'uci', 'w']);
    expect(JSON.stringify(pubblica)).not.toMatch(/http|lichess|uno|due/);
  });
});

describe('blocchi di un archivio pzstd letto dal centro', () => {
  const blocco = (t: string): Buffer => {
    const f = zstdCompressSync(Buffer.from(t));
    const m = Buffer.from([0x50, 0x2a, 0x4d, 0x18, 4, 0, 0, 0, 0, 0, 0, 0]);
    m.writeUInt32LE(f.length, 8);
    return Buffer.concat([m, f]);
  };
  it('prende solo i blocchi interi e consecutivi', () => {
    const file = Buffer.concat([blocco('primo\n'), blocco('secondo\n'), blocco('terzo\n'), blocco('quarto\n')]);
    const testi = frameInteri(file.subarray(5, file.length - 3)).map((f) => f.testo.toString());
    expect(testi).toEqual(['secondo\n', 'terzo\n']);
    expect(frameInteri(file.subarray(5, 30))).toEqual([]);
  });
});
