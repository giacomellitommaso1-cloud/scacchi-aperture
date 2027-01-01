// V16 (H11): i file veri passano; rotti a mano, sono scartati uno per uno.
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { caricaContesto } from './contesto';
import type { Contesto } from './tipi';
import { v16Giochi } from './v16-giochi';

const ctx = caricaContesto({ radice: join(__dirname, '../../..'), env: {}, locale: false, profondo: false });
const VALUTA = 'public/data/giochi/valuta.json.gz';
const ELO = 'public/data/giochi/elo.json.gz';
const GIORNO = 'public/data/giochi/giorno-a.json.gz';
const EDIZIONI = 'data/riferimento/edizioni.json';

/** Il contesto vero con un file cambiato in memoria. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function rotto(file: string, cambia: (v: any) => void): Contesto {
  const l = ctx.leggiJson(file);
  if (!l.ok) throw new Error(l.motivo);
  const v = structuredClone(l.valore);
  cambia(v);
  return {
    ...ctx,
    leggiJson: (rel) => (rel === file ? { ok: true, valore: v } : ctx.leggiJson(rel)),
    leggiGrezzo: (rel) => (rel === file ? Buffer.from(JSON.stringify(v)) : ctx.leggiGrezzo(rel)),
  };
}
const motivi = (c: Contesto): string => v16Giochi.esegui(c).scarti.map((s) => s.motivo).join(' | ');

describe('V16: giochi e sfida del giorno', () => {
  it('i dati pubblicati passano', { timeout: 120_000 }, () => {
    expect(v16Giochi.esegui(ctx).scarti).toEqual([]);
  });
  /* eslint-disable @typescript-eslint/no-explicit-any */
  it.each<[string, string, (v: any) => void, RegExp]>([
    ['valuta: numero cambiato', VALUTA, (v) => { v.posizioni[0].cp += 1; }, /diversi da pos/],
    ['valuta: classe cambiata', VALUTA, (v) => { v.posizioni[0].classe = v.posizioni[0].classe === 'pari' ? 'nero' : 'pari'; }, /classe/],
    ['valuta: una voce in meno', VALUTA, (v) => { v.posizioni.pop(); }, /399/],
    ['elo: mossa illegale', ELO, (v) => { v.partite[0].uci = `a1a8 ${v.partite[0].uci}`; }, /illegale/],
    ['elo: un nome di troppo', ELO, (v) => { v.partite[0].bianco = 'Tizio'; }, /campi non ammessi/],
    ['elo: cadenza', ELO, (v) => { v.cadenza = 'blitz'; }, /cadenza/],
    ['elo: mese', ELO, (v) => { v.mese = '2020-01'; }, /mese/],
    ['giorno: puzzle ripetuto', GIORNO, (v) => { v.giorni[1][0] = v.giorni[0][0]; }, /ripetuto/],
    ['giorno: posizione ripetuta', GIORNO, (v) => { v.giorni[1][1] = v.giorni[0][1]; }, /ripetuta/],
    ['giorno: soluzione illegale', GIORNO, (v) => { v.giorni[0][0].puzzle.moves[1] = 'a1a8'; }, /illegale/],
    ['giorno: 364 giorni', GIORNO, (v) => { v.giorni.pop(); }, /364 giorni/],
    ['giorno: ordine sbagliato', GIORNO, (v) => { v.giorni[0].reverse(); }, /rating/],
    ['giorno: una virgola cambiata', GIORNO, (v) => { v.giorni[3][0].puzzle.plays += 1; }, /impronta/],
    ['valuta: campo in più', VALUTA, (v) => { v.posizioni[0].nota = 'x'; }, /campi non ammessi: nota/],
    ['valuta: al confine della classe', VALUTA, (v) => { v.posizioni[0].cp = 27; v.posizioni[0].classe = 'pari'; }, /confine/],
    ['giorno: campo in più in un puzzle', GIORNO, (v) => { v.giorni[0][0].puzzle.nota = 'x'; }, /campi non ammessi: nota/],
    ['giorno: campo in più in una domanda di Valuta', GIORNO, (v) => { v.giorni[0][1].nota = 'x'; }, /campi non ammessi: nota/],
    // Le prove che seguono non dipendono dall'impronta dell'intero file.
    ['giorno: risposta del solutore cambiata', GIORNO, (v) => { const m = v.giorni[0][0].puzzle.moves; m[1] = m[1] === 'a2a3' ? 'h2h3' : 'a2a3'; }, /diversa da quella composta/],
    ['giorno: punteggio cambiato nella fascia', GIORNO, (v) => { v.giorni[0][0].puzzle.rating += 1; }, /diversa da quella composta/],
    ['giorno: prima mossa cambiata', GIORNO, (v) => { v.giorni[0][0].puzzle.moves[0] = 'a1a8'; }, /diversa da quella composta/],
    ['giorno: linea di Valuta sostituita', GIORNO, (v) => { v.giorni[0][1].posizione.linea.pop(); }, /linea diversa da quella del motore/],
    ['edizioni: file mancante', EDIZIONI, (v) => { v.edizioni.push({ edizione: 'B', dal: '2028-01-01', file: 'giorno-b.json.gz', sha256: '0' }); }, /manca il file/],
  ])('%s', { timeout: 120_000 }, (_n, file, cambia, atteso) => {
    expect(motivi(rotto(file, cambia))).toMatch(atteso);
  });
  it('giorno: un puzzle della raccolta generale è rifiutato', { timeout: 120_000 }, () => {
    const g = ctx.leggiJson('public/data/puzzles/g-900.json.gz');
    const generale = g.ok ? (g.valore as { puzzles: unknown[] }).puzzles[0] : undefined;
    expect(motivi(rotto(GIORNO, (v) => { v.giorni[0][0].puzzle = generale; }))).toMatch(/raccolta generale/);
  });
  it('giorno: un puzzle di una raccolta per apertura o tema è uno scarto', { timeout: 120_000 }, () => {
    const nome = ctx.file.find((f) => /^public\/data\/puzzles\/[ft]-.*\.json\.gz$/.test(f))!;
    const l = ctx.leggiJson(nome);
    const altro = l.ok ? (l.valore as { puzzles: unknown[] }).puzzles[0] : undefined;
    expect(motivi(rotto(GIORNO, (v) => { v.giorni[0][0].puzzle = altro; }))).toMatch(/raccolta per apertura o per tema/);
  });
  /* eslint-enable @typescript-eslint/no-explicit-any */
});
