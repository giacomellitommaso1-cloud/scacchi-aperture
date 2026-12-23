// Frasi false che il verificatore lasciava passare (validazione indipendente di V1-077). DATI DI PROVA: valutazioni, nomi e
// metriche sono inventati; posizioni e mosse sono legali (chess.js).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { positionKey } from '../chess';
import type { Fact, Opening, RepertoireTree, SourceRef } from '../model';
import { registryFrom } from '../model';
import { effettiDellaMossa } from './effetti';
import { analyzeText, loadLexicon } from './index';
import type { ExplainData } from './index';

const TEAM: SourceRef = { id: 'team-text', kind: 'team-text', url: 'https://example.org/team', retrievedAt: '2026-12-18T00:00:00Z', version: 'test', license: 'CC0', params: { author: 'team' } };
const LEX = loadLexicon(JSON.parse(readFileSync(join(__dirname, '../../../data/manual/lessico-giudizi.json'), 'utf8')), { sources: registryFrom([TEAM]) });
const chiave = (san: string): string => {
  const g = new Chess();
  for (const s of san.split(' ')) g.move(s);
  return positionKey(g.fen());
};
const P = chiave('e4 e5 Nf3 Nc6 Bc4 Nf6');
const DATA: ExplainData = {
  position: () => undefined,
  opening: () => ({ id: 'op', name: 'Italian Game: Two Knights Defense', nameIt: 'Difesa dei Due Cavalli' }) as Opening,
  tree: () => ({ id: 't', key: "King's Pawn Game", label: 'Rispondere 1...e5 a 1.e4' }) as RepertoireTree,
};
const NOME: Fact = { type: 'nome', pos: P, openingId: 'op' };
const METRICHE: Fact[] = [{ type: 'metrica', treeId: 't', metric: 'theoryLoad', value: 42 }, { type: 'metrica', treeId: 't', metric: 'theoryLoad', value: 80 }];
const effetti = effettiDellaMossa(P, 'f3g5');
const passa = (testo: string, facts: readonly Fact[]): boolean =>
  analyzeText(testo, { pos: P, move: 'f3g5', facts, factOk: facts.map(() => true), lexicon: LEX, data: DATA }).ok;

describe('il verificatore rifiuta le frasi inventate', () => {
  it.each([
    'Il Bianco prende «due cavalli» [[f:1]].',
    'Il Bianco prende due cavalli [[f:1]].',
    'Il Bianco prende un cavallo [[f:1]].',
    'Il Bianco prende «un cavallo» [[f:1]].',
    'Il Bianco vince «un cavallo» [[f:1]].',
    'Il Bianco vince un cavallo [[f:1]].',
    'Il Bianco cattura la torre [[f:1]].',
    'Il Bianco si mangia la donna [[f:1]].',
    'Il Bianco conquista la regina [[f:1]].',
    'Il Bianco porta a casa la torre [[f:1]].',
    'Il Bianco porta via due pedoni [[f:1]].',
    'Il Bianco elimina l\'alfiere [[f:1]].',
    'Il Bianco lo prende [[f:1]].',
    'La donna viene presa [[f:1]].',
    'Questa posizione si chiama «Difesa dei Due Cavalli, tre pezzi» [[f:1]].',
    'Il Bianco ha un alfiere [[f:1]].',
    'Il Bianco strappa la donna [[f:1]].',
    'Il Bianco si aggiudica la torre [[f:1]].',
    'Il Bianco fa fuori il cavallo [[f:1]].',
    'Il Bianco ottiene la torre [[f:1]].',
    'La donna cade [[f:1]].',
    'Il Bianco ruba la donna [[f:1]].',
    'Il Bianco prende «Difesa dei Due Cavalli» [[f:1]].',
    'Il Bianco prende «due cavalli [[f:1]].',
    'La mossa si gioca nel 90% delle partite [[f:1]].',
  ])('con un fatto «nome»: %s', (testo) => expect(passa(testo, [NOME])).toBe(false));

  it.each([
    'Il Bianco prende due cavalli [[f:1]][[f:2]].',
    'Il Bianco porta a casa dieci torri [[f:1]][[f:2]].',
    'Il Bianco vince un cavallo [[f:1]][[f:2]].',
    'Ci sono 43 posizioni da imparare [[f:1]][[f:2]].',
    'Ci sono 42 torri [[f:1]][[f:2]].',
    'Ci sono 42 pedoni [[f:1]][[f:2]].',
    'Ci sono 42% di posizioni [[f:1]][[f:2]].',
    'Le posizioni sono due [[f:1]][[f:2]].',
    'Il Bianco prende la donna [[f:1]][[f:2]].',
    'Meglio di «Rispondere 1...c5 a 1.e4» [[f:1]][[f:2]].',
  ])('con fatti «metrica»: %s', (testo) => expect(passa(testo, METRICHE)).toBe(false));

  it('con un fatto «cattura» vale solo il pezzo preso, anche se una virgola lo separa dal verbo', () => {
    const pos = chiave('e4 d5');
    const presa = effettiDellaMossa(pos, 'e4d5').filter((f) => f.kind === 'cattura');
    const prova = (testo: string): boolean => analyzeText(testo, { pos, move: 'e4d5', facts: presa, factOk: [true], lexicon: LEX }).ok;
    expect(prova('Il pedone prende il pedone in d5 [[f:1]].')).toBe(true);
    for (const t of [
      'Il Bianco prende, senza fatica, la donna [[f:1]].',
      'Il Bianco prende il pedone in d5 e la donna [[f:1]].',
      'Il Bianco prende la donna [[f:1]].',
      'Il Bianco prende due pedoni [[f:1]].',
      'Il Bianco prende 3 pedoni [[f:1]].',
      'Il Bianco prende un cavallo [[f:1]].',
    ]) expect(prova(t), t).toBe(false);
  });

  it('il nome esatto del fatto e i numeri del fatto restano ammessi', () => {
    expect(passa('Questa posizione si chiama «Difesa dei Due Cavalli» [[f:1]].', [NOME])).toBe(true);
    expect(passa('Le posizioni da imparare sono 42, contro 80 di «Rispondere 1...e5 a 1.e4» [[f:1]][[f:2]].', METRICHE)).toBe(true);
  });

  it('linea aperta, mossa più giocata e seconda scelta vogliono il loro fatto', () => {
    const apre = effettiDellaMossa(chiave('e4 e5'), 'g1f3').concat(effettiDellaMossa(chiave('d4 d5'), 'e2e4')).find((f) => f.kind === 'apre')!;
    const c = { pos: apre.pos, move: apre.uci, facts: [apre], factOk: [true], lexicon: LEX };
    const a = apre.uci.slice(0, 2);
    expect(analyzeText('Da lì si apre la strada all\'alfiere in f1 [[f:1]].', c).ok).toBe(false);
    expect(analyzeText(`Lasciando ${a}, la mossa apre la strada all'alfiere in f1 [[f:1]].`, c).ok).toBe(true);
    expect(passa('È la mossa più giocata [[f:1]].', [NOME])).toBe(false);
    expect(passa('La seconda scelta resta poco indietro [[f:1]].', effetti)).toBe(false);
  });
});
