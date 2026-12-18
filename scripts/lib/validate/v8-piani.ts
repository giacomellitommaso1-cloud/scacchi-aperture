// V8: piani (SPEC 6, V8; SPEC 3.7). Per ogni scheda "Obiettivo e piani" (`public/data/piani.json.gz`):
//  - la valutazione della posizione della chiave e quella della fine della linea devono essere quelle dei dati pubblicati;
//  - la linea principale deve essere legale (anche V3 lo controlla);
//  - i fatti che vengono dalle statistiche dell'insieme di riferimento (Maestri) e dalla struttura dei pedoni
//    non si possono ricalcolare con i dati pubblicati oggi: senza una fonte verificabile non si confermano, quindi
//    scartano (Regola n.1). Decisione da prendere: vedi docs/DECISIONS.md, sezione V1-021.
import { sequenza, fenDaChiave } from './legalita';
import { positionKey } from '../../../src/core/chess';
import type { Evaluation, PositionRecord } from '../../../src/core/model';
import { tipoDi } from './file-tipi';
import { indiceDi } from './indice';
import type { Contesto, Controllo, EsitoControllo, Scarto } from './tipi';
import { accorcia } from './tipi';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const lista = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Fatti dei piani che richiedono le statistiche dei Maestri o il calcolo della struttura: oggi non ricalcolabili. */
export const FATTI_NON_RICALCOLABILI = ['linea più giocata', 'spinte di pedone', 'arrocco', 'struttura', 'case dei pezzi leggeri'] as const;

/** Forma di una valutazione confrontabile: fonte, profondità, multipv e linee. */
function formaValutazione(e: Obj): string {
  return JSON.stringify({ src: e['src'], depth: e['depth'], multipv: e['multipv'], pvs: e['pvs'] });
}

/** Confronto di una valutazione del piano con quella dei dati pubblicati. Motivi (vuoto = uguale). */
export function confrontaValutazione(rec: PositionRecord | undefined, valutazione: Obj, etichetta: string): string[] {
  if (!rec) return [`${etichetta}: posizione assente dai dati, non confermata`];
  const dati = rec.eval as Evaluation | undefined;
  if (!dati) return [`${etichetta}: nessuna valutazione nei dati, non confermata`];
  if (formaValutazione(dati as unknown as Obj) !== formaValutazione(valutazione)) return [`${etichetta} diversa da quella dei dati pubblicati`];
  return [];
}

export const v8Piani: Controllo = {
  id: 'V8',
  nome: 'Obiettivo e piani',
  esegui(ctx: Contesto): EsitoControllo {
    const scarti: Scarto[] = [];
    const avvisi: string[] = [];
    let controllati = 0;
    const idx = indiceDi(ctx);

    for (const rel of ctx.file) {
      if (tipoDi(rel)?.nome !== 'piani') continue;
      const l = ctx.leggiJson(rel);
      if (!l.ok) continue; // già segnalato da V1
      for (const [i, pl] of lista(isObj(l.valore) ? l.valore['plans'] : undefined).entries()) {
        controllati++;
        if (!isObj(pl)) continue;
        const id = typeof pl['id'] === 'string' ? pl['id'] : `#${i}`;
        const motivi: string[] = [];
        const chiave = pl['key'];
        if (typeof chiave !== 'string') {
          motivi.push('chiave della posizione mancante');
        } else {
          if (isObj(pl['evalKey'])) motivi.push(...confrontaValutazione(idx.posizioni.get(chiave), pl['evalKey'], 'valutazione della posizione della chiave'));
          const linea = lista(pl['mainLine']).filter((m): m is string => typeof m === 'string');
          const fine = sequenza(fenDaChiave(chiave), linea);
          if (!fine.ok) motivi.push(`linea principale: ${fine.motivo}`);
          else if (isObj(pl['evalEnd'])) {
            motivi.push(...confrontaValutazione(idx.posizioni.get(positionKey(fine.fen)), pl['evalEnd'], 'valutazione della fine della linea'));
          }
        }
        motivi.push(`fatti non ricalcolabili con i dati pubblicati: ${FATTI_NON_RICALCOLABILI.join(', ')}`);
        scarti.push({ file: rel, id, tipo: 'piano', motivo: accorcia(motivi.slice(0, 3).join('; '), 400) });
      }
    }
    return { id: 'V8', nome: 'Obiettivo e piani', controllati, scarti, avvisi };
  },
};
