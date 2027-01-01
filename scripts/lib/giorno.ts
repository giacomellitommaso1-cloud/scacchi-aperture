// Edizione della sfida del giorno (SPEC_HUB 5, H09): composizione delle domande. Funzioni pure: stessi candidati, stesso file.
// Nessun contenuto nuovo: i puzzle vengono dall'archivio dei puzzle, le posizioni da `pos/` (cp, profondità e fonte invariati).
import { casuale32, mescola } from '../../src/core/caso';
import { CLASSI_VALUTA, DIFFICOLTA_VALUTA } from '../../src/core/model';
import type { DomandaGiorno, Puzzle, VoceValuta } from '../../src/core/model';
import { SFIDA_GIORNO } from '../../src/core/params';
import { figlie } from './giochi';
import type { CandidataValuta } from './giochi';
import { confronta } from './puzzle';
import { gruppoDelTema, temiGuida } from './puzzle-generale';

export type PosizioneGiorno = VoceValuta & { linea: string[] };

/**
 * `quanti` puzzle di una fascia di rating, i più vari: a turno per gruppo del tema e colore di chi risolve, e in ogni gruppo
 * i più apprezzati e giocati. Salta le posizioni già prese e i puzzle che `accetta` rifiuta.
 */
export function scegliPuzzle(
  candidati: readonly Puzzle[], [da, a]: readonly [number, number], quanti: number, accetta: (p: Puzzle) => boolean, presi: Set<string> = new Set(),
): Puzzle[] {
  const gruppi = new Map<string, Puzzle[]>();
  for (const p of candidati) {
    if (p.rating < da || p.rating > a || p.moves.length > SFIDA_GIORNO.maxMosseMie * 2) continue;
    const k = `${gruppoDelTema(temiGuida(p.themes)[0]!)}|${p.fen.split(' ')[1]}`;
    let l = gruppi.get(k);
    if (!l) gruppi.set(k, (l = []));
    l.push(p);
  }
  const code = [...gruppi].sort(([x], [y]) => (x < y ? -1 : 1)).map(([, l]) => l.sort(confronta).reverse());
  const out: Puzzle[] = [];
  while (out.length < quanti && code.some((c) => c.length > 0)) {
    for (const coda of code) {
      if (out.length >= quanti) break;
      for (let p = coda.pop(); p; p = coda.pop()) {
        const posizione = p.fen.split(' ').slice(0, 4).join(' ');
        if (presi.has(p.id) || presi.has(posizione) || !accetta(p)) continue;
        presi.add(p.id).add(posizione);
        out.push(p);
        break;
      }
    }
  }
  if (out.length < quanti) throw new Error(`fascia ${da}-${a}: solo ${out.length} puzzle su ${quanti}`);
  return out;
}

/**
 * Le posizioni di «Valuta» per l'edizione: la stessa quantità per classe e difficoltà (`SFIDA_GIORNO.gradi`), mai due a una
 * mossa di distanza. Prima quelle che non sono nel gioco «Valuta» (`inGioco`), poi le più giocate; a parità la chiave.
 * Restituisce due elenchi di `giorni` voci: le più facili per il primo posto del giorno, le altre per il secondo. Ogni posto
 * ha le tre classi in parti uguali per ogni difficoltà: il posto della domanda non dice niente della risposta.
 */
export function scegliValutaGiorno(
  candidate: readonly CandidataValuta[], inGioco: ReadonlySet<string>, linea: (key: string) => string[],
  gradi: Readonly<Record<string, number>> = SFIDA_GIORNO.gradi, giorni: number = SFIDA_GIORNO.giorniEdizione,
): [PosizioneGiorno[], PosizioneGiorno[]] {
  const ordinate = [...candidate].sort((a, b) => Number(inGioco.has(a.key)) - Number(inGioco.has(b.key)) || b.partite - a.partite || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  const scelte = new Set<string>();
  const vicine = new Set<string>();
  const memo = new Map<string, string[]>();
  const sue = (k: string): string[] => { let f = memo.get(k); if (!f) memo.set(k, (f = figlie(k))); return f; };
  const perGrado = new Map<string, CandidataValuta[]>();
  // Le classi scarse scelgono prima: le altre hanno molte alternative.
  const scarse = [...CLASSI_VALUTA].sort((a, b) => ordinate.filter((c) => c.classe === a).length - ordinate.filter((c) => c.classe === b).length);
  for (const classe of scarse) {
    for (const grado of [...DIFFICOLTA_VALUTA].reverse()) {
      const l: CandidataValuta[] = [];
      for (const c of ordinate) {
        if (l.length >= gradi[grado]!) break;
        if (c.classe !== classe || c.difficolta !== grado || scelte.has(c.key) || vicine.has(c.key) || sue(c.key).some((k) => scelte.has(k))) continue;
        scelte.add(c.key);
        for (const k of sue(c.key)) vicine.add(k);
        l.push(c);
      }
      if (l.length < gradi[grado]!) throw new Error(`Valuta del giorno: ${classe}/${grado} ha ${l.length} posizioni su ${gradi[grado]}`);
      perGrado.set(`${grado}|${classe}`, l);
    }
  }
  // In fila: per difficoltà, e in ognuna le tre classi a turno.
  const fila: CandidataValuta[] = [];
  for (const grado of DIFFICOLTA_VALUTA) {
    for (let i = 0; i < gradi[grado]!; i++) for (const classe of CLASSI_VALUTA) fila.push(perGrado.get(`${grado}|${classe}`)![i]!);
  }
  if (fila.length < giorni * 2) throw new Error(`Valuta del giorno: ${fila.length} posizioni, ne servono ${giorni * 2}`);
  const pulisci = ({ partite: _, ...v }: CandidataValuta): PosizioneGiorno => ({ ...v, linea: linea(v.key) });
  return [fila.slice(0, giorni).map(pulisci), fila.slice(giorni, giorni * 2).map(pulisci)];
}

/** Le domande dei giorni: puzzle, Valuta, puzzle, Valuta, puzzle. Ogni posto è mescolato a parte, con un seme fisso. */
export function componiGiorni(puzzle: readonly Puzzle[][], valuta: readonly [PosizioneGiorno[], PosizioneGiorno[]], giorni: number = SFIDA_GIORNO.giorniEdizione): DomandaGiorno[][] {
  const seme = (posto: number): (() => number) => casuale32(SFIDA_GIORNO.edizione.charCodeAt(0) * 100 + posto);
  const p = puzzle.map((l, i) => mescola(l, seme(i * 2)));
  const v = valuta.map((l, i) => mescola(l, seme(i * 2 + 1)));
  return Array.from({ length: giorni }, (_, n): DomandaGiorno[] => [
    { tipo: 'puzzle', puzzle: p[0]![n]! }, { tipo: 'valuta', posizione: v[0]![n]! },
    { tipo: 'puzzle', puzzle: p[1]![n]! }, { tipo: 'valuta', posizione: v[1]![n]! },
    { tipo: 'puzzle', puzzle: p[2]![n]! },
  ]);
}
