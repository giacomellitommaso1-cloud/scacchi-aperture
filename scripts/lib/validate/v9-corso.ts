// V9: corso (SPEC 3.12 e 6). Nel bundle `public/data/corso.json.gz` solo lezioni `approvato`; ogni esempio ha una posizione legale,
// `expect` esatto per il `check`, una fonte nel registro; gli esercizi usano temi con il file dei puzzle e `count` non più alto dei puzzle del file.
// Facoltativo: un esempio con `puzzleId` deve avere la FEN della posizione mostrata del puzzle e la sua soluzione in `expect`.
// `check: 'principio'`: `principle` è l'id di un principio di `data/manual/principi.json` ammesso (src/core/chess/migliora.ts).
// Con quel check `expect` e `avoid` si ricavano anche dalle valutazioni di `data/riferimento/corso-valutazioni.json`.
// Lo schema dei file di corso (bundle e `data/manual/corso/*.json`) è di V1, non qui: un file illeggibile o non valido lo scarta V1.
// I controlli veri stanno in `scripts/lib/corso-controlli.ts` (condivisi con le prove dei dati di Basi).
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { idVoce, tipoDi } from './file-tipi';
import { problemiCorso } from '../corso-controlli';
import type { ContestoCorso, RiferimentoPuzzle } from '../corso-controlli';
import { FILE_VALUTAZIONI_CORSO, valutazioniDaFile } from '../corso-valutazioni';
import type { ValutazioniCorso } from '../corso-valutazioni';

/** Il bundle di produzione: nel bundle entrano solo le lezioni approvate. */
export const CORSO_BUNDLE = 'public/data/corso.json.gz';
const FILE_PRINCIPI = 'data/manual/principi.json';
const TIPI_CORSO = ['corso', 'corso-manuale'] as const;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Contesto dei controlli del corso, costruito dai file del validatore (nessuna lettura diretta qui). */
function contestoCorso(ctx: Contesto): ContestoCorso {
  const temi = new Map<string, number | undefined>();
  let archivio: Map<string, RiferimentoPuzzle> | undefined;
  const fileDeiPuzzle = ctx.file.filter((rel) => tipoDi(rel)?.nome === 'puzzle');
  const puzzleDi = (v: unknown): RiferimentoPuzzle | undefined => {
    if (!isObj(v) || typeof v['fen'] !== 'string' || !Array.isArray(v['moves'])) return undefined;
    const mosse = v['moves'].filter((m): m is string => typeof m === 'string');
    return { fen: v['fen'], moves: mosse };
  };
  const principi = new Map<string, string>();
  let principiProblema: string | undefined;
  if (ctx.file.includes(FILE_PRINCIPI)) {
    const l = ctx.leggiJson(FILE_PRINCIPI);
    // Se il file non si legge lo dice anche V1: qui nessun principio esiste, quindi `check: 'principio'` non è accettato.
    if (l.ok && isObj(l.valore) && Array.isArray(l.valore['principles'])) {
      for (const x of l.valore['principles']) if (isObj(x) && typeof x['id'] === 'string' && typeof x['check'] === 'string') principi.set(x['id'], x['check']);
    } else {
      principiProblema = l.ok ? 'senza un elenco "principles"' : 'illeggibile';
    }
  } else {
    principiProblema = 'assente';
  }
  let valutazioni: ValutazioniCorso = { voci: {}, fonti: ctx.registro, problema: 'assente' };
  if (ctx.esiste(FILE_VALUTAZIONI_CORSO)) {
    const l = ctx.leggiJson(FILE_VALUTAZIONI_CORSO);
    valutazioni = l.ok ? valutazioniDaFile(l.valore, ctx.registro) : { ...valutazioni, problema: 'illeggibile' };
  }
  return {
    principi,
    valutazioni,
    principiProblema,
    fonti: new Set(Object.keys(ctx.registro)),
    puzzleDelTema(tema) {
      if (temi.has(tema)) return temi.get(tema);
      const rel = `public/data/puzzles/t-${tema}.json.gz`;
      let n: number | undefined;
      if (ctx.file.includes(rel)) {
        const l = ctx.leggiJson(rel);
        // Se il file non si legge lo dice V1; qui vale 0 puzzle, così un `count` non è mai accettato.
        n = l.ok && isObj(l.valore) && Array.isArray(l.valore['puzzles']) ? l.valore['puzzles'].length : 0;
      }
      temi.set(tema, n);
      return n;
    },
    puzzle(id) {
      if (archivio === undefined) {
        archivio = new Map();
        for (const rel of fileDeiPuzzle) {
          const l = ctx.leggiJson(rel);
          if (!l.ok || !isObj(l.valore) || !Array.isArray(l.valore['puzzles'])) continue;
          for (const p of l.valore['puzzles']) {
            if (isObj(p) && typeof p['id'] === 'string') {
              const r = puzzleDi(p);
              if (r) archivio.set(p['id'], r);
            }
          }
        }
      }
      return archivio.get(id);
    },
  };
}

export const v9Corso: Controllo = {
  id: 'V9',
  nome: 'Corso',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const cc = contestoCorso(ctx);
    const scarto = (file: string, id: string, tipo: string, motivo: string): void => {
      scarti.push({ file, id, tipo, motivo });
    };

    for (const rel of ctx.file) {
      const tipo = tipoDi(rel);
      if (!tipo || !(TIPI_CORSO as readonly string[]).includes(tipo.nome)) continue;
      const l = ctx.leggiJson(rel);
      // Un file illeggibile non ha contenuto da controllare: lo scarta V1 (scarto di tipo `schema`), qui non si ripete.
      if (!l.ok) continue;
      const bundle = rel === CORSO_BUNDLE;

      const lezioni = isObj(l.valore) && Array.isArray(l.valore['lessons']) ? (l.valore['lessons'] as unknown[]) : [];
      lezioni.forEach((x, i) => {
        controllati++;
        const id = idVoce(x, i);
        if (bundle && (!isObj(x) || x['status'] !== 'approvato')) {
          const stato = isObj(x) ? String(x['status']) : 'assente';
          scarto(rel, id, 'bozza-nel-bundle', `lezione con stato "${stato}" nel bundle di produzione: vi entrano solo le approvate`);
        }
      });
      for (const p of problemiCorso(l.valore, cc)) scarto(rel, p.id, p.tipo, p.motivo);
    }
    // Bundle assente: finché il corso non è approvato è normale, ma va detto. DA RIVEDERE (vedi DECISIONS V1-056).
    if (!ctx.file.includes(CORSO_BUNDLE)) {
      avvisi.push(`${CORSO_BUNDLE} assente: il bundle del corso non è stato controllato (normale finché il corso non è approvato)`);
    }
    return { id: 'V9', nome: 'Corso', controllati, scarti, avvisi };
  },
};
